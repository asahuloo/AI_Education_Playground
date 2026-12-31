export default function Illustration({ color }: { color: string }) {
  return (
    <>
      <circle cx="153" cy="113" r="79" fill="#c3cac1" />
      <circle cx="153" cy="113" r="30" fill="#f8f3e4" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <circle
          key={i}
          cx={153 + 53 * Math.cos((i * Math.PI) / 4)}
          cy={113 + 53 * Math.sin((i * Math.PI) / 4)}
          r="5"
          fill="#84958b"
          stroke="none"
        />
      ))}
      <path d="M212 61h30v103h-30q-28-49 0-103Z" fill={color} />
      <path d="M246 54q20-10 3-29m-10 154q20 10 4 27" stroke="#ce8a55" />
    </>
  );
}
