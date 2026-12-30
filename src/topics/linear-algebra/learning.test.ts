import test from 'node:test';
import assert from 'node:assert/strict';
import { determinant, transform } from './learning.ts';

test('identity preserves vectors and quarter-turn rotates them', () => {
  assert.deepEqual(transform([1, 0, 0, 1], 2, 3), { x: 2, y: 3 });
  assert.deepEqual(transform([0, -1, 1, 0], 2, 3), { x: -3, y: 2 });
});
test('determinant distinguishes collapse and orientation reversal', () => {
  assert.equal(determinant([1, 2, 2, 4]), 0);
  assert.equal(determinant([-1, 0, 0, 1]), -1);
  assert.equal(determinant([2, 0, 0, 3]), 6);
});
