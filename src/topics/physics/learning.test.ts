import test from 'node:test';
import assert from 'node:assert/strict';
import { projectile } from './learning.ts';

const closeTo = (actual: number, expected: number) =>
  assert.ok(Math.abs(actual - expected) < 1e-8);

test('projectile returns to ground and reaches the expected peak', () => {
  const motion = projectile(20, 45);
  closeTo(motion.point(0).y, 0);
  closeTo(motion.point(motion.duration).y, 0);
  closeTo(motion.point(motion.duration / 2).y, motion.height);
  closeTo(motion.range, 400 / 9.81);
});
test('complementary launch angles have equal range', () => {
  closeTo(projectile(20, 30).range, projectile(20, 60).range);
  assert.ok(projectile(20, 45).range > projectile(20, 30).range);
});
test('doubling launch speed quadruples range', () => {
  closeTo(projectile(20, 35).range, 4 * projectile(10, 35).range);
});
