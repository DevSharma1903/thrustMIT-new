import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { homeEarthVisual } from '../data/media.js';
import { homeContent } from '../data/site.js';
import HeroPlanet from './HeroPlanet.jsx';
import './earth-intro.css';

const EarthIntro = ({ active, onNavigate }) => {
  const hero = homeContent.hero;
  const enterRocketStage = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    const stage = document.getElementById('projects');
    if (!stage) return;
    window.history.pushState({}, '', '#projects');
    window.scrollTo({ top: stage.offsetTop, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  };

  return (
    <section className="earth-intro" aria-labelledby="earth-intro-title">
      <HeroPlanet media={homeEarthVisual} active={active} />
      <div className="earth-intro-copy">
        <span className="earth-intro-index">{hero.index}</span>
        <h1 id="earth-intro-title">{hero.title.split('\n').map((line) => <span key={line}>{line}</span>)}</h1>
        <p>{hero.description}</p>
        <div className="earth-intro-actions">
          <a className="earth-intro-primary" href="#projects" onClick={enterRocketStage}>{hero.primaryAction.label}<ArrowUpRight size={16} aria-hidden="true" /></a>
          <a className="earth-intro-secondary" href={hero.secondaryAction.href} onClick={(event) => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
            event.preventDefault();
            onNavigate(hero.secondaryAction.href);
          }}>{hero.secondaryAction.label}<ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="earth-intro-footnote"><span>{hero.location}</span><span>{hero.domain}</span></div>
      </div>
      <a className="earth-intro-scroll" href="#projects" onClick={enterRocketStage}><ArrowDown size={16} aria-hidden="true" />{hero.scrollLabel}</a>
    </section>
  );
};

export default EarthIntro;
