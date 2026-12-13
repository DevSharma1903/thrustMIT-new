import KineticHeading from './KineticHeading.jsx';

const PageHeader = ({ title, description, aside }) => (
  <header className="page-heading section-frame">
    <div className="page-heading-grid">
      <KineticHeading>{title}</KineticHeading>
      <div className="page-heading-copy">
        <p>{description}</p>
        {aside && <span className="page-heading-aside">{aside.replaceAll(' / ', ' · ')}</span>}
      </div>
    </div>
  </header>
);

export default PageHeader;
