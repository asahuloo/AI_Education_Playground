export type Cycle = 'four' | 'two';
export const cycleLength = (cycle: Cycle) => (cycle === 'four' ? 720 : 360);
export const normalizeAngle = (angle: number, cycle: Cycle) =>
  ((angle % cycleLength(cycle)) + cycleLength(cycle)) % cycleLength(cycle);

export function engineState(cycle: Cycle, angle: number) {
  const degrees = normalizeAngle(angle, cycle);
  const rotation = degrees % 360;
  const radians = (rotation * Math.PI) / 180;
  const pinX = 300 + 50 * Math.sin(radians);
  const pinY = 350 - 50 * Math.cos(radians);
  // A fixed-length connecting rod keeps the cutaway mechanically consistent.
  const pistonY = pinY - Math.sqrt(182 ** 2 - (pinX - 300) ** 2) - 33;
  const stroke = Math.floor(degrees / 180);
  const down = rotation < 180;
  const exhaust = cycle === 'four' ? stroke === 3 : pistonY > 160;
  const transfer = cycle === 'two' && pistonY > 172;
  const intake = cycle === 'four' ? stroke === 0 : !down && !transfer;
  const power = cycle === 'four' ? stroke === 2 : down && !exhaust;
  const spark =
    cycle === 'four' ? degrees >= 360 && degrees < 378 : degrees < 18;
  const event =
    cycle === 'four'
      ? ['intake', 'compression', 'power', 'exhaust'][stroke]
      : transfer
        ? 'transfer'
        : exhaust
          ? 'blowdown'
          : down
            ? 'power'
            : 'compression';
  return {
    degrees,
    rotation,
    pistonY,
    pinX,
    pinY,
    stroke,
    down,
    exhaust,
    transfer,
    intake,
    power,
    spark,
    event,
  };
}
