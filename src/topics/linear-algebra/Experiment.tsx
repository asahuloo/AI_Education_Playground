import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import Slider from '../../components/Slider';
import { transform, determinant } from './learning';

export default function Algebra({ en }: { en: boolean }) {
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
