import type { PartId } from './parts';

export default function PartIllustration({
  id,
  color,
}: {
  id: PartId;
  color: string;
}) {
  return (
    <svg
      viewBox="0 0 320 230"
      fill="none"
      aria-hidden="true"
      className="part-illustration"
    >
      <ellipse
        cx="160"
        cy="205"
        rx="108"
        ry="12"
        fill="#344a3b"
        opacity=".07"
      />
      <g
        stroke="#344a3b"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {id === 'engine' && (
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
        )}
        {id === 'suspension' && (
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
        )}
        {id === 'brakes' && (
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
        )}
        {id === 'transmission' && (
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
        )}
        {id === 'wheels' && (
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
        )}
        {id === 'steering' && (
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
            <rect
              x="267"
              y="143"
              width="22"
              height="61"
              rx="6"
              fill="#596f60"
            />
          </>
        )}
        {id === 'battery' && (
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
        )}
        {id === 'cooling' && (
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
            <path
              d="M63 72H44V46m211 119h22v32"
              stroke={color}
              strokeWidth="10"
            />
            <circle cx="158" cy="122" r="43" fill="#e9eedf" />
            <path
              d="M158 120q-46-49-12-40 19 3 12 40Zm1 2q63-14 39 12-15 15-39-12Zm-2 1q-17 63-30 29-7-20 30-29Z"
              fill={color}
            />
            <circle cx="158" cy="122" r="7" fill="#f5edd4" />
          </>
        )}
      </g>
    </svg>
  );
}
