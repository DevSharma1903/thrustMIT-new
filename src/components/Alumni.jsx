import { useMemo, useState } from 'react';
import { alumniBySeason } from '../data/team.js';
import { routeContent } from '../data/site.js';
import PersonCard from './PersonCard.jsx';
import PageHeader from './PageHeader.jsx';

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
        <div id="alumni-season-panel" role="tabpanel" aria-labelledby={`season-${selectedSeason}`} className="people-card-grid">
          {members.map((member) => (
            <PersonCard key={`${selectedSeason}-${member.id}`} member={member} title={member.atThrustMIT} />
          ))}
        </div>
        {!members.length && <p className="empty-state">{routeContent.alumni.emptyMessage}</p>}
      </section>
    </div>
  );
};

export default Alumni;
