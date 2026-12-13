import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { routeContent, siteInfo } from '../data/site.js';
import { galleryItems } from '../data/media.js';
import { projectsIndexPath } from '../projectArchiveRoute.js';
import StageErrorBoundary from './StageErrorBoundary.jsx';
import LiquidReveal from './LiquidReveal.jsx';

const CurrentProjectCanvas = lazy(() => import('./CurrentProjectCanvas.jsx'));
const HydraCardSwirls = lazy(() => import('./HydraCardSwirls.jsx'));
const stagePoster = '/posters/current-project-study.webp';

const supportsAnimatedStage = () => {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const limitedMemory = typeof navigator.deviceMemory === 'number' && navigator.deviceMemory <= 2;
  const limitedCpu = typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 2;
  if (reducedMotion || connection?.saveData || limitedMemory || limitedCpu || !('WebGLRenderingContext' in window)) return false;

  try {
    const probe = document.createElement('canvas');
    const context = probe.getContext('webgl2', { failIfMajorPerformanceCaveat: true })
      || probe.getContext('webgl', { failIfMajorPerformanceCaveat: true });
    const release = context?.getExtension('WEBGL_lose_context');
    if (!release) return false;
    release.loseContext();
    return true;
  } catch {
    return false;
  }
};

const CARD_CENTERS = [0, 1 / 6, 2 / 6, 3 / 6, 4 / 6, 5 / 6, 1];
const clamp01 = (value) => Math.max(0, Math.min(1, value));
const smoothStep = (value) => value * value * (3 - 2 * value);
const expansionEase = (progress) => {
  let low = 0;
  let high = 1;
  for (let iteration = 0; iteration < 12; iteration += 1) {
    const parameter = (low + high) / 2;
    const inverse = 1 - parameter;
    const x = 3 * inverse * inverse * parameter * 0.65 + 3 * inverse * parameter * parameter * 0.35 + parameter ** 3;
    if (x < progress) low = parameter;
    else high = parameter;
  }
  const parameter = (low + high) / 2;
  return 3 * (1 - parameter) * parameter * parameter + parameter ** 3;
};
const CARD_FOCUS_RADIUS = 0.11875;
const CARD_SPRING = { tension: 330, friction: 34 };
const CARD_EXPANSION_MS = 1000;
const CARD_ROUTE_DELAY_MS = 640;
const CARD_EXPANSION_EASING = 'cubic-bezier(.65,0,.35,1)';

const floatingCards = [
  { id: 'projects', href: projectsIndexPath, title: 'Projects & archive' },
  { id: 'team', href: '/team', title: 'The team' },
  { id: 'alumni', href: '/alumni', title: routeContent.alumni.title },
  { id: 'blog', href: '/blog', title: 'Notes from the team' },
  { id: 'gallery', href: '/gallery', title: 'From the field' },
  { id: 'join', href: '/join', title: 'Join the team' },
  { id: 'wiki', href: '/rocket-wiki', title: 'Rocket Wiki' }
];
const CARD_TINTS = [
  '157, 104, 77',
  '83, 126, 128',
  '125, 111, 145',
  '132, 139, 96',
  '145, 101, 112',
  '100, 123, 157',
  '151, 132, 91'
];

const CARD_SYMBOLS = {
  projects: <><path d="M4 7.5h6l2 2h8v9H4z" /><path d="M4 7.5V5h6l2 2h4" /><path d="m14.5 12 .8 1.8 1.9.2-1.4 1.2.4 1.8-1.7-1-1.6 1 .4-1.8-1.4-1.2 1.9-.2z" /></>,
  team: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M3.5 19c.4-3 2.4-4.5 5.5-4.5s5.1 1.5 5.5 4.5" /><path d="M15 14.8c2.8-.1 4.7 1.3 5.1 4.2" /></>,
  alumni: <><path d="m3 9 9-5 9 5-9 5z" /><path d="M7 11.2v4.3c2.8 2.1 7.2 2.1 10 0v-4.3" /><path d="M21 9v5" /></>,
  blog: <><path d="M6 3.5h8l4 4V20H6z" /><path d="M14 3.5V8h4" /><path d="M9 12h6M9 15.5h6" /></>,
  gallery: <><rect x="3.5" y="4.5" width="17" height="15" rx="1.5" /><circle cx="9" cy="9" r="1.5" /><path d="m5 17 5-4 3 2 3-4 3 6" /></>,
  join: <><circle cx="9" cy="8" r="3" /><path d="M3.5 19c.4-3 2.4-4.5 5.5-4.5 2.2 0 3.9.8 4.8 2.3" /><path d="M18 12v7M14.5 15.5h7" /></>,
  wiki: <><path d="M3.5 5.5c3.2-1.4 6.1-.8 8.5 1.2v13c-2.4-2-5.3-2.6-8.5-1.2z" /><path d="M20.5 5.5c-3.2-1.4-6.1-.8-8.5 1.2v13c2.4-2 5.3-2.6 8.5-1.2z" /><path d="M7 9h2.5M15 9h2" /></>
};

const CardSymbol = ({ kind }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
    {CARD_SYMBOLS[kind]}
  </svg>
);

const HomePage = ({ onNavigate, onOpenInquiry, onOpenCardPage, onCloseCardPage, onStageReady, embeddedPage, embeddedPagePath, introReady }) => {
  const homeRef = useRef(null);
  const floatingCardRefs = useRef([]);
  const floatingCardMotionRefs = useRef(floatingCards.map(() => ({
    tiltX: 0,
    tiltY: 0,
    velocityX: 0,
    velocityY: 0,
    targetX: 0,
    targetY: 0,
    hovered: false
  })));
  const motionRef = useRef({ scroll: 0, scrollVelocity: 0, mouseX: 0, mouseY: 0, pointerScreenX: 0, pointerScreenY: 0, pointerActive: false, reducedMotion: false });
  const [documentVisible, setDocumentVisible] = useState(() => !document.hidden);
  const [stageEligible, setStageEligible] = useState(() => supportsAnimatedStage());
  const [expandedCardId, setExpandedCardId] = useState(null);
  const [activeRevealCardId, setActiveRevealCardId] = useState(null);
  const [revealedCardIds, setRevealedCardIds] = useState(() => new Set());
  const [sharedTitle, setSharedTitle] = useState(null);
  const [expansionPhase, setExpansionPhase] = useState('closed');
  const [expansionRect, setExpansionRect] = useState(null);
  const [isCompact, setIsCompact] = useState(() => window.innerWidth <= 760);
  const expandedCardIdRef = useRef(null);
  const expandedCardRef = useRef(null);
  const expansionStartedAtRef = useRef(0);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const closeTimerRef = useRef(0);
  const routeTimerRef = useRef(0);
  const revealTimerRef = useRef(0);

  useEffect(() => {
    if (!stageEligible) onStageReady?.();
  }, [stageEligible, onStageReady]);


  const openFloatingCard = (cardId, event) => {
    const card = floatingCardRefs.current[floatingCards.findIndex((item) => item.id === cardId)];
    if (!card || expandedCardIdRef.current) return;
    window.clearTimeout(revealTimerRef.current);
    setActiveRevealCardId(null);
    const rect = card.getBoundingClientRect();
    lastTriggerRef.current = event.currentTarget;
    expandedCardIdRef.current = cardId;
    setExpansionRect({ top: rect.top, left: rect.left, width: rect.width, height: rect.height });
    setExpansionPhase('opening');
    setExpandedCardId(cardId);
    window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
      expansionStartedAtRef.current = performance.now();
      setExpansionPhase('open');
    }));
    const selectedCard = floatingCards.find((item) => item.id === cardId);
    window.clearTimeout(routeTimerRef.current);
    if (selectedCard?.href) routeTimerRef.current = window.setTimeout(() => {
      const titleNode = lastTriggerRef.current?.querySelector('strong');
      if (titleNode) {
        const range = document.createRange();
        range.selectNodeContents(titleNode);
        const rect = range.getBoundingClientRect();
        setSharedTitle({
          color: getComputedStyle(titleNode).color,
          rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
        });
      }
      onOpenCardPage?.(selectedCard.href);
    }, motionRef.current.reducedMotion ? 0 : CARD_ROUTE_DELAY_MS);
  };

  const closeFloatingCard = () => {
    if (!expandedCardIdRef.current || expansionPhase === 'closing') return;
    window.clearTimeout(routeTimerRef.current);
    setSharedTitle(null);
    setExpansionPhase('closing');
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      expandedCardIdRef.current = null;
      setExpandedCardId(null);
      setExpansionRect(null);
      setExpansionPhase('closed');
      setSharedTitle(null);
      lastTriggerRef.current?.focus?.({ preventScroll: true });
      onCloseCardPage?.();
    }, motionRef.current.reducedMotion ? 0 : CARD_EXPANSION_MS + 20);
  };

  const previousEmbeddedPageRef = useRef(embeddedPage);
  useEffect(() => {
    if (previousEmbeddedPageRef.current && !embeddedPage && expandedCardIdRef.current) closeFloatingCard();
    previousEmbeddedPageRef.current = embeddedPage;
  }, [embeddedPage]);

  useEffect(() => {
    if (!embeddedPagePath || expandedCardIdRef.current) return;
    const cardIndex = floatingCards.findIndex((item) => item.href === embeddedPagePath);
    const card = floatingCardRefs.current[cardIndex];
    if (!card || cardIndex < 0) return;
    expandedCardIdRef.current = floatingCards[cardIndex].id;
    setExpansionRect({ top: 0, left: 0, width: window.innerWidth, height: window.innerHeight });
    setExpansionPhase('open');
    setExpandedCardId(floatingCards[cardIndex].id);
  }, [embeddedPagePath]);

  useLayoutEffect(() => {
    if (!sharedTitle || !embeddedPagePath) return undefined;
    const heading = expandedCardRef.current?.querySelector('.floating-card-page h1');
    if (!heading) {
      setSharedTitle(null);
      return undefined;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSharedTitle(null);
      return undefined;
    }

    const range = document.createRange();
    range.selectNodeContents(heading);
    const targetRect = range.getBoundingClientRect();
    if (!targetRect.width || !targetRect.height || !sharedTitle.rect.width || !sharedTitle.rect.height) {
      setSharedTitle(null);
      return undefined;
    }

    const targetStyle = getComputedStyle(heading);
    const originalVisibility = heading.style.visibility;
    const morph = heading.cloneNode(true);
    morph.className = 'route-heading-morph';
    morph.setAttribute('aria-hidden', 'true');
    morph.removeAttribute('id');
    Object.assign(morph.style, {
      left: `${targetRect.left}px`,
      top: `${targetRect.top}px`,
      width: `${targetRect.width}px`,
      fontFamily: targetStyle.fontFamily,
      fontSize: targetStyle.fontSize,
      fontWeight: targetStyle.fontWeight,
      letterSpacing: targetStyle.letterSpacing,
      lineHeight: targetStyle.lineHeight,
      textAlign: targetStyle.textAlign,
      transformOrigin: 'top left',
      color: sharedTitle.color,
    });
    document.body.appendChild(morph);
    const morphRange = document.createRange();
    morphRange.selectNodeContents(morph);
    const morphBox = morph.getBoundingClientRect();
    const morphTextRect = morphRange.getBoundingClientRect();
    const textOffsetX = morphTextRect.left - morphBox.left;
    const textOffsetY = morphTextRect.top - morphBox.top;
    heading.style.visibility = 'hidden';
    const startColor = sharedTitle.color.match(/[\d.]+/g)?.slice(0, 3).map(Number) || [244, 246, 250];
    const endColor = targetStyle.color.match(/[\d.]+/g)?.slice(0, 3).map(Number) || [17, 17, 17];
    const duration = Math.max(1, expansionStartedAtRef.current + CARD_EXPANSION_MS - performance.now());
    const startedAt = performance.now();
    let frameId = 0;
    let active = true;
    const drawMorph = () => {
      if (!active) return;
      const progress = clamp01((performance.now() - startedAt) / duration);
      const eased = expansionEase(progress);
      const liveRange = document.createRange();
      liveRange.selectNodeContents(heading);
      const liveTarget = liveRange.getBoundingClientRect();
      if (liveTarget.width && liveTarget.height) {
        const scaleX = 1 + (sharedTitle.rect.width / liveTarget.width - 1) * (1 - eased);
        const scaleY = 1 + (sharedTitle.rect.height / liveTarget.height - 1) * (1 - eased);
        const translateX = (sharedTitle.rect.left - liveTarget.left) * (1 - eased) + textOffsetX * (1 - scaleX);
        const translateY = (sharedTitle.rect.top - liveTarget.top) * (1 - eased) + textOffsetY * (1 - scaleY);
        morph.style.left = `${liveTarget.left - textOffsetX}px`;
        morph.style.top = `${liveTarget.top - textOffsetY}px`;
        morph.style.width = `${liveTarget.width}px`;
        morph.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scaleX}, ${scaleY})`;
        morph.style.color = `rgb(${startColor.map((value, index) => Math.round(value + (endColor[index] - value) * eased)).join(', ')})`;
      }
      if (progress < 1) {
        frameId = window.requestAnimationFrame(drawMorph);
        return;
      }
      heading.style.visibility = originalVisibility;
      morph.remove();
      setSharedTitle(null);
    };
    drawMorph();

    return () => {
      active = false;
      window.cancelAnimationFrame(frameId);
      heading.style.visibility = originalVisibility;
      morph.remove();
    };
  }, [embeddedPagePath, sharedTitle]);

  useEffect(() => {
    const motion = motionRef.current;
    const homeNode = homeRef.current;
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let previousProgress = 0;
    let cardProgress = 0;
    let targetProgress = 0;
    let previousTime = performance.now();
    let pointerTime = previousTime;
    let frameId = 0;

    const updateScroll = () => {
      const page = homeRef.current;
      const maxScroll = Math.max((page?.scrollHeight || window.innerHeight) - window.innerHeight, 1);
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      const now = performance.now();
      const elapsed = Math.max((now - previousTime) / 1000, 0.001);
      motion.scrollVelocity = reducedMotionQuery.matches ? 0 : (progress - previousProgress) / elapsed;
      motion.scroll = progress;
      targetProgress = progress;
      previousProgress = progress;
      previousTime = now;
    };
    const updatePointer = (event) => {
      if (reducedMotionQuery.matches) return;
      const rect = homeRef.current?.getBoundingClientRect();
      const width = Math.max(rect?.width || window.innerWidth, 1);
      const x = (event.clientX / width - 0.5) * 2;
      const y = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      const now = performance.now();
      const elapsed = Math.max((now - pointerTime) / 1000, 0.001);
      motion.mouseVelocityX = (x - motion.mouseX) / elapsed;
      motion.mouseVelocityY = (y - motion.mouseY) / elapsed;
      motion.mouseX = x;
      motion.mouseY = y;
      motion.pointerScreenX = event.clientX;
      motion.pointerScreenY = event.clientY;
      motion.pointerActive = true;
      pointerTime = now;
    };
    const clearPointer = () => {
      motion.mouseX = 0;
      motion.mouseY = 0;
      motion.mouseVelocityX = 0;
      motion.mouseVelocityY = 0;
      motion.pointerActive = false;
    };
    const updateMotionPreference = () => {
      motion.reducedMotion = reducedMotionQuery.matches;
      setStageEligible(supportsAnimatedStage());
      if (motion.reducedMotion) {
        clearPointer();
        floatingCardMotionRefs.current.forEach((item) => {
          item.targetX = 0;
          item.targetY = 0;
          item.hovered = false;
        });
      }
      updateScroll();
    };
    const startFrameLoop = () => {
      if (!frameId && !document.hidden) frameId = window.requestAnimationFrame(tick);
    };
    const updateDocumentVisibility = () => {
      setDocumentVisible(!document.hidden);
      if (document.hidden) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      } else startFrameLoop();
    };
    const updateViewport = () => {
      setIsCompact(window.innerWidth <= 760);
      updateScroll();
    };
    const tick = (time) => {
      frameId = 0;
      if (document.hidden) return;
      const delta = Math.min(Math.max((time - previousFrameTime) / 1000, 0.001), 0.032);
      previousFrameTime = time;
      const reduceMotion = reducedMotionQuery.matches;
      const compact = window.innerWidth <= 760;
      const page = homeRef.current;
      const maxScroll = Math.max((page?.scrollHeight || window.innerHeight) - window.innerHeight, 1);
      cardProgress += (targetProgress - cardProgress) * (reduceMotion ? 1 : Math.min(1, delta * 11));
      const nowSeconds = time / 1000;

      floatingCardRefs.current.forEach((card, index) => {
        if (!card) return;
        const cardId = card.getAttribute('data-floating-card');
        if (expandedCardIdRef.current) {
          if (cardId !== expandedCardIdRef.current) {
            card.style.opacity = '0';
            card.style.visibility = 'hidden';
            card.style.pointerEvents = 'none';
            card.inert = true;
            card.setAttribute('aria-hidden', 'true');
          } else card.inert = false;
          return;
        }

        const pointer = floatingCardMotionRefs.current[index];
        if (!reduceMotion) {
          const accelX = CARD_SPRING.tension * (pointer.targetX - pointer.tiltX) - CARD_SPRING.friction * pointer.velocityX;
          const accelY = CARD_SPRING.tension * (pointer.targetY - pointer.tiltY) - CARD_SPRING.friction * pointer.velocityY;
          pointer.velocityX += accelX * delta;
          pointer.velocityY += accelY * delta;
          pointer.tiltX += pointer.velocityX * delta;
          pointer.tiltY += pointer.velocityY * delta;
        } else {
          pointer.tiltX = 0;
          pointer.tiltY = 0;
          pointer.velocityX = 0;
          pointer.velocityY = 0;
        }

        const distance = Math.abs(cardProgress - CARD_CENTERS[index]);
        const focus = 1 - smoothStep(clamp01(distance / CARD_FOCUS_RADIUS));
        const opacity = 1;
        const scrollGlide = (CARD_CENTERS[index] - cardProgress) * maxScroll * (compact ? 0.48 : 0.34);
        const levitation = reduceMotion ? 0 : Math.sin(nowSeconds * 0.86 + index * 1.73) * 6;
        const idleRoll = reduceMotion ? 0 : Math.sin(nowSeconds * 0.62 + index * 1.41) * 0.5;
        const depth = -90 * (1 - focus) + (pointer.hovered && !reduceMotion ? 24 : 0);
        const scale = 0.985 + focus * 0.015 + (pointer.hovered && !reduceMotion ? 0.012 : 0);
        const y = scrollGlide + levitation;
        const cardHeight = card.offsetHeight;
        const baseTop = compact ? Number.parseFloat(window.getComputedStyle(card).top) || 0 : window.innerHeight / 2 - cardHeight / 2;
        const cardTop = baseTop + y;
        const intersectsViewport = cardTop < window.innerHeight && cardTop + cardHeight > 0;
        const laneTilt = compact ? (index % 2 === 0 ? 1.5 : -1.5) : (index % 2 === 0 ? 6.5 : -6.5);

        card.style.opacity = String(opacity);
        card.style.visibility = 'visible';
        card.style.pointerEvents = intersectsViewport ? 'auto' : 'none';
        card.inert = !intersectsViewport;
        card.style.zIndex = pointer.hovered ? '14' : '12';
        card.style.transform = compact
          ? `translate3d(-50%, ${y}px, ${depth}px) rotateX(${pointer.tiltX}deg) rotateY(${pointer.tiltY}deg) rotateZ(${idleRoll}deg) scale(${scale})`
          : `translate3d(0, calc(-50% + ${y}px), ${depth}px) rotateX(${pointer.tiltX}deg) rotateY(${laneTilt + pointer.tiltY}deg) rotateZ(${idleRoll}deg) scale(${scale})`;
        card.setAttribute('aria-hidden', intersectsViewport ? 'false' : 'true');
      });
      frameId = window.requestAnimationFrame(tick);
    };
    let previousFrameTime = performance.now();

    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateViewport, { passive: true });
    window.addEventListener('pointermove', updatePointer, { passive: true });
    homeNode?.addEventListener('pointerleave', clearPointer, { passive: true });
    document.addEventListener('visibilitychange', updateDocumentVisibility);
    reducedMotionQuery.addEventListener?.('change', updateMotionPreference);
    motion.reducedMotion = reducedMotionQuery.matches;
    updateScroll();
    startFrameLoop();

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(closeTimerRef.current);
      window.clearTimeout(routeTimerRef.current);
      window.clearTimeout(revealTimerRef.current);
      expandedCardIdRef.current = null;
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateViewport);
      window.removeEventListener('pointermove', updatePointer);
      homeNode?.removeEventListener('pointerleave', clearPointer);
      document.removeEventListener('visibilitychange', updateDocumentVisibility);
      reducedMotionQuery.removeEventListener?.('change', updateMotionPreference);
    };
  }, []);

  useEffect(() => {
    if (!expandedCardId) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeFloatingCard();
        return;
      }
      if (event.key === 'Tab' && expandedCardRef.current) {
        const focusable = [...expandedCardRef.current.querySelectorAll('button:not([disabled]), a[href]')];
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (first && last && !expandedCardRef.current.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
        return;
      }
    };
    document.addEventListener('keydown', onKeyDown, true);
    window.requestAnimationFrame(() => closeButtonRef.current?.focus({ preventScroll: true }));
    return () => {
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [expandedCardId, expansionPhase]);

  const navigate = (event, href) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    onNavigate(href);
  };

  return (
    <div ref={homeRef} className="home-page" style={{ minHeight: '100vh' }}>
      <style>{`
        @keyframes floating-card-detail-in {
          from { opacity: 0; transform: translateY(.35rem); }
          to { opacity: 1; transform: translateY(0); }
        }
        .floating-card {
          isolation: isolate;
          transform-style: preserve-3d;
          transform-origin: center center;
          backface-visibility: hidden;
          border-top-color: rgba(var(--card-rgb),.72) !important;
          border-left-color: rgba(var(--card-rgb),.5) !important;
          transition: box-shadow 260ms ease, border-color 260ms ease, background 260ms ease;
        }
        .floating-card::before,
        .floating-card::after {
          content: '';
          position: absolute;
          inset: 0;
          z-index: 2;
          border-radius: inherit;
          pointer-events: none;
        }
        .floating-card::before {
          background: radial-gradient(420px circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(var(--card-rgb),.28), rgba(255,255,255,.055) 28%, transparent 64%);
          opacity: var(--glare-opacity, .56);
          mix-blend-mode: screen;
        }
        .floating-card-cuboid-core {
          position: absolute !important;
          inset: 0 !important;
          z-index: 0 !important;
          border: 1px solid rgba(var(--card-rgb),.38);
          border-radius: inherit;
          background: linear-gradient(145deg, rgba(var(--card-rgb),.58), rgba(9,12,17,.98) 72%);
          box-shadow: 0 12px 20px rgba(0,0,0,.5), inset 0 1px 0 rgba(255,255,255,.18);
          transform: translate3d(7px, 10px, -20px);
          pointer-events: none;
        }
        .floating-card-image {
          position: absolute !important;
          inset: 0 !important;
          z-index: 1 !important;
          overflow: hidden;
          border-radius: inherit;
          pointer-events: none;
        }
        .floating-card-image::after {
          position: absolute;
          inset: 0;
          content: '';
          background: linear-gradient(130deg, rgba(var(--card-rgb),.14), rgba(5,7,10,.42));
        }
        .floating-card-image img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: .23;
          filter: saturate(.58) brightness(.54) contrast(1.08);
          transform: scale(1.04);
          transition: opacity 420ms ease, transform 700ms cubic-bezier(.16,1,.3,1);
        }
        .floating-card:hover .floating-card-image img { opacity: .29; transform: scale(1); }
        .floating-card.is-expanded .floating-card-image,
        .floating-card.is-expanded .floating-card-cuboid-core { opacity: 0; visibility: hidden; }
        .floating-card::after {
          inset: 1px;
          border-top: 1px solid rgba(255,255,255,.27);
          border-left: 1px solid rgba(255,255,255,.19);
          border-bottom: 1px solid rgba(var(--card-rgb),.46);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.14), inset 0 -1px 0 rgba(0,0,0,.42);
        }
        .floating-card > * { position: relative; z-index: 1; }
        .floating-card-reveal { position: absolute; z-index: 3; inset: 0; overflow: hidden; border-radius: inherit; pointer-events: none; opacity: 0; visibility: hidden; filter: blur(8px); transform: scale(.985); transition: opacity 1100ms ease, filter 1100ms ease, transform 1100ms cubic-bezier(.16,1,.3,1), visibility 0s linear 1100ms; }
        .floating-card-reveal.is-active { opacity: 1; visibility: visible; filter: blur(0); transform: scale(1); transition-delay: 0s; }
        .floating-card .liquid-reveal.floating-card-liquid {
          position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important;
          min-height: 0 !important; margin: 0 !important; border-radius: inherit !important;
          background: transparent !important; opacity: .58;
        }
        .floating-card-liquid .liquid-reveal-canvas { opacity: .72; }
        .floating-card .floating-card-trigger { position: relative; z-index: 4; }
        .floating-card:not(.is-expanded) .floating-card-trigger > span:last-child { display: none !important; }
        .floating-card:hover {
          border-color: rgba(var(--card-rgb),.7) !important;
          box-shadow: 0 0 34px rgba(var(--card-rgb),.2), 0 6px 0 rgba(var(--card-rgb),.8), 0 13px 0 rgba(45,53,59,.94), 0 23px 0 rgba(20,25,30,.98), 0 34px 0 rgba(3,6,9,.99), 0 42px 62px rgba(0,0,0,.5), 0 58px 100px rgba(0,0,0,.4), inset 0 1px 0 rgba(255,255,255,.16);
        }
        .floating-card.is-expanded {
          perspective: none;
          transform-style: flat;
          border: 1px solid rgba(255,255,255,.16) !important;
          background: linear-gradient(145deg, rgba(19,22,30,.985), rgba(8,10,14,.995)) !important;
          box-shadow: 0 0 0 1px rgba(255,255,255,.035), 0 36px 120px rgba(0,0,0,.68), inset 0 1px 0 rgba(255,255,255,.14) !important;
        }
        .floating-card-close {
          position: absolute;
          z-index: 4;
          top: clamp(1.1rem, 3.2vw, 2.6rem);
          right: clamp(1.1rem, 3.2vw, 2.6rem);
          min-width: 7rem;
          min-height: 2.8rem;
          padding: .7rem 1.1rem;
          border: 1px solid rgba(255,255,255,.24);
          border-radius: 999px;
          color: var(--ink-primary);
          background: rgba(255,255,255,.055);
          font: inherit;
          cursor: pointer;
        }
        .floating-card-close:hover { border-color: rgba(224,109,43,.75); background: rgba(224,109,43,.12); }
        .floating-card.has-expanded-page .floating-card-close { color: var(--ink-primary); border-color: rgba(255,255,255,.16); background: rgba(13,16,21,.96); }
        .floating-card.has-expanded-page .floating-card-close:hover { border-color: var(--accent); background: var(--surface-2); }
        .floating-card-close:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
        @media (prefers-reduced-motion: reduce) {
          .floating-card-page { animation: none !important; }
          .floating-card { transition: none !important; }
        }
      `}</style>
      <img
        src={stagePoster}
        alt="Abstract sounding-rocket study; current project and rover payload details are in preparation."
        fetchpriority="high"
        style={{ position: 'fixed', inset: 0, zIndex: 0, width: '100vw', height: '100vh', objectFit: 'cover', pointerEvents: 'none' }}
      />
      {stageEligible && (
        <StageErrorBoundary fallback={null} onError={onStageReady}>
          <Suspense fallback={null}>
          <CurrentProjectCanvas motionRef={motionRef} active={documentVisible && !embeddedPagePath} onReady={onStageReady} />
          </Suspense>
        </StageErrorBoundary>
      )}
      {introReady && (
        <Suspense fallback={null}>
          <HydraCardSwirls active={!expandedCardId && !embeddedPagePath} compact={isCompact} cardRefs={floatingCardRefs} motionRef={motionRef} />
        </Suspense>
      )}
      <div
        aria-label="Team overview cards"
        style={{ position: 'fixed', zIndex: expandedCardId ? 130 : 12, inset: 0, width: '100vw', height: '100vh', perspective: '1200px', transformStyle: 'preserve-3d', pointerEvents: expandedCardId ? 'auto' : 'none' }}
      >
        {floatingCards.map((card, index) => {
          const expanded = expandedCardId === card.id;
          const phase = expanded ? expansionPhase : 'closed';
          const frame = expansionRect || { top: 0, left: 0, width: 0, height: 0 };
          const onLeft = index % 2 === 0;
          const cardTint = CARD_TINTS[index];
          return (
            <article
              key={card.id}
              data-floating-card={card.id}
              className={`floating-card${expanded ? ' is-expanded' : ''}${expanded && embeddedPage ? ' has-expanded-page' : ''}`}
              role={expanded ? 'dialog' : undefined}
              aria-modal={expanded ? 'true' : undefined}
              aria-label={expanded ? card.title : undefined}
              ref={(node) => {
                floatingCardRefs.current[index] = node;
                if (expanded) expandedCardRef.current = node;
              }}
              onPointerEnter={(event) => {
                if (expanded || event.pointerType === 'touch') return;
                window.clearTimeout(revealTimerRef.current);
                setActiveRevealCardId(card.id);
                setRevealedCardIds((current) => current.has(card.id) ? current : new Set(current).add(card.id));
                if (motionRef.current.reducedMotion) return;
                floatingCardMotionRefs.current[index].hovered = true;
              }}
              onPointerMove={(event) => {
                if (event.nativeEvent?.__cardLiquidRevealForwarded || event.target.closest?.('.floating-card-liquid')) return;
                const item = floatingCardMotionRefs.current[index];
                if (expanded || event.pointerType === 'touch') return;
                const revealSurface = event.currentTarget.querySelector('.floating-card-liquid');
                const forwardedEvent = new PointerEvent('pointermove', {
                  clientX: event.clientX,
                  clientY: event.clientY,
                  pointerType: event.pointerType,
                  buttons: event.buttons,
                  bubbles: true
                });
                forwardedEvent.__cardLiquidRevealForwarded = true;
                revealSurface?.dispatchEvent(forwardedEvent);
                if (motionRef.current.reducedMotion) return;
                const rect = event.currentTarget.getBoundingClientRect();
                const x = clamp01((event.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
                const y = clamp01((event.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
                item.targetX = -y * 3.2;
                item.targetY = x * 4.4;
                event.currentTarget.style.setProperty('--glare-x', `${((x + 1) * 50).toFixed(1)}%`);
                event.currentTarget.style.setProperty('--glare-y', `${((y + 1) * 50).toFixed(1)}%`);
                event.currentTarget.style.setProperty('--glare-opacity', '.9');
              }}
              onPointerLeave={(event) => {
                if (event.nativeEvent?.__cardLiquidRevealForwarded || event.target.closest?.('.floating-card-liquid')) return;
                const item = floatingCardMotionRefs.current[index];
                const revealSurface = event.currentTarget.querySelector('.floating-card-liquid');
                const forwardedEvent = new PointerEvent('pointerleave', {
                  clientX: event.clientX,
                  clientY: event.clientY,
                  pointerType: event.pointerType,
                  bubbles: true
                });
                forwardedEvent.__cardLiquidRevealForwarded = true;
                revealSurface?.dispatchEvent(forwardedEvent);
                window.clearTimeout(revealTimerRef.current);
                revealTimerRef.current = window.setTimeout(() => {
                  setActiveRevealCardId((current) => current === card.id ? null : current);
                }, 2100);
                item.targetX = 0;
                item.targetY = 0;
                item.hovered = false;
                event.currentTarget.style.setProperty('--glare-x', '50%');
                event.currentTarget.style.setProperty('--glare-y', '50%');
                event.currentTarget.style.setProperty('--glare-opacity', '.45');
              }}
              style={{
                position: expanded ? 'fixed' : 'absolute',
                top: expanded ? phase === 'open' ? 0 : `${frame.top}px` : isCompact ? 'calc(100vh - 14rem)' : '50%',
                left: expanded ? phase === 'open' ? 0 : `${frame.left}px` : isCompact ? '50%' : onLeft ? 'clamp(1rem, 4.4vw, 5rem)' : 'auto',
                right: expanded ? 'auto' : isCompact ? 'auto' : onLeft ? 'auto' : 'clamp(1rem, 4.4vw, 5rem)',
                bottom: 'auto',
                width: expanded ? phase === 'open' ? '100vw' : `${frame.width}px` : isCompact ? 'calc(100vw - 4rem)' : 'min(28rem, calc(50vw - 8rem))',
                height: expanded ? phase === 'open' ? '100dvh' : `${frame.height}px` : 'auto',
                minHeight: expanded ? undefined : isCompact ? '13rem' : '17rem',
                maxWidth: expanded ? 'none' : '28rem',
                maxHeight: expanded ? 'none' : isCompact ? 'calc(100vh - 9.5rem)' : 'min(48vh, 26rem)',
                overflowX: expanded ? 'hidden' : 'visible',
                overflowY: expanded ? phase === 'open' ? 'auto' : 'hidden' : 'visible',
                boxSizing: 'border-box',
                padding: '0',
                display: expanded ? 'flex' : 'block',
                flexDirection: 'column',
                justifyContent: expanded ? 'flex-start' : 'center',
                '--card-rgb': cardTint,
                border: '1px solid rgba(255,255,255,0.18)',
                borderRadius: expanded ? phase === 'open' ? '0' : '1.05rem' : '1.05rem',
                background: 'linear-gradient(135deg, rgba(var(--card-rgb), 0.34), rgba(12, 15, 20, 0.4) 58%, rgba(var(--card-rgb), 0.2))',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                boxShadow: '0 0 32px rgba(var(--card-rgb),.14), 0 6px 0 rgba(var(--card-rgb),.78), 0 13px 0 rgba(43,51,57,.94), 0 23px 0 rgba(20,25,30,.98), 0 34px 0 rgba(3,6,9,.99), 0 42px 62px rgba(0,0,0,.48), 0 58px 100px rgba(0,0,0,.38), inset 0 1px 0 rgba(255,255,255,.16), inset 0 -1px 0 rgba(var(--card-rgb),.2)',
                color: 'var(--ink-primary)',
                opacity: expanded ? 1 : undefined,
                visibility: expanded ? 'visible' : undefined,
                pointerEvents: expanded ? 'auto' : undefined,
                zIndex: expanded ? 130 : undefined,
                transform: expanded ? phase === 'open' ? 'none' : `rotateX(${floatingCardMotionRefs.current[index].tiltX}deg) rotateY(${(onLeft ? 6.5 : -6.5) + floatingCardMotionRefs.current[index].tiltY}deg)` : undefined,
                transformStyle: expanded && phase === 'open' ? 'flat' : 'preserve-3d',
                transformOrigin: expanded && phase === 'open' ? 'top left' : 'center center',
                transition: expanded ? phase === 'opening' ? 'none' : `top ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}, left ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}, width ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}, height ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}, border-radius ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}, box-shadow ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}, transform ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}` : 'none',
                willChange: expanded ? 'top, left, width, height, border-radius' : 'opacity, transform',
                scrollbarWidth: expanded ? 'thin' : 'none',
                overscrollBehavior: 'contain'
              }}
              data-lenis-prevent={expanded ? '' : undefined}
            >
              <div className="floating-card-cuboid-core" aria-hidden="true" />
              {galleryItems.length > 0 && (
                <div className="floating-card-image" aria-hidden="true">
                  <img src={galleryItems[index % galleryItems.length].src} alt="" loading="lazy" decoding="async" />
                </div>
              )}
              {revealedCardIds.has(card.id) && !expanded && galleryItems.length > 1 && (
                <div
                  className={`floating-card-reveal${activeRevealCardId === card.id ? ' is-active' : ''}`}
                  style={{
                    opacity: activeRevealCardId === card.id ? 1 : 0,
                    visibility: activeRevealCardId === card.id ? 'visible' : 'hidden',
                    filter: activeRevealCardId === card.id ? 'blur(0)' : 'blur(8px)',
                    transform: activeRevealCardId === card.id ? 'scale(1)' : 'scale(.985)',
                    transition: activeRevealCardId === card.id
                      ? 'opacity 1100ms ease, filter 1100ms ease, transform 1100ms cubic-bezier(.16,1,.3,1), visibility 0s linear'
                      : 'opacity 1100ms ease, filter 1100ms ease, transform 1100ms cubic-bezier(.16,1,.3,1), visibility 0s linear 1100ms'
                  }}
                  aria-hidden="true"
                >
                  <LiquidReveal
                    className="floating-card-liquid"
                    image={galleryItems[index % galleryItems.length].src}
                  />
                </div>
              )}
              {expanded && (
                <button ref={closeButtonRef} className="floating-card-close" type="button" onClick={closeFloatingCard} aria-label="Close expanded card">Close</button>
              )}
              <button
                type="button"
                className="floating-card-trigger"
                aria-expanded={expanded}
                aria-controls={`floating-card-details-${card.id}`}
                onClick={(event) => { if (!expanded) openFloatingCard(card.id, event); }}
                style={{
                  display: expanded && embeddedPage ? 'none' : 'grid',
                  position: expanded ? 'relative' : 'absolute',
                  inset: expanded ? undefined : 0,
                  width: expanded ? 'min(100%, 64rem)' : '100%',
                  maxWidth: expanded ? '64rem' : undefined,
                  height: expanded ? undefined : 'auto',
                  margin: expanded ? 'auto' : undefined,
                  padding: expanded ? 0 : isCompact ? '1.25rem 1.2rem' : '1.7rem 1.8rem',
                  alignContent: 'center',
                  justifyItems: expanded ? 'stretch' : 'center',
                  gap: expanded ? '.9rem' : '.7rem',
                  border: 0,
                  color: 'inherit',
                  background: 'transparent',
                  textAlign: expanded ? 'left' : 'center',
                  cursor: expanded ? 'default' : 'pointer'
                }}
              >
                <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '.9rem' }}>
                  <span className="floating-card-symbol" style={{ display: 'grid', placeItems: 'center', width: '2.55rem', height: '2.55rem', padding: '.52rem', border: '1px solid rgba(var(--card-rgb), .34)', borderRadius: '50%', color: `rgba(var(--card-rgb), .98)`, background: `rgba(var(--card-rgb), .1)`, filter: 'drop-shadow(0 0 .55rem rgba(var(--card-rgb), .36))', flex: '0 0 auto' }}><CardSymbol kind={card.id} /></span>
                  <strong style={{ fontSize: expanded ? 'clamp(2rem, 5vw, 4.3rem)' : isCompact ? '1.3rem' : '1.48rem', lineHeight: 1.22, fontWeight: 600, letterSpacing: '-.025em', textTransform: 'uppercase' }}>{card.title}</strong>
                </span>
                  <span style={{ display: expanded ? 'none' : 'flex', alignItems: 'center', justifyContent: 'center', gap: '.6rem', marginTop: '.6rem', color: 'var(--ink-muted)', fontSize: '.85rem' }}>
                  <span>Open page</span>
                  <span aria-hidden="true" style={{ color: 'var(--accent)', fontSize: '1rem', lineHeight: 1 }}>{expanded ? '−' : '+'}</span>
                </span>
              </button>

              {expanded && embeddedPage && (
                <div className="floating-card-page" id={`floating-card-details-${card.id}`}>
                  <div className="floating-card-page-content">{embeddedPage}</div>
                </div>
              )}
            </article>
          );
        })}
      </div>
      <header className={`home-minimal-header${introReady ? ' is-visible' : ''}`}>
        <div className="home-minimal-header-inner page-shell">
          <a className="home-brand" href="/" onClick={(event) => navigate(event, '/')}>
            <span className="home-brand-mark" aria-hidden="true" />
            <span>{siteInfo.name}</span>
          </a>
          <button className="home-contact-button" type="button" onClick={onOpenInquiry}>
            Get in touch
          </button>
        </div>
      </header>
      <section id="projects" className="home-stage" aria-label="Project visual study" style={{ height: '500vh', minHeight: '500vh', background: 'transparent' }} />
    </div>
  );
};

export default HomePage;
