import api from './api';

export type DocumentType = 'extra' | 'fisico' | 'suspenso';

export interface DeliveryUpdate {
  id: number;
  deliveredAt: string | null;
  deliveredBy: number | null;
}

type Deliverable = {
  idDocument: string;
  deliveredAt?: string | null;
  deliveredBy?: number | null;
};

// Marks used to live only in the browser, under these keys, as lists of idDocument.
const localKeys: Record<DocumentType, string> = {
  extra: 'deliveredExtras',
  fisico: 'deliveredFisicos',
  suspenso: 'deliveredSuspensos',
};

export async function setDelivered(
  type: DocumentType,
  ids: number[],
  delivered: boolean
): Promise<DeliveryUpdate[]> {
  const response = await api.put<DeliveryUpdate[]>(`/${type}/delivered`, { ids, delivered });
  return response.data;
}

export function applyDeliveries<T extends Deliverable>(
  documents: T[],
  updates: DeliveryUpdate[],
  idOf: (document: T) => number
): T[] {
  const byId = new Map(updates.map((update) => [update.id, update]));
  return documents.map((document) => {
    const update = byId.get(idOf(document));
    return update
      ? { ...document, deliveredAt: update.deliveredAt, deliveredBy: update.deliveredBy }
      : document;
  });
}

function readLocalMarks(key: string): string[] {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

// One-time import of the marks this browser saved before the status moved to the database.
export async function importLocalDeliveries<T extends Deliverable>(
  type: DocumentType,
  documents: T[],
  idOf: (document: T) => number
): Promise<T[]> {
  const key = localKeys[type];
  const marks = readLocalMarks(key);
  if (marks.length === 0) return documents;

  const pending = documents.filter(
    (document) => !document.deliveredAt && marks.includes(document.idDocument)
  );
  if (pending.length === 0) {
    localStorage.removeItem(key);
    return documents;
  }

  try {
    const updates = await setDelivered(type, pending.map(idOf), true);
    localStorage.removeItem(key);
    return applyDeliveries(documents, updates, idOf);
  } catch {
    // Keep the marks to try again on the next load, and keep showing them meanwhile.
    const now = new Date().toISOString();
    return documents.map((document) =>
      pending.includes(document) ? { ...document, deliveredAt: now } : document
    );
  }
}
