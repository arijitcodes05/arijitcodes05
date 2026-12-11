import { useEffect, useMemo, useState } from 'react';
import portfolioPortrait from '../assets/portfolio-portrait.jpg';
import { achievements } from './data/achievements';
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

const navItems = [
  { id: 'about', label: 'Profile' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'work', label: 'Selected work' },
  { id: 'directory', label: 'Repository index' },
  { id: 'research', label: 'Research' },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="icon"><path d="M4 12 12 4M5 4h7v7" /></svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="icon"><path d="M2.5 8h10m-4-4 4 4-4 4" /></svg>
  );
}

function MarkIcon({ kind }: { kind: 'code' | 'shield' | 'database' | 'search' | 'mail' | 'menu' | 'close' | 'github' | 'linkedin' }) {
  const shared = { viewBox: '0 0 24 24', className: 'icon', 'aria-hidden': true as const };
  switch (kind) {
    case 'code': return <svg {...shared}><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14" /></svg>;
    case 'shield': return <svg {...shared}><path d="M12 3 19 6v5c0 4.5-2.8 7.8-7 10-4.2-2.2-7-5.5-7-10V6l7-3Z" /><path d="m9 12 2 2 4-4" /></svg>;
    case 'database': return <svg {...shared}><ellipse cx="12" cy="5" rx="7.5" ry="2.5" /><path d="M4.5 5v7c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5V5M4.5 12v7c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-7" /></svg>;
    case 'search': return <svg {...shared}><circle cx="10.8" cy="10.8" r="6.4" /><path d="m16 16 4.5 4.5" /></svg>;
    case 'mail': return <svg {...shared}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
    case 'menu': return <svg {...shared}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
    case 'close': return <svg {...shared}><path d="m6 6 12 12M18 6 6 18" /></svg>;
    case 'github': return <svg {...shared} className="icon icon-fill"><path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.55.1.75-.24.75-.53v-2.08c-3.05.67-3.7-1.3-3.7-1.3-.5-1.28-1.23-1.62-1.23-1.62-1-.69.08-.68.08-.68 1.12.08 1.71 1.14 1.71 1.14.99 1.7 2.6 1.2 3.24.92.1-.72.39-1.2.7-1.48-2.43-.28-4.99-1.22-4.99-5.42 0-1.2.43-2.17 1.14-2.94-.12-.28-.49-1.4.11-2.91 0 0 .93-.3 3.05 1.12a10.6 10.6 0 0 1 5.55 0c2.12-1.43 3.05-1.12 3.05-1.12.6 1.51.23 2.63.11 2.91.71.77 1.14 1.74 1.14 2.94 0 4.21-2.57 5.13-5.02 5.4.4.35.75 1.01.75 2.04v3.04c0 .3.2.64.76.53A11.1 11.1 0 0 0 12 .9Z" /></svg>;
    case 'linkedin': return <svg {...shared} className="icon icon-fill"><path d="M20.4 3H3.6c-.4 0-.6.3-.6.6v16.8c0 .3.2.6.6.6h16.8c.4 0 .6-.3.6-.6V3.6c0-.3-.2-.6-.6-.6ZM8.1 18H5.2V9.3h2.9V18ZM6.65 8.1a1.67 1.67 0 1 1 0-3.34 1.67 1.67 0 0 1 0 3.34ZM18 18h-2.9v-4.24c0-1.01-.02-2.31-1.4-2.31-1.4 0-1.61 1.09-1.61 2.24V18H9.2V9.3H12v1.19h.04c.39-.7 1.34-1.4 2.76-1.4 2.95 0 3.5 1.94 3.5 4.46V18Z" /></svg>;
  }
}

function SectionHeading({ number, eyebrow, title, copy }: { number: string; eyebrow: string; title: string; copy?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow"><span>{number}</span>{eyebrow}</p>
      <div className="section-heading-row">
        <h2>{title}</h2>
        {copy && <p className="section-copy">{copy}</p>}
      </div>
    </div>
  );
}

function ProjectCaseStudy({ project }: { project: ProjectRecord }) {
  return (
    <article className="case-study">
      <div className="case-topline">
        <span className="case-index">0{project.featuredOrder}</span>
        <span className="case-category">{project.category}</span>
        {project.status && <span className="case-status">{project.status}</span>}
      </div>
      <h3>{project.title}</h3>
      <p className="case-summary">{project.description}</p>
      <div className="case-details">
        <div><h4>Problem</h4><p>{project.problem}</p></div>
        <div><h4>Solution</h4><p>{project.solution}</p></div>
        <div><h4>Contribution</h4><p>{project.contribution}</p></div>
      </div>
      {project.technicalNote && <p className="case-note"><span>BOUNDARY</span>{project.technicalNote}</p>}
      <ul className="tag-list" aria-label={`${project.title} technology stack`}>
        {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
      </ul>
      <a className="text-link" href={project.repoUrl} target="_blank" rel="noreferrer">
        Repository <ArrowIcon diagonal />
      </a>
    </article>
  );
}

function OptionalSection({ title, items, render }: { title: string; items: unknown[]; render: () => React.ReactNode }) {
  if (!items.length) return null;
  return <section className="section optional-section"><div className="container"><SectionHeading number="—" eyebrow="ADDITIONAL RECORD" title={title} />{render()}</div></section>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All work');

  useEffect(() => {
    const targets = navItems.map((item) => document.getElementById(item.id)).filter((element): element is HTMLElement => Boolean(element));
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.15, 0.35, 0.6] });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  useEffect(() => {
    const revealTargets = document.querySelectorAll<HTMLElement>(
      '.section-heading, .profile-grid, .capability, .case-study, .directory-controls, .repository-item, .research-layout, .research-lower-grid, .education-record'
    );
    revealTargets.forEach((target) => target.classList.add('reveal-target'));
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          (entry.target as HTMLElement).classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -45px 0px' });
    revealTargets.forEach((target) => revealObserver.observe(target));
    return () => revealObserver.disconnect();
  }, []);

  const featuredProjects = projects.filter((project) => project.featuredOrder).sort((a, b) => (a.featuredOrder ?? 0) - (b.featuredOrder ?? 0));
  const categories = useMemo(() => ['All work', ...Array.from(new Set(projects.map((project) => project.category)))], []);
  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = activeCategory === 'All work' || project.category === activeCategory;
      const searchable = [project.title, project.description, project.category, ...project.technologies].join(' ').toLowerCase();
      return matchesCategory && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [activeCategory, query]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <a className="wordmark" href="#home" aria-label="Arijit Saha home">
            <span className="wordmark-mark">AS<span>·</span></span>
            <span className="wordmark-name">ARIJIT SAHA<small>ENGINEERING PORTFOLIO</small></span>
          </a>
          <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen((open) => !open)}>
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
          <div className="hero-grid-pattern" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
          <div className="container hero-content">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow"><span>PORTFOLIO / 01</span> CSE · CYBER SECURITY</p>
              <h1 id="hero-title">Arijit<br /><span>Saha</span></h1>
              <p className="hero-role">BACKEND ENGINEERING <i /> APPLICATION SECURITY</p>
              <p className="hero-intro">Third-year CSE (Cyber Security) student building practical backend software and exploring application security.</p>
              <p className="hero-tagline">{profile.tagline}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">Explore selected work <ArrowIcon /></a>
                <a className="button button-quiet" href={contact.githubUrl} target="_blank" rel="noreferrer"><MarkIcon kind="github" /> GitHub <ArrowIcon diagonal /></a>
              </div>
              <div className="hero-socials" aria-label="Professional profiles">
                <a href={contact.linkedinUrl} target="_blank" rel="noreferrer"><MarkIcon kind="linkedin" /> LinkedIn <ArrowIcon diagonal /></a>
                <a href={contact.emailUrl}><MarkIcon kind="mail" /> Email <ArrowIcon diagonal /></a>
              </div>
            </div>
            <div className="hero-portrait-wrap">
              <div className="portrait-index"><span className="pulse-dot" /> PROFILE / CYBER SECURITY</div>
              <div className="portrait-frame">
                <div className="portrait-frame-grid" aria-hidden="true" />
                <img src={portfolioPortrait} alt="Arijit Saha, open-source contributor" width="1250" height="1254" fetchPriority="high" />
                <div className="portrait-caption"><span>01 — BUILDER</span><span>BUILD / SECURE / SCALE</span></div>
              </div>
              <div className="portrait-side-label" aria-hidden="true">SYSTEMS<br />WITH INTENT</div>
            </div>
          </div>
          <div className="container hero-stack-shell">
            <div className="stack-label"><span>PROJECT STACK</span><span>TOOLS DOCUMENTED IN PUBLIC WORK</span></div>
            <div className="hero-stack" aria-label="Verified technologies">
              {['Python', 'FastAPI', 'Django', 'React / TypeScript', 'SQLite', 'MySQL'].map((item, index) => <span key={item}><i>0{index + 1}</i>{item}</span>)}
            </div>
          </div>
          <a className="hero-scroll" href="#about"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></a>
        </section>

        <section className="section profile-section" id="about">
          <div className="container">
            <SectionHeading number="01" eyebrow="PROFILE / DIRECTION" title="Engineering with clear intent." copy="Practical builds, inspectable decisions, and a steady focus on the fundamentals." />
            <div className="profile-grid">
              <div className="profile-copy"><p>{profile.about}</p><p>My public work ranges from Python utilities to web applications and security-analysis prototypes. I’m interested in research, thoughtful code review, and useful open-source software.</p></div>
              <aside className="profile-note"><span className="note-mark">AS<span>·</span></span><div><p className="eyebrow">CURRENT DIRECTION</p><h3>Software systems<br />with security in mind.</h3><p>Learning by implementing, reviewing, and refining real project work.</p></div></aside>
            </div>
          </div>
        </section>

        <section className="section capabilities-section" id="capabilities">
          <div className="container">
            <SectionHeading number="02" eyebrow="ENGINEERING CAPABILITIES" title="A toolkit built through projects." copy="Technologies and topics documented in public repositories. These are not proficiency ratings." />
            <div className="capability-grid">
              {skills.map((group, index) => (
                <article className="capability" key={group.id}>
                  <div className="capability-top"><span>0{index + 1}</span><span className="capability-rule" /></div>
                  <h3>{group.title}</h3>
                  <p>{group.summary}</p>
                  <ul className="tag-list">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section work-section" id="work">
          <div className="container">
            <SectionHeading number="03" eyebrow="SELECTED ENGINEERING WORK" title="Four projects. Four problem spaces." copy="Prototypes and learning work, presented with their scope and technical boundaries." />
            <div className="case-grid">{featuredProjects.map((project) => <ProjectCaseStudy key={project.id} project={project} />)}</div>
          </div>
        </section>

        <section className="section directory-section" id="directory">
          <div className="container">
            <SectionHeading number="04" eyebrow="REPOSITORY INDEX" title="The complete public workspace." copy="Search and filter the 11 public repositories, including this profile README." />
            <div className="directory-controls">
              <label className="search-field"><MarkIcon kind="search" /><span className="sr-only">Search repositories</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects, tools, or topics" /></label>
              <div className="filter-row" aria-label="Filter repositories by category">
                {categories.map((category) => <button key={category} type="button" className={activeCategory === category ? 'filter-chip is-selected' : 'filter-chip'} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>)}
              </div>
            </div>
            <div className="directory-meta"><span>{filteredProjects.length} {filteredProjects.length === 1 ? 'repository' : 'repositories'}</span><span>11 PUBLIC REPOSITORIES</span></div>
            {filteredProjects.length ? (
              <div className="repository-grid">
                {filteredProjects.map((project) => (
                  <article className="repository-item" key={project.id}>
                    <div className="repository-top"><span className="repo-category">{project.category}</span><a className="repo-open" href={project.repoUrl} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} repository`}><ArrowIcon diagonal /></a></div>
                    <h3><a href={project.repoUrl} target="_blank" rel="noreferrer">{project.title}</a></h3>
                    <p>{project.description}</p>
                    <ul className="tag-list">{project.technologies.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}</ul>
                  </article>
                ))}
              </div>
            ) : <p className="empty-state">No repositories match that search. Try a different phrase or category.</p>}
          </div>
        </section>

        <section className="section research-section" id="research">
          <div className="container">
            <SectionHeading number="05" eyebrow="RESEARCH / PUBLICATION" title="Research grounded in engineering." copy="One verified co-authored paper is listed in the project records." />
            <div className="research-layout">
              {research.map((item) => (
                <article className="research-record" key={item.id}>
                  <div className="research-year"><span>{item.year}</span><i />{item.venue}</div>
                  <div className="research-body"><p className="eyebrow">{item.role.toUpperCase()} / PROCEEDINGS</p><h3>{item.title}</h3><p>{item.venue}{item.pages ? ` · pp. ${item.pages}` : ''}</p><div className="research-links">{item.doiUrl && <a className="text-link" href={item.doiUrl} target="_blank" rel="noreferrer">DOI <ArrowIcon diagonal /></a>}{item.directoryUrl && <a className="text-link" href={item.directoryUrl} target="_blank" rel="noreferrer">Research directory <ArrowIcon diagonal /></a>}</div></div>
                </article>
              ))}
              {education.length > 0 && <aside className="education-record"><p className="eyebrow">EDUCATION</p>{education.map((item) => <div key={item.id}><h3>{item.program}</h3><p>{item.stage}</p><p>{item.focus}</p>{item.institution && <p>{item.institution}</p>}</div>)}</aside>}
            </div>
            <div className="research-lower-grid">
              <article className="approach-panel"><p className="eyebrow">ENGINEERING APPROACH</p><h3>Make the system<br />understandable.</h3><p>{profile.engineeringApproach}</p></article>
              <article className="focus-panel"><p className="eyebrow">CURRENT FOCUS</p><h3>Build. Study. Refine.</h3><p>{profile.focus}</p></article>
            </div>
          </div>
        </section>

        <OptionalSection title="Experience" items={experience} render={() => <div className="optional-grid">{experience.map((item) => <article className="repository-item" key={item.id}><h3>{item.role}</h3><p>{item.organization}</p><p>{item.summary}</p></article>)}</div>} />
        <OptionalSection title="Certifications" items={certifications} render={() => <div className="optional-grid">{certifications.map((item) => <article className="repository-item" key={item.id}><h3>{item.name}</h3><p>{item.issuer}{item.date ? ` · ${item.date}` : ''}</p>{item.credentialUrl && <a className="text-link" href={item.credentialUrl}>Credential <ArrowIcon diagonal /></a>}</article>)}</div>} />
        <OptionalSection title="Achievements & activities" items={achievements} render={() => <div className="optional-grid">{achievements.map((item) => <article className="repository-item" key={item.id}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>} />
        <OptionalSection title="Open-source contributions" items={contributions} render={() => <div className="optional-grid">{contributions.map((item) => <article className="repository-item" key={item.id}><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>} />

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div><p className="eyebrow"><span>06</span> CONTACT / COLLABORATION</p><h2>Let’s build something<br /><span>useful and secure.</span></h2><p>Open to collaboration, technical discussions, and open-source contributions around backend engineering and application security.</p></div>
            <div className="contact-actions"><a className="button button-primary" href={contact.emailUrl}><MarkIcon kind="mail" /> {contact.email} <ArrowIcon diagonal /></a><a className="contact-line" href={contact.linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <ArrowIcon diagonal /></a><a className="contact-line" href={contact.githubUrl} target="_blank" rel="noreferrer">GitHub <ArrowIcon diagonal /></a></div>
          </div>
        </section>
      </main>

      <footer className="site-footer"><div className="container footer-inner"><a className="wordmark" href="#home"><span className="wordmark-mark">AS<span>·</span></span><span className="wordmark-name">ARIJIT SAHA<small>BUILD / INNOVATE / SECURE</small></span></a><p>Engineering portfolio · CSE / Cyber Security</p><a className="back-top" href="#home">Back to top ↑</a></div></footer>
    </>
  );
}
