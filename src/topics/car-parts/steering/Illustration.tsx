export default function Illustration({ color }: { color: string }) {
  return (
    <>
      <circle cx="155" cy="65" r="42" stroke={color} strokeWidth="9" />
      <path d="m119 49 36 19 36-19m-36 19v39m0 0v54" />
      <circle cx="155" cy="151" r="17" fill={color} />
      <path d="M74 174h172" stroke={color} strokeWidth="12" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={`M${91 + i * 12} 171v-9`} />
      ))}
      <path d="M74 174H46m200 0h29" />
      <rect x="30" y="143" width="22" height="61" rx="6" fill="#596f60" />
      <rect x="267" y="143" width="22" height="61" rx="6" fill="#596f60" />
    </>
  );
}
