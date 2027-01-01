export type DriveMode = 'manual' | 'automatic';
export type ConverterState = 'fluid' | 'locked' | 'held';
export type Gear = 0 | 1 | 2 | 3;
export const gearRatios: Record<Gear, number> = { 0: 0, 1: 3.5, 2: 2, 3: 1 };
export const finalDrive = 4;
export type DriveSettings = {
  mode: DriveMode;
  rpm: number;
  gear: Gear;
  engaged: boolean;
  converter: ConverterState;
  turn: number;
};
export const initialDrive: DriveSettings = {
  mode: 'manual',
  rpm: 2400,
  gear: 1,
  engaged: true,
  converter: 'fluid',
  turn: 0,
};
export function driveState(settings: DriveSettings) {
  const { mode, rpm, gear, engaged, converter, turn } = settings;
  const speedRatio =
    mode === 'manual'
      ? engaged
        ? 1
        : 0
      : converter === 'locked'
        ? 1
        : converter === 'held' && gear !== 0
          ? 0
          : 0.85;
  const input = rpm * speedRatio;
  const output = gear === 0 ? 0 : input / gearRatios[gear];
  const carrier = output / finalDrive;
  const bend = Math.max(-1, Math.min(1, turn)) * 0.2;
  return {
    engine: rpm,
    input,
    output,
    carrier,
    left: carrier * (1 - bend),
    right: carrier * (1 + bend),
    coupled: mode === 'automatic' || engaged,
    driven: gear !== 0 && (mode === 'automatic' || engaged),
    // Torque gain is defined here only for an ideal, mechanically locked path.
    torqueGain:
      gear !== 0 && speedRatio === 1 ? gearRatios[gear] * finalDrive : null,
  };
}
export type DriveState = ReturnType<typeof driveState>;
export type DriveAngles = Record<
  'engine' | 'input' | 'output' | 'carrier' | 'left' | 'right',
  number
>;
export const initialAngles: DriveAngles = {
  engine: 360,
  input: 0,
  output: 0,
  carrier: 0,
  left: 0,
  right: 0,
};
export function advanceDrive(
  angles: DriveAngles,
  state: DriveState,
  seconds: number,
): DriveAngles {
  const next = { ...angles };
  for (const key of Object.keys(next) as (keyof DriveAngles)[]) {
    // All shafts use the same 60× slow-motion clock; preserve phase on shifts.
    next[key] =
      (angles[key] + (state[key] * 6 * seconds) / 60) %
      (key === 'engine' ? 720 : 360);
  }
  return next;
}
