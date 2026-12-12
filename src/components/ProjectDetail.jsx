import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getArchivedProject } from '../data/projects.js';
import { getStaticPoster } from '../data/media.js';
import { projectDetailContent } from '../data/site.js';
import Reveal from './Reveal.jsx';

const ProjectDetail = ({ projectId, onNavigate }) => {
  const project = getArchivedProject(projectId);
  if (!project) return null;

  const poster = getStaticPoster(project.posterId);

  return (
    <div className="inner-page project-detail-page">
      <section className="project-detail-head section-frame">
        <a className="back-link" href="/#projects" onClick={(event) => { event.preventDefault(); onNavigate('/#projects'); }}><ArrowLeft size={15} aria-hidden="true" />{projectDetailContent.archiveAction}</a>
        <Reveal variant="line"><span className="section-index">{project.seasonLabel || 'PROJECT ARCHIVE'}</span></Reveal>
        <div className="project-detail-title">
          <Reveal variant="line"><h1>{project.name}</h1></Reveal>
          <Reveal delay={0.08}><p>{projectDetailContent.intro}</p></Reveal>
        </div>
      </section>
      <section className="section-frame project-detail-visual">
        <img src={poster?.src} alt={poster?.alt || ''} fetchPriority="high" />
        <div className="project-visual-label"><span>{projectDetailContent.imageLabel}</span><span>{projectDetailContent.imageStatus}</span></div>
      </section>
      <section className="section-frame project-status-note">
        <span className="section-index">{projectDetailContent.statusIndex}</span>
        <p>{projectDetailContent.statusDescription}</p>
        <a className="text-link" href="/#projects" onClick={(event) => { event.preventDefault(); onNavigate('/#projects'); }}>{projectDetailContent.returnAction} <ArrowUpRight size={15} aria-hidden="true" /></a>
      </section>
    </div>
  );
};

export default ProjectDetail;
