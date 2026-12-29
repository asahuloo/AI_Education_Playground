import type { SubjectId } from '../content';

export function SubjectArt({ subject }: { subject: SubjectId }) {
  return (
    <svg
      viewBox="0 0 340 190"
      fill="none"
      aria-hidden="true"
      className="subject-art"
    >
      {subject === 'physics' && (
        <g
          stroke="#344b40"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M58 147h225M94 147V49h74" />
          <path d="M158 50v44" strokeDasharray="5 6" />
          <path d="m161 49 58 62" />
          <circle cx="222" cy="116" r="25" fill="#e5a14f" />
          <circle cx="159" cy="117" r="23" strokeDasharray="4 7" opacity=".3" />
          <path d="M116 51h48M76 147l18-22 19 22" />
          <path d="m248 49 9-13m-2 29 16-3M56 78l7-10m-15 5h16" />
          <path d="M214 119q8 8 15-1" />
          <circle cx="215" cy="109" r="1.4" fill="#344b40" />
          <circle cx="229" cy="108" r="1.4" fill="#344b40" />
          <path d="M140 152q38 24 74-6" strokeDasharray="4 7" opacity=".5" />
          <text
            x="250"
            y="141"
            stroke="none"
            fill="#536b58"
            fontSize="20"
            transform="rotate(-12 250 141)"
          >
            F = ma
          </text>
        </g>
      )}
      {subject === 'linear-algebra' && (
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
          <path
            d="m107 151 125-101m-17 0h17v17"
            stroke="#685888"
            strokeWidth="4"
          />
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
      )}
      {subject === 'geography' && (
        <g
          stroke="#344d50"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m130 161 71 0m-37-8v-21" />
          <path d="M206 34a70 70 0 0 1-80 114" />
          <circle cx="166" cy="86" r="60" fill="#a7c5c4" />
          <path
            d="m124 43 13 9 1 20-12 12 13 15-2 17-15 8-13-20M164 27l7 19 24 6 1 14-20 10-15-12-14 8-1-23M215 82l-25 7-9 19 6 19 16 4"
            fill="#e3e7b7"
          />
          <ellipse cx="166" cy="86" rx="29" ry="60" opacity=".25" />
          <path d="M107 86h118M116 56h101M115 116h101" opacity=".25" />
          <path
            d="M244 42c0-17 25-17 25 0 0 10-12 21-12 21s-13-11-13-21Z"
            fill="#e9a479"
          />
          <circle cx="256.5" cy="41" r="4" fill="#fff9eb" />
          <path d="m72 107 13-3m-7-7 3 14M244 131l12 3m-4-8-5 13" />
        </g>
      )}
    </svg>
  );
}

export function HeroArt() {
  return (
    <svg
      className="hero-art"
      viewBox="0 0 560 350"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M57 173c-12-89 94-146 189-131s207-10 243 85 4 160-107 174S74 294 57 173"
        fill="#e1ddc4"
      />
      <g
        stroke="#384a3c"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m57 276 93-7m257 17 94-6" opacity=".25" />
        <g transform="rotate(-9 143 139)">
          <rect x="69" y="62" width="157" height="126" rx="13" fill="#faf7eb" />
          <path d="M87 86h56m-56 12h34" opacity=".35" />
          <path d="M101 161h95M119 167v-53" />
          <path d="m121 153 21-30 27 12 22-39" stroke="#c58a48" />
          <circle cx="169" cy="135" r="5" fill="#e4ae61" />
          <path d="m183 98 8-2 3 8" stroke="#c58a48" />
        </g>
        <g transform="rotate(12 406 127)">
          <circle cx="408" cy="117" r="66" fill="#9cbbb1" />
          <path
            d="m364 69 24 9 5 21-20 17-20-6m53-59 7 21 25 7 15 26-25 10-18-17-13 7-9-21m56 44-26 8-9 22 19 19"
            fill="#dce0a6"
          />
          <ellipse cx="408" cy="117" rx="29" ry="66" opacity=".3" />
          <path d="M342 117h132" opacity=".3" />
          <path d="m429 45 8-13m17 157-14-14M440 39a84 84 0 0 1 20 143" />
          <path d="m435 187 5 27m-29 0h57" />
        </g>
        <g transform="rotate(-4 279 223)">
          <path d="m216 260-12 40-19 2m136-42 14 36 19-2" />
          <path d="M216 263q53 26 107-3l-6-108q-47-30-102 4Z" fill="#f2bd5d" />
          <path d="M215 158q48 23 102-6" />
          <path d="m214 190-27 18-12-18m144 2 26 12 13-27" />
          <path d="m173 191-10-6m11 6-2-13m185-1 1-11m1 13 10-7" />
          <ellipse
            cx="246"
            cy="210"
            rx="4"
            ry="7"
            fill="#384a3c"
            stroke="none"
          />
          <ellipse
            cx="287"
            cy="209"
            rx="4"
            ry="7"
            fill="#384a3c"
            stroke="none"
          />
          <path d="M255 227q12 14 24-1" />
          <path d="m233 224 7 1m51-2 7-1" stroke="#d98c51" strokeWidth="5" />
        </g>
        <path d="m276 65 5-17 6 17 17 5-17 6-6 17-5-17-17-6Z" fill="#f5bd58" />
        <path d="m467 236 4-12 5 12 12 4-12 5-5 12-4-12-12-5Z" fill="#f5bd58" />
        <path d="M80 210c-28 8-11 41 9 23s-28-30-36-3m280-179 11-13m-3 23 16-2" />
        <g transform="rotate(10 125 271)">
          <path d="m83 252 48-12 46 19-48 14Z" fill="#c0b1d1" />
          <path d="m83 252 2 18 43 20 49-13v-18l-48 14Z" fill="#d6c9e4" />
          <path d="m128 274 0 16M90 260l29 13" />
        </g>
        <path d="m375 254 26-15 26 16-26 16Z" fill="#e8a686" />
        <path d="m375 254 0 29 26 15v-27m26-16v27l-26 16" fill="#edb99f" />
      </g>
      <path
        d="M105 315q133 18 341-8"
        stroke="#b8b8a0"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
