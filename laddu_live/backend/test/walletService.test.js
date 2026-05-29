import test from 'node:test';
import assert from 'node:assert/strict';
import { isSameUtcDay } from '../src/services/walletService.js';

test('isSameUtcDay compares dates in UTC', () => {
  assert.equal(isSameUtcDay(new Date('2026-05-29T00:00:01Z'), new Date('2026-05-29T23:59:59Z')), true);
  assert.equal(isSameUtcDay(new Date('2026-05-28T23:59:59Z'), new Date('2026-05-29T00:00:00Z')), false);
});
