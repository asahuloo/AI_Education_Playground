import { useState } from 'react';
import Slider from '../../components/Slider';

const cities = [
  { name: ['臺北', 'Taipei'], lat: 25, lon: 121 },
  { name: ['倫敦', 'London'], lat: 51, lon: 0 },
  { name: ['雪梨', 'Sydney'], lat: -34, lon: 151 },
  { name: ['紐約', 'New York'], lat: 41, lon: -74 },
];
export default function Geography({ en }: { en: boolean }) {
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
