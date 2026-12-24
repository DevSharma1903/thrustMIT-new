import { homeContent } from '../data/site.js';
import HeroSection from './HeroSection.jsx';

const HomePage = ({ onOpenMenu }) => {
  const { mission } = homeContent;

  return (
    <div className="home-page">
      <HeroSection />

      <section id="mission" className="home-mission" aria-labelledby="mission-title" tabIndex={-1}>
        <h2 id="mission-title">{mission.title}</h2>
        <p>{mission.description}</p>
        <button className="mission-menu" type="button" aria-haspopup="dialog" onClick={onOpenMenu}>
          Menu
        </button>
      </section>
    </div>
  );
};

export default HomePage;
