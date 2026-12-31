import type { PartId } from './parts';
import engine from './engine/Illustration';
import suspension from './suspension/Illustration';
import brakes from './brakes/Illustration';
import transmission from './transmission/Illustration';
import wheels from './wheels/Illustration';
import steering from './steering/Illustration';
import battery from './battery/Illustration';
import cooling from './cooling/Illustration';
const illustrations = {
  engine,
  suspension,
  brakes,
  transmission,
  wheels,
  steering,
  battery,
  cooling,
};

export default function PartIllustration({
  id,
  color,
}: {
  id: PartId;
  color: string;
}) {
  const Illustration = illustrations[id];
  return (
    <svg
      viewBox="0 0 320 230"
      fill="none"
      aria-hidden="true"
      className="part-illustration"
    >
      <ellipse
        cx="160"
        cy="205"
        rx="108"
        ry="12"
        fill="#344a3b"
        opacity=".07"
      />
      <g
        stroke="#344a3b"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Illustration color={color} />
      </g>
    </svg>
  );
}
