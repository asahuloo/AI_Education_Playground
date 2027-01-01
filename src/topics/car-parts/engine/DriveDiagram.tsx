import { gearRatios } from './drivetrain';
import type { DriveAngles, DriveSettings, DriveState } from './drivetrain';
import type { DriveStage } from './drivetrainContent';

function Rotor({
  x = 80,
  y = 70,
  r = 30,
  angle,
  color = '#698873',
  teeth = false,
}: {
  x?: number;
  y?: number;
  r?: number;
  angle: number;
  color?: string;
  teeth?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <circle
        r={r}
        fill={color}
        fillOpacity=".2"
        stroke={color}
        strokeWidth={teeth ? 7 : 5}
        strokeDasharray={teeth ? '5 4' : undefined}
      />
      {[0, 60, 120].map((rotation) => (
        <path
          key={rotation}
          d={`M0 ${-r + 7}V${r - 7}`}
          transform={`rotate(${rotation})`}
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
        />
      ))}
      <circle
        cy={-r + 4}
        r="4"
        fill="#f8cc77"
        stroke="#6a533b"
        strokeWidth="1.5"
      />
      <circle r="6" fill="#fff8e5" stroke={color} strokeWidth="3" />
    </g>
  );
}

export default function DriveDiagram({
  stage,
  angles: a,
  settings,
  state,
}: {
  stage: DriveStage;
  angles: DriveAngles;
  settings: DriveSettings;
  state: DriveState;
}) {
  const manual = settings.mode === 'manual';
  const theta = (a.engine * Math.PI) / 180;
  const pinX = 80 + 20 * Math.sin(theta);
  const pinY = 105 - 20 * Math.cos(theta);
  const piston = pinY - Math.sqrt(58 ** 2 - (pinX - 80) ** 2);
  const power = a.engine >= 360 && a.engine < 540;
  const ratio = settings.gear ? 44 / (1 + gearRatios[settings.gear]) : 22;
  return (
    <svg
      viewBox="0 0 160 145"
      className="drive-part-diagram"
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {stage === 'crank' && (
        <>
          <path
            d="M51 65V12h58v53"
            fill="#e5e8d8"
            stroke="#526c58"
            strokeWidth="3"
          />
          <rect
            x="56"
            y="17"
            width="48"
            height={Math.max(1, piston - 25)}
            fill={power ? '#e8a15f' : '#96c2b2'}
          />
          <Rotor y={105} r={24} angle={a.engine} />
          <path
            d={`M80 ${piston}L${pinX} ${pinY}`}
            stroke="#61795c"
            strokeWidth="7"
          />
          <rect
            x="56"
            y={piston - 9}
            width="48"
            height="15"
            rx="3"
            fill="#c7d1b5"
            stroke="#526c58"
            strokeWidth="3"
          />
          <circle
            cx={pinX}
            cy={pinY}
            r="4"
            fill="#f6dfad"
            stroke="#526c58"
            strokeWidth="2"
          />
          {power && <path d="m82 18-9 10h8l-2 8 10-12h-8l4-6" fill="#c67434" />}
        </>
      )}
      {stage === 'flywheel' && (
        <>
          <path d="M8 70H152" stroke="#a5b399" strokeWidth="7" />
          <Rotor
            r={manual ? 44 : 39}
            angle={a.engine}
            color="#a47d3d"
            teeth={manual}
          />
          {!manual && (
            <g transform={`rotate(${a.engine} 80 70)`}>
              {[0, 120, 240].map((angle) => (
                <circle
                  key={angle}
                  cx="80"
                  cy="47"
                  r="7"
                  transform={`rotate(${angle} 80 70)`}
                  fill="#fff9e9"
                  stroke="#a47d3d"
                  strokeWidth="2"
                />
              ))}
            </g>
          )}
        </>
      )}
      {stage === 'coupler' && (
        <>
          <path d="M8 70H35m90 0h27" stroke="#a5b399" strokeWidth="7" />
          {!manual && (
            <rect
              x="20"
              y="23"
              width="120"
              height="94"
              rx="30"
              fill="#e0ede5"
              stroke="#6f9883"
              strokeWidth="2"
            />
          )}
          <Rotor
            x={manual && !settings.engaged ? 43 : 50}
            r={26}
            angle={a.engine}
            color="#a47d3d"
          />
          <Rotor
            x={manual && !settings.engaged ? 117 : 110}
            r={26}
            angle={a.input}
            color="#527c72"
          />
          {manual ? (
            <path
              d={settings.engaged ? 'M75 70h10' : 'M70 61l7 18m6-18 7 18'}
              stroke={settings.engaged ? '#527c72' : '#b16645'}
              strokeWidth="5"
            />
          ) : settings.converter === 'locked' ? (
            <path d="M75 70h10m-5-8v16" stroke="#527c72" strokeWidth="5" />
          ) : (
            <>
              <path
                d="M45 37Q80 16 115 37M115 104Q80 125 45 104"
                stroke="#458f8b"
                strokeWidth="4"
                strokeDasharray="4 7"
                strokeDashoffset={-a.engine / 8}
              />
              <path d="m77 65 6 5-6 5" stroke="#458f8b" strokeWidth="3" />
            </>
          )}
        </>
      )}
      {stage === 'gearbox' && (
        <>
          <rect
            x="5"
            y="14"
            width="150"
            height="112"
            rx="18"
            fill="#e9e5ce"
            stroke="#9a956d"
            strokeWidth="2"
          />
          <Rotor
            x={80 - ratio - (settings.gear ? 0 : 9)}
            r={ratio}
            angle={a.input}
            color="#a17d3e"
            teeth
          />
          <Rotor
            x={80 + (44 - ratio) + (settings.gear ? 0 : 9)}
            r={44 - ratio}
            angle={-a.output}
            color="#658475"
            teeth
          />
          {!settings.gear && (
            <path
              d="M79 24v92"
              stroke="#b16b46"
              strokeWidth="3"
              strokeDasharray="4 6"
            />
          )}
        </>
      )}
      {stage === 'differential' && (
        <>
          <path d="M80 9v32M8 70h39m66 0h39" stroke="#9caa92" strokeWidth="7" />
          <Rotor r={35} angle={a.carrier} color="#8a799c" teeth />
          <rect
            x="51"
            y="51"
            width="58"
            height="38"
            rx="9"
            fill="#ece8e8"
            stroke="#8a799c"
            strokeWidth="2"
          />
          <Rotor x={63} r={11} angle={a.left} color="#458b8a" />
          <Rotor x={97} r={11} angle={a.right} color="#bb7247" />
          <path
            d="m76 49 4-5 4 5m-8 42 4 5 4-5"
            stroke="#8a799c"
            strokeWidth="3"
          />
        </>
      )}
      {stage === 'wheels' && (
        <>
          <path d="M12 115h136M42 74h76" stroke="#a5b399" strokeWidth="5" />
          <circle cx="42" cy="74" r="29" fill="#435448" />
          <circle cx="118" cy="74" r="29" fill="#435448" />
          <Rotor x={42} y={74} r={21} angle={a.left} color="#64adab" />
          <Rotor x={118} y={74} r={21} angle={a.right} color="#e1a16d" />
          <text x="42" y="27" fill="#347575" textAnchor="middle" fontSize="14">
            L
          </text>
          <text x="118" y="27" fill="#a45b30" textAnchor="middle" fontSize="14">
            R
          </text>
        </>
      )}
      {stage !== 'crank' && stage !== 'flywheel' && !state.driven && (
        <path
          d="M19 133H141"
          stroke="#b3b6a7"
          strokeWidth="3"
          strokeDasharray="3 6"
        />
      )}
    </svg>
  );
}
