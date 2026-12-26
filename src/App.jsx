import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './components/HomePage.jsx';
import Team from './components/Team.jsx';
import Alumni from './components/Alumni.jsx';
import JoinTeam from './components/JoinTeam.jsx';
import Blog from './components/Blog.jsx';
import SponsorshipTiers from './components/SponsorshipTiers.jsx';
import GalleryPage from './components/GalleryPage.jsx';
import ProjectDetail from './components/ProjectDetail.jsx';
import Projects from './components/Projects.jsx';
import SubsystemPage from './components/SubsystemPage.jsx';
import NotFoundPage from './components/NotFoundPage.jsx';
import SeoHead from './components/SeoHead.jsx';
import NavMenu from './components/NavMenu.jsx';
import RequestModal from './components/RequestModal.jsx';
import { getArchivedProject } from './data/projects.js';
import { subsystems } from './data/subsystems.js';
import { shellContent } from './data/site.js';
import { projectsIndexPath } from './projectArchiveRoute.js';

const resolveRoute = (path) => {
  const normalizedPath = path.replace(/\/+$/, '') || '/';
  const routes = {
    '/': 'home',
    [projectsIndexPath]: 'projects',
    '/team': 'team',
    '/alumni': 'alumni',
    '/join': 'join',
    '/blog': 'blog',
    '/gallery': 'gallery',
    '/sponsorship': 'sponsorship',
    '/404': 'not-found'
  };
  if (routes[normalizedPath]) return { page: routes[normalizedPath], path: normalizedPath };
  if (normalizedPath.startsWith('/projects/')) {
    const projectId = normalizedPath.slice('/projects/'.length);
    if (getArchivedProject(projectId)) return { page: 'project-detail', projectId, path: normalizedPath };
  }
  if (normalizedPath.startsWith('/subsystems/')) {
    const subsystemId = normalizedPath.slice('/subsystems/'.length);
    if (subsystems.some((subsystem) => subsystem.id === subsystemId)) return { page: 'subsystem', subsystemId, path: normalizedPath };
  }
  return { page: 'not-found', path: normalizedPath };
};

const App = () => {
  const [route, setRoute] = useState(() => resolveRoute(window.location.pathname));
  const [selectedAlumniYear, setSelectedAlumniYear] = useState(null);
  const [pendingSection, setPendingSection] = useState(() => window.location.hash.slice(1));
  const [menuOpen, setMenuOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const lenisRef = useRef(null);
  const resetScrollOnRoute = useRef(false);
  const archivePosition = useRef(0);
  const nextArchivePosition = useRef(0);
  const inProjectArchive = route.page === 'projects' || route.page === 'project-detail';
  const rafRef = useRef(0);
  const lockReasonsRef = useRef(new Set());
  const originalOverflowRef = useRef('');

  const stopScroll = useCallback((reason = 'overlay') => {
    const html = document.documentElement;
    if (lockReasonsRef.current.size === 0) originalOverflowRef.current = html.style.overflow;
    lockReasonsRef.current.add(reason);
    lenisRef.current?.stop();
    html.style.overflow = 'hidden';
  }, []);

  const startScroll = useCallback((reason = 'overlay') => {
    lockReasonsRef.current.delete(reason);
    if (lockReasonsRef.current.size > 0) return;
    document.documentElement.style.overflow = originalOverflowRef.current;
    lenisRef.current?.start();
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const lockReasons = lockReasonsRef.current;
    const finePointer = window.matchMedia('(pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis;

    const syncScrollMode = () => {
      const shouldSmooth = finePointer.matches && !reducedMotion.matches;
      if (shouldSmooth && !lenis) {
        lenis = new Lenis({
          autoRaf: false,
          anchors: true,
          smoothWheel: true,
          syncTouch: false,
          wheelMultiplier: 1,
          lerp: 0.14,
          stopInertiaOnNavigate: true
        });
        lenisRef.current = lenis;
        if (lockReasonsRef.current.size) lenis.stop();
        const tick = (time) => {
          if (!lenis) return;
          lenis.raf(time);
          rafRef.current = window.requestAnimationFrame(tick);
        };
        rafRef.current = window.requestAnimationFrame(tick);
      } else if (!shouldSmooth && lenis) {
        window.cancelAnimationFrame(rafRef.current);
        lenis.destroy();
        lenis = null;
        lenisRef.current = null;
      }
    };

    syncScrollMode();
    finePointer.addEventListener('change', syncScrollMode);
    reducedMotion.addEventListener('change', syncScrollMode);
    return () => {
      window.cancelAnimationFrame(rafRef.current);
      finePointer.removeEventListener('change', syncScrollMode);
      reducedMotion.removeEventListener('change', syncScrollMode);
      lenis?.destroy();
      lenisRef.current = null;
      document.documentElement.style.overflow = originalOverflowRef.current;
      lockReasons.clear();
    };
  }, []);

  useLayoutEffect(() => {
    if (!inProjectArchive || !('scrollRestoration' in window.history)) return undefined;
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = previous; };
  }, [inProjectArchive]);

  useLayoutEffect(() => {
    const startsAtTop = resetScrollOnRoute.current;
    resetScrollOnRoute.current = false;
    if (route.page !== 'projects' && !startsAtTop) return undefined;
    const position = route.page === 'projects' ? nextArchivePosition.current : 0;
    if (route.page === 'project-detail') {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
    const restore = () => {
      // Sync Lenis against the destination layout before applying the scroll position.
      window.scrollTo({ top: position, behavior: 'instant' });
      lenisRef.current?.resize();
      lenisRef.current?.scrollTo(position, { immediate: true, force: true });
    };
    restore();
    const frame = window.requestAnimationFrame(restore);
    return () => window.cancelAnimationFrame(frame);
  }, [route]);

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = resolveRoute(window.location.pathname);
      if (nextRoute.page === 'projects') {
        nextArchivePosition.current = window.history.state?.archivePosition ?? (route.page === 'project-detail' ? archivePosition.current : 0);
      }
      setRoute(nextRoute);
      setPendingSection(window.location.hash.slice(1));
      setSelectedAlumniYear(null);
      setMenuOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [route.page]);

  useEffect(() => {
    if (!pendingSection) return;
    if (route.page === 'home' && pendingSection === 'cad-study') {
      const studyPath = '/projects/vayuvega';
      window.history.replaceState({}, '', `${studyPath}#cad-study`);
      setRoute(resolveRoute(studyPath));
      return;
    }
    if (route.page === 'home' && pendingSection === 'contact') {
      setInquiryOpen(true);
      setPendingSection('');
      return;
    }
    const section = document.getElementById(pendingSection);
    if (section) {
      if (lenisRef.current) lenisRef.current.scrollTo(section, { offset: -88 });
      else section.scrollIntoView({ block: 'start' });
    }
    setPendingSection('');
  }, [route, pendingSection]);

  useEffect(() => {
    if (menuOpen) stopScroll('menu');
    else startScroll('menu');
  }, [menuOpen, startScroll, stopScroll]);

  const navigate = useCallback((href, options = {}) => {
    const target = new URL(href, window.location.origin);
    const nextRoute = resolveRoute(target.pathname);
    const currentRoute = resolveRoute(window.location.pathname);
    if (nextRoute.page === 'project-detail' && currentRoute.page !== 'project-detail') {
      archivePosition.current = currentRoute.page === 'projects' ? window.scrollY : 0;
      if (currentRoute.page === 'projects') {
        window.history.replaceState({ ...window.history.state, archivePosition: archivePosition.current }, '');
      }
    }
    if (nextRoute.page === 'projects') {
      nextArchivePosition.current = currentRoute.page === 'project-detail' ? archivePosition.current : 0;
    }
    if (options.alumniYear) setSelectedAlumniYear(options.alumniYear);
    else if (nextRoute.page !== 'alumni') setSelectedAlumniYear(null);
    const fromProjectArchive = currentRoute.page === 'projects' && nextRoute.page === 'project-detail';
    window.history.pushState({ fromProjectArchive }, '', `${target.pathname}${target.hash}`);
    resetScrollOnRoute.current = !target.hash && nextRoute.page !== 'projects';
    setRoute(nextRoute);
    setMenuOpen(false);
    setPendingSection(target.hash.slice(1));
  }, []);

  const returnToArchive = useCallback(() => {
    if (window.history.state?.fromProjectArchive) window.history.back();
    else navigate(projectsIndexPath);
  }, [navigate]);

  const openInquiry = useCallback(() => {
    setMenuOpen(false);
    setInquiryOpen(true);
  }, []);
  const closeInquiry = useCallback(() => setInquiryOpen(false), []);
  const openMenu = useCallback(() => setMenuOpen(true), []);

  const renderPage = () => {
    switch (route.page) {
      case 'home': return <HomePage onOpenMenu={openMenu} />;
      case 'projects': return <Projects onNavigateToProject={(projectId) => navigate(`/projects/${projectId}`)} />;
      case 'subsystem': return <SubsystemPage subsystemId={route.subsystemId} />;
      case 'team': return <Team onNavigate={navigate} />;
      case 'alumni': return <Alumni initialYear={selectedAlumniYear} />;
      case 'join': return <JoinTeam onNavigate={navigate} onOpenInquiry={openInquiry} />;
      case 'blog': return <Blog />;
      case 'gallery': return <GalleryPage />;
      case 'sponsorship': return <SponsorshipTiers onOpenInquiry={openInquiry} />;
      case 'project-detail': return <ProjectDetail projectId={route.projectId} onBackToArchive={returnToArchive} onOpenInquiry={openInquiry} />;
      default: return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="app-shell">
      <SeoHead path={route.path} />
      <a className="skip-link" href="#main-content">{shellContent.skipToContent}</a>
      <Header
        currentPage={route.page}
        onNavigate={navigate}
        onOpenMenu={openMenu}
        onOpenInquiry={openInquiry}
      />
      <main id="main-content" className="site-main" tabIndex="-1">{renderPage()}</main>
      {route.page !== 'home' && <Footer onNavigate={navigate} onOpenInquiry={openInquiry} showSupportCta={route.page !== 'project-detail' && route.page !== 'sponsorship'} />}
      <NavMenu open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={navigate} onOpenInquiry={openInquiry} />
      <RequestModal open={inquiryOpen} onClose={closeInquiry} stopScroll={stopScroll} startScroll={startScroll} />
    </div>
  );
};

export default App;
