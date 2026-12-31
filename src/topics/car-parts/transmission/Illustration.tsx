export default function Illustration({ color }: { color: string }) {
  return (
    <>
      {[
        [124, 135, 58],
        [217, 76, 36],
      ].map(([x, y, r]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={r} fill={color} fillOpacity=".5" />
          {Array.from({ length: 12 }, (_, i) => (
            <path
              key={i}
              d={`M${x + (r - 6) * Math.cos((i * Math.PI) / 6)} ${y + (r - 6) * Math.sin((i * Math.PI) / 6)}L${x + (r + 8) * Math.cos((i * Math.PI) / 6)} ${y + (r + 8) * Math.sin((i * Math.PI) / 6)}`}
              strokeWidth="10"
            />
          ))}
          <circle cx={x} cy={y} r={r * 0.35} fill="#faf5e6" />
        </g>
      ))}
    </>
  );
}
