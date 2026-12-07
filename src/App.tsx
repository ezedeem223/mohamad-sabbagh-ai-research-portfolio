import { useEffect, useState } from 'react';
import { ArrowUpRight, Github, Moon, Sun } from 'lucide-react';
import { assetUrl, documentUrl, portfolio, portfolioRepository, type Metric, type Project } from './content';

function OutLink({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight aria-hidden="true" size={15} /></a>;
}
function MetricReadout({ metric, primary = false }: { metric: Metric; primary?: boolean }) {
  return <div className={primary ? 'metric metric-primary' : 'metric'} data-claim={metric.id}>
    <a href={metric.evidence_url} className="metric-value" aria-label={`${metric.value}: ${metric.label}; ${metric.scope}`}>{metric.value}</a>
    <span className="metric-label">{metric.label}</span><span className="metric-scope">{metric.scope}</span>
  </div>;
}
function Header() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try { const saved = localStorage.getItem('portfolio-theme'); if (saved === 'light' || saved === 'dark') return saved; } catch { /* Optional storage. */ }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Works with storage blocked. */ }
  }, [theme]);
  return <header className="site-header"><div className="container header-inner">
    <a href="#top" className="brand" aria-label="Mohamad Sabbagh, back to top"><span className="monogram" aria-hidden="true">MS</span><span>Mohamad Sabbagh</span></a>
    <nav aria-label="Main navigation"><a href="#research">Research</a><a href="#methods">Methods</a><a href="#evidence">Evidence</a><a href="#about">About</a></nav>
    <button className="theme-toggle" type="button" aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`} onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      {theme === 'light' ? <Moon size={19} aria-hidden="true" /> : <Sun size={19} aria-hidden="true" />}<span className="sr-only">Change color theme</span>
    </button>
  </div></header>;
}
function Hero() {
  const p = portfolio.profile;
  return <section className="hero container" aria-labelledby="identity"><div className="hero-main">
    <p className="eyebrow">{p.status}</p><h1 id="identity">{p.name}</h1><p className="headline">{p.headline}</p><p className="topic-line">{p.topics}</p><p className="introduction">{p.introduction}</p>
    <div className="hero-actions"><a className="button-primary" href="#research">Explore research <span aria-hidden="true">↓</span></a><a className="button-secondary" href={documentUrl('docs/ONE_PAGE_RESEARCH_DOSSIER.md')}>Research overview <ArrowUpRight size={15} aria-hidden="true" /></a></div>
  </div><div className="hero-note"><span className="section-kicker">The question connecting my work</span><p>{p.question}</p><div className="plain-links"><OutLink href={p.github}><Github size={17} aria-hidden="true" />GitHub</OutLink><OutLink href={p.linkedin}>LinkedIn</OutLink></div></div></section>;
}
function ProjectIndex() {
  return <nav className="project-index container" aria-label="Six research projects"><span className="index-label">Selected work</span><div>{portfolio.projects.map(p => <a key={p.id} href={`#${p.id}`}><span className="index-number">0{p.review_order}</span>{p.short_title}</a>)}</div></nav>;
}
function FeaturedResearch({ project: p }: { project: Project }) {
  return <section id="research" className="section container" aria-labelledby="research-title"><div className="section-heading"><span className="section-kicker">01 / Featured research</span><h2 id="research-title">Representations for temporal prediction.</h2></div>
    <article id={p.id} className="featured-project" aria-labelledby="world-models-title" data-project={p.id}><div className="feature-main"><div className="feature-copy">
      <p className="project-domain">Generative video · Action-conditioned dynamics</p><h3 id="world-models-title"><a href={p.repository_url}>{p.title}</a></h3><MetricReadout metric={p.metrics[0]} primary /><p className="feature-training-signal"><a href={p.metrics[1].evidence_url}>{p.metrics[1].value} {p.metrics[1].label}</a><span>{p.metrics[1].scope}</span></p><p className="feature-description">{p.summary}</p>
      <p className="scientific-scope"><strong>Reconstruction qualified.</strong> The subsequent dynamics intervention improved selected action-response signals but failed joint qualification and was not adopted. This does not establish held-out physical prediction.</p>
      <div className="project-links"><OutLink href={p.links.evidence}>Research report</OutLink><OutLink href={p.links.implementation}>Implementation</OutLink><OutLink href={p.evidence_links.find(e => e.path === 'results/README.md')!.url}>Results</OutLink><OutLink href={documentUrl(p.brief_path)}>Brief</OutLink></div>
    </div><div className="feature-visual"><figure><a href={p.visual.source_url}><img src={assetUrl(p.visual.path)} alt={p.visual.alt} width="480" height="444" fetchPriority="high" /></a><figcaption>{p.visual.caption}</figcaption></figure><div className="feature-methods"><span className="section-kicker">Built and evaluated</span><p>Discrete representation recovery, recursive latent generation, functional cache gradients, exact dependency algorithms and distributed numerical engineering.</p><OutLink href={p.evidence_links.find(e => e.path === 'docs/EXPANSION_VALUE_MAP.md')!.url}>Six pillars · 21 mapped contributions</OutLink></div></div></div>
    <div className="engineering-metrics">{p.metrics.slice(2).map(m => <MetricReadout key={m.id} metric={m} />)}</div><p className="access-line"><strong>Available:</strong> {p.availability} <OutLink href={`${p.repository_url}/releases/tag/v0.1.0`}>Source release</OutLink></p></article>
  </section>;
}
function ProjectCard({ project: p }: { project: Project }) {
  return <article className={`project-card project-${p.id}`} id={p.id} data-project={p.id} aria-labelledby={`${p.id}-title`}>
    <div className="card-topline"><span className="index-number">0{p.review_order}</span><span className="project-domain">{p.role}</span></div>
    <figure><a href={p.visual.source_url}><img src={assetUrl(p.visual.path)} alt={p.visual.alt} width="720" height="405" loading="lazy" /></a><figcaption>{p.visual.caption}</figcaption></figure>
    <h3 id={`${p.id}-title`}><a href={p.repository_url}>{p.title}</a></h3><p className="project-summary">{p.summary}</p><ul className="method-list" aria-label={`${p.short_title} methods`}>{p.methods.map(m => <li key={m}>{m}</li>)}</ul><MetricReadout metric={p.metrics[0]} />
    <p className="card-scope">{p.limitation}</p><div className="project-links"><OutLink href={p.links.implementation}>Code</OutLink><OutLink href={documentUrl(p.brief_path)}>Brief</OutLink><OutLink href={p.links.evidence}>Evidence</OutLink>{p.id === 'waste' && <OutLink href={p.evidence_links.find(e => e.path.startsWith('models/'))!.url}>Checkpoint</OutLink>}</div>
    <div className="artifact-line"><span>Inspect directly</span>{p.evidence_links.slice(0, 3).map(e => <a key={e.url} href={e.url}>{e.label}</a>)}</div>
    <details className="more-evidence"><summary>More evidence &amp; access</summary><p>{p.availability}</p><ul>{p.evidence_links.slice(3).map(e => <li key={e.url}><a href={e.url}>{e.label}</a></li>)}</ul></details>
  </article>;
}
function SelectedProjects() {
  return <section id="projects" className="section container" aria-labelledby="projects-title"><div className="section-heading"><span className="section-kicker">02 / Selected research &amp; engineering</span><h2 id="projects-title">Different problems. Concrete mechanisms.</h2><p className="section-description">From calibrated biomedical signals to hybrid vision, multimodal reports, delivered models and statistical evaluation.</p></div><div className="projects-grid">{portfolio.projects.slice(1).map(p => <ProjectCard key={p.id} project={p} />)}</div></section>;
}
function Methods() {
  return <section id="methods" className="section methods-section" aria-labelledby="methods-title"><div className="container"><div className="section-heading"><span className="section-kicker">03 / Research focus &amp; methods</span><h2 id="methods-title">The engineering behind the findings.</h2></div>
    <div className="capabilities-grid">{portfolio.capability_groups.map((g, index) => <article key={g.id}><span className="index-number">0{index + 1}</span><h3>{g.title}</h3><p>{g.summary}</p><p className="capability-areas">{g.areas.join(' · ')}</p><a href={g.evidence_url}>Inspect source <ArrowUpRight size={15} aria-hidden="true" /></a></article>)}</div>
    <div className="directions"><h3>Research directions</h3><p>{portfolio.profile.research_directions}</p><OutLink href={documentUrl('docs/RESEARCH_STATEMENT.md')}>Read my research statement</OutLink></div></div></section>;
}
function Evidence() {
  return <section id="evidence" className="section container evidence-section" aria-labelledby="evidence-title"><div className="section-heading"><span className="section-kicker">04 / Evidence &amp; reproducibility</span><h2 id="evidence-title">A direct route from claim to source.</h2></div><div className="evidence-layout"><p className="large-prose">Explore the recorded findings, inspect their mechanisms, or follow the original reproduction routes. Implemented source, historical runs, synthetic checks and future protocols retain separate scopes.</p><div className="document-links">
    <a href={documentUrl('docs/EVIDENCE_TRACEABILITY_MATRIX.md')}><span>Evidence register<small>Claims, numerical scopes, revisions and source artifacts</small></span><ArrowUpRight aria-hidden="true" /></a>
    <a href={documentUrl('docs/SOURCE_OF_TRUTH.md')}><span>Project evidence &amp; availability<small>Public source, checkpoints, external assets and limits</small></span><ArrowUpRight aria-hidden="true" /></a>
    <a href={documentUrl('docs/AI_RESEARCH_READINESS_SCORECARD.md')}><span>Research &amp; engineering capabilities<small>Eight areas, source mechanisms and contribution routes</small></span><ArrowUpRight aria-hidden="true" /></a>
    </div></div><p className="evidence-boundary">Scientific repositories preserve their original attribution and licensing. No clinical, aviation-certification, operational-forecasting or independent held-out world-model validation is implied by this portfolio.</p></section>;
}
function ReadingGuide() {
  const routes = [
    { depth: 'Overview', title: 'The six projects and their central findings', path: 'docs/ONE_PAGE_RESEARCH_DOSSIER.md' },
    { depth: 'Methods', title: 'Research questions, systems and evaluation', path: 'docs/RESEARCH_STATEMENT.md' },
    { depth: 'Deep technical', title: 'Code, numerical evidence and reproduction paths', path: 'docs/PROFESSOR_READING_PATH.md' },
  ];
  return <section className="section container reading-section" aria-labelledby="reading-title"><div className="section-heading"><span className="section-kicker">05 / Research reading guide</span><h2 id="reading-title">Choose your reading depth.</h2></div><div className="reading-grid">{routes.map(r => <a key={r.depth} href={documentUrl(r.path)}><span>{r.depth}</span><h3>{r.title}</h3><ArrowUpRight size={20} aria-hidden="true" /></a>)}</div></section>;
}
function Footer() {
  return <footer id="about" className="site-footer"><span id="contact" aria-hidden="true" /><div className="container footer-main"><div><p className="section-kicker">About &amp; links</p><h2>{portfolio.profile.name}</h2><p>{portfolio.profile.status}. My work connects visual representations, generative modeling, numerical methods and evidence-linked machine learning systems.</p></div><div className="footer-links"><OutLink href={portfolio.profile.github}>GitHub</OutLink><OutLink href={portfolio.profile.linkedin}>LinkedIn</OutLink><OutLink href={portfolioRepository}>Portfolio source</OutLink><OutLink href={documentUrl('docs/ONE_PAGE_RESEARCH_DOSSIER.md')}>Research overview</OutLink></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} Mohamad Sabbagh</span><a href={documentUrl('NOTICE')}>Attribution &amp; terms</a><span>Six research &amp; engineering projects</span></div></footer>;
}
export default function App() {
  return <><a className="skip-link" href="#main">Skip to content</a><Header /><main id="main"><div id="top" /><Hero /><ProjectIndex /><FeaturedResearch project={portfolio.projects[0]} /><SelectedProjects /><Methods /><Evidence /><ReadingGuide /></main><Footer /></>;
}
