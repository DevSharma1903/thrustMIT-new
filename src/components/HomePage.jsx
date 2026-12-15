import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { archivedProjects, currentProject, vayuvegaStudyStations } from '../data/projects.js';
import { aboutTeamImage, getStaticPoster, homeGalleryItems, vayuvegaStudyPoster } from '../data/media.js';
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
const rocketArchive = archivedProjects.find((project) => project.id === 'vayuvega');

const ArchivePreview = ({ project, index, inline = false, navigate }) => (
  <aside
    className={`archive-preview-panel ${inline ? 'archive-preview-inline' : 'archive-preview-desktop'}`}
    aria-label="Selected archive project"
    aria-live="polite"
  >
    <div className="archive-preview-topline" aria-hidden="true">
      <span>PROJECT ARCHIVE</span>
      <span>{String(index).padStart(2, '0')} / {String(archivedProjects.length).padStart(2, '0')}</span>
    </div>
    <div className="archive-preview-frame">
      {(inline ? [project] : archivedProjects).map((visualProject) => {
        const poster = getStaticPoster(visualProject.posterId);
        const selected = visualProject.id === project.id;
        return (
          <img
            key={poster.id}
            className={selected ? 'is-active' : ''}
            src={poster.src}
            alt={selected ? poster.alt : ''}
            aria-hidden={!selected}
            loading="lazy"
          />
        );
      })}
      <div className="archive-preview-overlay" aria-hidden="true">
        <span>ILLUSTRATIVE ARCHIVE ART</span>
        <strong key={project.id}>{project.name}</strong>
      </div>
    </div>
    <div className="archive-preview-meta">
      <p>{homeContent.archive.previewStatus}</p>
      <a className="text-link" href={`/projects/${project.id}`} onClick={(event) => navigate(event, `/projects/${project.id}`)}>
        Open {project.name} record <ArrowUpRight size={14} aria-hidden="true" />
      </a>
    </div>
    <div className="archive-preview-index" aria-hidden="true">
      {archivedProjects.map((entry) => <span key={entry.id} className={entry.id === project.id ? 'is-active' : ''} />)}
    </div>
  </aside>
);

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

const HomePage = ({ onNavigate, onOpenInquiry }) => {
  const cadSectionRef = useRef(null);
  const archiveKeyboardModeRef = useRef(false);
  const motionRef = useRef({
    focus: null,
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
  const [activeStationIndex, setActiveStationIndex] = useState(-1);
  const handleCadReady = useCallback((status) => setCadStatus(status), []);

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

    return () => {
      loadObserver?.disconnect();
      visibilityObserver?.disconnect();
    };
  }, [stageEligible]);

  const selectScanView = (index) => {
    setActiveStationIndex(index);
    motionRef.current.focus = index < 0 ? null : vayuvegaStudyStations[index].stop;
  };

  const navigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate(href);
  };

  const archiveIndex = archivedProjects.findIndex((project) => project.id === activeProject?.id) + 1;
  const teamPreview = teamMembers.slice(0, 4);
  const cadLive = stageEligible && cadRequested && cadStatus === 'ready';
  const cadInteractive = stageEligible && cadStatus !== 'error';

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

      <section id="cad-study" ref={cadSectionRef} className="cad-study" aria-labelledby="cad-study-title">
        <div className="cad-section-shell page-shell">
          <header className="cad-intro">
            <div>
              <span className="section-eyebrow">03 / ARCHIVE MODEL · PRIOR SEASON</span>
              <h2 id="cad-study-title">{rocketArchive.name}, in profile.</h2>
            </div>
            <p>{cadInteractive
              ? 'Explore a prior-season CAD study. Choose a point along the airframe to bring that part of the model into view.'
              : 'A static view of the archived, prior-season CAD model.'}</p>
          </header>

          <div className={`cad-visual-frame${cadInteractive ? '' : ' is-static'}`}>
            <div className="cad-stage-canvas">
              <img
                className={`cad-poster-fallback${cadLive ? ' is-hidden' : ''}`}
                src={vayuvegaStudyPoster.src}
                alt={vayuvegaStudyPoster.alt}
                loading="lazy"
              />
              {stageEligible && cadRequested && (
                <StageErrorBoundary fallback={null} onError={() => setCadStatus('error')}>
                  <Suspense fallback={null}>
                    <CurrentProjectCanvas
                      motionRef={motionRef}
                      active={cadVisible && documentVisible}
                      onReady={handleCadReady}
                    />
                  </Suspense>
                </StageErrorBoundary>
              )}
            </div>
            <div className="cad-frame-top" aria-hidden="true">
              <span>ARCHIVE / {rocketArchive.name.toUpperCase()}</span>
              <span>{cadLive ? 'INTERACTIVE MODEL' : 'STATIC STUDY'}</span>
            </div>
            {cadStatus === 'loading' && <span className="cad-viewer-status" role="status">Loading 3D study…</span>}
            {cadStatus === 'error' && <span className="cad-viewer-status" role="status">3D view unavailable. Showing the static study.</span>}
            {cadInteractive && <div className="cad-controls">
              <div className="cad-controls-summary" aria-live="polite">
                <span className="section-eyebrow">SELECT A VIEW</span>
                <strong key={activeStationIndex}>{activeStationIndex < 0 ? 'Full airframe' : vayuvegaStudyStations[activeStationIndex].title}</strong>
              </div>
              <button
                type="button"
                className={`cad-overview-button${activeStationIndex < 0 ? ' is-active' : ''}`}
                aria-pressed={activeStationIndex < 0}
                onClick={() => selectScanView(-1)}
                disabled={!cadLive}
              >
                Full view
              </button>
            </div>}

            {cadInteractive && <div className="cad-station-grid" role="group" aria-label="Airframe inspection points">
              {vayuvegaStudyStations.map((station, index) => (
                <button
                  key={station.id}
                  type="button"
                  className={`cad-station-card${activeStationIndex === index ? ' is-active' : ''}`}
                  aria-pressed={activeStationIndex === index}
                  onClick={() => selectScanView(index)}
                  disabled={!cadLive}
                >
                  <span className="cad-station-index">{station.index}</span>
                  <strong>{station.title}</strong>
                  <span className="cad-station-marker" aria-hidden="true" />
                </button>
              ))}
            </div>}
          </div>

          <div className="cad-stage-meta">
            <span>{!cadInteractive
              ? 'STATIC VIEW OF THE ARCHIVED CAD STUDY'
              : activeStationIndex < 0
                ? 'SELECT A POINT TO FOCUS · MOVE THE POINTER TO REVEAL THE CUTAWAY'
                : vayuvegaStudyStations[activeStationIndex].summary}</span>
            <a href={`/projects/${rocketArchive.id}`} onClick={(event) => navigate(event, `/projects/${rocketArchive.id}`)}>
              {rocketArchive.name} record <ArrowUpRight size={14} aria-hidden="true" />
            </a>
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
          <div
            className="archive-list"
            aria-label={homeContent.archive.ariaLabel}
            onKeyDownCapture={() => { archiveKeyboardModeRef.current = true; }}
            onPointerMoveCapture={(event) => {
              if (event.pointerType === 'mouse') archiveKeyboardModeRef.current = false;
            }}
          >
            {archivedProjects.map((project, index) => {
              const selected = activeProject?.id === project.id;
              return (
                <div className="archive-list-item" key={project.id}>
                  <button
                    type="button"
                    className={`archive-row${selected ? ' is-selected' : ''}`}
                    aria-pressed={selected}
                    onPointerEnter={(event) => {
                      if (!archiveKeyboardModeRef.current && event.pointerType === 'mouse' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                        setActiveProject(project);
                      }
                    }}
                    onFocus={() => setActiveProject(project)}
                    onClick={(event) => {
                      setActiveProject(project);
                      if (window.matchMedia('(max-width: 760px)').matches) {
                        const row = event.currentTarget;
                        requestAnimationFrame(() => row.scrollIntoView({
                          block: 'start',
                          behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
                        }));
                      }
                    }}
                  >
                    <span className="archive-row-index">{String(index + 1).padStart(2, '0')}</span>
                    <strong className="archive-row-name">{project.name}</strong>
                    <span className="archive-row-season">{project.seasonLabel || 'Archive record'}</span>
                    <ChevronRight size={18} aria-hidden="true" />
                  </button>
                  {selected && <ArchivePreview project={project} index={index + 1} inline navigate={navigate} />}
                </div>
              );
            })}
          </div>

          <ArchivePreview project={activeProject} index={archiveIndex} navigate={navigate} />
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
