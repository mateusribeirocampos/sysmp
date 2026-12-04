// Delivery status of the three document tables
import { query } from '../config/database/postgres.config.js';

// Identifiers come only from this list, never from the request.
const tables = {
  extra: { table: 'extras', idColumn: 'id_extra' },
  fisico: { table: 'fisicos', idColumn: 'id_fisico' },
  suspenso: { table: 'suspensos', idColumn: 'id_suspenso' },
};

// Marking again keeps the first date and user; unmarking clears both.
async function setDelivered(type, ids, delivered, userId) {
  const { table, idColumn } = tables[type];
  const sql = `UPDATE ${table}
    SET "deliveredAt" = CASE WHEN $1::boolean THEN COALESCE("deliveredAt", now()) END,
        "deliveredBy" = CASE WHEN $1::boolean THEN COALESCE("deliveredBy", $2::integer) END
    WHERE ${idColumn} = ANY($3::int[])
    RETURNING ${idColumn} AS id, "deliveredAt", "deliveredBy"`;
  return query(sql, [delivered, userId, ids]);
}

export default { setDelivered };
