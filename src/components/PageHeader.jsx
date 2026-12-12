import Reveal from './Reveal.jsx';

const PageHeader = ({ index, title, description, aside }) => (
  <header className="page-heading section-frame">
    <Reveal variant="line">
      <span className="section-index">{index}</span>
    </Reveal>
    <div className="page-heading-grid">
      <Reveal variant="line"><h1>{title}</h1></Reveal>
      <Reveal delay={0.08}>
        <div>
          <p>{description}</p>
          {aside && <span className="page-heading-aside">{aside}</span>}
        </div>
      </Reveal>
    </div>
  </header>
);

export default PageHeader;
