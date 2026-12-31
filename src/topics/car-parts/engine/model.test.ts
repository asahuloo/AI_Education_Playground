import test from 'node:test';
import assert from 'node:assert/strict';
import { engineState, normalizeAngle, cycleLength } from './model.ts';

test('slider-crank preserves rod length and piston travel through both cycles', () => {
  for (const cycle of ['two', 'four'] as const) {
    for (let angle = 0; angle < cycleLength(cycle); angle++) {
      const s = engineState(cycle, angle);
      const rodLength = Math.hypot(s.pinX - 300, s.pinY - s.pistonY - 33);
      assert.ok(Math.abs(rodLength - 182) < 1e-9);
      assert.ok(s.pistonY >= 85 && s.pistonY <= 185);
    }
    assert.equal(engineState(cycle, 0).pistonY, 85);
    assert.equal(engineState(cycle, 180).pistonY, 185);
    assert.equal(normalizeAngle(-1, cycle), cycleLength(cycle) - 1);
    assert.deepEqual(
      engineState(cycle, cycleLength(cycle)),
      engineState(cycle, 0),
    );
  }
});

test('four-stroke separates gas exchange and fires once every two revolutions', () => {
  assert.deepEqual(
    [90, 270, 450, 630].map((angle) => engineState('four', angle).event),
    ['intake', 'compression', 'power', 'exhaust'],
  );
  assert.equal(engineState('four', 90).intake, true);
  assert.equal(engineState('four', 270).intake, false);
  assert.equal(engineState('four', 450).exhaust, false);
  assert.equal(engineState('four', 630).exhaust, true);
  assert.equal(engineState('four', 0).spark, false);
  assert.equal(engineState('four', 360).spark, true);
});

test('two-stroke ports follow piston height and overlap around bottom dead center', () => {
  const openAngles = { exhaust: [] as number[], transfer: [] as number[] };
  for (let angle = 0; angle < 360; angle++) {
    const s = engineState('two', angle);
    assert.equal(s.exhaust, s.pistonY > 160);
    assert.equal(s.transfer, s.pistonY > 172);
    if (s.exhaust) openAngles.exhaust.push(angle);
    if (s.transfer) openAngles.transfer.push(angle);
    if (s.transfer) assert.equal(s.exhaust, true);
    if (s.power) assert.equal(s.exhaust, false);
  }
  assert.ok(openAngles.exhaust[0] < openAngles.transfer[0]);
  assert.ok(openAngles.exhaust.at(-1)! > openAngles.transfer.at(-1)!);
  assert.equal(engineState('two', 180).event, 'transfer');
  assert.equal(engineState('two', 270).intake, true);
  assert.equal(engineState('two', 0).spark, true);
});
