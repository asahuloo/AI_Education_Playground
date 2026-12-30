export function projectile(speed: number, angle: number, gravity = 9.81) {
  const radians = (angle * Math.PI) / 180;
  const vx = speed * Math.cos(radians);
  const vy = speed * Math.sin(radians);
  const duration = (2 * vy) / gravity;
  return {
    duration,
    range: vx * duration,
    height: (vy * vy) / (2 * gravity),
    point: (time: number) => ({
      x: vx * time,
      y: Math.max(0, vy * time - (gravity * time * time) / 2),
    }),
  };
}
