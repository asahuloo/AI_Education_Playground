import { useEffect, useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  SlidersHorizontal,
} from 'lucide-react';
import type { Language } from '../../../types';
import EngineDiagram from './EngineDiagram';
import {
  anatomy,
  fourStrokes,
  phases,
  twoStrokes,
  type Anatomy,
  type Phase,
} from './cycleContent';
import { cycleLength, engineState, normalizeAngle, type Cycle } from './model';
import './engine.css';

export default function EngineLab({ language }: { language: Language }) {
  const en = language === 'en';
  const [cycle, setCycle] = useState<Cycle>('four');
  const [angle, setAngle] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [selected, setSelected] = useState<Anatomy>('piston');
  const s = engineState(cycle, angle);
  const phase = phases[s.event as Phase];
  const strokes = cycle === 'four' ? fourStrokes : twoStrokes;
  const length = cycleLength(cycle);

  useEffect(() => {
    if (!playing) return;
    let frame: number;
    let previous: number | undefined;
    const tick = (now: number) => {
      if (previous !== undefined) {
        const elapsed = Math.min(now - previous, 80);
        setAngle((value) =>
          normalizeAngle(value + elapsed * 0.09 * speed, cycle),
        );
      }
      previous = now;
      frame = requestAnimationFrame(tick);
    };
    const pauseWhenHidden = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener('visibilitychange', pauseWhenHidden);
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('visibilitychange', pauseWhenHidden);
    };
  }, [playing, speed, cycle]);

  const seek = (value: number) => {
    setPlaying(false);
    setAngle(value);
  };
  const switchCycle = (value: Cycle) => {
    setCycle(value);
    seek(0);
  };
  const open = (value: boolean) =>
    value ? (en ? 'Open' : '開啟') : en ? 'Closed' : '關閉';
  return (
    <section className="engine-lab" aria-labelledby="engine-lab-title">
      <header className="engine-lab-header">
        <div>
          <span className="section-eyebrow">
            <SlidersHorizontal size={16} />
            {en ? 'THE ENGINE LAB' : '引擎實驗室'}
          </span>
          <h2 id="engine-lab-title" tabIndex={-1}>
            {en
              ? 'Follow the motion. Find the difference.'
              : '跟著活塞動一動，看懂行程的不同。'}
          </h2>
          <p>
            {en
              ? 'One stroke is one trip of the piston, from top to bottom or back again. Take the cycle apart at your own pace.'
              : '一個行程，就是活塞從頂部到底部，或從底部回到頂部。照自己的步調，拆解每一次循環。'}
          </p>
        </div>
        <div
          className="engine-mode"
          role="group"
          aria-label={en ? 'Engine cycle' : '引擎循環'}
        >
          <button
            aria-pressed={cycle === 'four'}
            onClick={() => switchCycle('four')}
          >
            {en ? '4-stroke' : '四行程'}
            <small>{en ? '2 crank turns' : '曲軸轉 2 圈'}</small>
          </button>
          <button
            aria-pressed={cycle === 'two'}
            onClick={() => switchCycle('two')}
          >
            {en ? '2-stroke' : '二行程'}
            <small>{en ? '1 crank turn' : '曲軸轉 1 圈'}</small>
          </button>
        </div>
      </header>
      <div className="engine-workbench">
        <div className="engine-visual">
          <div className="engine-visual-heading">
            <span>{en ? 'GASOLINE ENGINE' : '汽油引擎'}</span>
            <span>{en ? 'Slow-motion model' : '慢動作模型'}</span>
          </div>
          <EngineDiagram
            cycle={cycle}
            angle={angle}
            language={language}
            selected={selected}
          />
          <div className="engine-legend">
            <span>
              <i style={{ background: '#85beb2' }} />
              {en ? 'Fresh mixture' : '新鮮混合氣'}
            </span>
            <span>
              <i style={{ background: '#e9924c' }} />
              {en ? 'Combustion' : '燃燒氣體'}
            </span>
            <span>
              <i style={{ background: '#aaa1b8' }} />
              {en ? 'Exhaust' : '廢氣'}
            </span>
          </div>
        </div>
        <div className="engine-explanation">
          <div className="engine-phase-heading">
            <span>
              {en
                ? `STROKE ${s.stroke + 1} OF ${strokes.length}`
                : `第 ${s.stroke + 1}／${strokes.length} 行程`}
            </span>
            <span>
              {en
                ? s.down
                  ? 'Piston moving down'
                  : 'Piston moving up'
                : s.down
                  ? '活塞向下'
                  : '活塞向上'}
            </span>
          </div>
          <h3 style={{ color: phase.color }}>{phase.title[language]}</h3>
          <p>{phase.body[language]}</p>
          <div className="engine-observe">{phase.notice[language]}</div>
          <dl className="engine-status">
            <div>
              <dt>
                {en
                  ? cycle === 'four'
                    ? 'Intake valve'
                    : 'Crankcase inlet (reed)'
                  : cycle === 'four'
                    ? '進氣閥'
                    : '曲軸箱進氣簧片閥'}
              </dt>
              <dd className={s.intake ? 'is-open' : ''}>{open(s.intake)}</dd>
            </div>
            <div>
              <dt>
                {en
                  ? cycle === 'four'
                    ? 'Exhaust valve'
                    : 'Exhaust port'
                  : cycle === 'four'
                    ? '排氣閥'
                    : '排氣口'}
              </dt>
              <dd className={s.exhaust ? 'is-open' : ''}>{open(s.exhaust)}</dd>
            </div>
            {cycle === 'two' && (
              <div>
                <dt>{en ? 'Transfer port' : '掃氣口'}</dt>
                <dd className={s.transfer ? 'is-open' : ''}>
                  {open(s.transfer)}
                </dd>
              </div>
            )}
          </dl>
          {cycle === 'two' && (
            <div className="engine-crankcase">
              <strong>
                {en ? 'Meanwhile, below the piston…' : '同時，活塞下方……'}
              </strong>
              <p>
                {s.down
                  ? en
                    ? 'The descending piston compresses fresh mixture in the crankcase, preparing it for transfer into the cylinder.'
                    : '活塞下降，把曲軸箱中的新鮮混合氣壓縮，準備送進汽缸。'
                  : en
                    ? 'The rising piston expands the crankcase volume. Once its pressure drops enough, the reed inlet admits the next fresh charge.'
                    : '活塞上升使曲軸箱容積增加；壓力降得夠低後，簧片閥打開，吸入下一份新鮮混合氣。'}
              </p>
            </div>
          )}
          <div className="engine-cycle-fact">
            <strong>{cycle === 'four' ? '720°' : '360°'}</strong>
            <span>
              {en
                ? 'per complete cycle · one power stroke per cylinder'
                : '完成一個循環・每汽缸作功一次'}
            </span>
          </div>
        </div>
      </div>
      <div className="engine-controls">
        <div className="engine-transport">
          <button
            className="engine-play"
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
            {en ? (playing ? 'Pause' : 'Play') : playing ? '暫停' : '播放'}
          </button>
          <button
            onClick={() => seek(((s.stroke + 1) % strokes.length) * 180 + 90)}
          >
            <SkipForward size={18} />
            {en ? 'Next stroke' : '下一行程'}
          </button>
          <button
            onClick={() => seek(0)}
            aria-label={en ? 'Reset cycle' : '重設循環'}
            title={en ? 'Reset cycle' : '重設循環'}
          >
            <RotateCcw size={18} />
          </button>
          <label>
            {en ? 'Speed' : '速度'}
            <select
              value={speed}
              onChange={(event) => setSpeed(Number(event.target.value))}
            >
              <option value={0.5}>0.5×</option>
              <option value={1}>1×</option>
              <option value={2}>2×</option>
            </select>
          </label>
        </div>
        <div className="engine-scrubber">
          <label htmlFor="engine-angle">
            {en ? 'Crank angle · drag to explore' : '曲軸角度・拖曳探索'}
            <output aria-live="off">
              {Math.floor(angle)}° / {length}°
            </output>
          </label>
          <input
            id="engine-angle"
            type="range"
            min="0"
            max={length - 1}
            step="1"
            value={Math.floor(angle)}
            aria-valuetext={`${Math.floor(angle)}°, ${strokes[s.stroke][language]}`}
            onChange={(event) => seek(Number(event.target.value))}
          />
        </div>
        <div
          className={`engine-strokes engine-strokes-${cycle}`}
          role="group"
          aria-label={en ? 'Jump to a stroke' : '跳至指定行程'}
        >
          {strokes.map((stroke, i) => (
            <button
              key={i}
              aria-pressed={s.stroke === i}
              onClick={() => seek(i * 180 + 90)}
            >
              <span>{i + 1}</span>
              <strong>{stroke[language]}</strong>
              <small>
                {i * 180}–{(i + 1) * 180}°
              </small>
            </button>
          ))}
        </div>
      </div>
      <div className="engine-anatomy">
        <div>
          <h3>{en ? 'Meet the moving parts' : '認識運作中的零件'}</h3>
          <p>
            {en
              ? 'Select a part to highlight it in the cutaway.'
              : '選擇零件，在剖面圖中查看標示。'}
          </p>
        </div>
        <div
          className="engine-part-buttons"
          role="group"
          aria-label={en ? 'Engine components' : '引擎零件'}
        >
          {(Object.keys(anatomy) as Anatomy[]).map((key) => (
            <button
              key={key}
              aria-pressed={selected === key}
              onClick={() => setSelected(key)}
            >
              {anatomy[key].name[language]}
            </button>
          ))}
        </div>
        <p className="engine-part-detail" aria-live="polite">
          <strong>{anatomy[selected].name[language]}: </strong>
          {anatomy[selected].body[language]}
        </p>
      </div>
      <div className="engine-compare">
        <h3>{en ? 'Same job. A different rhythm.' : '相同任務，不同節奏。'}</h3>
        <p>
          {en
            ? 'Count crankshaft turns, not just the flashes. More frequent power strokes do not automatically mean twice the power.'
            : '數一數曲軸轉幾圈，別只看火花。作功次數更密集，並不代表功率一定加倍。'}
        </p>
        <div className="engine-table-wrap">
          <table>
            <caption className="sr-only">
              {en ? 'Engine cycle comparison' : '引擎循環比較'}
            </caption>
            <thead>
              <tr>
                <th scope="col">{en ? 'Per cylinder' : '每個汽缸'}</th>
                <th scope="col">{en ? '4-stroke' : '四行程'}</th>
                <th scope="col">{en ? '2-stroke' : '二行程'}</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">{en ? 'One complete cycle' : '完整循環'}</th>
                <td>{en ? '4 strokes · 2 turns' : '4 行程・2 圈'}</td>
                <td>{en ? '2 strokes · 1 turn' : '2 行程・1 圈'}</td>
              </tr>
              <tr>
                <th scope="row">
                  {en ? 'One power stroke every' : '每次作功相隔'}
                </th>
                <td>720°</td>
                <td>360°</td>
              </tr>
              <tr>
                <th scope="row">
                  {en ? 'Gas exchange in this model' : '本模型換氣方式'}
                </th>
                <td>
                  {en
                    ? 'Head valves; separate intake and exhaust strokes'
                    : '頂部氣閥；獨立進氣與排氣行程'}
                </td>
                <td>
                  {en
                    ? 'Piston-controlled ports; overlapping transfer and exhaust'
                    : '活塞控制氣口；掃氣與排氣重疊'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="engine-teacher-prompt">
          <strong>
            {en ? 'Try this with your class' : '和全班一起試試看'}
          </strong>
          <p>
            {en
              ? 'Pause the two-stroke model at 180°. Which ports are open together? Then switch to four-stroke: which two extra strokes handle gas exchange?'
              : '把二行程模型停在 180°：哪些氣口同時打開？再切到四行程：哪兩個額外行程負責換氣？'}
          </p>
        </div>
        <p className="engine-model-note">
          {en
            ? 'Simplified spark-ignition teaching models. The two-stroke uses crankcase scavenging and a reed inlet; other designs differ. Valve timing, ignition and gas flow are idealized, and the speed control is for demonstration, not engine RPM. Most modern gasoline cars use four-stroke engines.'
            : '簡化的火花點火教學模型。二行程採曲軸箱掃氣與簧片進氣閥；其他設計可能不同。氣閥正時、點火及氣流皆為簡化示意，速度控制為展示速度，並非實際引擎轉速。多數現代汽油車採用四行程引擎。'}
        </p>
        <p className="engine-sources">
          {en ? 'Read more:' : '延伸閱讀：'}{' '}
          <a
            href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/intake-stroke/"
            target="_blank"
            rel="noreferrer"
          >
            NASA · {en ? 'Four-stroke cycle' : '四行程循環'}
          </a>
          <span> / </span>
          <a
            href="https://global.yamaha-motor.com/design_technology/technology/power_source/001/"
            target="_blank"
            rel="noreferrer"
          >
            Yamaha · {en ? 'Two-stroke engines' : '二行程引擎'}
          </a>
        </p>
      </div>
    </section>
  );
}
