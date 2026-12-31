export default function Illustration({ color }: { color: string }) {
  return (
    <>
      <path d="M93 181V53h134v128" fill={color} fillOpacity=".25" />
      <path d="M116 58v75h88V58" fill="#faf4df" />
      <path d="M124 116h72v23h-72Z" fill={color} />
      <path d="M160 139v38l31 13" />
      <circle cx="190" cy="187" r="16" fill={color} />
      <path d="m150 35 7 22h-11l19 25-4-21h12l-9-26" fill="#ebbb60" />
      <path d="m93 53-17-13m151 13 18-13" />
      <path d="M129 102h62" strokeDasharray="4 8" />
    </>
  );
}
