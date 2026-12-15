import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getArchivedProject } from '../data/projects.js';
import { getStaticPoster } from '../data/media.js';
import { projectDetailContent } from '../data/site.js';
import { projectsIndexPath } from '../projectArchiveRoute.js';
import KineticHeading from './KineticHeading.jsx';

const ProjectDetail = ({ projectId, onNavigate }) => {
  const project = getArchivedProject(projectId);
  if (!project) return null;
  const poster = getStaticPoster(project.posterId);
  return (
    <div className="inner-page project-detail-page">
      <section className="project-detail-head section-frame">
        <a className="button-glass back-link" href={projectsIndexPath} onClick={(event) => { event.preventDefault(); onNavigate(projectsIndexPath); }}><ArrowLeft size={15} aria-hidden="true" />{projectDetailContent.archiveAction}</a>
        <p className="project-season">{project.seasonLabel || 'Project archive'}</p>
        <KineticHeading>{project.name}</KineticHeading>
        <p className="project-detail-intro">{projectDetailContent.intro}</p>
      </section>
      <section className="project-detail-visual" aria-label={`${project.name} archive placeholder artwork`}>
        <img src={poster?.src} alt={poster?.alt || ''} fetchPriority="high" />
        <div className="project-visual-wash" />
        <p>Illustrative placeholder · not a project render</p>
      </section>
      <section className="section-frame project-status-note">
        <p>{projectDetailContent.statusDescription}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          {project.id === 'vayuvega' && (
            <a className="pill-button pill-button-accent" href="/#cad-study" onClick={(event) => { event.preventDefault(); onNavigate('/#cad-study'); }}>
              Inspect 3D CAD study <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          )}
          <a className="button-glass" href={projectsIndexPath} onClick={(event) => { event.preventDefault(); onNavigate(projectsIndexPath); }}>{projectDetailContent.returnAction}</a>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetail;
