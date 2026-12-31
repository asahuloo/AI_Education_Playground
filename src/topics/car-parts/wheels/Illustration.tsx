export default function Illustration({ color }: { color: string }) {
  return (
    <>
      <ellipse cx="158" cy="112" rx="75" ry="88" fill="#35443b" />
      <ellipse cx="158" cy="112" rx="49" ry="63" fill="#cbd4c4" />
      <ellipse cx="158" cy="112" rx="16" ry="22" fill={color} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M${158 + 20 * Math.cos((i * Math.PI * 2) / 5)} ${112 + 26 * Math.sin((i * Math.PI * 2) / 5)}L${158 + 45 * Math.cos((i * Math.PI * 2) / 5)} ${112 + 58 * Math.sin((i * Math.PI * 2) / 5)}`}
          strokeWidth="9"
        />
      ))}
      <path d="M93 200h130" stroke={color} strokeWidth="7" />
      <path d="M80 207h156" stroke="#a3ad96" />
    </>
  );
}
