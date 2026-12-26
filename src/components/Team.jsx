import { currentTeamMembers, teamSections } from '../data/team.js';
import { routeContent } from '../data/site.js';
import PersonCard from './PersonCard.jsx';
import PageHeader from './PageHeader.jsx';

const roleOrder = (role) => {
  if (role.split(' ').includes('Head')) return 0;
  if (role === 'Junior Member') return 2;
  return 1;
};

const rosterGroups = teamSections.map((section) => ({
  ...section,
  members: currentTeamMembers
    .filter(({ tag }) => tag === section.tag)
    .sort((a, b) => roleOrder(a.role) - roleOrder(b.role))
})).filter(({ members }) => members.length);

const Team = ({ onNavigate }) => (
  <div className="inner-page team-page">
    <PageHeader {...routeContent.team} />
    <section className="section-frame inner-index-section" aria-label="Team roster">
      {rosterGroups.map(({ tag, title, members }) => (
        <section className="team-group" key={tag}>
          <h2 className="team-group-heading">{title}</h2>
          <div className="people-card-grid">
            {members.map((member, index) => (
              <PersonCard
                key={member.id}
                member={member}
                title={member.role}
                eager={tag === 'leader' && index < 4}
              />
            ))}
          </div>
        </section>
      ))}
    </section>
    <section className="section-frame page-cta-row">
      <p>{routeContent.team.recruitmentNote}</p>
      <a className="button-glass" href="/join" onClick={(event) => { event.preventDefault(); onNavigate('/join'); }}>{routeContent.team.recruitmentAction}</a>
    </section>
  </div>
);

export default Team;
