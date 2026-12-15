import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronRight, Eye, Layers, Shield } from 'lucide-react';
import { archivedProjects, currentProject } from '../data/projects.js';
import { aboutTeamImage, getStaticPoster, homeGalleryItems } from '../data/media.js';
import { subsystems } from '../data/subsystems.js';
import { teamMembers, teamSections } from '../data/team.js';
import { sponsors } from '../data/sponsors.js';
import { homeContent } from '../data/site.js';
import { projectsIndexPath } from '../projectArchiveRoute.js';
import HeroSection from './HeroSection.jsx';
import StageErrorBoundary from './StageErrorBoundary.jsx';
import VideoGallery from './VideoGallery.jsx';
import Contact from './Contact.jsx';

const CurrentProjectCanvas = lazy(() => import('./CurrentProjectCanvas.jsx'));
const CAD_POSTER = '/posters/current-project-study.webp';

const supportsWebGLStage = () => {
  if (typeof window === 'undefined') return false;
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const limitedMemory = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2;
  const limitedCpu = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;
  if (reducedMotion || connection?.saveData || limitedMemory || limitedCpu || !('WebGLRenderingContext' in window)) {
    return false;
  }

  try {
    const probe = document.createElement('canvas');
    const context = probe.getContext('webgl2', { failIfMajorPerformanceCaveat: true })
      || probe.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    const release = context?.getExtension('WEBGL_lose_context');
    if (!release) return false;
    release.loseContext();
    return true;
  } catch {
    return false;
  }
};

const VIEW_MODES = [
  { id: 'cutaway', label: 'Cursor cutaway', icon: Eye },
  { id: 'internal', label: 'Internal assembly', icon: Layers },
  { id: 'exterior', label: 'Outer airframe', icon: Shield }
];

const ROCKET_STATIONS = [
  {
    id: 'aerodynamics',
    index: '01',
    title: 'Nosecone & Aerodynamics',
    summary: 'Fins, nose cone, and transition geometry shaped across Mach regimes.',
    stop: 0.08
  },
  {
    id: 'avionics',
    index: '02',
    title: 'Avionics & Payload Bay',
    summary: 'Flight computers, sensor fusion, telemetry, and modular payload integration.',
    stop: 0.36
  },
  {
    id: 'structures',
    index: '03',
    title: 'Structures & Recovery',
    summary: 'Metallic and composite airframe housing dual-deployment recovery systems.',
    stop: 0.64
  },
  {
    id: 'propulsion',
    index: '04',
    title: 'Propulsion & Fin Can',
    summary: 'Solid motor casing, propellant grain geometry, nozzle, and fin assembly.',
    stop: 0.92
  }
];

const HomePage = ({ onNavigate, onOpenInquiry }) => {
  const cadSectionRef = useRef(null);
  const cadProgressBarRef = useRef(null);
  const motionRef = useRef({
    scroll: 0,
    localX: 0,
    localY: 0,
    nx: 0,
    ny: 0,
    pointerActive: false,
    reducedMotion: false
  });
  const [activeProject, setActiveProject] = useState(archivedProjects[0]);
  const [stageEligible, setStageEligible] = useState(() => supportsWebGLStage());
  const [cadRequested, setCadRequested] = useState(false);
  const [cadVisible, setCadVisible] = useState(false);
  const [cadStatus, setCadStatus] = useState('idle');
  const [documentVisible, setDocumentVisible] = useState(() => !document.hidden);
  const [viewMode, setViewMode] = useState('cutaway');
  const [activeStationIndex, setActiveStationIndex] = useState(0);

  useEffect(() => {
    const onVisibility = () => setDocumentVisible(!document.hidden);
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionRef.current.reducedMotion = reducedMotionQuery.matches;
    const onMotionChange = () => {
      motionRef.current.reducedMotion = reducedMotionQuery.matches;
      setStageEligible(supportsWebGLStage());
    };

    document.addEventListener('visibilitychange', onVisibility);
    reducedMotionQuery.addEventListener?.('change', onMotionChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      reducedMotionQuery.removeEventListener?.('change', onMotionChange);
    };
  }, []);

  useEffect(() => {
    const node = cadSectionRef.current;
    if (!node) return undefined;

    let loadObserver;
    let visibilityObserver;
    if (stageEligible && 'IntersectionObserver' in window) {
      loadObserver = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        setCadRequested(true);
        loadObserver.disconnect();
      }, { rootMargin: '260px 0px', threshold: 0.01 });

      visibilityObserver = new IntersectionObserver(([entry]) => {
        setCadVisible(entry.isIntersecting);
      }, { threshold: 0.01 });

      loadObserver.observe(node);
      visibilityObserver.observe(node);
    }

    const updateScanProgress = () => {
      const section = cadSectionRef.current;
      if (!section) return;
      const headerHeight = 76;
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(section.offsetHeight - (window.innerHeight - headerHeight), 1);
      const raw = (headerHeight - rect.top) / scrollable;
      const progress = Math.max(0, Math.min(1, raw));
      motionRef.current.scroll = progress;

      if (cadProgressBarRef.current) {
        cadProgressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      const nextStation = ROCKET_STATIONS.reduce((bestIdx, station, idx) => (
        Math.abs(station.stop - progress) < Math.abs(ROCKET_STATIONS[bestIdx].stop - progress) ? idx : bestIdx
      ), 0);
      setActiveStationIndex((prev) => (prev === nextStation ? prev : nextStation));
    };

    updateScanProgress();
    window.addEventListener('scroll', updateScanProgress, { passive: true });
    window.addEventListener('resize', updateScanProgress, { passive: true });

    return () => {
      loadObserver?.disconnect();
      visibilityObserver?.disconnect();
      window.removeEventListener('scroll', updateScanProgress);
      window.removeEventListener('resize', updateScanProgress);
    };
  }, [stageEligible]);

  const jumpToStation = (stop) => {
    const section = cadSectionRef.current;
    if (!section) return;
    const headerHeight = 76;
    const scrollable = Math.max(section.offsetHeight - (window.innerHeight - headerHeight), 1);
    const targetY = section.offsetTop - headerHeight + stop * scrollable;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: targetY, behavior: reducedMotion ? 'instant' : 'smooth' });
  };

  const navigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate(href);
  };

  const archivePoster = getStaticPoster(activeProject?.posterId);
  const archiveIndex = archivedProjects.findIndex((project) => project.id === activeProject?.id) + 1;
  const teamPreview = teamMembers.slice(0, 4);
  const cadLive = stageEligible && cadRequested && cadStatus === 'ready';

  return (
    <div className="home-page">
      <HeroSection onNavigate={onNavigate} />

      <section id="current-project" className="home-section home-season-mission page-shell" aria-labelledby="current-season-title">
        <div className="season-mission-grid">
          <div id="mission" className="mission-card">
            <span className="section-eyebrow">{homeContent.mission.index}</span>
            <h2 className="mission-heading">{homeContent.mission.title}</h2>
            <p className="mission-lead">{homeContent.mission.description}</p>
            <blockquote className="mission-quote">{homeContent.mission.statement}</blockquote>

            <figure className="mission-photo">
              <img src={aboutTeamImage.src} alt={aboutTeamImage.alt} loading="lazy" />
              <figcaption>
                <span>{homeContent.mission.imageLabel}</span>
                <span>{homeContent.mission.imageTag}</span>
              </figcaption>
            </figure>

            <a className="text-link" href="/team" onClick={(event) => navigate(event, '/team')}>
              Meet the people behind the work <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="current-season-card">
            <div className="current-season-top">
              <span className="section-eyebrow">{homeContent.currentProject.index}</span>
              <span className="status-badge">
                <i aria-hidden="true" />
                {homeContent.currentProject.statusLabel}
              </span>
            </div>
            <h2 id="current-season-title">{currentProject.displayStatus}</h2>
            <p className="current-season-copy">{homeContent.currentProject.detailsNote}</p>

            <div className="payload-panel">
              <span className="payload-kicker">THIS SEASON&apos;S PAYLOAD</span>
              <div className="payload-header">
                <strong>{currentProject.payload.displayName}</strong>
                <span>{currentProject.payload.displayStatus}</span>
              </div>
              <p>The rover is the payload for the current season; mission objectives and technical specifications will be published once approved.</p>
            </div>

            <div className="current-season-actions">
              <button className="pill-button pill-button-accent" type="button" onClick={onOpenInquiry}>
                {homeContent.currentProject.askAction}
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <a className="text-link" href={projectsIndexPath} onClick={(event) => navigate(event, projectsIndexPath)}>
                View projects &amp; archive <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="subsystems" className="home-section home-subsystems page-shell" aria-labelledby="subsystems-title">
        <div className="section-intro-row">
          <div>
            <span className="section-eyebrow">{homeContent.disciplines.index}</span>
            <h2 id="subsystems-title">{homeContent.disciplines.title}</h2>
          </div>
          <p>{homeContent.disciplines.description}</p>
        </div>

        <div className="subsystem-list">
          {subsystems.map((subsystem, index) => (
            <details key={subsystem.id} className="subsystem-item">
              <summary className="subsystem-summary">
                <span className="subsystem-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="subsystem-title">{subsystem.name}</span>
                <span className="subsystem-tagline">{subsystem.description}</span>
                <span className="subsystem-toggle" aria-hidden="true">
                  <ChevronRight size={17} />
                </span>
              </summary>
              <div className="subsystem-body">
                <p>{subsystem.details}</p>
                <div className="subsystem-meta">
                  <ul>
                    {subsystem.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                  <a className="text-link" href="/team" onClick={(event) => navigate(event, '/team')}>
                    Explore {subsystem.name} team <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section id="cad-study" ref={cadSectionRef} className="cad-scroll-stage" aria-labelledby="cad-study-title">
        <div className="cad-sticky-viewport">
          <div className="cad-stage-header page-shell">
            <div>
              <span className="section-eyebrow">04 / VEHICLE CAD STUDY · PRIOR SEASON · VAYUVEGA</span>
              <h2 id="cad-study-title">Vayuvega horizontal scan.</h2>
            </div>

            <div className="cad-mode-group" role="toolbar" aria-label="Vayuvega 3D inspection modes">
              {VIEW_MODES.map((mode) => {
                const Icon = mode.icon;
                const active = viewMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    className={`cad-control-btn${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => setViewMode(mode.id)}
                    disabled={!cadLive}
                  >
                    <Icon size={14} aria-hidden="true" />
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="cad-stage-canvas">
            <img
              className={`cad-poster-fallback${cadLive ? ' is-hidden' : ''}`}
              src={CAD_POSTER}
              alt="Static fallback visual for Vayuvega airframe CAD study; current-season project details are in preparation."
              loading="lazy"
            />
            {stageEligible && cadRequested && (
              <StageErrorBoundary fallback={null} onError={() => setCadStatus('error')}>
                <Suspense fallback={null}>
                  <CurrentProjectCanvas
                    motionRef={motionRef}
                    active={cadVisible && documentVisible}
                    viewMode={viewMode}
                    onReady={(status) => setCadStatus(status)}
                  />
                </Suspense>
              </StageErrorBoundary>
            )}
          </div>

          <div className="cad-stage-bottom page-shell">
            <div className="cad-progress-track" aria-hidden="true">
              <span ref={cadProgressBarRef} className="cad-progress-fill" />
            </div>

            <div className="cad-station-grid" role="tablist" aria-label="Airframe scan stations">
              {ROCKET_STATIONS.map((station, index) => {
                const active = activeStationIndex === index;
                return (
                  <button
                    key={station.id}
                    type="button"
                    className={`cad-station-card${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => jumpToStation(station.stop)}
                  >
                    <span className="cad-station-index">{station.index}</span>
                    <strong>{station.title}</strong>
                    <p>{station.summary}</p>
                  </button>
                );
              })}
            </div>

            <div className="cad-stage-meta">
              <span>SCROLL TO SCAN NOSECONE → FINS · HOVER FOR LIQUID X-RAY CUTAWAY</span>
              <a href="/projects/vayuvega" onClick={(event) => navigate(event, '/projects/vayuvega')}>
                Vayuvega record <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="home-section home-archive-section page-shell" aria-labelledby="archive-title">
        <div className="section-intro-row">
          <div>
            <span className="section-eyebrow">05 / ARCHIVE</span>
            <h2 id="archive-title">Built across seasons.</h2>
          </div>
          <div className="archive-intro-aside">
            <p>{homeContent.archive.description}</p>
            <a className="pill-button pill-button-outline" href={projectsIndexPath} onClick={(event) => navigate(event, projectsIndexPath)}>
              Explore full archive <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="archive-split">
          <div className="archive-list" aria-label={homeContent.archive.ariaLabel}>
            {archivedProjects.map((project, index) => {
              const selected = activeProject?.id === project.id;
              return (
                <a
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className={`archive-row${selected ? ' is-selected' : ''}`}
                  onMouseEnter={() => setActiveProject(project)}
                  onFocus={() => setActiveProject(project)}
                  onClick={(event) => navigate(event, `/projects/${project.id}`)}
                >
                  <span className="archive-row-index">{String(index + 1).padStart(2, '0')}</span>
                  <strong className="archive-row-name">{project.name}</strong>
                  <span className="archive-row-season">{project.seasonLabel || 'Archive record'}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              );
            })}
          </div>

          <aside className="archive-preview-panel" aria-live="polite">
            <div className="archive-preview-frame">
              <img key={archivePoster?.id} src={archivePoster?.src} alt={archivePoster?.alt || ''} loading="lazy" />
            </div>
            <div className="archive-preview-meta">
              <span>{homeContent.archive.previewLabel} · {String(archiveIndex).padStart(2, '0')}</span>
              <strong>{activeProject?.name}</strong>
              <p>{homeContent.archive.previewStatus}</p>
              <a className="text-link" href={`/projects/${activeProject?.id}`} onClick={(event) => navigate(event, `/projects/${activeProject?.id}`)}>
                Open {activeProject?.name} record <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section id="people" className="home-section home-people-section page-shell" aria-labelledby="people-title">
        <div className="section-intro-row">
          <div>
            <span className="section-eyebrow">06 / PEOPLE</span>
            <h2 id="people-title">{homeContent.people.title}</h2>
          </div>
          <div className="people-links-row">
            <a className="text-link" href="/team" onClick={(event) => navigate(event, '/team')}>
              {homeContent.people.actionLabel} <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a className="text-link" href="/alumni" onClick={(event) => navigate(event, '/alumni')}>
              Alumni archive <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="people-preview-grid">
          {teamPreview.map((member, index) => (
            <a
              key={member.id}
              className="person-card"
              href="/team"
              onClick={(event) => navigate(event, '/team')}
            >
              <div className="person-card-image">
                <img src={member.image} alt="" loading="lazy" />
              </div>
              <span className="person-card-tag">
                {String(index + 1).padStart(2, '0')} · {teamSections.find((section) => section.tag === member.tag)?.title || homeContent.people.roleFallback}
              </span>
              <strong>{member.name}</strong>
              <span className="person-card-role">{member.role}</span>
            </a>
          ))}
        </div>
      </section>

      <VideoGallery id="home-videos" limit={3} onNavigate={onNavigate} showAllLink title="From the field" eyebrow="07 / MOVING IMAGE" />

      <section className="home-section home-gallery-strip page-shell" aria-label="Selected field photography">
        <div className="gallery-strip-grid">
          {homeGalleryItems.slice(0, 4).map((item, index) => (
            <a
              key={item.id}
              href="/gallery"
              className="gallery-strip-item"
              onClick={(event) => navigate(event, '/gallery')}
            >
              <img src={item.src} alt={`thrustMIT field archive image ${String(index + 1).padStart(2, '0')}`} loading="lazy" />
              <span>ARCHIVE / {String(index + 1).padStart(2, '0')}</span>
            </a>
          ))}
        </div>
      </section>

      <section id="support" className="home-section home-support-section page-shell" aria-labelledby="support-title">
        <div className="section-intro-row">
          <div>
            <span className="section-eyebrow">08 / SUPPORT</span>
            <h2 id="support-title">{homeContent.supporters.title}</h2>
          </div>
          <p>{homeContent.supporters.description}</p>
        </div>

        <div className="sponsor-grid" aria-label={homeContent.supporters.ariaLabel}>
          {sponsors.map((sponsor) => {
            const inner = (
              <>
                {sponsor.logo ? <img src={sponsor.logo} alt={sponsor.name} loading="lazy" /> : <span>{sponsor.name}</span>}
              </>
            );
            return sponsor.website ? (
              <a key={sponsor.name} href={sponsor.website} target="_blank" rel="noopener noreferrer" className="sponsor-cell" aria-label={sponsor.name}>
                {inner}
              </a>
            ) : (
              <div key={sponsor.name} className="sponsor-cell">
                {inner}
              </div>
            );
          })}
        </div>
        <p className="support-review-note">{homeContent.supporters.reviewNote}</p>
      </section>

      <Contact onOpenInquiry={onOpenInquiry} />
    </div>
  );
};

export default HomePage;
