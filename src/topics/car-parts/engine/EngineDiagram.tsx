import { useId } from 'react';
import type { Language } from '../../../types';
import { engineState, type Cycle } from './model';
import type { Anatomy } from './cycleContent';

export default function EngineDiagram({
  cycle,
  angle,
  language,
  selected,
}: {
  cycle: Cycle;
  angle: number;
  language: Language;
  selected: Anatomy;
}) {
  const id = useId();
  const s = engineState(cycle, angle);
  const two = cycle === 'two';
  const en = language === 'en';
  const gasColor = s.power
    ? '#e9924c'
    : s.exhaust && !s.transfer
      ? '#aaa1b8'
      : '#85beb2';
  const highlight = (part: Anatomy) =>
    selected === part ? '#b96c32' : '#40594c';
  const flow = (d: string, color: string) => (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth="5"
      strokeDasharray="5 9"
      strokeDashoffset={-angle / 4}
      markerEnd={`url(#${id}-arrow)`}
    />
  );
  return (
    <svg
      className="engine-cutaway"
      viewBox="140 0 320 445"
      role="img"
      aria-labelledby={`${id}-title ${id}-desc`}
    >
      <title id={`${id}-title`}>
        {en
          ? `${two ? 'Two' : 'Four'}-stroke engine cutaway`
          : `${two ? '二' : '四'}行程引擎剖面`}
      </title>
      <desc id={`${id}-desc`}>
        {en
          ? `Piston ${s.down ? 'moving down' : 'moving up'}. Crank angle ${Math.round(s.degrees)} degrees. Dotted paths show gas flow.`
          : `活塞${s.down ? '向下' : '向上'}，曲軸角度 ${Math.round(s.degrees)} 度，虛線表示氣流方向。`}
      </desc>
      <defs>
        <clipPath id={`${id}-gas`}>
          <rect x="230" y="65" width="140" height={s.pistonY - 65} />
        </clipPath>
        <marker
          id={`${id}-arrow`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="3"
          markerHeight="3"
          orient="auto-start-reverse"
        >
          <path d="M0 0 10 5 0 10Z" fill="context-stroke" />
        </marker>
      </defs>
      <ellipse
        cx="300"
        cy="424"
        rx="100"
        ry="10"
        fill="#344a3b"
        opacity=".08"
      />
      <path
        d="M218 55H382V256Q420 285 406 360Q396 414 300 419Q204 414 194 360Q180 285 218 256Z"
        fill="#d8dece"
        stroke="#40594c"
        strokeWidth="3"
      />
      <path
        d="M230 66H370V260Q397 286 392 350Q387 400 300 403Q213 400 208 350Q203 286 230 260Z"
        fill={two ? '#e0ede1' : '#f4f0df'}
        stroke="#829581"
        strokeWidth="2"
      />
      <rect
        x="230"
        y="65"
        width="140"
        height={s.pistonY - 65}
        fill={gasColor}
        opacity={
          s.event === 'compression' ? 0.35 + (185 - s.pistonY) / 180 : 0.5
        }
      />
      <g clipPath={`url(#${id}-gas)`} fill={gasColor}>
        {Array.from({ length: 28 }, (_, i) => (
          <circle
            key={i}
            cx={240 + (i % 7) * 20}
            cy={70 + (Math.floor(i / 7) * (s.pistonY - 72)) / 4}
            r="3"
          />
        ))}
      </g>
      <path
        d="M211 82h-9m9 18h-9m9 18h-9m188-36h9m-9 18h9m-9 18h9"
        stroke="#829581"
        strokeWidth="5"
      />
      {two ? (
        <>
          <path
            d="M230 183H183V304H220"
            fill="none"
            stroke="#40594c"
            strokeWidth="26"
            strokeLinejoin="round"
          />
          <path
            d="M230 183H183V304H220"
            fill="none"
            stroke="#bdd6c4"
            strokeWidth="20"
            strokeLinejoin="round"
          />
          <path d="M370 171H437" stroke="#40594c" strokeWidth="26" />
          <path d="M370 171H437" stroke="#d9d0dd" strokeWidth="20" />
          <path d="M150 350H208" stroke="#40594c" strokeWidth="24" />
          <path d="M150 350H208" stroke="#bdd6c4" strokeWidth="18" />
          <path
            d={s.intake ? 'M204 339l12 22' : 'M204 339v22'}
            stroke="#3c8585"
            strokeWidth="4"
          />
          {s.transfer &&
            flow('M218 304H183V183H248Q270 178 278 122', '#348679')}
          {s.exhaust && flow('M352 170H434', '#7e708b')}
          {s.intake && flow('M150 350H242', '#348679')}
        </>
      ) : (
        <>
          <path
            d="M160 40H252V66m96 0V40h92"
            fill="none"
            stroke="#40594c"
            strokeWidth="24"
            strokeLinejoin="round"
          />
          <path
            d="M160 40H252V66"
            fill="none"
            stroke="#bdd6c4"
            strokeWidth="18"
            strokeLinejoin="round"
          />
          <path
            d="M348 66V40h92"
            fill="none"
            stroke="#d9d0dd"
            strokeWidth="18"
            strokeLinejoin="round"
          />
          <g
            stroke="#348679"
            strokeWidth="5"
            transform={`translate(0 ${s.intake ? 12 : 0})`}
          >
            <path d="M252 18v48m-17 0h34" />
          </g>
          <g
            stroke="#7e708b"
            strokeWidth="5"
            transform={`translate(0 ${s.exhaust ? 12 : 0})`}
          >
            <path d="M348 18v48m-17 0h34" />
          </g>
          {s.intake && flow('M160 40H223Q242 40 242 58V100', '#348679')}
          {s.exhaust && flow('M358 104V58Q358 40 380 40H438', '#7e708b')}
        </>
      )}
      <g stroke={highlight('plug')} strokeWidth="3">
        <rect x="292" y="27" width="16" height="28" rx="4" fill="#fff9e8" />
        <path d="M291 45h18m-18 6h18m-9 4v12m0 3h9v-8" fill="none" />
      </g>
      {s.spark && (
        <path
          d="m298 70-9 12h12l-5 13 19-18h-12l5-7"
          fill="#e9a52f"
          stroke="#a95a27"
          strokeWidth="1.5"
        />
      )}
      <circle
        cx="300"
        cy="350"
        r="59"
        fill="#d5d6bd"
        stroke={highlight('crank')}
        strokeWidth="3"
      />
      <path
        d={`M300 350L${s.pinX} ${s.pinY}`}
        stroke={highlight('crank')}
        strokeWidth="20"
        strokeLinecap="round"
      />
      <path
        d={`M300 ${s.pistonY + 33}L${s.pinX} ${s.pinY}`}
        stroke={highlight('rod')}
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d={`M300 ${s.pistonY + 33}L${s.pinX} ${s.pinY}`}
        stroke="#c3ceb8"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <circle
        cx={s.pinX}
        cy={s.pinY}
        r="7"
        fill="#f5efd9"
        stroke="#40594c"
        strokeWidth="3"
      />
      <circle cx="300" cy="350" r="9" fill="#40594c" />
      <g
        transform={`translate(0 ${s.pistonY})`}
        stroke={highlight('piston')}
        strokeWidth="3"
      >
        <path
          d={`M232 0H368V${two ? 100 : 52}H347V31H253V${two ? 100 : 52}H232Z`}
          fill="#dce1cf"
        />
        <rect x="232" y="0" width="136" height="25" rx="3" fill="#c0ccb3" />
        <path d="M233 8h134m-134 8h134" strokeWidth="2" />
        <circle cx="300" cy="33" r="7" fill="#f5efd9" />
      </g>
      <g fill="#526650" fontSize="13" textAnchor="middle">
        {two ? (
          <>
            <text x="411" y="146">
              {en ? 'Exhaust' : '排氣'}
            </text>
            <text x="166" y="330">
              {en ? 'Inlet' : '進氣'}
            </text>
            <text x="160" y="240" transform="rotate(-90 160 240)">
              {en ? 'Transfer' : '掃氣'}
            </text>
          </>
        ) : (
          <>
            <text x="195" y="20">
              {en ? 'Intake' : '進氣'}
            </text>
            <text x="411" y="20">
              {en ? 'Exhaust' : '排氣'}
            </text>
          </>
        )}
      </g>
      <path
        d={s.down ? 'M415 210v45m-7-8 7 8 7-8' : 'M415 255v-45m-7 8 7-8 7 8'}
        stroke="#a96a3c"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <text x="300" y="440" textAnchor="middle" fill="#526650" fontSize="13">
        {en ? 'ONE CYLINDER · CUTAWAY' : '單汽缸・剖面示意'}
      </text>
    </svg>
  );
}
