import { useMemo, useState } from 'react';
import { alumniBySeason } from '../data/team.js';
import { routeContent } from '../data/site.js';
import PageHeader from './PageHeader.jsx';
import Reveal from './Reveal.jsx';
import TelemetryDivider from './TelemetryDivider.jsx';

const Alumni = ({ initialYear }) => {
  const seasons = useMemo(() => Object.keys(alumniBySeason).sort((a, b) => b.localeCompare(a)), []);
  const [selectedSeason, setSelectedSeason] = useState(initialYear || seasons[0]);
  const members = alumniBySeason[selectedSeason]?.members || [];

  return (
    <div className="inner-page alumni-page">
      <PageHeader {...routeContent.alumni} />
      <section className="section-frame inner-index-section">
        <div className="season-selector" role="tablist" aria-label={routeContent.alumni.seasonTabLabel}>
          {seasons.map((season) => (
            <button
              key={season}
              id={`season-${season}`}
              type="button"
              role="tab"
              aria-selected={selectedSeason === season}
              aria-controls="alumni-season-panel"
              onClick={() => setSelectedSeason(season)}
              className={`season-tab${selectedSeason === season ? ' is-active' : ''}`}
            >
              {season}<span>{String(alumniBySeason[season]?.members?.length || 0).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
        <TelemetryDivider />
        <div id="alumni-season-panel" role="tabpanel" aria-labelledby={`season-${selectedSeason}`} className="alumni-grid">
          {members.map((member, index) => (
            <Reveal key={member.id} as="article" className="alumni-row" delay={Math.min(index % 5, 4) * 0.035}>
              <span className="row-index">{String(index + 1).padStart(2, '0')}</span>
              <div className="alumni-portrait"><img src={member.image} alt="" loading="lazy" /></div>
              <div className="alumni-person"><h2>{member.name}</h2><p>{member.atThrustMIT}</p></div>
              <span className="alumni-season">{selectedSeason}</span>
            </Reveal>
          ))}
        </div>
        {!members.length && <p className="empty-state">{routeContent.alumni.emptyMessage}</p>}
      </section>
    </div>
  );
};

export default Alumni;
