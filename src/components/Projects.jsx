import { ArrowUpRight } from 'lucide-react';
import { archivedProjects, currentProject } from '../data/projects.js';
import { projectDetailContent } from '../data/site.js';
import PageHeader from './PageHeader.jsx';

const Projects = ({ onNavigateToProject }) => (
  <div className="inner-page projects-index-page">
    <PageHeader
      title="Projects & archive"
      description="The current-season project and rover slot, alongside records from previous seasons."
      aside="CURRENT SEASON / PROJECT ARCHIVE"
    />

    <section className="section-frame projects-current-record" aria-labelledby="current-project-heading">
      <div>
        <p className="projects-record-label">Current season</p>
        <h2 id="current-project-heading">{currentProject.displayStatus}</h2>
        <p>Approved project information will appear here after review.</p>
      </div>
      <div className="projects-payload-state">
        <span>Payload</span>
        <strong>{currentProject.payload.displayName}</strong>
        <p>{currentProject.payload.displayStatus}</p>
      </div>
    </section>

    <section className="section-frame projects-archive-section" aria-labelledby="past-projects-heading">
      <div className="projects-archive-heading">
        <h2 id="past-projects-heading">Past launches</h2>
        <span>{archivedProjects.length} archived records</span>
      </div>
      <div className="projects-archive-list">
        {archivedProjects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            className="projects-archive-row"
            onClick={() => onNavigateToProject?.(project.id)}
          >
            <span className="projects-archive-index">{String(index + 1).padStart(2, '0')}</span>
            <span className="projects-archive-name">
              <strong>{project.name}</strong>
              <span>{project.seasonLabel || 'Archived project'} · {projectDetailContent.imageStatus.replace(' / ', ' · ')}</span>
            </span>
            <ArrowUpRight aria-hidden="true" size={20} />
          </button>
        ))}
      </div>
    </section>
  </div>
);

export default Projects;
