import { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import Slider from '../../components/Slider';
import { projectile } from './learning';

export default function Physics({ en }: { en: boolean }) {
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
