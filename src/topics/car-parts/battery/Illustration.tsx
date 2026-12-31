export default function Illustration({ color }: { color: string }) {
  return (
    <>
      <rect
        x="73"
        y="69"
        width="174"
        height="122"
        rx="14"
        fill={color}
        fillOpacity=".55"
      />
      <path d="M73 100h174" />
      <path d="M98 69V51h28v18m67 0V51h28v18" fill="#c4cdc1" />
      <path d="M99 83h25m-12-12v24m80-12h27" />
      <path
        d="m160 114-23 38h23l-5 29 32-44h-25l7-23"
        fill="#fff0b6"
        strokeWidth="3"
      />
    </>
  );
}
