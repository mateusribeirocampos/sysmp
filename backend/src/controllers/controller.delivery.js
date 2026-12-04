import repoDelivery from '../repositories/repository.delivery.js';
import logger from '../config/logger.js';
import { io } from '../socket.js';

const MAX_IDS = 5000;
const isId = (id) => Number.isInteger(id) && id > 0 && id <= 2147483647;

function setDelivered(type) {
  return async function (req, res) {
    const { ids, delivered } = req.body ?? {};

    if (!Array.isArray(ids) || ids.length === 0 || ids.length > MAX_IDS || !ids.every(isId) || typeof delivered !== 'boolean') {
      return res.status(400).json({ error: 'Informe os documentos e o status de entrega' });
    }

    try {
      const documents = await repoDelivery.setDelivered(type, ids, delivered, req.user.id);

      if (documents.length === 0) {
        return res.status(404).json({ error: 'Documento não encontrado' });
      }

      // Connected clients update their lists from this payload, without reloading.
      io.emit('data-changed', { type, action: 'delivery', documents });

      return res.status(200).json(documents);
    } catch (error) {
      logger.error('Erro ao salvar status de entrega', { type, error: error.message });
      return res.status(500).json({ error: 'Erro interno do servidor' });
    }
  };
}

export default { setDelivered };
