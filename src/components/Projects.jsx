import { getProjectArchiveMedia } from '../data/media.js';
﻿import { StickyScrollCards } from './ui/sticky-scroll-cards.jsx';
import { archivedProjects } from '../data/projects.js';
import { projectsIndexDescription, projectsIndexPath, projectsIndexTitle } from '../projectArchiveRoute.js';

const projectCards = archivedProjects.map((project) => ({
  id: project.id,
  name: project.name,
  image: getProjectArchiveMedia(project.id)?.patch,
  date: project.seasonLabel || null,
  apogee: project.metrics.find(([label]) => label === 'Apogee')?.[1] || null,
  href: `${projectsIndexPath}/${project.id}`,
}));

export default function Projects({ onNavigateToProject }) {
  const handleCardClick = (card, event) => {
    if (
      !onNavigateToProject ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onNavigateToProject(card.id);
  };

  return (
    <div className="inner-page projects-index-page">
      <header className="projects-heading section-frame">
        <h1 className="kinetic-heading" id="projects-title">{projectsIndexTitle}</h1>
        <p>{projectsIndexDescription}</p>
      </header>

      <section className="projects-sticky-stage" aria-labelledby="projects-title">
        <StickyScrollCards
          cards={projectCards}
          hint="Scroll to explore"
          onCardClick={handleCardClick}
        />
      </section>
    </div>
  );
}
