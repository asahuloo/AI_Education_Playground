import { useEffect, useMemo, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Route,
  Lightbulb,
  ExternalLink,
} from 'lucide-react';
import type { Language } from '../../../types';
import DriveDiagram from './DriveDiagram';
import {
  advanceDrive,
  driveState,
  finalDrive,
  gearRatios,
  initialAngles,
  initialDrive,
  type ConverterState,
  type DriveMode,
  type Gear,
} from './drivetrain';
import {
  drivePrompts,
  driveStages,
  stageContent,
  type DriveStage,
} from './drivetrainContent';
import './drivetrain.css';

export default function DrivetrainLab({ language }: { language: Language }) {
  const en = language === 'en';
  const [settings, setSettings] = useState(initialDrive);
  const [angles, setAngles] = useState(initialAngles);
  const [playing, setPlaying] = useState(false);
  const [stage, setStage] = useState<DriveStage>('crank');
  const state = useMemo(() => driveState(settings), [settings]);
  const content = stageContent(settings.mode);
  const selected = content[stage];
  const rpm = (value: number) => Math.round(value).toLocaleString(language);

  useEffect(() => {
    if (!playing) return;
    let frame: number;
    let previous: number | undefined;
    const tick = (now: number) => {
      if (previous !== undefined) {
        const seconds = Math.min(now - previous, 80) / 1000;
        setAngles((value) => advanceDrive(value, state, seconds));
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
  }, [playing, state]);

  function switchMode(mode: DriveMode) {
    setSettings((value) => ({
      ...value,
      mode,
      engaged: true,
      converter: 'fluid',
    }));
  }
  function changeGear(gear: Gear) {
    setSettings((value) => ({
      ...value,
      gear,
      converter:
        gear === 0 && value.converter === 'held' ? 'fluid' : value.converter,
    }));
  }
  function reset() {
    setPlaying(false);
    setSettings(initialDrive);
    setAngles(initialAngles);
    setStage('crank');
  }
  const metrics: Record<DriveStage, string> = {
    crank: `${rpm(state.engine)} RPM`,
    flywheel: `${rpm(state.engine)} RPM`,
    coupler: `${rpm(state.engine)} / ${rpm(state.input)} RPM`,
    gearbox: `${rpm(state.input)} / ${rpm(state.output)} RPM`,
    differential: `${rpm(state.carrier)} RPM`,
    wheels: `L ${rpm(state.left)} · R ${rpm(state.right)}`,
  };
  const status = !state.driven
    ? en
      ? 'Engine drive interrupted'
      : '引擎傳動已切斷'
    : settings.mode === 'automatic' && settings.converter === 'held'
      ? en
        ? 'Torque transmitted · wheels held still'
        : '仍有扭力傳遞・車輪保持靜止'
      : en
        ? 'Engine connected to the wheels'
        : '引擎已連接至車輪';

  return (
    <section className="drivetrain-lab" aria-labelledby="drivetrain-title">
      <header className="drive-header">
        <div>
          <span className="section-eyebrow">
            <Route size={17} />
            {en ? 'FOLLOW THE POWER' : '跟著動力走'}
          </span>
          <h2 id="drivetrain-title" tabIndex={-1}>
            {en
              ? 'From a power stroke to a turning wheel.'
              : '從一次作功，到車輪轉動。'}
          </h2>
          <p>
            {en
              ? 'Two strokes or four, the piston is only the beginning. Follow the rotating parts, change a gear, and see how engine motion reaches the road.'
              : '無論二行程或四行程，活塞都只是起點。跟著旋轉中的零件、換個檔位，看看動力如何一路傳到路面。'}
          </p>
        </div>
        <div
          className="drive-mode"
          role="group"
          aria-label={en ? 'Drivetrain type' : '傳動類型'}
        >
          <button
            aria-pressed={settings.mode === 'manual'}
            onClick={() => switchMode('manual')}
          >
            {en ? 'Manual' : '手排'}
            <small>{en ? 'Flywheel + clutch' : '飛輪＋離合器'}</small>
          </button>
          <button
            aria-pressed={settings.mode === 'automatic'}
            onClick={() => switchMode('automatic')}
          >
            {en ? 'Automatic' : '自排'}
            <small>{en ? 'Flexplate + converter' : '柔性傳動盤＋轉換器'}</small>
          </button>
        </div>
      </header>
      <div className="drive-toolbar">
        <div className="drive-playback">
          <button
            className="drive-play"
            onClick={() => setPlaying((value) => !value)}
          >
            {playing ? <Pause size={17} /> : <Play size={17} />}
            {en
              ? playing
                ? 'Pause drivetrain'
                : 'Play drivetrain'
              : playing
                ? '暫停傳動'
                : '播放傳動'}
          </button>
          <button
            onClick={() => {
              setPlaying(false);
              setAngles((value) =>
                advanceDrive(value, state, 900 / settings.rpm),
              );
            }}
          >
            <SkipForward size={17} />
            {en ? 'Crank +90°' : '曲軸轉 90°'}
          </button>
          <button
            onClick={reset}
            aria-label={en ? 'Reset drivetrain' : '重設傳動模型'}
            title={en ? 'Reset drivetrain' : '重設傳動模型'}
          >
            <RotateCcw size={17} />
          </button>
        </div>
        <span>
          {en
            ? 'Animation slowed 60× · click any part to learn'
            : '動畫放慢 60 倍・點選零件看解說'}
        </span>
      </div>
      <div className="drive-bench">
        <ol
          className="drive-chain"
          aria-label={
            en ? 'Engine to wheel power path' : '引擎到車輪的動力路徑'
          }
        >
          {driveStages.map((id, index) => (
            <li
              key={id}
              className={
                (index === 2 && !state.coupled) ||
                (index === 3 && settings.gear === 0)
                  ? 'drive-break'
                  : index < 2 || (index === 2 ? state.coupled : state.driven)
                    ? 'drive-connected'
                    : ''
              }
            >
              <button
                className={`drive-stage ${stage === id ? 'is-selected' : ''}`}
                aria-pressed={stage === id}
                aria-label={`${index + 1}. ${content[id].name[language]}`}
                onClick={() => setStage(id)}
              >
                <span className="drive-stage-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <DriveDiagram
                  stage={id}
                  angles={angles}
                  settings={settings}
                  state={state}
                />
                <strong>{content[id].name[language]}</strong>
                <span className="drive-stage-purpose">
                  {content[id].short[language]}
                </span>
                <span className="drive-stage-rpm">{metrics[id]}</span>
              </button>
            </li>
          ))}
        </ol>
        <div className="drive-path-status">
          <span
            className={
              state.driven
                ? 'drive-status-connected'
                : 'drive-status-disconnected'
            }
          >
            {status}
          </span>
          <span>
            {en
              ? 'RPM = turns per minute · paired readings show input / output'
              : 'RPM＝每分鐘轉數・成對讀值為輸入／輸出'}
          </span>
        </div>
      </div>
      <div className="drive-settings">
        <div className="drive-setting">
          <label htmlFor="drive-rpm">
            {en ? 'Engine speed' : '引擎轉速'}
            <output aria-live="off">{rpm(settings.rpm)} RPM</output>
          </label>
          <input
            id="drive-rpm"
            type="range"
            min="800"
            max="3600"
            step="200"
            value={settings.rpm}
            onChange={(event) =>
              setSettings((value) => ({
                ...value,
                rpm: Number(event.target.value),
              }))
            }
          />
          <p>
            {en
              ? 'Keep this fixed to compare gears.'
              : '固定轉速，就能比較檔位的差異。'}
          </p>
        </div>
        <div className="drive-setting">
          <label htmlFor="drive-gear">
            {en ? 'Transmission gear' : '變速箱檔位'}
          </label>
          <select
            id="drive-gear"
            value={settings.gear}
            onChange={(event) => changeGear(Number(event.target.value) as Gear)}
          >
            <option value={0}>{en ? 'N · Neutral' : 'N・空檔'}</option>
            <option value={1}>{en ? '1st · 3.5 : 1' : '1 檔・3.5：1'}</option>
            <option value={2}>{en ? '2nd · 2 : 1' : '2 檔・2：1'}</option>
            <option value={3}>{en ? '3rd · 1 : 1' : '3 檔・1：1'}</option>
          </select>
          <p>
            {en
              ? 'Example ratios · final drive 4 : 1'
              : '示例齒比・最終傳動比 4：1'}
          </p>
        </div>
        <div className="drive-setting">
          {settings.mode === 'manual' ? (
            <>
              <label htmlFor="drive-clutch">
                {en ? 'Clutch connection' : '離合器接合狀態'}
              </label>
              <select
                id="drive-clutch"
                value={settings.engaged ? 'engaged' : 'released'}
                onChange={(event) =>
                  setSettings((value) => ({
                    ...value,
                    engaged: event.target.value === 'engaged',
                  }))
                }
              >
                <option value="engaged">
                  {en ? 'Engaged · pedal released' : '接合・放開踏板'}
                </option>
                <option value="released">
                  {en ? 'Released · pedal pressed' : '分離・踩下踏板'}
                </option>
              </select>
              <p>
                {en
                  ? 'A released clutch interrupts engine torque.'
                  : '離合器分離，就會切斷引擎扭力。'}
              </p>
            </>
          ) : (
            <>
              <label htmlFor="drive-converter">
                {en ? 'Torque converter state' : '扭力轉換器狀態'}
              </label>
              <select
                id="drive-converter"
                value={settings.converter}
                onChange={(event) =>
                  setSettings((value) => ({
                    ...value,
                    converter: event.target.value as ConverterState,
                  }))
                }
              >
                <option value="fluid">
                  {en
                    ? 'Fluid coupling · illustrative slip'
                    : '油液傳動・示意滑差'}
                </option>
                <option value="locked">
                  {en ? 'Lock-up · no slip' : '鎖止・無滑差'}
                </option>
                <option value="held" disabled={settings.gear === 0}>
                  {en ? 'In gear · brakes held' : '入檔・踩住煞車'}
                </option>
              </select>
              <p>
                {en
                  ? 'Fluid mode uses an illustrative 85% speed ratio.'
                  : '油液模式以 85% 轉速比示意滑差。'}
              </p>
            </>
          )}
        </div>
        <div className="drive-setting">
          <label htmlFor="drive-turn">
            {en ? 'Road direction' : '行駛方向'}
          </label>
          <select
            id="drive-turn"
            value={settings.turn}
            onChange={(event) =>
              setSettings((value) => ({
                ...value,
                turn: Number(event.target.value),
              }))
            }
          >
            <option value={0}>{en ? 'Straight ahead' : '直行'}</option>
            <option value={1}>
              {en ? 'Left turn · right wheel outside' : '左轉・右輪在外側'}
            </option>
            <option value={-1}>
              {en ? 'Right turn · left wheel outside' : '右轉・左輪在外側'}
            </option>
          </select>
          <p>
            {en
              ? 'Turning uses a ±20% wheel-speed difference.'
              : '轉彎以左右輪 ±20% 轉速差示意。'}
          </p>
        </div>
      </div>
      {!state.driven && (
        <p className="drive-disconnect-note" role="status">
          {en
            ? 'No engine drive reaches the wheels. This bench model holds disconnected downstream parts still for clarity; a real moving car can keep coasting.'
            : '引擎動力未傳到車輪。為了凸顯斷開位置，此教學模型讓斷開的下游零件保持靜止；實際行駛中的車輛仍可滑行。'}
        </p>
      )}
      <div className="drive-detail" aria-live="polite">
        <div>
          <span className="section-eyebrow">
            {en ? 'INSIDE THE POWER PATH' : '拆解動力路徑'}
          </span>
          <h3>{selected.name[language]}</h3>
          <p>{selected.body[language]}</p>
        </div>
        <aside>
          <Lightbulb size={21} />
          <div>
            <strong>{en ? 'Watch what changes' : '觀察變化'}</strong>
            <p>{selected.try[language]}</p>
          </div>
        </aside>
      </div>
      <div className="drive-readout">
        <div>
          <span>{en ? 'Transmission output' : '變速箱輸出'}</span>
          <strong>
            {rpm(state.output)} <small>RPM</small>
          </strong>
        </div>
        <div>
          <span>{en ? 'Left wheel' : '左輪'}</span>
          <strong className="drive-left">
            {rpm(state.left)} <small>RPM</small>
          </strong>
        </div>
        <div>
          <span>{en ? 'Right wheel' : '右輪'}</span>
          <strong className="drive-right">
            {rpm(state.right)} <small>RPM</small>
          </strong>
        </div>
        <div>
          <span>
            {en ? 'Ideal axle torque gain, total' : '理想車軸總扭力倍率'}
          </span>
          <strong>
            {state.torqueGain === null ? '—' : `${state.torqueGain}×`}
          </strong>
        </div>
      </div>
      <div className="drive-math">
        <p>
          {en ? 'Follow the numbers' : '跟著數字算一遍'}
          <strong>
            {settings.gear === 0
              ? en
                ? 'Neutral: no driven output'
                : '空檔：無動力輸出'
              : `${rpm(state.input)} ÷ ${gearRatios[settings.gear]} ÷ ${finalDrive} = ${rpm(state.carrier)} RPM`}
          </strong>
        </p>
        <p>
          {en
            ? 'Differential: (left RPM + right RPM) ÷ 2 = carrier RPM. Readings are rounded. Torque gain is shown only with an engaged clutch or locked converter, ignoring losses; an ideal open differential splits that total axle torque equally.'
            : '差速器：（左輪 RPM＋右輪 RPM）÷ 2＝差速器殼 RPM。讀值經四捨五入。扭力倍率僅在離合器接合或轉換器鎖止時顯示，並忽略損失；理想開放式差速器把車軸總扭力平均分給兩側。'}
        </p>
      </div>
      <footer className="drive-footer">
        <div className="drive-classroom">
          <h3>
            {en ? 'Three questions for the classroom' : '帶進教室的三個問題'}
          </h3>
          <ol>
            {drivePrompts.map((prompt, i) => (
              <li key={i}>{prompt[language]}</li>
            ))}
          </ol>
        </div>
        <p className="drive-model-note">
          {en
            ? 'A steady-speed teaching model with an unfolded drivetrain, not a vehicle layout. In front-wheel-drive cars, the transmission and differential are usually grouped in a transaxle; rear-wheel-drive cars often have a longer driveshaft. The orange pulse shows one four-stroke cylinder. Shaft directions and gears are schematic. Inertia, coasting, losses, shift transients and converter torque multiplication are not simulated; fluid slip is illustrative, not a prediction.'
            : '這是固定轉速下、攤開排列的傳動教學模型，不是車輛的實際配置。前輪驅動常將變速箱與差速器整合為一體；後輪驅動通常有較長的傳動軸。橘色脈衝代表單一四行程汽缸。軸向與齒輪為示意；不模擬慣性變化、滑行、損失、換檔瞬態及轉換器扭力放大，油液滑差僅為教學設定。'}
        </p>
        <div className="drive-references">
          <a
            href="https://www.youtube.com/watch?v=1p91gmhlPNo&t=254s"
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={15} />
            {en
              ? 'Reference video · Engineering Explained · 4:14–5:16'
              : '參考影片・Engineering Explained・4:14–5:16'}
          </a>
          <a
            href="https://www.zf.com/products/en/cars/products_65854.html"
            target="_blank"
            rel="noreferrer"
          >
            ZF · {en ? 'Torque converter' : '扭力轉換器'}
          </a>
          <a
            href="https://www.eaton.com/de/de-de/catalog/differentials/eaton-open-differential.html"
            target="_blank"
            rel="noreferrer"
          >
            Eaton · {en ? 'Open differential' : '開放式差速器'}
          </a>
        </div>
      </footer>
    </section>
  );
}
