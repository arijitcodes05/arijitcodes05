import { lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import editorialPortrait from '../assets/portrait-editorial.jpg';
import { ArrowIcon, MarkIcon } from './components/Icons';
import HeroFallback from './components/HeroFallback';
import ResearchVisual from './components/ResearchVisual';
import { ProjectVisual } from './components/ProjectVisuals';
import SceneBoundary from './components/SceneBoundary';
import { detectCapabilities } from './lib/capabilities';
import { initMotion, refreshMotion } from './lib/motion';
import { achievements } from './data/achievements';
import { activitySnapshot } from './data/activity';
import { certifications } from './data/certifications';
import { contact } from './data/contact';
import { contributions } from './data/contributions';
import { education } from './data/education';
import { experience } from './data/experience';
import { profile } from './data/profile';
import { projects } from './data/projects';
import { research } from './data/research';
import { skills } from './data/skills';
import type { ProjectRecord } from './data/types';

const HeroScene = lazy(() => import('./components/HeroScene'));

const navItems = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'academic', label: 'Academic' },
  { id: 'activity', label: 'Activity' },
  { id: 'repositories', label: 'Repositories' },
];

const principles = [
  { n: '01', title: 'Build systems', text: 'Backend applications, APIs, data workflows and the interfaces that expose them. I care how the parts fit together, not only that a demo runs.' },
  { n: '02', title: 'Think securely', text: 'Trust boundaries, input handling, URL risk signals and dependency findings, treated as engineering problems with evidence.' },
  { n: '03', title: 'Keep decisions inspectable', text: 'Deterministic scoring where a decision matters, with AI limited to explaining it, and every rule traceable to a reason.' },
  { n: '04', title: 'Document the limits', text: 'Each project states what it does not do. A prototype that is honest about its boundary is more useful than one that overclaims.' },
];

const approach = ['Understand the problem', 'Map the trust boundaries', 'Implement a small, reviewable solution', 'Test important paths and edges', 'Document setup, evidence and limits', 'Iterate'];
const languageFootprint = ['Python', 'HTML', 'JavaScript', 'CSS', 'TypeScript', 'Markdown'].map((language) => ({
  language,
  repositories: projects.filter((project) => project.technologies.some((technology) => technology.toLowerCase() === language.toLowerCase())).length,
}));

function SplitWord({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`split ${className}`} aria-hidden="true">
      {Array.from(text).map((char, i) => <span className="char-mask" key={i}><span className="hero-char">{char}</span></span>)}
    </span>
  );
}

function Heading({ number, eyebrow, title, copy }: { number: string; eyebrow: string; title: string[]; copy?: string }) {
  return (
    <header className="section-heading">
      <p className="eyebrow" data-reveal><span>{number}</span>{eyebrow}</p>
      <h2 data-lines>{title.map((line) => <span className="line-mask" key={line}><span className="line-inner">{line}</span></span>)}</h2>
      {copy && <p className="section-copy" data-reveal style={{ ['--d' as string]: '120ms' }}>{copy}</p>}
    </header>
  );
}

function ProjectChapter({ project, index, total }: { project: ProjectRecord; index: number; total: number }) {
  const [expanded, setExpanded] = useState(false);
  const chapterNumber = String(project.featuredOrder ?? index + 1).padStart(2, '0');
  return (
    <article className={`chapter theme-${project.theme}${index % 2 ? ' chapter-flip' : ''}`} id={project.id} aria-labelledby={`${project.id}-title`}>
      <div className="chapter-visual">
        <div className="chapter-visual-sticky" data-reveal>
          <div className="visual-frame">
            <div className="visual-meta"><span>FIG. {chapterNumber}</span><span>ILLUSTRATIVE DIAGRAM</span></div>
            <ProjectVisual project={project} />
          </div>
        </div>
      </div>
      <div className="chapter-body">
        <p className="chapter-index" data-reveal><span>{chapterNumber}</span> / {String(total).padStart(2, '0')} · {project.category.toUpperCase()}</p>
        <h3 id={`${project.id}-title`} data-reveal>{project.title}</h3>
        <p className="chapter-kicker" data-reveal>{project.kicker}</p>
        <ul className="meta-line" data-reveal>
          {project.status && <li>{project.status}</li>}
          {project.runMode && <li>{project.runMode}</li>}
        </ul>

        <div className="chapter-pair">
          <section data-reveal><h4>Problem</h4><p>{project.problem}</p></section>
          <section data-reveal><h4>Technical approach</h4><p>{project.solution}</p></section>
        </div>

        <button className="case-toggle" type="button" aria-expanded={expanded} aria-controls={`${project.id}-details`} onClick={() => { setExpanded((value) => !value); requestAnimationFrame(refreshMotion); }}>{expanded ? 'Close technical case study' : 'Explore technical case study'}<span aria-hidden="true">{expanded ? '−' : '+'}</span></button>
        <div id={`${project.id}-details`} className="case-details" hidden={!expanded}>
        <section className="workflow" data-reveal aria-label={`${project.title} workflow`}>
          <h4>Workflow</h4>
          <ol>
            {project.workflow?.map((step, i) => (
              <li key={step.label}><span className="wf-n">{String(i + 1).padStart(2, '0')}</span><div><strong>{step.label}</strong><p>{step.note}</p></div></li>
            ))}
          </ol>
        </section>

        <div className="chapter-pair">
          <section data-reveal>
            <h4>My implementation</h4>
            <p>{project.contribution}</p>
            <ul className="plain-list">{project.implemented?.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section data-reveal>
            <h4>Technology</h4>
            {project.stackGroups?.map((group) => (
              <div className="stack-group" key={group.label}>
                <span>{group.label}</span>
                <ul className="tag-list">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ))}
          </section>
        </div>

        <div className="chapter-pair boundary-pair">
          <section data-reveal>
            <h4>Limitations</h4>
            <ul className="plain-list">{project.limitations?.map((item) => <li key={item}>{item}</li>)}</ul>
            {project.technicalNote && <p className="boundary-note"><span>BOUNDARY</span>{project.technicalNote}</p>}
          </section>
          <section data-reveal>
            <h4>Future improvements</h4>
            <ul className="plain-list">{project.nextSteps?.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        </div>

        <div className="chapter-actions" data-reveal>
          <a className="button button-primary" href={project.repoUrl} target="_blank" rel="noreferrer" data-magnetic><MarkIcon kind="github" /> View repository <ArrowIcon diagonal /></a>
          {project.liveUrl && <a className="button button-quiet" href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <ArrowIcon diagonal /></a>}
        </div>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const caps = useMemo(() => detectCapabilities(), []);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [portraitOpen, setPortraitOpen] = useState(false);
  const [emailCopyStatus, setEmailCopyStatus] = useState('');
  const sceneScroll = useRef({ current: 0 });
  const portraitTrigger = useRef<HTMLButtonElement>(null);
  const portraitClose = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All work');
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const html = document.documentElement;
    if (!caps.reducedMotion) html.classList.add('has-motion');
    if (!caps.use3D) html.classList.add('no-3d');
    const root = rootRef.current;
    let cleanup: (() => void) | undefined;
    try {
      if (root) cleanup = initMotion(root, caps.reducedMotion);
    } catch {
      // If animation setup ever fails, show the content rather than a hidden page.
      html.classList.remove('has-motion');
    }
    return () => {
      cleanup?.();
      html.classList.remove('has-motion', 'no-3d');
    };
  }, [caps]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => { sceneScroll.current.current = window.scrollY / Math.max(window.innerHeight, 1); });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', update); };
  }, []);

  useEffect(() => {
    const ids = [...navItems.map((n) => n.id), 'contact'];
    const targets = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-25% 0px -60% 0px', threshold: [0, 0.2, 0.5] });
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!portraitOpen) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    portraitClose.current?.focus();
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setPortraitOpen(false); };
    document.addEventListener('keydown', closeOnEscape);
    return () => { document.removeEventListener('keydown', closeOnEscape); (previous ?? portraitTrigger.current)?.focus(); };
  }, [portraitOpen]);

  const featured = projects.filter((p) => p.featuredOrder).sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0));
  const categories = useMemo(() => ['All work', ...Array.from(new Set(projects.map((p) => p.category)))], []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const inCategory = activeCategory === 'All work' || p.category === activeCategory;
      const text = [p.title, p.description, p.category, ...p.technologies].join(' ').toLowerCase();
      return inCategory && (!q || text.includes(q));
    });
  }, [activeCategory, query]);

  const repoCount = (tech: string) => projects.filter((p) => p.technologies.some((t) => t.toLowerCase() === tech.toLowerCase())).length;
  const maxCommits = Math.max(...activitySnapshot.months.map((m) => m.commits));
  const copyEmailAddress = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email);
      } else {
        const field = document.createElement('textarea');
        field.value = contact.email;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.appendChild(field);
        field.select();
        const copied = document.execCommand('copy');
        field.remove();
        if (!copied) throw new Error('Clipboard copy unavailable');
      }
      setEmailCopyStatus('Email address copied.');
    } catch {
      setEmailCopyStatus('Select the address above and copy it.');
    }
  };
  return (
    <div ref={rootRef}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="reading-progress" aria-hidden="true"><span /></div>

      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#home" aria-label="Arijit Saha, back to top">
            <span className="wordmark-mark">AS<span>·</span></span>
            <span className="wordmark-name">ARIJIT SAHA<small>ENGINEERING PORTFOLIO</small></span>
          </a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen((o) => !o)}>
            <MarkIcon kind={menuOpen ? 'close' : 'menu'} />
          </button>
          <nav id="primary-navigation" className={`primary-nav${menuOpen ? ' is-open' : ''}`} aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.id} className={activeSection === item.id ? 'is-active' : ''} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>
            ))}
            <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact <ArrowIcon diagonal /></a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-atmosphere" aria-hidden="true"><div className="hero-grid" /><div className="hero-vignette" /></div>
          <div className="scene-layer" aria-hidden="true">
            {caps.use3D ? <Suspense fallback={<HeroFallback />}><SceneBoundary fallback={<HeroFallback />}><HeroScene reduced={caps.reducedMotion} scroll={sceneScroll.current} /></SceneBoundary></Suspense> : <HeroFallback />}
          </div>
          <div className="hero-instruments" aria-label="Selected engineering themes">
            <a className="instrument-card instrument-one" href="#payshield-ai"><span>01 / RISK ENGINE</span><strong>Evidence in.<br />Decision out.</strong><i>DETERMINISTIC SYSTEMS ↗</i></a>
            <a className="instrument-card instrument-two" href="#codesentinel"><span>02 / SECURITY</span><strong>Trace every<br />signal.</strong><i>CONTEXT · OSV · REVIEW ↗</i></a>
            <a className="instrument-card instrument-three" href="#research"><span>03 / RESEARCH</span><strong>Models meet<br />real systems.</strong><i>NEURO-FUZZY · WSN ↗</i></a>
          </div>
          <button ref={portraitTrigger} className="hero-portrait-card" type="button" onClick={() => setPortraitOpen(true)} aria-label="Open Arijit Saha’s portrait">
            <img src={editorialPortrait} alt="" width="480" height="600" />
            <span><i>ENGINEERING / PROFILE</i><strong>Arijit Saha</strong><small>BACKEND · SECURITY ↗</small></span>
          </button>
          <div className="container hero-content">
            <div className="hero-copy">
              <p className="eyebrow hero-fade"><span>PORTFOLIO / 2026</span> PRE-FINAL-YEAR B.TECH · CSE (CYBER SECURITY)</p>
              <h1 id="hero-title" aria-label="Arijit Saha">
                <SplitWord text="Arijit" className="name-first" />
                <SplitWord text="Saha" className="name-last" />
              </h1>
              <p className="hero-role hero-fade">BACKEND SYSTEMS <i /> APPLICATION SECURITY <i /> RESEARCH</p>
              <p className="hero-intro hero-fade">{profile.introduction}</p>
              <p className="hero-seeking hero-fade"><span className="pulse-dot" />{profile.seeking}</p>
              <div className="hero-actions hero-fade">
                <a className="button button-primary" href="#projects" data-magnetic>Explore Portfolio <ArrowIcon /></a>
                <a className="button button-quiet" href="#contact" data-magnetic>Contact <ArrowIcon diagonal /></a>
                <a className="button button-quiet" href={contact.githubUrl} target="_blank" rel="noreferrer">Profile README <ArrowIcon diagonal /></a>
              </div>
            </div>
            <div className="hero-fallback-wrap" aria-hidden="true" />
          </div>
          <div className="container hero-foot hero-fade">
            <ul className="hero-stack" aria-label="Technologies documented in public projects">
              {['Python', 'FastAPI', 'Django', 'React', 'TypeScript', 'SQLite', 'MySQL'].map((t, i) => <li key={t}><i>{String(i + 1).padStart(2, '0')}</i>{t}</li>)}
            </ul>
            <a className="hero-scroll" href="#about"><span>SCROLL</span><i /></a>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="container">
            <Heading number="01" eyebrow="ENGINEERING IDENTITY" title={['Engineering with', 'clear intent.']} />
            <div className="about-grid">
              <aside className="engineering-console" data-reveal aria-label="Engineering principles in practice">
                <div className="console-top"><span>ENGINEERING / 01</span><span><i /> SYSTEM MODEL</span></div>
                <p className="console-title">A decision should<br /><em>show its work.</em></p>
                <div className="console-flow"><span>INPUT EVIDENCE</span><b>→</b><span>EXPLICIT RULES</span><b>→</b><span>REVIEWABLE OUTPUT</span></div>
                <div className="console-readout"><span>PAYSHIELD AI</span><strong>RULES DECIDE</strong><i>OPTIONAL MODEL EXPLAINS</i></div>
                <div className="console-readout"><span>CODESENTINEL</span><strong>ADVISORY + CONTEXT</strong><i>SKIPPED INPUTS STAY VISIBLE</i></div>
                <div className="console-bottom"><span>TRUST BOUNDARY</span><span>ALWAYS DOCUMENTED</span></div>
              </aside>
              <div className="about-copy">
                <p className="lead" data-reveal>{profile.about}</p>
                <p data-reveal>My strongest work starts by making system boundaries explicit. In PayShield AI, fixed rules own the risk score while an optional model only explains it. In CodeSentinel, exact-version advisory evidence stays separate from context-based prioritization. I carry the same approach into URL analysis: show each signal, its reason, and the limits of the result.</p>
                <dl className="facts" data-reveal>
                  <div><dt>Program</dt><dd>B.Tech, Computer Science &amp; Engineering (Cyber Security)</dd></div>
                  <div><dt>Stage</dt><dd>Pre-final year</dd></div>
                  <div><dt>Direction</dt><dd>Software engineering · Backend · Application security · Research</dd></div>
                  <div><dt>Looking for</dt><dd>Internships, collaboration, technical discussion</dd></div>
                </dl>
              </div>
            </div>

            <ol className="principles">
              {principles.map((p, i) => (
                <li key={p.n} data-reveal style={{ ['--d' as string]: `${i * 70}ms` }}>
                  <span className="p-n">{p.n}</span><h3>{p.title}</h3><p>{p.text}</p>
                </li>
              ))}
            </ol>

            <div className="pipeline" data-reveal aria-label="How I approach engineering">
              <p className="eyebrow">HOW I WORK</p>
              <ol>{approach.map((step, i) => <li key={step}><span>{String(i + 1).padStart(2, '0')}</span>{step}</li>)}</ol>
            </div>
          </div>
        </section>

        <section className="section expertise" id="expertise">
          <div className="container">
            <Heading number="02" eyebrow="TECHNICAL EXPERTISE" title={['A toolkit built', 'through projects.']} copy="Technologies documented in my public repositories, grouped by role. The small numeral counts how many of the 11 repositories list that technology. These are not proficiency ratings." />
            <div className="ledger">
              {skills.map((group, i) => (
                <div className="ledger-row" key={group.id} data-reveal style={{ ['--d' as string]: `${i * 50}ms` }}>
                  <div className="ledger-head"><span>{String(i + 1).padStart(2, '0')}</span><h3>{group.title}</h3><p>{group.summary}</p></div>
                  <ul className="ledger-items">
                    {group.items.map((item) => {
                      const n = repoCount(item);
                      return <li key={item}>{item}{n > 0 && <sup title={`Listed in ${n} of ${projects.length} repositories`}>{n}</sup>}</li>;
                    })}
                  </ul>
                </div>
              ))}
            </div>
            <div className="skill-chart" data-reveal>
              <div className="skill-chart-copy"><p className="eyebrow">REPOSITORY LANGUAGE FOOTPRINT</p><p>Counts show how many public repositories list each language. Select a bar to find those repositories; this is not a measure of proficiency.</p></div>
              <div className="skill-bars" role="group" aria-label="Filter the repository directory by listed language">
                {languageFootprint.map(({ language, repositories: count }) => (
                  <button className="skill-bar-row" type="button" key={language} onClick={() => { setActiveCategory('All work'); setQuery(language); document.getElementById('repositories')?.scrollIntoView({ behavior: caps.reducedMotion ? 'instant' : 'smooth' }); }} aria-label={`Show ${count} repositories listing ${language}`}>
                    <span>{language}</span><span className="skill-track"><i style={{ ['--w' as string]: `${(count / projects.length) * 100}%` }} /></span><b>{count}<small> / {projects.length}</small></b>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section projects" id="projects">
          <div className="container">
            <Heading number="03" eyebrow="SELECTED SYSTEMS · ENGINEERING CASE STUDIES" title={['Make the decision', 'inspectable.']} copy={`${featured.length} substantial prototypes, studied as systems: what enters, how the decision is made, how it is surfaced, and where its trust boundary sits. Every case study includes the implementation, architecture, limitations and next engineering step.`} />
          </div>
          <div className="chapters">{featured.map((project, i) => <ProjectChapter key={project.id} project={project} index={i} total={featured.length} />)}</div>
        </section>

        <section className="section research" id="research">
          <div className="container">
            <Heading number="04" eyebrow="RESEARCH · PUBLICATION" title={['Research grounded', 'in engineering.']} />
            {research.map((item) => (
              <article className="research-record" key={item.id}>
                <div className="research-art" data-reveal><ResearchVisual /></div>
                <div className="research-body">
                  <p className="eyebrow" data-reveal>{item.role.toUpperCase()} · {item.venue.toUpperCase()}</p>
                  <h3 data-reveal>{item.title}</h3>
                  <ul className="meta-line" data-reveal><li>{item.year}</li>{item.pages && <li>pp. {item.pages}</li>}<li>IEEE DOI</li></ul>
                  <div className="research-links" data-reveal>
                    {item.doiUrl && <a className="button button-primary" href={item.doiUrl} target="_blank" rel="noreferrer" data-magnetic>Read via DOI <ArrowIcon diagonal /></a>}
                    {item.directoryUrl && <a className="button button-quiet" href={item.directoryUrl} target="_blank" rel="noreferrer">Research directory <ArrowIcon diagonal /></a>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section academic" id="academic">
          <div className="container">
            <Heading number="05" eyebrow="ACADEMIC BACKGROUND" title={['Fundamentals', 'first.']} />
            {education.map((item) => (
              <div className="academic-grid" key={item.id}>
                <div className="academic-primary" data-reveal>
                  <p className="eyebrow">CURRENT PROGRAM</p>
                  <h3>{item.program}</h3>
                  <p className="stage">{item.stage}</p>
                  <p>{item.focus}</p>
                </div>
                <ul className="academic-focus" data-reveal>
                  {['Data structures', 'Networking', 'Secure software design', 'Testing and debugging', 'Backend engineering', 'Research methods'].map((topic, i) => <li key={topic}><span>{String(i + 1).padStart(2, '0')}</span>{topic}</li>)}
                </ul>
              </div>
            ))}
            <p className="fine" data-reveal>Focus areas follow the learning goals stated in my profile. Institution and dates are not listed on this page.</p>
          </div>
        </section>

        <section className="section activity" id="activity">
          <div className="container">
            <Heading number="06" eyebrow="ENGINEERING ACTIVITY" title={['Experimentation,', 'in the open.']} copy={`A snapshot of public commit history across ${activitySnapshot.repositories} repositories, taken on 12 December 2026. Commit counts show activity, not quality or effort, and commit dates can differ from when the work began.`} />
            <div className="activity-grid">
              <figure className="chart" data-reveal>
                <figcaption><span>PUBLIC COMMITS BY MONTH · 2026</span><span>{activitySnapshot.totalCommits} TOTAL</span></figcaption>
                <div className="bars" role="img" aria-label={`Commits by month: ${activitySnapshot.months.map((m) => `${m.label} ${m.commits}`).join(', ')}.`}>
                  {activitySnapshot.months.map((m) => (
                    <div className="bar-col" key={m.key}>
                      <span className="bar-value">{m.commits || ''}</span>
                      <div className="bar" style={{ ['--h' as string]: `${(m.commits / maxCommits) * 100}%` }} title={m.repos.join(', ') || 'No public commits'} />
                      <span className="bar-label">{m.label}</span>
                    </div>
                  ))}
                </div>
              </figure>
              <ul className="practices">
                {activitySnapshot.practices.map((p, i) => (
                  <li key={p.label} data-reveal style={{ ['--d' as string]: `${i * 70}ms` }}><span>{String(i + 1).padStart(2, '0')}</span><div><strong>{p.label}</strong><p>{p.detail}</p></div></li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section repositories" id="repositories">
          <div className="container">
            <Heading number="07" eyebrow="COMPLETE PROJECT DIRECTORY" title={['Every public', 'repository.']} copy={`Search and filter all ${projects.length} public repositories, including the profile README.`} />
            <div className="directory-controls" data-reveal>
              <label className="search-field"><MarkIcon kind="search" /><span className="sr-only">Search repositories</span><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search projects, tools, topics" /></label>
              <div className="filter-row" role="group" aria-label="Filter repositories by category">
                {categories.map((c) => <button key={c} type="button" className={activeCategory === c ? 'filter-chip is-selected' : 'filter-chip'} aria-pressed={activeCategory === c} onClick={() => setActiveCategory(c)}>{c}</button>)}
              </div>
            </div>
            <p className="directory-meta" aria-live="polite">{filtered.length} of {projects.length} repositories</p>
            {filtered.length ? (
              <ul className="repo-list">
                {filtered.map((p, i) => (
                  <li key={p.id}>
                    <a href={p.repoUrl} target="_blank" rel="noreferrer">
                      <span className="repo-n">{String(i + 1).padStart(2, '0')}</span>
                      <span className="repo-title">{p.title}</span>
                      <span className="repo-desc">{p.description}</span>
                      <span className="repo-tags">{p.technologies.slice(0, 4).join(' · ')}</span>
                      <span className="repo-go"><ArrowIcon diagonal /></span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : <p className="empty-state">No repositories match. Try a different phrase or category.</p>}
          </div>
        </section>

        {experience.length > 0 && <section className="section"><div className="container"><Heading number="—" eyebrow="EXPERIENCE" title={['Experience']} />{experience.map((e) => <article key={e.id}><h3>{e.role}</h3><p>{e.organization}</p></article>)}</div></section>}
        {certifications.length > 0 && <section className="section"><div className="container"><Heading number="—" eyebrow="CERTIFICATIONS" title={['Certifications']} />{certifications.map((c) => <article key={c.id}><h3>{c.name}</h3><p>{c.issuer}</p></article>)}</div></section>}
        {achievements.length > 0 && <section className="section"><div className="container"><Heading number="—" eyebrow="ACHIEVEMENTS" title={['Achievements']} />{achievements.map((a) => <article key={a.id}><h3>{a.title}</h3><p>{a.detail}</p></article>)}</div></section>}
        {contributions.length > 0 && <section className="section"><div className="container"><Heading number="—" eyebrow="OPEN SOURCE" title={['Contributions']} />{contributions.map((c) => <article key={c.id}><h3>{c.title}</h3><p>{c.detail}</p></article>)}</div></section>}

        <section className="contact" id="contact">
          <div className="container contact-inner">
            <div>
              <p className="eyebrow" data-reveal><span>08</span> CONTACT · INTERNSHIPS</p>
              <h2 data-lines><span className="line-mask"><span className="line-inner">Let’s build something</span></span><span className="line-mask"><span className="line-inner accent">useful and secure.</span></span></h2>
              <p className="contact-copy" data-reveal>I’m looking for software engineering, backend and application-security internships, and I’m glad to talk about collaboration, research or a technical problem worth working on.</p>
              <ul className="contact-intents" data-reveal>
                <li><span>01</span>Internship opportunities</li>
                <li><span>02</span>Project collaboration</li>
                <li><span>03</span>Technical discussion</li>
              </ul>
            </div>
            <div className="contact-actions" data-reveal>
              <a className="button button-primary button-large" href={contact.gmailUrl} target="_blank" rel="noopener noreferrer"><MarkIcon kind="mail" /> Compose in Gmail <ArrowIcon diagonal /></a>
              <a className="contact-line" href={contact.emailUrl}><MarkIcon kind="mail" /> Use your email app <ArrowIcon diagonal /></a>
              <div className="contact-email-tools">
                <p className="contact-email-fallback">Email address: <span>{contact.email}</span></p>
                <button className="contact-line contact-copy-button" type="button" onClick={copyEmailAddress}><MarkIcon kind="copy" /> {emailCopyStatus === 'Email address copied.' ? 'Copied to clipboard' : 'Copy email address'}</button>
                {emailCopyStatus && <p className="contact-copy-status" role="status">{emailCopyStatus}</p>}
              </div>
              <a className="contact-line" href={contact.linkedinUrl} target="_blank" rel="noreferrer"><MarkIcon kind="linkedin" /> LinkedIn <ArrowIcon diagonal /></a>
              <a className="contact-line" href={contact.githubUrl} target="_blank" rel="noreferrer"><MarkIcon kind="github" /> GitHub <ArrowIcon diagonal /></a>
              <a className="contact-line" href={contact.githubUrl} target="_blank" rel="noreferrer"><MarkIcon kind="github" /> Profile README <ArrowIcon diagonal /></a>
            </div>
          </div>
        </section>
      </main>

      {portraitOpen && <div className="portrait-viewer" role="dialog" aria-modal="true" aria-label="Portrait of Arijit Saha" onClick={() => setPortraitOpen(false)}>
        <div className="portrait-viewer-card" onClick={(event) => event.stopPropagation()}>
          <button ref={portraitClose} className="portrait-viewer-close" type="button" onClick={() => setPortraitOpen(false)} aria-label="Close portrait viewer">CLOSE <span aria-hidden="true">×</span></button>
          <img src={editorialPortrait} alt="Portrait of Arijit Saha" width="480" height="600" />
          <p>ARIJIT SAHA <span>·</span> COMPUTER SCIENCE &amp; ENGINEERING · CYBER SECURITY</p>
        </div>
      </div>}

      <footer className="site-footer">
        <div className="container footer-inner">
          <a className="wordmark" href="#home"><span className="wordmark-mark">AS<span>·</span></span><span className="wordmark-name">ARIJIT SAHA<small>BUILD · INNOVATE · SECURE</small></span></a>
          <p>Pre-final-year B.Tech · CSE (Cyber Security)</p>
          <a className="back-top" href="#home">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
