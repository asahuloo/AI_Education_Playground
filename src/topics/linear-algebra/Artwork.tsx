export default function Artwork() {
  return (
    <g
      stroke="#41495d"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g opacity=".16">
        {[75, 110, 145, 180, 215, 250].map((x) => (
          <path key={x} d={`M${x} 27v137M65 ${x - 40}h210`} />
        ))}
      </g>
      <path d="M76 151h200M107 164V26" />
      <path d="m268 145 8 6-8 6M101 34l6-8 6 8" />
      <path d="m107 151 37-85 88-16-37 85Z" fill="#c2b8de" />
      <path d="m107 151 125-101m-17 0h17v17" stroke="#685888" strokeWidth="4" />
      <circle cx="107" cy="151" r="5" fill="#41495d" />
      <path d="m171 98 3 1m14-11 3 1m-16 12q8 6 13-3" />
      <text x="58" y="57" stroke="none" fill="#685888" fontSize="20">
        [ a b ]
      </text>
      <text x="247" y="114" stroke="none" fill="#685888" fontSize="24">
        v
      </text>
      <path d="m247 92 12 0-4-4" stroke="#685888" strokeWidth="2" />
    </g>
  );
}
