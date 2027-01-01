import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronRight,
  Lightbulb,
  MapPin,
  Sparkles,
  Wrench,
} from 'lucide-react';
import type { Language } from '../../types';
import {
  carParts,
  getPart,
  partLink,
  type CarPart,
  type PartId,
} from './parts';
import PartIllustration from './PartIllustration';
import './car.css';

const CarScene = lazy(() => import('./CarScene'));
const EngineLab = lazy(() => import('./engine/EngineLab'));
const DrivetrainLab = lazy(() => import('./engine/DrivetrainLab'));

function focusEngineSection(id: string) {
  const heading = document.getElementById(id);
  heading?.focus({ preventScroll: true });
  heading?.closest('section')?.scrollIntoView({ block: 'start' });
}

function KnowledgeCheck({
  part,
  language,
}: {
  part: CarPart;
  language: Language;
}) {
  const [choice, setChoice] = useState<number | null>(null);
  const en = language === 'en';
  const correct = choice === part.answer;
  return (
    <section className="car-quiz" aria-labelledby="quiz-title">
      <span className="section-eyebrow">
        <Sparkles size={16} />
        {en ? 'A QUICK PIT STOP' : '學習小站'}
      </span>
      <h2 id="quiz-title">{part.question[language]}</h2>
      <div className="quiz-options">
        {part.options.map((option, i) => (
          <button
            key={i}
            className={choice === i ? 'chosen' : ''}
            aria-pressed={choice === i}
            onClick={() => setChoice(i)}
          >
            <span>{String.fromCharCode(65 + i)}</span>
            {option[language]}
            {choice === i && correct && <Check size={19} />}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {choice !== null && (
          <div className={`quiz-feedback ${correct ? 'correct' : ''}`}>
            <strong>
              {correct
                ? en
                  ? 'That’s it!'
                  : '答對了！'
                : en
                  ? 'Not quite. Give it another thought.'
                  : '還差一點，再想想看。'}
            </strong>
            <p>
              {correct
                ? part.explanation[language]
                : en
                  ? 'Look back at the “How it works” steps, then try again.'
                  : '回顧上面的運作步驟，再試一次。'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function PartLesson({ part, language }: { part: CarPart; language: Language }) {
  const en = language === 'en';
  return (
    <>
      <div
        className="part-hero"
        style={{ '--part-color': part.color } as CSSProperties}
      >
        <div>
          <span className="section-eyebrow">
            {en ? 'UNDER THE HOOD / PART GUIDE' : '引擎蓋下的學問／零件指南'}
          </span>
          <h1 tabIndex={-1} data-car-heading>
            {part.name[language]}
          </h1>
          <p className="part-purpose">{part.purpose[language]}</p>
          <span className="part-location">
            <MapPin size={16} />
            {part.location[language]}
          </span>
        </div>
        <PartIllustration id={part.id} color={part.color} />
      </div>
      {part.id === 'engine' && (
        <Suspense
          fallback={
            <p role="status">
              {en ? 'Preparing the engine lab…' : '正在準備引擎實驗室…'}
            </p>
          }
        >
          <nav
            className="engine-section-nav"
            aria-label={en ? 'Engine lesson sections' : '引擎教材章節'}
          >
            <button onClick={() => focusEngineSection('engine-lab-title')}>
              {en ? 'Explore engine strokes' : '探索引擎行程'}
            </button>
            <button onClick={() => focusEngineSection('drivetrain-title')}>
              {en ? 'Follow power to the wheels' : '看動力如何傳到車輪'}
            </button>
          </nav>
          <EngineLab language={language} />
          <DrivetrainLab language={language} />
        </Suspense>
      )}
      <div className="part-lesson-layout">
        <div className="part-reading">
          <section>
            <h2>{en ? 'Meet the part' : '認識這個零件'}</h2>
            <p>{part.introduction[language]}</p>
            <aside className="car-analogy">
              <Lightbulb size={22} />
              <p>{part.analogy[language]}</p>
            </aside>
          </section>
          <section className="part-steps">
            <h2>{en ? 'How it works' : '它如何運作'}</h2>
            <ol>
              {part.steps.map((step, i) => (
                <li key={i}>
                  <span className="step-number">{i + 1}</span>
                  <div>
                    <h3>{step.title[language]}</h3>
                    <p>{step.body[language]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <div className="part-takeaway">
            <Check size={22} />
            <div>
              <strong>
                {en ? 'The idea to take with you' : '帶走一個重點'}
              </strong>
              <p>{part.takeaway[language]}</p>
            </div>
          </div>
        </div>
        <aside>
          <KnowledgeCheck key={part.id} part={part} language={language} />
          <div className="part-related">
            <h2>{en ? 'Works together with' : '一起工作的夥伴'}</h2>
            {part.related.map((id) => {
              const related = getPart(id)!;
              return (
                <a key={id} href={partLink(id)}>
                  <span style={{ background: related.color }} />
                  {related.name[language]}
                  <ChevronRight size={17} />
                </a>
              );
            })}
          </div>
        </aside>
      </div>
      <nav
        className="all-parts-nav"
        aria-label={en ? 'All car lessons' : '所有汽車教材'}
      >
        <span>
          <BookOpen size={18} />
          {en ? 'Keep exploring' : '繼續探索'}
        </span>
        <div>
          {carParts.map((item) => (
            <a
              key={item.id}
              href={partLink(item.id)}
              aria-current={item.id === part.id ? 'page' : undefined}
            >
              {item.name[language]}
            </a>
          ))}
        </div>
      </nav>
    </>
  );
}

export default function CarTopic({
  language,
  partId,
}: {
  language: Language;
  partId?: string;
}) {
  const [highlighted, setHighlighted] = useState<PartId | null>(null);
  const container = useRef<HTMLElement>(null);
  const part = getPart(partId);
  const en = language === 'en';
  useEffect(() => {
    container.current
      ?.querySelector<HTMLElement>('[data-car-heading]')
      ?.focus();
    document.title = `${part ? part.name[language] + ' | ' : ''}${en ? 'Car Parts Explained' : '汽車零件解密'} — Learning Playground`;
  }, [partId, language, part, en]);
  return (
    <section ref={container} className="car-topic page-width">
      <a className="back-link" href={partId ? '#/car-parts' : '#/'}>
        <ArrowLeft size={17} />
        {partId
          ? en
            ? 'Back to the garage'
            : '返回汽車工作室'
          : en
            ? 'Back to subjects'
            : '返回科目首頁'}
      </a>
      {part ? (
        <PartLesson key={part.id} part={part} language={language} />
      ) : partId ? (
        <div className="empty-state">
          <h1 data-car-heading tabIndex={-1}>
            {en
              ? 'That part isn’t in this garage yet.'
              : '工作室裡還沒有這個零件。'}
          </h1>
          <a className="button primary" href="#/car-parts">
            {en ? 'Explore the car' : '探索汽車'}
          </a>
        </div>
      ) : (
        <>
          <div className="car-page-heading">
            <div>
              <span className="section-eyebrow">
                <Wrench size={15} />
                {en ? 'EVERYDAY ENGINEERING' : '藏在日常裡的工程學'}
              </span>
              <h1 data-car-heading tabIndex={-1}>
                {en ? 'Small car. Big discoveries.' : '小小汽車，大大發現。'}
              </h1>
              <p>
                {en
                  ? 'Take a look around. Pick a part. Find out what makes it work.'
                  : '轉個角度、選個零件，一起看看汽車是怎麼運作的。'}
              </p>
            </div>
            <span className="car-topic-badge">
              {en ? '8 parts to explore' : '8 個零件等你探索'}
            </span>
          </div>
          <div className="garage-layout">
            <Suspense
              fallback={
                <div className="car-scene-loading" role="status">
                  {en ? 'Preparing the 3D car…' : '正在準備 3D 汽車…'}
                </div>
              }
            >
              <CarScene
                language={language}
                highlighted={highlighted}
                onHighlight={setHighlighted}
              />
            </Suspense>
            <aside className="parts-menu">
              <div className="parts-menu-title">
                <h2>
                  {en ? 'What are you curious about?' : '你對哪個零件好奇？'}
                </h2>
                <p>
                  {en
                    ? 'Pick a marker on the car or a part below.'
                    : '點選車上的編號，或選擇下方零件。'}
                </p>
              </div>
              <div className="parts-list">
                {carParts.map((item, i) => (
                  <a
                    key={item.id}
                    href={partLink(item.id)}
                    className={highlighted === item.id ? 'is-highlighted' : ''}
                    style={{ '--part-color': item.color } as CSSProperties}
                    onMouseEnter={() => setHighlighted(item.id)}
                    onMouseLeave={() => setHighlighted(null)}
                    onFocus={() => setHighlighted(item.id)}
                    onBlur={() => setHighlighted(null)}
                  >
                    <span className="part-number">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <strong>{item.name[language]}</strong>
                      <small>{item.purpose[language]}</small>
                    </span>
                    <BookOpen size={17} />
                  </a>
                ))}
              </div>
            </aside>
          </div>
          <div className="garage-note">
            <Lightbulb size={23} />
            <div>
              <h2>
                {en ? 'Look beyond the bodywork.' : '看看車殼裡藏了什麼。'}
              </h2>
              <p>
                {en
                  ? 'Turn on “See inside” to reveal the hidden systems. This original Mini-inspired hatchback illustrates a simplified gasoline, front-wheel-drive car; component shapes and positions are schematic.'
                  : '開啟「透視內部」即可看見隱藏的系統。這輛原創 Mini 風格掀背小車，用來示範簡化的汽油前輪驅動配置；零件外形與位置為教學示意。'}
              </p>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
