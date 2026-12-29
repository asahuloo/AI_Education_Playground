import { useEffect, useState } from 'react';
import { Play, RotateCcw } from 'lucide-react';
import type { Language, SubjectId } from '../content';
import { determinant, projectile, transform } from '../lib/learning';

function Slider({
  label,
  value,
  onChange,
  min,
  max,
  step = 1,
  unit = '',
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  unit?: string;
}) {
  return (
    <label className="slider-label">
      <span>
        {label}
        <strong>
          {value}
          {unit}
        </strong>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
}

function Physics({ en }: { en: boolean }) {
  const [angle, setAngle] = useState(45);
  const [speed, setSpeed] = useState(20);
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const motion = projectile(speed, angle);
  useEffect(() => {
    if (!running) return;
    let frame: number;
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = (now - start) / 1000;
      setTime(Math.min(elapsed, motion.duration));
      if (elapsed < motion.duration) frame = requestAnimationFrame(animate);
      else setRunning(false);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [running, motion.duration]);
  const update = (setter: (value: number) => void) => (value: number) => {
    setRunning(false);
    setTime(0);
    setter(value);
  };
  const point = motion.point(time);
  const path = Array.from({ length: 81 }, (_, i) => {
    const p = motion.point((motion.duration * i) / 80);
    return `${40 + p.x * 5},${290 - p.y * 5}`;
  }).join(' ');
  return (
    <div className="experiment-layout">
      <div className="experiment-canvas">
        <svg
          viewBox="0 0 560 330"
          role="img"
          aria-label={
            en
              ? 'Projectile trajectory, horizontal distance and height in meters'
              : '拋物線軌跡，水平距離與高度單位為公尺'
          }
        >
          {[0, 10, 20, 30, 40].map((y) => (
            <g key={y}>
              <path d={`M40 ${290 - y * 5}H530`} stroke="#d9dfd1" />
              <text x="12" y={295 - y * 5} fontSize="12" fill="#66715f">
                {y}
              </text>
            </g>
          ))}
          {[0, 20, 40, 60, 80].map((x) => (
            <text key={x} x={35 + x * 5} y="313" fontSize="12" fill="#66715f">
              {x} m
            </text>
          ))}
          <path d="M40 35v255h490" stroke="#6b7d65" strokeWidth="2" />
          <polyline
            points={path}
            fill="none"
            stroke="#8c9f78"
            strokeWidth="3"
            strokeDasharray="6 7"
          />
          <circle
            cx={40 + point.x * 5}
            cy={290 - point.y * 5}
            r="10"
            fill="#e5a14f"
            stroke="#344b40"
            strokeWidth="2.5"
          />
        </svg>
        <div className="metrics">
          <span>
            {en ? 'Range' : '水平射程'}
            <strong>{motion.range.toFixed(1)} m</strong>
          </span>
          <span>
            {en ? 'Peak height' : '最大高度'}
            <strong>{motion.height.toFixed(1)} m</strong>
          </span>
          <span>
            {en ? 'Flight time' : '飛行時間'}
            <strong>{motion.duration.toFixed(2)} s</strong>
          </span>
        </div>
      </div>
      <div className="experiment-controls">
        <Slider
          label={en ? 'Launch angle' : '發射角度'}
          value={angle}
          onChange={update(setAngle)}
          min={5}
          max={85}
          unit="°"
        />
        <Slider
          label={en ? 'Initial speed' : '初始速度'}
          value={speed}
          onChange={update(setSpeed)}
          min={5}
          max={30}
          unit=" m/s"
        />
        <button
          className="button primary"
          disabled={running}
          onClick={() => {
            setTime(0);
            setRunning(true);
          }}
        >
          <Play size={17} />
          {running
            ? en
              ? 'In flight…'
              : '飛行中…'
            : en
              ? 'Launch the ball'
              : '發射小球'}
        </button>
        <p className="model-note">
          {en
            ? 'Ideal model: flat ground, no air resistance; g = 9.81 m/s².'
            : '理想模型：平坦地面、不計空氣阻力；g = 9.81 m/s²。'}
        </p>
      </div>
    </div>
  );
}

function Algebra({ en }: { en: boolean }) {
  const [matrix, setMatrix] = useState([1, 0, 0, 1]);
  const screen = (x: number, y: number) => `${260 + x * 42},${175 - y * 42}`;
  const shape = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ]
    .map(([x, y]) => {
      const p = transform(matrix, x, y);
      return screen(p.x, p.y);
    })
    .join(' ');
  const vector = transform(matrix, 1, 1);
  return (
    <div className="experiment-layout">
      <div className="experiment-canvas">
        <svg
          viewBox="0 0 520 350"
          role="img"
          aria-label={
            en
              ? 'Original unit square, transformed square and vector'
              : '原始單位正方形、變換後的正方形與向量'
          }
        >
          {Array.from({ length: 13 }, (_, i) => i - 6).map((i) => (
            <g
              key={i}
              stroke={i === 0 ? '#727180' : '#dedce5'}
              strokeWidth={i === 0 ? 2 : 1}
            >
              <path d={`M${260 + i * 42} 0v350`} />
              <path d={`M0 ${175 + i * 42}h520`} />
            </g>
          ))}
          <polygon
            points="260,175 302,175 302,133 260,133"
            fill="none"
            stroke="#86808e"
            strokeWidth="2"
            strokeDasharray="4 4"
          />
          <polygon
            points={shape}
            fill="#b4a1d4"
            fillOpacity=".5"
            stroke="#7a609e"
            strokeWidth="2.5"
          />
          <path
            d={`M260 175L${260 + vector.x * 42} ${175 - vector.y * 42}`}
            stroke="#604b83"
            strokeWidth="3"
          />
          <circle
            cx={260 + vector.x * 42}
            cy={175 - vector.y * 42}
            r="5"
            fill="#604b83"
          />
          <text x="498" y="167" fill="#565363">
            x
          </text>
          <text x="270" y="18" fill="#565363">
            y
          </text>
        </svg>
        <div className="metrics">
          <span>
            {en ? 'Determinant' : '行列式'}
            <strong>{determinant(matrix).toFixed(2)}</strong>
          </span>
          <span>
            {en ? 'Transformed (1, 1)' : '變換後的 (1, 1)'}
            <strong>
              ({vector.x.toFixed(1)}, {vector.y.toFixed(1)})
            </strong>
          </span>
        </div>
      </div>
      <div className="experiment-controls">
        <div className="matrix-preview">
          A ={' '}
          <span>
            {' '}
            {matrix[0]}　{matrix[1]}
            <br /> {matrix[2]}　{matrix[3]}
          </span>
        </div>
        {matrix.map((value, index) => (
          <Slider
            key={index}
            label={['a', 'b', 'c', 'd'][index]}
            min={-2}
            max={2}
            step={0.1}
            value={value}
            onChange={(v) =>
              setMatrix((m) => m.map((n, i) => (i === index ? v : n)))
            }
          />
        ))}
        <button
          className="button secondary"
          onClick={() => setMatrix([1, 0, 0, 1])}
        >
          <RotateCcw size={16} />
          {en ? 'Reset matrix' : '重設矩陣'}
        </button>
        <p className="model-note">
          {en
            ? 'Dashed outline: original unit square. Purple: transformed square. A negative determinant flips orientation.'
            : '虛線是原始單位正方形；紫色為變換結果。行列式為負時，方向會翻轉。'}
        </p>
      </div>
    </div>
  );
}

const cities = [
  { name: ['臺北', 'Taipei'], lat: 25, lon: 121 },
  { name: ['倫敦', 'London'], lat: 51, lon: 0 },
  { name: ['雪梨', 'Sydney'], lat: -34, lon: 151 },
  { name: ['紐約', 'New York'], lat: 41, lon: -74 },
];
function Geography({ en }: { en: boolean }) {
  const [lat, setLat] = useState(25);
  const [lon, setLon] = useState(121);
  const x = 30 + ((lon + 180) / 360) * 480;
  const y = 30 + ((90 - lat) / 180) * 240;
  const hemisphere =
    lat === 0
      ? en
        ? 'Equator'
        : '赤道'
      : lat > 0
        ? en
          ? 'Northern hemisphere'
          : '北半球'
        : en
          ? 'Southern hemisphere'
          : '南半球';
  const longitude =
    lon === 0
      ? en
        ? 'Prime meridian'
        : '本初子午線'
      : Math.abs(lon) === 180
        ? en
          ? '180° meridian'
          : '180° 經線'
        : lon > 0
          ? en
            ? 'Eastern hemisphere'
            : '東半球'
          : en
            ? 'Western hemisphere'
            : '西半球';
  return (
    <div className="experiment-layout">
      <div className="experiment-canvas">
        <svg
          viewBox="0 0 540 310"
          role="img"
          aria-label={
            en
              ? `Coordinate grid, latitude ${lat}, longitude ${lon}`
              : `經緯網格：緯度 ${lat}，經度 ${lon}`
          }
        >
          <rect x="30" y="30" width="480" height="240" fill="#d4e4df" rx="4" />
          {[-180, -120, -60, 0, 60, 120, 180].map((l) => (
            <g key={l}>
              <path
                d={`M${30 + ((l + 180) / 360) * 480} 30v240`}
                stroke={l === 0 ? '#72988e' : '#aec8be'}
                strokeDasharray={l === 0 ? '5 5' : undefined}
              />
              <text
                x={30 + ((l + 180) / 360) * 480}
                y="290"
                textAnchor="middle"
                fill="#597268"
                fontSize="12"
              >
                {l}°
              </text>
            </g>
          ))}
          {[-90, -60, -30, 0, 30, 60, 90].map((l) => (
            <g key={l}>
              <path
                d={`M30 ${30 + ((90 - l) / 180) * 240}h480`}
                stroke={l === 0 ? '#72988e' : '#aec8be'}
                strokeDasharray={l === 0 ? '5 5' : undefined}
              />
              <text
                x="25"
                y={34 + ((90 - l) / 180) * 240}
                textAnchor="end"
                fill="#597268"
                fontSize="11"
              >
                {l}°
              </text>
            </g>
          ))}
          {cities.map((city) => (
            <circle
              key={city.lon}
              cx={30 + ((city.lon + 180) / 360) * 480}
              cy={30 + ((90 - city.lat) / 180) * 240}
              r="4"
              fill="#6c9583"
            />
          ))}
          <path
            d={`M${x} 30V270M30 ${y}H510`}
            stroke="#b36844"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <circle
            cx={x}
            cy={y}
            r="8"
            fill="#edaa72"
            stroke="#624a37"
            strokeWidth="2"
          />
        </svg>
        <div className="metrics">
          <span>
            {en ? 'Latitude' : '緯度'}
            <strong>
              {Math.abs(lat)}° {lat === 0 ? '' : lat > 0 ? 'N' : 'S'}
            </strong>
          </span>
          <span>
            {en ? 'Longitude' : '經度'}
            <strong>
              {Math.abs(lon)}° {lon === 0 ? '' : lon > 0 ? 'E' : 'W'}
            </strong>
          </span>
        </div>
      </div>
      <div className="experiment-controls">
        <Slider
          label={en ? 'Latitude' : '緯度'}
          value={lat}
          onChange={setLat}
          min={-90}
          max={90}
          unit="°"
        />
        <Slider
          label={en ? 'Longitude' : '經度'}
          value={lon}
          onChange={setLon}
          min={-180}
          max={180}
          unit="°"
        />
        <div className="hemisphere">
          {hemisphere}
          <br />
          {longitude}
        </div>
        <span className="control-caption">
          {en ? 'Visit a city' : '前往一座城市'}
        </span>
        <div className="city-buttons">
          {cities.map((city) => (
            <button
              key={city.lon}
              onClick={() => {
                setLat(city.lat);
                setLon(city.lon);
              }}
              aria-pressed={lat === city.lat && lon === city.lon}
            >
              {city.name[en ? 1 : 0]}
            </button>
          ))}
        </div>
        <p className="model-note">
          {en
            ? 'Schematic coordinate grid; city locations rounded to whole degrees. This flat projection distorts distances near the poles.'
            : '經緯度示意網格；城市座標取整數。此平面投影在高緯度地區會有距離變形。'}
        </p>
      </div>
    </div>
  );
}

export default function Experiment({
  subject,
  language,
}: {
  subject: SubjectId;
  language: Language;
}) {
  const en = language === 'en';
  return subject === 'physics' ? (
    <Physics en={en} />
  ) : subject === 'linear-algebra' ? (
    <Algebra en={en} />
  ) : (
    <Geography en={en} />
  );
}
