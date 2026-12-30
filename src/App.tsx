import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Atom,
  BookOpen,
  Check,
  Car,
  ChevronDown,
  Compass,
  Globe2,
  Lightbulb,
  Search,
  Shapes,
  Sparkles,
  Sprout,
  X,
} from 'lucide-react';
import { copy, subjects, type Language, type SubjectId } from './content';
import { HeroArt, SubjectArt } from './components/Artwork';

const Experiment = lazy(() => import('./components/Experiments'));
const CarTopic = lazy(() => import('./topics/car-parts/CarTopic'));
const icons = {
  physics: Atom,
  'linear-algebra': Shapes,
  geography: Globe2,
  'car-parts': Car,
};
const getRoute = () => window.location.hash.replace(/^#\/?/, '');
function initialLanguage(): Language {
  try {
    return localStorage.getItem('playground-language') === 'en'
      ? 'en'
      : 'zh-TW';
  } catch {
    return 'zh-TW';
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(initialLanguage);
  const [route, setRoute] = useState(getRoute);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<SubjectId | 'all'>('all');
  const [experimentOpen, setExperimentOpen] = useState(false);
  const pageHeading = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);
  const t = copy[language];
  const [topicId, partId] = route.split('/');
  const subject = subjects.find((s) => s.id === topicId);

  useEffect(() => {
    const navigate = () => {
      setRoute(getRoute());
      setExperimentOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'zh-Hant';
    if (topicId !== 'car-parts')
      document.title = `${subject ? subject.name[language] + ' | ' : ''}${t.brand} — Learning Playground`;
    try {
      localStorage.setItem('playground-language', language);
    } catch {
      /* Storage is optional. */
    }
  }, [language, subject, t.brand, topicId]);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    pageHeading.current?.focus();
  }, [route]);
  const visible = subjects.filter(
    (s) =>
      (filter === 'all' || s.id === filter) &&
      JSON.stringify(s)
        .toLocaleLowerCase()
        .includes(query.trim().toLocaleLowerCase()),
  );
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    });
  const navigateSection = (id: string) => {
    if (route) {
      window.location.hash = '/';
      setTimeout(() => scrollTo(id), 50);
    } else scrollTo(id);
  };

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        {language === 'en' ? 'Skip to content' : '跳到主要內容'}
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#/" aria-label={t.brand}>
            <span className="brand-icon">
              <Sprout size={27} strokeWidth={2} />
            </span>
            <span>
              Learning
              <span className="brand-second">
                Playground<span className="brand-dot">.</span>
              </span>
            </span>
          </a>
          <nav aria-label={language === 'en' ? 'Main navigation' : '主要導覽'}>
            <button
              className={!subject ? 'nav-link active' : 'nav-link'}
              onClick={() => navigateSection('subjects')}
            >
              {t.explore}
            </button>
            <button className="nav-link" onClick={() => navigateSection('how')}>
              {t.how}
            </button>
          </nav>
          <div className="language-select">
            <Globe2 size={17} />
            <select
              aria-label={t.language}
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
            >
              <option value="zh-TW">繁體中文</option>
              <option value="en">English</option>
            </select>
            <ChevronDown size={14} />
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {!subject ? (
          <>
            <section className="hero page-width">
              <div className="hero-copy">
                <div className="eyebrow">
                  <span className="tiny-star">✳</span>
                  {t.forTeachers}
                </div>
                <h1 ref={pageHeading} tabIndex={-1}>
                  {t.title[0]}
                  <br />
                  <span>{t.title[1]}</span>
                </h1>
                <p>
                  {t.intro}
                  <br />
                  {t.intro2}
                </p>
                <button
                  className="button primary hero-button"
                  onClick={() => scrollTo('subjects')}
                >
                  <Compass size={19} />
                  {t.heroButton}
                </button>
                <div className="hero-note">
                  <Check size={15} />
                  {t.heroNote}
                </div>
              </div>
              <div className="hero-visual">
                <HeroArt />
                <span className="hero-sticker">
                  <Sparkles size={17} />
                  {t.sticker}
                </span>
                <span className="art-caption">a playground for your mind</span>
              </div>
            </section>
            <section
              id="subjects"
              className="subjects-section page-width"
              aria-labelledby="subjects-title"
            >
              <div className="search-box">
                <Search size={23} />
                <input
                  type="search"
                  aria-label={t.searchLabel}
                  placeholder={t.search}
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                {query ? (
                  <button aria-label={t.clear} onClick={() => setQuery('')}>
                    <X size={19} />
                  </button>
                ) : (
                  <span className="search-hint">
                    {language === 'en'
                      ? 'Find your next “aha!”'
                      : '尋找你的靈光一閃'}
                  </span>
                )}
              </div>
              <div className="section-heading">
                <div>
                  <span className="section-eyebrow">{t.sectionTag}</span>
                  <h2 id="subjects-title">{t.section}</h2>
                  <p>{t.sectionDescription}</p>
                </div>
                <span className="hand-drawn-star">✳</span>
              </div>
              <div className="filter-row" aria-label={t.explore}>
                {(['all', ...subjects.map((s) => s.id)] as const).map((id) => {
                  const Icon = id === 'all' ? BookOpen : icons[id];
                  return (
                    <button
                      key={id}
                      aria-pressed={filter === id}
                      className={`filter ${filter === id ? 'selected' : ''}`}
                      onClick={() => setFilter(id)}
                    >
                      <Icon size={16} />
                      {id === 'all'
                        ? t.all
                        : subjects.find((s) => s.id === id)!.name[language]}
                    </button>
                  );
                })}
                <span className="subject-count" aria-live="polite">
                  {visible.length} {language === 'en' ? 'subjects' : '個科目'}
                </span>
              </div>
              <div className="subject-grid">
                {visible.map((s) => (
                  <a
                    key={s.id}
                    className={`subject-card ${s.id}`}
                    href={`#/${s.id}`}
                  >
                    <div className="card-art">
                      <span className="subject-eyebrow">{s.eyebrow}</span>
                      <SubjectArt subject={s.id} />
                      <span className="lesson-count">
                        <span />
                        {s.lessonCount ?? 1}{' '}
                        {language === 'en' && (s.lessonCount ?? 1) > 1
                          ? 'interactive lessons'
                          : t.count}
                      </span>
                    </div>
                    <div className="card-content">
                      <h3>{s.name[language]}</h3>
                      <p>{s.description[language]}</p>
                      <div className="tags">
                        {s.tags.map((tag) => (
                          <span key={tag.en}>{tag[language]}</span>
                        ))}
                      </div>
                      <div className="card-bottom">
                        <span>{t.enter}</span>
                        <span className="card-open">
                          <BookOpen size={18} />
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
              {visible.length === 0 && (
                <div className="empty-state">
                  <Search size={32} />
                  <h3>{t.noResults}</h3>
                  <p>{t.noResultsBody}</p>
                  <button
                    className="button secondary"
                    onClick={() => {
                      setQuery('');
                      setFilter('all');
                    }}
                  >
                    {t.reset}
                  </button>
                </div>
              )}
            </section>
            <section className="teaching-note page-width" id="how">
              <span className="bulb-icon">
                <Lightbulb size={30} />
              </span>
              <div>
                <h2>{t.tipTitle}</h2>
                <p>{t.tipBody}</p>
                <ol>
                  {t.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              <span className="note-doodle" aria-hidden="true">
                ✧
              </span>
            </section>
          </>
        ) : subject.id === 'car-parts' ? (
          <Suspense
            fallback={
              <p className="loading page-width" role="status">
                {language === 'en'
                  ? 'Opening the garage…'
                  : '正在開啟汽車工作室…'}
              </p>
            }
          >
            <CarTopic language={language} partId={partId} />
          </Suspense>
        ) : (
          <section className={`subject-page page-width ${subject.id}`}>
            <a className="back-link" href="#/">
              <ArrowLeft size={17} />
              {t.back}
            </a>
            <div className="subject-banner">
              <div>
                <span className="section-eyebrow">{subject.eyebrow}</span>
                <h1 ref={pageHeading} tabIndex={-1}>
                  {subject.name[language]}
                </h1>
                <p>{subject.description[language]}</p>
                <div className="tags">
                  {subject.tags.map((tag) => (
                    <span key={tag.en}>{tag[language]}</span>
                  ))}
                </div>
              </div>
              <SubjectArt subject={subject.id} />
            </div>
            <div className="lesson-section-heading">
              <h2>{t.lessonLabel}</h2>
              <span>1 {t.count}</span>
            </div>
            <article className="lesson-panel">
              <div className="lesson-intro">
                <div>
                  <span className="section-eyebrow">
                    <Sparkles size={15} />
                    {t.lesson}
                  </span>
                  <h2>{subject.lesson[language]}</h2>
                  <p>{subject.lessonDescription[language]}</p>
                </div>
                <button
                  className={`button ${experimentOpen ? 'secondary' : 'primary'}`}
                  aria-expanded={experimentOpen}
                  aria-controls="experiment"
                  onClick={() => setExperimentOpen(!experimentOpen)}
                >
                  {experimentOpen ? <X size={17} /> : <Compass size={17} />}{' '}
                  {experimentOpen ? t.close : t.start}
                </button>
              </div>
              {experimentOpen && (
                <div id="experiment">
                  <Suspense
                    fallback={
                      <p className="loading" role="status">
                        {language === 'en'
                          ? 'Loading experiment…'
                          : '正在載入實驗…'}
                      </p>
                    }
                  >
                    <Experiment subject={subject.id} language={language} />
                  </Suspense>
                  <div className="classroom-question">
                    <Lightbulb size={22} />
                    <div>
                      <strong>{t.classroom}</strong>
                      <p>{subject.question[language]}</p>
                    </div>
                  </div>
                </div>
              )}
            </article>
          </section>
        )}
      </main>
      <footer className="site-footer page-width">
        <div>
          <span className="footer-brand">
            <Sprout size={18} /> Learning Playground
          </span>
          <p>{t.footer}</p>
        </div>
        <span>
          {t.made}
          <span className="footer-spark">✳</span>
        </span>
      </footer>
    </>
  );
}
