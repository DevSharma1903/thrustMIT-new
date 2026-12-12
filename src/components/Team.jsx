import { ArrowUpRight } from 'lucide-react';
import { teamMembers, teamSections } from '../data/team.js';
import { routeContent } from '../data/site.js';
import PageHeader from './PageHeader.jsx';
import Reveal from './Reveal.jsx';
import TelemetryDivider from './TelemetryDivider.jsx';

const Team = ({ onNavigate }) => (
  <div className="inner-page team-page">
    <PageHeader {...routeContent.team} />
    <section className="section-frame inner-index-section" aria-label="Current team roster">
      <TelemetryDivider />
      {teamSections.map((section, sectionIndex) => {
        const members = teamMembers.filter((member) => member.tag === section.tag);
        if (!members.length) return null;

        return (
          <div className="team-group" key={section.tag}>
            <div className="team-group-heading">
              <span className="section-index">{String(sectionIndex + 1).padStart(2, '0')} / {routeContent.team.groupTag}</span>
              <h2>{section.title}</h2>
              <span className="team-count">{String(members.length).padStart(2, '0')} {routeContent.team.recordCount}</span>
            </div>
            <div className="team-grid">
              {members.map((member, memberIndex) => (
                <Reveal key={member.id} as="article" className="team-card" delay={Math.min(memberIndex % 4, 3) * 0.04}>
                  <div className="team-card-image">
                    <img src={member.image} alt="" loading="lazy" />
                    <span className="team-card-marker">{String(member.id).padStart(2, '0')}</span>
                  </div>
                  <div className="team-card-copy">
                    <span className="team-card-tag">{section.title}</span>
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        );
      })}
    </section>
    <section className="section-frame page-cta-row">
      <p>{routeContent.team.recruitmentNote}</p>
      <a className="text-link" href="/join" onClick={(event) => { event.preventDefault(); onNavigate('/join'); }}>{routeContent.team.recruitmentAction} <ArrowUpRight size={15} aria-hidden="true" /></a>
    </section>
  </div>
);

export default Team;
