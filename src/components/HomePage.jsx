import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { currentProject, archivedProjects } from '../data/projects.js';
import { currentProjectStage, getStaticPoster, homeGalleryItems, aboutTeamImage } from '../data/media.js';
import { subsystems } from '../data/subsystems.js';
import { teamMembers, teamSections } from '../data/team.js';
import { sponsors } from '../data/sponsors.js';
import { homeContent } from '../data/site.js';
import Reveal from './Reveal.jsx';
import TelemetryDivider from './TelemetryDivider.jsx';
import Contact from './Contact.jsx';
import CurrentProjectVisual from './CurrentProjectVisual.jsx';

const SectionLabel = ({ children }) => <span className="section-index">{children}</span>;

const SectionIntro = ({ index, title, description, className = '' }) => (
  <div className={`section-intro ${className}`}>
    <SectionLabel>{index}</SectionLabel>
    <div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  </div>
);

const HomePage = ({ onNavigate }) => {
  const [activeProject, setActiveProject] = useState(archivedProjects[0]);
  const currentPoster = getStaticPoster(currentProject.posterId);
  const archivePoster = getStaticPoster(activeProject?.posterId);
  const teamPreview = teamMembers.slice(0, 4);

  return (
    <div className="home-page">
      <section className="hero-section section-frame" aria-labelledby="home-title">
        <div className="hero-copy">
          <Reveal variant="line"><SectionLabel>{homeContent.hero.index}</SectionLabel></Reveal>
          <Reveal variant="line" delay={0.08}>
            <h1 id="home-title">{homeContent.hero.title.split('\n').map((line, index) => <span key={line} className="hero-title-line">{line}{index === 0 && <br />}</span>)}</h1>
          </Reveal>
          <Reveal delay={0.12}><p className="hero-description">{homeContent.hero.description}</p></Reveal>
          <Reveal delay={0.18}>
            <div className="hero-actions">
              <a className="button-primary" href={homeContent.hero.primaryAction.href} onClick={(event) => { event.preventDefault(); onNavigate(homeContent.hero.primaryAction.href); }}>
                {homeContent.hero.primaryAction.label}<ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a className="button-text" href={homeContent.hero.secondaryAction.href} onClick={(event) => { event.preventDefault(); onNavigate(homeContent.hero.secondaryAction.href); }}>
                {homeContent.hero.secondaryAction.label}<span aria-hidden="true">↗</span>
              </a>
            </div>
          </Reveal>
          <div className="hero-footnote"><span>{homeContent.hero.location}</span><span>{homeContent.hero.domain}</span></div>
        </div>
        <Reveal className="hero-visual" delay={0.08}>
          <img src={currentPoster.src} alt={currentPoster.alt} fetchPriority="high" />
          <span className="visual-corner visual-corner-tl">+</span>
          <span className="visual-corner visual-corner-br">+</span>
            <div className="visual-caption"><span>{homeContent.hero.figureLabel}</span><span>{homeContent.hero.visualCaption}</span></div>
        </Reveal>
        <a className="hero-scroll" href="#mission" aria-label={homeContent.hero.scrollLabel}><ArrowDown size={15} />{homeContent.hero.scrollLabel}</a>
      </section>

      <section id="mission" className="mission-section section-frame">
        <SectionIntro index={homeContent.mission.index} title={homeContent.mission.title} description={homeContent.mission.description} />
        <TelemetryDivider />
        <div className="mission-detail-grid">
          <p className="mission-statement">{homeContent.mission.statement}</p>
          <figure className="mission-image">
            <img src={aboutTeamImage.src} alt={aboutTeamImage.alt} loading="lazy" />
            <figcaption><span>{homeContent.mission.imageLabel}</span><span>{homeContent.mission.imageTag}</span></figcaption>
          </figure>
        </div>
      </section>

      <section id="current-project" className="current-section section-frame">
        <SectionIntro index={homeContent.currentProject.index} title={homeContent.currentProject.title} description={homeContent.currentProject.description} />
        <div className="current-project-grid">
          <div className="current-project-copy">
            <span className="status-badge"><i aria-hidden="true" />{homeContent.currentProject.statusLabel}</span>
            <h3>{currentProject.displayStatus}</h3>
            <p>{homeContent.currentProject.detailsNote}</p>
            <a className="text-link" href="#contact" onClick={(event) => { event.preventDefault(); onNavigate('/#contact'); }}>{homeContent.currentProject.askAction} <ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
          <CurrentProjectVisual
            poster={{ ...currentPoster, src: currentProjectStage.posterUrl || currentPoster.src, alt: currentProjectStage.posterAlt || currentPoster.alt }}
            label={`${homeContent.currentProject.payloadLabel} / ${currentProject.payload.displayName.toUpperCase()}`}
            status={currentProject.payload.displayStatus}
            coordinate={homeContent.currentProject.posterCoordinate}
          />
        </div>
      </section>

      <section id="subsystems" className="disciplines-section section-frame">
        <SectionIntro index={homeContent.disciplines.index} title={homeContent.disciplines.title} description={homeContent.disciplines.description} />
        <div className="discipline-list">
          {subsystems.map((subsystem, index) => (
            <Reveal as="a" key={subsystem.id} className="discipline-row" href="/team" onClick={(event) => { event.preventDefault(); onNavigate('/team'); }}>
              <span className="row-index">{String(index + 1).padStart(2, '0')}</span>
              <span className="discipline-name">{subsystem.name}</span>
              <span className="discipline-description">{subsystem.description}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </section>

      <section id="projects" className="archive-section section-frame">
        <SectionIntro index={homeContent.archive.index} title={homeContent.archive.title} description={homeContent.archive.description} />
        <div className="archive-layout">
          <div className="archive-list" aria-label={homeContent.archive.ariaLabel}>
            {archivedProjects.map((project, index) => (
              <a
                key={project.id}
                href={`/projects/${project.id}`}
                className={`archive-row${activeProject?.id === project.id ? ' is-active' : ''}`}
                onMouseEnter={() => setActiveProject(project)}
                onFocus={() => setActiveProject(project)}
                onClick={(event) => { event.preventDefault(); onNavigate(`/projects/${project.id}`); }}
                aria-current={activeProject?.id === project.id ? 'true' : undefined}
              >
                <span className="row-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="archive-name">{project.name}</span>
                <span className="archive-season">{project.seasonLabel || homeContent.archive.rowFallback}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="archive-preview" aria-live="polite">
            <img key={archivePoster?.id} src={archivePoster?.src} alt={archivePoster?.alt || ''} loading="lazy" />
            <div className="archive-preview-meta"><span>{homeContent.archive.previewLabel}</span><strong>{activeProject?.name}</strong><span>{homeContent.archive.previewStatus}</span></div>
            <span className="preview-coordinate">{homeContent.archive.previewCoordinate} / {String(archivedProjects.findIndex((p) => p.id === activeProject?.id) + 1).padStart(2, '0')}</span>
          </div>
        </div>
      </section>

      <section id="people" className="people-section section-frame">
        <SectionIntro index={homeContent.people.index} title={homeContent.people.title} description={homeContent.people.description} />
        <div className="people-preview">
          {teamPreview.map((member, index) => (
            <Reveal as="a" key={member.id} className="person-preview" href="/team" onClick={(event) => { event.preventDefault(); onNavigate('/team'); }} delay={index * 0.06}>
              <div className="person-image"><img src={member.image} alt="" loading="lazy" /></div>
              <span className="person-order">{String(index + 1).padStart(2, '0')} / {teamSections.find((section) => section.tag === member.tag)?.title || homeContent.people.roleFallback}</span>
              <strong>{member.name}</strong>
              <span className="person-role">{member.role}</span>
            </Reveal>
          ))}
        </div>
        <a className="text-link people-link" href="/team" onClick={(event) => { event.preventDefault(); onNavigate('/team'); }}>{homeContent.people.actionLabel} <ArrowUpRight size={15} aria-hidden="true" /></a>
      </section>

      <section id="field-notes" className="media-section section-frame">
        <SectionIntro index={homeContent.media.index} title={homeContent.media.title} description={homeContent.media.description} />
        <div className="media-strip">
          {homeGalleryItems.slice(0, 4).map((item, index) => (
            <a key={item.id} href="/gallery" className={`media-tile media-tile-${index + 1}`} onClick={(event) => { event.preventDefault(); onNavigate('/gallery'); }}>
              <img src={item.src} alt={`thrustMIT image archive, item ${String(index + 1).padStart(2, '0')}`} loading="lazy" />
              <span className="media-index">{homeContent.media.imageLabel} / {String(index + 1).padStart(2, '0')}</span>
            </a>
          ))}
        </div>
        <a className="text-link media-link" href="/gallery" onClick={(event) => { event.preventDefault(); onNavigate('/gallery'); }}>{homeContent.media.actionLabel} <ArrowUpRight size={15} aria-hidden="true" /></a>
      </section>

      <section id="support" className="support-section section-frame">
        <SectionIntro index={homeContent.supporters.index} title={homeContent.supporters.title} description={homeContent.supporters.description} />
        <div className="sponsor-mark-list" aria-label={homeContent.supporters.ariaLabel}>
          {sponsors.map((sponsor) => (
            <a key={sponsor.name} href={sponsor.website} target="_blank" rel="noopener noreferrer" className="sponsor-mark" aria-label={sponsor.name}>
              {sponsor.logo ? <img src={sponsor.logo} alt={sponsor.name} loading="lazy" /> : <span>{sponsor.name}</span>}
            </a>
          ))}
        </div>
        <p className="support-note">{homeContent.supporters.reviewNote}</p>
      </section>

      <Contact />
    </div>
  );
};

export default HomePage;
