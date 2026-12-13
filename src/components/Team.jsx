import { teamMembers, teamSections } from '../data/team.js';
import { routeContent } from '../data/site.js';
import PageHeader from './PageHeader.jsx';
import Reveal from './Reveal.jsx';

const Team = ({ onNavigate }) => (
  <div className="inner-page team-page">
    <PageHeader {...routeContent.team} />
      <section className="section-frame inner-index-section" aria-label="Existing public team roster">
        <p className="profile-review-note">Profiles are adapted from the existing public roster; current membership and role details are awaiting team review.</p>
      {teamSections.map((section) => {
        const members = teamMembers.filter((member) => member.tag === section.tag);
        if (!members.length) return null;
        return (
          <section className="team-group" key={section.tag}>
            <div className="team-group-heading">
              <h2>{section.title}</h2>
              <span className="team-count">{members.length} {routeContent.team.recordCount.toLowerCase()}</span>
            </div>
            <div className="team-grid">
              {members.map((member, memberIndex) => (
                <Reveal as="article" key={member.id} className="team-card" delay={Math.min(memberIndex, 8) * 0.035}>
                  <div className="team-card-image"><img src={member.image} alt="" loading="lazy" /></div>
                  <div className="team-card-copy"><h3>{member.name}</h3><p>{member.role}</p></div>
                  <span className="team-card-tag">{section.title}</span>
                </Reveal>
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
