import KineticHeading from './KineticHeading.jsx';

const PageHeader = ({ title, description }) => (
  <header className="page-heading section-frame">
    <KineticHeading>{title}</KineticHeading>
    <p>{description}</p>
  </header>
);

export default PageHeader;
