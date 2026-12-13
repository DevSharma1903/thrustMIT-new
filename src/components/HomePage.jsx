import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { routeContent, siteInfo } from '../data/site.js';
import { galleryItems } from '../data/media.js';
import { projectsIndexPath } from '../projectArchiveRoute.js';
import StageErrorBoundary from './StageErrorBoundary.jsx';
import LiquidReveal from './LiquidReveal.jsx';

const CurrentProjectCanvas = lazy(() => import('./CurrentProjectCanvas.jsx'));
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
  { id: 'projects', href: projectsIndexPath, eyebrow: 'PROJECTS', title: 'Projects & archive', summary: 'The current-season project and rover status, alongside past vehicle records.' },
  { id: 'team', href: '/team', eyebrow: 'PEOPLE', title: 'The team', summary: routeContent.team.description },
  { id: 'alumni', href: '/alumni', eyebrow: 'ALUMNI', title: routeContent.alumni.title, summary: routeContent.alumni.description },
  { id: 'blog', href: '/blog', eyebrow: 'JOURNAL', title: 'Notes from the team', summary: routeContent.blog.description },
  { id: 'gallery', href: '/gallery', eyebrow: 'IMAGE ARCHIVE', title: 'From the field', summary: routeContent.gallery.description },
  { id: 'join', href: '/join', eyebrow: 'RECRUITMENT', title: 'Join the team', summary: routeContent.join.description },
  { id: 'wiki', href: '/rocket-wiki', eyebrow: 'KNOWLEDGE BASE', title: 'Rocket Wiki', summary: routeContent.wiki.description }
];

const HomePage = ({ onNavigate, onOpenInquiry, onOpenCardPage, onCloseCardPage, embeddedPage, embeddedPagePath, introReady }) => {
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
        const scrollGlide = (CARD_CENTERS[index] - cardProgress) * maxScroll * (compact ? 0.4 : 0.34);
        const levitation = reduceMotion ? 0 : Math.sin(nowSeconds * 0.86 + index * 1.73) * 6;
        const idleRoll = reduceMotion ? 0 : Math.sin(nowSeconds * 0.62 + index * 1.41) * 0.5;
        const depth = -90 * (1 - focus) + (pointer.hovered && !reduceMotion ? 24 : 0);
        const scale = 0.985 + focus * 0.015 + (pointer.hovered && !reduceMotion ? 0.012 : 0);
        const y = scrollGlide + levitation;
        const cardHeight = card.offsetHeight;
        const baseTop = compact ? Number.parseFloat(window.getComputedStyle(card).top) || 0 : window.innerHeight / 2 - cardHeight / 2;
        const cardTop = baseTop + y;
        const intersectsViewport = cardTop < window.innerHeight && cardTop + cardHeight > 0;
        const laneTilt = index % 2 === 0 ? 12 : -12;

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
          border-top-color: rgba(255,255,255,.32) !important;
          border-left-color: rgba(255,255,255,.22) !important;
          transition: box-shadow 260ms ease, border-color 260ms ease, background 260ms ease;
        }
        .floating-card::before,
        .floating-card::after {
          content: '';
          position: absolute;
          inset: 0;
          z-index: 0;
          border-radius: inherit;
          pointer-events: none;
        }
        .floating-card::before {
          background: radial-gradient(420px circle at var(--glare-x, 50%) var(--glare-y, 50%), rgba(210,225,255,.2), rgba(255,255,255,.06) 28%, transparent 64%);
          opacity: var(--glare-opacity, .56);
          mix-blend-mode: screen;
        }
        .floating-card::after {
          inset: 1px;
          border-top: 1px solid rgba(255,255,255,.29);
          border-left: 1px solid rgba(255,255,255,.18);
          border-bottom: 1px solid rgba(0,0,0,.72);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.14), inset 0 -1px 0 rgba(0,0,0,.3);
        }
        .floating-card > * { position: relative; z-index: 1; }
        .floating-card-reveal { position: absolute; z-index: 2; inset: 0; overflow: hidden; border-radius: inherit; pointer-events: none; }
        .floating-card .liquid-reveal.floating-card-liquid {
          position: absolute !important; inset: 0 !important; width: 100% !important; height: 100% !important;
          min-height: 0 !important; margin: 0 !important; border-radius: inherit !important;
          background: transparent !important; opacity: .58;
        }
        .floating-card-liquid .liquid-reveal-canvas { opacity: .72; }
        .floating-card .floating-card-trigger { position: relative; z-index: 3; }
        .floating-card:hover {
          border-color: rgba(210,225,255,.34) !important;
          box-shadow: 0 0 28px rgba(158,197,255,.09), 0 4px 0 rgba(74,82,98,.94), 0 8px 0 rgba(25,29,38,.99), 0 13px 0 rgba(11,13,18,.99), 0 19px 0 rgba(3,5,9,.99), 0 26px 50px rgba(0,0,0,.52), 0 50px 100px rgba(0,0,0,.44), inset 0 1px 0 rgba(255,255,255,.12);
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
      {introReady && stageEligible && (
        <StageErrorBoundary fallback={null}>
          <Suspense fallback={null}>
          <CurrentProjectCanvas motionRef={motionRef} active={documentVisible && !embeddedPagePath} />
          </Suspense>
        </StageErrorBoundary>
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
                item.targetX = -y * 5.5;
                item.targetY = x * 7;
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
                top: expanded ? phase === 'open' ? 0 : `${frame.top}px` : isCompact ? '8rem' : '50%',
                left: expanded ? phase === 'open' ? 0 : `${frame.left}px` : isCompact ? '50%' : onLeft ? 'clamp(1rem, 4.4vw, 5rem)' : 'auto',
                right: expanded ? 'auto' : isCompact ? 'auto' : onLeft ? 'auto' : 'clamp(1rem, 4.4vw, 5rem)',
                bottom: 'auto',
                width: expanded ? phase === 'open' ? '100vw' : `${frame.width}px` : isCompact ? 'calc(100vw - 2rem)' : 'min(36rem, calc(50vw - 7rem))',
                height: expanded ? phase === 'open' ? '100dvh' : `${frame.height}px` : 'auto',
                minHeight: expanded ? undefined : isCompact ? '12rem' : '14rem',
                maxWidth: expanded ? 'none' : '36rem',
                maxHeight: expanded ? 'none' : isCompact ? 'calc(100vh - 9.5rem)' : 'min(56vh, 32rem)',
                overflowY: expanded ? phase === 'open' ? 'auto' : 'hidden' : 'auto',
                boxSizing: 'border-box',
                padding: '0',
                display: expanded ? 'flex' : 'block',
                flexDirection: 'column',
                justifyContent: expanded ? 'flex-start' : 'center',
                border: '1px solid rgba(255,255,255,0.26)',
                borderRadius: expanded ? phase === 'open' ? '0' : '1.05rem' : '1.05rem',
                background: 'linear-gradient(145deg, rgba(22, 25, 34, 0.985), rgba(8, 10, 14, 0.995))',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                boxShadow: '0 0 34px rgba(158,197,255,.1), 0 3px 0 rgba(92,101,118,.94), 0 7px 0 rgba(41,47,60,.99), 0 12px 0 rgba(17,20,27,.99), 0 17px 0 rgba(3,5,9,.99), 0 24px 48px rgba(0,0,0,.4), 0 50px 100px rgba(0,0,0,.34), inset 0 1px 0 rgba(255,255,255,.19), inset 0 -1px 0 rgba(0,0,0,.38)',
                color: 'var(--ink-primary)',
                opacity: expanded ? 1 : undefined,
                visibility: expanded ? 'visible' : undefined,
                pointerEvents: expanded ? 'auto' : undefined,
                zIndex: expanded ? 130 : undefined,
                transform: expanded ? phase === 'open' ? 'none' : `rotateX(${floatingCardMotionRefs.current[index].tiltX}deg) rotateY(${(onLeft ? 12 : -12) + floatingCardMotionRefs.current[index].tiltY}deg)` : undefined,
                transformStyle: expanded && phase === 'open' ? 'flat' : 'preserve-3d',
                transformOrigin: expanded && phase === 'open' ? 'top left' : 'center center',
                transition: expanded ? phase === 'opening' ? 'none' : `top ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}, left ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}, width ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}, height ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}, border-radius ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}, box-shadow ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}, transform ${CARD_EXPANSION_MS}ms ${CARD_EXPANSION_EASING}` : 'none',
                willChange: expanded ? 'top, left, width, height, border-radius' : 'opacity, transform',
                scrollbarWidth: 'thin',
                overscrollBehavior: 'contain'
              }}
              data-lenis-prevent={expanded ? '' : undefined}
            >
              {activeRevealCardId === card.id && !expanded && galleryItems.length > 1 && (
                <div className="floating-card-reveal" aria-hidden="true">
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
                  padding: expanded ? 0 : isCompact ? '1.05rem 1.1rem' : '1.55rem 1.7rem',
                  alignContent: 'center',
                  gap: expanded ? '.9rem' : '.35rem',
                  border: 0,
                  color: 'inherit',
                  background: 'transparent',
                  textAlign: 'left',
                  cursor: expanded ? 'default' : 'pointer'
                }}
              >
                <span style={{ color: 'var(--accent)', fontSize: expanded ? '.78rem' : '.66rem', fontWeight: 600, letterSpacing: '.12em' }}>{card.eyebrow}</span>
                <strong style={{ fontSize: expanded ? 'clamp(2rem, 5vw, 4.3rem)' : isCompact ? '1.38rem' : '1.58rem', lineHeight: 1.08, fontWeight: 600, letterSpacing: '-.045em' }}>{card.title}</strong>
                <span style={{ color: 'var(--ink-secondary)', fontSize: expanded ? 'clamp(1rem, 1.7vw, 1.25rem)' : isCompact ? '.96rem' : '1.05rem', lineHeight: 1.52, maxWidth: expanded ? '52rem' : undefined }}>{card.summary}</span>
                  <span style={{ display: expanded ? 'none' : 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '.75rem', marginTop: '.25rem', color: 'var(--ink-muted)', fontSize: '.72rem' }}>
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
