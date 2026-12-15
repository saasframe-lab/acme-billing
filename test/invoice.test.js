import { test } from 'node:test';
import assert from 'node:assert/strict';
import { lineTotal, invoiceTotal } from '../src/invoice.js';

test('line total', () => {
  assert.equal(lineTotal({ quantity: 3, unitPrice: 19.99 }), 59.97);
});

test('invoice total with tax and discount', () => {
  const items = [{ quantity: 2, unitPrice: 49 }, { quantity: 1, unitPrice: 120 }];
  assert.equal(invoiceTotal(items, { taxRate: 0.2, discount: 18 }), 240);
});
