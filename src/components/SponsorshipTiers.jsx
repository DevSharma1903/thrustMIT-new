import PageHeader from './PageHeader.jsx';
import { sponsorshipTiers } from '../data/sponsors.js';

const SponsorshipTiers = ({ onOpenInquiry }) => (
  <div className="inner-page sponsorship-page">
    <PageHeader
      title="Sponsorship"
      description="Partner with thrustMIT and support student rocketry at Manipal Institute of Technology. Compare the packages below, or get in touch to discuss a partnership."
    />
    <div className="section-frame sponsorship-actions">
      <button className="pill-button pill-button-accent" type="button" onClick={onOpenInquiry}>
        Discuss sponsorship
      </button>
    </div>
    <section className="section-frame sponsorship-tiers" aria-label="Sponsorship packages">
      {sponsorshipTiers.map(({ name, price, deliverables, featured }) => (
        <article className={featured ? 'sponsorship-tier sponsorship-tier--featured' : 'sponsorship-tier'} key={name}>
          <header className="sponsorship-tier-heading">
            <h2>{name}</h2>
            <p className="sponsorship-price">{price}</p>
          </header>
          <ul>
            {deliverables.map((benefit) => <li key={benefit}>{benefit}</li>)}
          </ul>
        </article>
      ))}
    </section>
  </div>
);

export default SponsorshipTiers;
