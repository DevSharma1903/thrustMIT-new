import { ArrowLeft } from 'lucide-react';
import { getArchivedProject } from '../data/projects.js';
import { getStaticPoster } from '../data/media.js';
import { projectDetailContent } from '../data/site.js';
import KineticHeading from './KineticHeading.jsx';

const ProjectDetail = ({ projectId, onNavigate }) => {
  const project = getArchivedProject(projectId);
  if (!project) return null;
  const poster = getStaticPoster(project.posterId);
  return (
    <div className="inner-page project-detail-page">
      <section className="project-detail-head section-frame">
        <a className="button-glass back-link" href="/#projects" onClick={(event) => { event.preventDefault(); onNavigate('/#projects'); }}><ArrowLeft size={15} aria-hidden="true" />{projectDetailContent.archiveAction}</a>
        <p className="project-season">{project.seasonLabel || 'Project archive'}</p>
        <KineticHeading>{project.name}</KineticHeading>
        <p className="project-detail-intro">{projectDetailContent.intro}</p>
      </section>
      <section className="project-detail-visual" aria-label={`${project.name} archive placeholder artwork`}>
        <img src={poster?.src} alt={poster?.alt || ''} fetchpriority="high" />
        <div className="project-visual-wash" />
        <p>Illustrative placeholder · not a project render</p>
      </section>
      <section className="section-frame project-status-note">
        <p>{projectDetailContent.statusDescription}</p>
        <a className="button-glass" href="/#projects" onClick={(event) => { event.preventDefault(); onNavigate('/#projects'); }}>{projectDetailContent.returnAction}</a>
      </section>
    </div>
  );
};

export default ProjectDetail;
