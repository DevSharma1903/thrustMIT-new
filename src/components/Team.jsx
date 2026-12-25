import { currentTeamMembers, teamSections } from '../data/team.js';
import { routeContent } from '../data/site.js';
import PersonCard from './PersonCard.jsx';
import PageHeader from './PageHeader.jsx';

const Team = ({ onNavigate }) => (
  <div className="inner-page team-page">
    <PageHeader {...routeContent.team} />
    <section className="section-frame inner-index-section" aria-label="Team roster">
      {teamSections.map((section) => {
        const members = currentTeamMembers.filter((member) => member.tag === section.tag);
        if (!members.length) return null;
        return (
          <section className="team-group" key={section.tag}>
            <h2 className="team-group-heading">{section.title}</h2>
            <div className="people-card-grid">
              {members.map((member, memberIndex) => (
                <PersonCard key={member.id} member={member} title={member.role} eager={section.tag === 'leader' && memberIndex < 4} />
              ))}
            </div>
          </section>
        );
      })}
    </section>
    <section className="section-frame page-cta-row">
      <p>{routeContent.team.recruitmentNote}</p>
      <a className="button-glass" href="/join" onClick={(event) => { event.preventDefault(); onNavigate('/join'); }}>{routeContent.team.recruitmentAction}</a>
    </section>
  </div>
);

export default Team;
