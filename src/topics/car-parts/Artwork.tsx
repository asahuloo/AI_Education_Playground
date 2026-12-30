export default function Artwork() {
  return (
    <g
      stroke="#354c42"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse
        cx="172"
        cy="154"
        rx="112"
        ry="10"
        fill="#afbd9d"
        stroke="none"
        opacity=".45"
      />
      <path
        d="m68 115 18-45q4-8 15-8h92q13 0 21 12l22 30 31 9q10 4 10 15v18H62v-18q0-10 6-13Z"
        fill="#608e79"
      />
      <path
        d="m94 70-14 38h61V70Zm58 0v38h71l-25-34q-4-4-12-4Z"
        fill="#bdd5cf"
      />
      <path d="M94 60h105M62 136h215M147 68v66M128 117h9" />
      <rect x="242" y="113" width="24" height="17" rx="7" fill="#f6e8ae" />
      <path d="m65 115 8-1v14h-9" fill="#ce7863" />
      {[103, 232].map((x) => (
        <g key={x}>
          <circle cx={x} cy="144" r="24" fill="#35433e" />
          <circle cx={x} cy="144" r="13" fill="#e4e5cd" />
          <circle cx={x} cy="144" r="4" fill="#789482" />
        </g>
      ))}
      <path d="m43 75 5-12 5 12 12 5-12 5-5 12-5-12-12-5Z" fill="#e7b65f" />
      <path d="m263 47 5-9m2 20 11-3" />
      <path d="m241 54 6-12 10 7-8 11" fill="#f0d79a" />
    </g>
  );
}
