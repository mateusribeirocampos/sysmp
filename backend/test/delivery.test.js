import { test, mock } from 'node:test';
import assert from 'node:assert/strict';

const calls = [];
const events = [];
let rows = [];
let failure;
await mock.module('../src/config/logger.js', { defaultExport: { info() {}, warn() {}, error() {} } });
await mock.module('../src/socket.js', { namedExports: { io: { emit: (...args) => events.push(args) } } });
await mock.module('../src/repositories/repository.delivery.js', { defaultExport: {
  setDelivered: async (...args) => {
    calls.push(args);
    if (failure) throw failure;
    return rows;
  }
} });
const { default: delivery } = await import('../src/controllers/controller.delivery.js');

async function send(body) {
  calls.length = 0;
  events.length = 0;
  const res = { code: 200, status(n) { this.code = n; return this; }, json(data) { this.data = data; return this; } };
  await delivery.setDelivered('extra')({ body, user: { id: 7 } }, res);
  return res;
}

test('delivery status', async t => {
  await t.test('rejects invalid input without touching the database', async () => {
    for (const body of [undefined, {}, { ids: [], delivered: true }, { ids: [0], delivered: true },
      { ids: ['1'], delivered: true }, { ids: [2147483648], delivered: true }, { ids: 1, delivered: true },
      { ids: [1], delivered: 'true' }, { ids: Array(5001).fill(1), delivered: true }]) {
      assert.equal((await send(body)).code, 400);
      assert.equal(calls.length, 0);
    }
  });

  await t.test('saves with the authenticated user and notifies clients', async () => {
    rows = [{ id: 3, deliveredAt: '2026-12-04T12:00:00.000Z', deliveredBy: 7 }];
    const res = await send({ ids: [3], delivered: true, userId: 99 });
    assert.equal(res.code, 200);
    assert.deepEqual(calls, [['extra', [3], true, 7]]);
    assert.deepEqual(events, [['data-changed', { type: 'extra', action: 'delivery', documents: rows }]]);
  });

  await t.test('unknown document returns 404 and notifies nobody', async () => {
    rows = [];
    assert.equal((await send({ ids: [9], delivered: false })).code, 404);
    assert.equal(events.length, 0);
  });

  await t.test('database failure returns 500', async () => {
    failure = new Error('column does not exist');
    assert.equal((await send({ ids: [1], delivered: true })).code, 500);
    assert.equal(events.length, 0);
  });
});
