export default function Illustration({ color }: { color: string }) {
  return (
    <>
      <rect
        x="64"
        y="49"
        width="192"
        height="144"
        rx="10"
        fill={color}
        fillOpacity=".3"
      />
      {Array.from({ length: 11 }, (_, i) => (
        <path key={i} d={`M${79 + i * 15} 65v111`} stroke={color} />
      ))}
      <path d="M63 72H44V46m211 119h22v32" stroke={color} strokeWidth="10" />
      <circle cx="158" cy="122" r="43" fill="#e9eedf" />
      <path
        d="M158 120q-46-49-12-40 19 3 12 40Zm1 2q63-14 39 12-15 15-39-12Zm-2 1q-17 63-30 29-7-20 30-29Z"
        fill={color}
      />
      <circle cx="158" cy="122" r="7" fill="#f5edd4" />
    </>
  );
}
