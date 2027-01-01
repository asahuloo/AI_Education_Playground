import test from 'node:test';
import assert from 'node:assert/strict';
import {
  advanceDrive,
  driveState,
  initialAngles,
  initialDrive,
  type Gear,
} from './drivetrain.ts';

const close = (actual: number, expected: number) =>
  assert.ok(
    Math.abs(actual - expected) < 1e-8,
    `${actual} differs from ${expected}`,
  );

test('gear reductions trade speed for torque without creating ideal power', () => {
  for (const gear of [1, 2, 3] as Gear[]) {
    const s = driveState({ ...initialDrive, gear });
    close(s.carrier * s.torqueGain!, s.engine);
    close(s.left, s.right);
    close(s.output / s.carrier, 4);
  }
  close(driveState({ ...initialDrive, gear: 3 }).carrier, 600);
  assert.ok(driveState(initialDrive).carrier < 600);
});

test('open differential preserves average speed and swaps inside/outside wheels', () => {
  const straight = driveState(initialDrive);
  const leftTurn = driveState({ ...initialDrive, turn: 1 });
  const rightTurn = driveState({ ...initialDrive, turn: -1 });
  close((leftTurn.left + leftTurn.right) / 2, straight.carrier);
  assert.ok(leftTurn.right > leftTurn.left);
  close(leftTurn.left, rightTurn.right);
  close(leftTurn.right, rightTurn.left);
});

test('neutral and released clutch interrupt different points in the drive path', () => {
  const neutral = driveState({ ...initialDrive, gear: 0 });
  const released = driveState({ ...initialDrive, engaged: false });
  close(neutral.input, 2400);
  close(neutral.output, 0);
  close(released.input, 0);
  close(released.engine, 2400);
  for (const state of [neutral, released]) {
    assert.equal(state.driven, false);
    assert.equal(state.torqueGain, null);
    close(state.left, 0);
    close(state.right, 0);
    assert.ok(
      Object.values(state).every(
        (value) => typeof value !== 'number' || Number.isFinite(value),
      ),
    );
  }
});

test('converter slip, lock-up and held-in-gear states have distinct speeds', () => {
  const automatic = {
    ...initialDrive,
    mode: 'automatic' as const,
    gear: 3 as const,
  };
  const fluid = driveState({ ...automatic, converter: 'fluid' });
  const locked = driveState({ ...automatic, converter: 'locked' });
  const held = driveState({ ...automatic, converter: 'held' });
  close(fluid.input, 2040);
  close(locked.input, 2400);
  close(held.input, 0);
  close(held.engine, 2400);
  assert.equal(held.driven, true);
  assert.equal(fluid.torqueGain, null);
  assert.equal(held.torqueGain, null);
  close(locked.torqueGain!, 4);
  const neutralHeld = driveState({ ...automatic, gear: 0, converter: 'held' });
  assert.ok(
    neutralHeld.input > 0,
    'brakes cannot hold the turbine through a neutral gearbox',
  );
});

test('all shafts share one slow-motion clock and retain their angles when disconnected', () => {
  const state = driveState(initialDrive);
  const next = advanceDrive(initialAngles, state, 900 / initialDrive.rpm);
  close(next.engine, 450);
  close(next.input, 90);
  close(next.output, 90 / 3.5);
  close(next.left, 90 / 14);
  assert.equal(initialAngles.engine, 360);
  const released = advanceDrive(
    next,
    driveState({ ...initialDrive, engaged: false }),
    0.5,
  );
  close(released.input, next.input);
  close(released.left, next.left);
  assert.ok(released.engine !== next.engine);
  const wrapped = advanceDrive(initialAngles, state, 60);
  assert.ok(wrapped.engine >= 0 && wrapped.engine < 720);
  assert.ok(wrapped.left >= 0 && wrapped.left < 360);
});
