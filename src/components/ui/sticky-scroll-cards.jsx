import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { cn } from '../../lib/utils.js';

const TILT_PATTERN = [-1.25, 0.85, -0.65, 1.35, -0.9];

function StackCard({
  card,
  index,
  total,
  scrollYProgress,
  reduceMotion,
  onCardClick,
}) {
  const start = total > 1 ? index / total : 0;
  const restingScale = Math.max(0.68, 1 - (total - index - 1) * 0.045);
  const scale = useTransform(
    scrollYProgress,
    [start, 1],
    reduceMotion ? [1, 1] : [1, restingScale],
  );
  const stackOffset = (index - (total - 1) / 2) * 10 + 16;

  return (
    <section className="sticky-scroll-card-slot sticky grid w-full place-items-center">
      <motion.article
        className="sticky-project-card relative m-0 origin-top overflow-hidden"
        style={{
          scale,
          rotate: reduceMotion ? 0 : TILT_PATTERN[index % TILT_PATTERN.length],
          top: `${stackOffset}px`,
        }}
      >
        <a
          href={card.href}
          className="sticky-project-card-link"
          aria-label={
            card.apogee
              ? `${card.name}, ${card.date}, apogee ${card.apogee}`
              : `${card.name}, ${card.date}`
          }
          onClick={(event) => onCardClick?.(card, event)}
        >
          <div className="sticky-project-card-orbit" aria-hidden="true" />
          <div className="sticky-project-card-content">
            {card.image && <img className="sticky-project-card-patch" src={card.image} alt="" loading="lazy" decoding="async" />}
            {card.date && <p className="sticky-project-card-date">{card.date}</p>}
            <h2 className="sticky-project-card-name">{card.name}</h2>
            {card.apogee && (
              <p className="sticky-project-card-apogee">
                <span>Apogee</span>
                <strong>{card.apogee}</strong>
              </p>
            )}
          </div>
        </a>
      </motion.article>
    </section>
  );
}

export function StickyScrollCards({
  cards = [],
  hint = 'Scroll to explore',
  className,
  onCardClick,
}) {
  const container = useRef(null);
  const reduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end'],
  });

  return (
    <div
      ref={container}
      className={cn(
        'sticky-scroll-cards relative flex w-full flex-col items-center',
        className,
      )}
    >
      {hint && (
        <div className="sticky-scroll-hint flex flex-col items-center gap-2" aria-hidden="true">
          <p>{hint}</p>
          <span />
        </div>
      )}

      {cards.map((card, index) => (
        <StackCard
          key={card.id || `${card.name}-${index}`}
          card={card}
          index={index}
          total={cards.length}
          scrollYProgress={scrollYProgress}
          reduceMotion={reduceMotion}
          onCardClick={onCardClick}
        />
      ))}
    </div>
  );
}
