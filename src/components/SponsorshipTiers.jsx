import { useLayoutEffect, useRef, useState } from 'react';
import PageHeader from './PageHeader.jsx';
import { sponsorshipTiers } from '../data/sponsors.js';

const movePanelLight = ({ currentTarget: grid, clientX, clientY }) => {
  for (const panel of grid.children) {
    const { left, top } = panel.getBoundingClientRect();
    const x = clientX - left;
    const y = clientY - top;
    panel.style.setProperty('--light-x', `${x}px`);
    panel.style.setProperty('--light-y', `${y}px`);
  }
  grid.dataset.panelLight = 'active';
};

const resetPanelLight = ({ currentTarget: grid }) => {
  delete grid.dataset.panelLight;
};

const initialTier = sponsorshipTiers.findIndex(({ featured }) => featured);
const scrollToTier = (grid, index, behavior) => {
  if (!window.matchMedia('(max-width: 1000px)').matches) return;
  const card = grid.children[index];
  const offset = card.getBoundingClientRect().left - grid.getBoundingClientRect().left;
  grid.scrollTo({ left: grid.scrollLeft + offset - (grid.clientWidth - card.offsetWidth) / 2, behavior });
};

const SponsorshipTiers = ({ onOpenInquiry }) => {
  const [activeTier, setActiveTier] = useState(initialTier);
  const [arcEngaged, setArcEngaged] = useState(false);
  const gridRef = useRef(null);

  useLayoutEffect(() => {
    scrollToTier(gridRef.current, initialTier, 'instant');
  }, []);

  const selectTier = (index) => {
    setActiveTier(index);
    setArcEngaged(true);
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
    scrollToTier(gridRef.current, index, behavior);
  };

  const handleKeys = (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const last = sponsorshipTiers.length - 1;
    const focused = [...gridRef.current.children].findIndex((card) => card.contains(event.target));
    const direction = event.key === 'ArrowLeft' ? -1 : 1;
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? last : Math.max(0, Math.min(last, focused + direction));
    selectTier(next);
    gridRef.current.children[next].querySelector('button').focus({ preventScroll: true });
  };

  const syncScrolledTier = ({ currentTarget: grid }) => {
    if (grid.scrollWidth <= grid.clientWidth) return;
    const edge = parseFloat(getComputedStyle(grid).paddingInlineStart) + 1;
    const atStart = grid.scrollLeft <= edge;
    if (atStart || grid.scrollLeft >= grid.scrollWidth - grid.clientWidth - edge) {
      setActiveTier(atStart ? 0 : sponsorshipTiers.length - 1);
      return;
    }
    const center = grid.getBoundingClientRect().left + grid.clientWidth / 2;
    let closest = 0;
    let smallestDistance = Infinity;
    for (const [index, card] of [...grid.children].entries()) {
      const { left, width } = card.getBoundingClientRect();
      const distance = Math.abs(left + width / 2 - center);
      if (distance < smallestDistance) {
        smallestDistance = distance;
        closest = index;
      }
    }
    setActiveTier(closest);
  };

  return (
    <div className="inner-page sponsorship-page">
      <PageHeader
        title="Sponsorship"
        description="Partner with thrustMIT to support student rocketry."
      />
      <div className="section-frame sponsorship-actions">
        <button className="pill-button pill-button-accent" type="button" onClick={onOpenInquiry}>
          Discuss sponsorship
        </button>
      </div>
      <section
        ref={gridRef}
        className="section-frame sponsorship-tiers"
        aria-label="Sponsorship packages"
        data-arc-engaged={arcEngaged || undefined}
        onKeyDown={handleKeys}
        onScroll={syncScrolledTier}
        onPointerMove={(event) => {
          if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
          const panel = event.target.closest('.sponsorship-tier');
          if (panel) {
            setActiveTier([...event.currentTarget.children].indexOf(panel));
            setArcEngaged(true);
          } else if (window.matchMedia('(min-width: 1001px)').matches) {
            setActiveTier(initialTier);
            setArcEngaged(false);
          }
          if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) movePanelLight(event);
        }}
        onPointerLeave={(event) => {
          resetPanelLight(event);
          if (event.pointerType === 'mouse' && window.matchMedia('(min-width: 1001px)').matches) {
            setActiveTier(initialTier);
            setArcEngaged(false);
          }
        }}
        onPointerCancel={resetPanelLight}
      >
        {sponsorshipTiers.map(({ name, price, deliverables, featured }, index) => (
          <article
            className={featured ? 'sponsorship-tier sponsorship-tier--featured' : 'sponsorship-tier'}
            key={name}
            data-selected={activeTier === index || undefined}
            style={{
              '--rest-angle': `${((sponsorshipTiers.length - 1) / 2 - index) * 6}deg`,
              '--arc-angle': `${Math.max(-18, Math.min(18, (activeTier - index) * 9))}deg`,
              '--arc-drop': `${Math.min(Math.abs(activeTier - index), 2) * 11}px`,
              '--edge-offset': `${Math.sign(index - activeTier) * 5}px`
            }}
          >
            <header className="sponsorship-tier-heading">
              <h2>
                <button type="button" aria-pressed={activeTier === index} onClick={(event) => { if (event.detail === 0) selectTier(index); }}>
                  {name}
                </button>
              </h2>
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
};

export default SponsorshipTiers;
