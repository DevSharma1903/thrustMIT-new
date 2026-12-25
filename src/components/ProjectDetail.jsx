import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, FileText } from 'lucide-react';
import { getArchivedProject } from '../data/projects.js';
import { getProjectArchiveMedia, vayuvegaStudyPoster } from '../data/media.js';
import { projectDetailContent } from '../data/site.js';
import { projectsIndexPath } from '../projectArchiveRoute.js';
import KineticHeading from './KineticHeading.jsx';
import VayuvegaStudy from './VayuvegaStudy.jsx';

const headlineMetrics = new Set(['Apogee', 'Length', 'Wet mass']);

function FlightMetrics({ project }) {
  const bandRef = useRef(null);
  const featured = project.metrics.filter(([label]) => headlineMetrics.has(label));

  useLayoutEffect(() => {
    const band = bandRef.current;
    if (!band || !('IntersectionObserver' in window)) return undefined;
    const figures = [...band.querySelectorAll('[data-flight-value]')];
    figures.forEach(figure => { figure.style.visibility = 'hidden'; });
    let context;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      context = gsap.context(() => {
        figures.forEach((figure, index) => {
          const value = figure.dataset.flightValue;
          const match = value.match(/^([\d,.]+)(.*)$/);
          if (!match) {
            figure.style.visibility = '';
            return;
          }
          const [, digits, unit] = match;
          const precision = digits.split('.')[1]?.length ?? 0;
          const format = new Intl.NumberFormat('en-US', {
            minimumFractionDigits: precision,
            maximumFractionDigits: precision
          });
          const counter = { amount: 0 };
          gsap.to(counter, {
            amount: Number(digits.replaceAll(',', '')),
            duration: 0.72,
            delay: index * 0.06,
            ease: 'power3.out',
            onUpdate: () => {
              figure.textContent = format.format(counter.amount) + unit;
              figure.style.visibility = '';
            },
            onComplete: () => { figure.textContent = value; }
          });
        });
      }, band);
    }, { threshold: 0.08 });
    observer.observe(band);
    return () => {
      observer.disconnect();
      context?.revert();
      figures.forEach((figure) => {
        figure.style.visibility = '';
        figure.textContent = figure.dataset.flightValue;
      });
    };
  }, [project]);

  if (!featured.length) return null;
  return (
    <section ref={bandRef} className="project-flight-band" aria-label="Flight and vehicle at a glance">
      <dl className="section-frame project-flight-metrics">
        {featured.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <span className="visually-hidden">{value}</span>
              <span aria-hidden="true" data-flight-value={value}>{value}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const ProjectDetail = ({ projectId, onBackToArchive, onOpenInquiry }) => {
  const project = getArchivedProject(projectId);
  if (!project) return null;

  const render = getProjectArchiveMedia(project.id)?.render;
  const specifications = project.metrics.filter(([label]) => !headlineMetrics.has(label));
  const hasCadStudy = project.id === 'vayuvega';
  const backToArchive = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onBackToArchive();
  };

  return (
    <article className="inner-page project-detail-page">
      <header className="project-detail-head">
        <div className="section-frame project-detail-heading">
          <a className="project-archive-back" href={projectsIndexPath} onClick={backToArchive}>
            <ArrowLeft size={17} aria-hidden="true" />{projectDetailContent.archiveAction}
          </a>
          <div>
            {project.seasonLabel && <p className="project-season">{project.seasonLabel}</p>}
            <KineticHeading>{project.name}</KineticHeading>
          </div>
          <a className="project-detail-text-link" href="#project-overview">Mission overview <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </header>

      <FlightMetrics key={project.id} project={project} />

      {render && (
        <figure className="section-frame project-archive-render">
          <img {...render} alt={`${project.name} rocket render`} loading="lazy" decoding="async" />
        </figure>
      )}

      <section id="project-overview" className="section-frame project-overview" aria-labelledby="project-overview-title">
        <div className="project-overview-story">
          <h2 id="project-overview-title">Overview</h2>
          <p>{project.summary}</p>
          {project.achievements.length > 0 && (
            <div className="project-record-results">
              <h3>Highlights</h3>
              <ul>{project.achievements.map(achievement => <li key={achievement}>{achievement}</li>)}</ul>
            </div>
          )}
        </div>

        {specifications.length > 0 && (
          <div className="project-overview-specs">
            <h3>Specifications</h3>
            <dl className="project-record-data">
              {project.category && <div><dt>Category</dt><dd>{project.category}</dd></div>}
              {specifications.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
            {project.reportUrl && (
              <a className="project-detail-text-link project-report-link" href={project.reportUrl} target="_blank" rel="noopener noreferrer">
                <FileText size={17} aria-hidden="true" /> Technical report (PDF)
              </a>
            )}
          </div>
        )}

        {hasCadStudy && (
          <figure className="project-cad-profile">
            <img src={vayuvegaStudyPoster.src} alt={vayuvegaStudyPoster.alt} width="1162" height="335" loading="lazy" />
            <figcaption><a className="project-detail-text-link" href="#cad-study">Explore the CAD model <ArrowRight size={16} aria-hidden="true" /></a></figcaption>
          </figure>
        )}
      </section>


      {hasCadStudy && <VayuvegaStudy />}

      {onOpenInquiry && (
        <section className="section-frame project-partnership" aria-labelledby="project-partnership-title">
          <h2 id="project-partnership-title">Partner with thrustMIT</h2>
          <button type="button" className="project-detail-text-link" onClick={onOpenInquiry}>Contact the team <ArrowRight size={17} aria-hidden="true" /></button>
        </section>
      )}
    </article>
  );
};

export default ProjectDetail;
