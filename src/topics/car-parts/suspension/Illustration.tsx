export default function Illustration({ color }: { color: string }) {
  return (
    <>
      <path d="M160 39v151" strokeWidth="14" stroke="#afb6aa" />
      <path d="M122 37h76M122 192h76" />
      <path
        d="m185 55-50 13 50 15-50 15 50 15-50 15 50 15-50 15 50 14"
        stroke={color}
        strokeWidth="10"
      />
      <path d="M83 169v-49m154 0v49" strokeDasharray="4 8" />
      <path d="m76 128 7-8 7 8m140 33 7 8 7-8" />
    </>
  );
}
