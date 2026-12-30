import type { SubjectId } from '../types';
import PhysicsArtwork from '../topics/physics/Artwork';
import AlgebraArtwork from '../topics/linear-algebra/Artwork';
import GeographyArtwork from '../topics/geography/Artwork';
import CarArtwork from '../topics/car-parts/Artwork';

const artworks = {
  physics: PhysicsArtwork,
  'linear-algebra': AlgebraArtwork,
  geography: GeographyArtwork,
  'car-parts': CarArtwork,
};
export function SubjectArt({ subject }: { subject: SubjectId }) {
  const Artwork = artworks[subject];
  return (
    <svg
      viewBox="0 0 340 190"
      fill="none"
      aria-hidden="true"
      className="subject-art"
    >
      <Artwork />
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
