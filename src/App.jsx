import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './components/HomePage.jsx';
import Team from './components/Team.jsx';
import Alumni from './components/Alumni.jsx';
import JoinTeam from './components/JoinTeam.jsx';
import Blog from './components/Blog.jsx';
import GalleryPage from './components/GalleryPage.jsx';
import ProjectDetail from './components/ProjectDetail.jsx';
import Projects from './components/Projects.jsx';
import ComingSoon from './components/ComingSoon.jsx';
import NotFoundPage from './components/NotFoundPage.jsx';
import SeoHead from './components/SeoHead.jsx';
import PageLoader from './components/PageLoader.jsx';
import NavMenu from './components/NavMenu.jsx';
import RequestModal from './components/RequestModal.jsx';
import { getArchivedProject } from './data/projects.js';
import { shellContent } from './data/site.js';
import { applyAdaptiveGrid } from './components/motion/applyAdaptiveGrid.js';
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
    '/rocket-wiki': 'wiki',
    '/404': 'not-found'
  };
  if (routes[normalizedPath]) return { page: routes[normalizedPath], path: normalizedPath };
  if (normalizedPath.startsWith('/projects/')) {
    const projectId = normalizedPath.slice('/projects/'.length);
    if (getArchivedProject(projectId)) return { page: 'project-detail', projectId, path: normalizedPath };
  }
  return { page: 'not-found', path: normalizedPath };
};

const App = () => {
  const [route, setRoute] = useState(() => resolveRoute(window.location.pathname));
  const [homeCardRoute, setHomeCardRoute] = useState(null);
  const [selectedAlumniYear, setSelectedAlumniYear] = useState(null);
  const [pendingSection, setPendingSection] = useState(() => window.location.hash.slice(1));
  const [introReady, setIntroReady] = useState(false);
  const [stageReady, setStageReady] = useState(() => route.page !== 'home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const lenisRef = useRef(null);
  const rafRef = useRef(0);
  const lockReasonsRef = useRef(new Set());
  const originalOverflowRef = useRef('');

  const markStageReady = useCallback(() => setStageReady(true), []);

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
    applyAdaptiveGrid();
    window.addEventListener('resize', applyAdaptiveGrid, { passive: true });
    const lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      lerp: 0.11,
      stopInertiaOnNavigate: true
    });
    lenisRef.current = lenis;
    if (lockReasonsRef.current.size) lenis.stop();
    const tick = (time) => {
      lenis.raf(time);
      rafRef.current = window.requestAnimationFrame(tick);
    };
    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', applyAdaptiveGrid);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.style.overflow = originalOverflowRef.current;
      lockReasonsRef.current.clear();
    };
  }, []);

  useEffect(() => {
    const handlePopState = (event) => {
      const nextRoute = resolveRoute(window.location.pathname);
      if (event.state?.thrustHomeCard) {
        setRoute(resolveRoute('/'));
        setHomeCardRoute(nextRoute);
      } else {
        setRoute(nextRoute);
        setHomeCardRoute(null);
      }
      setPendingSection(window.location.hash.slice(1));
      setSelectedAlumniYear(null);
      setMenuOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!pendingSection) return;
    const section = document.getElementById(pendingSection);
    if (section) {
      if (lenisRef.current) lenisRef.current.scrollTo(section, { offset: -96 });
      else section.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    if (options.alumniYear) setSelectedAlumniYear(options.alumniYear);
    else if (nextRoute.page !== 'alumni') setSelectedAlumniYear(null);
    window.history.pushState({}, '', `${target.pathname}${target.hash}`);
    setHomeCardRoute(null);
    setRoute(nextRoute);
    setMenuOpen(false);
    setPendingSection(target.hash.slice(1));
    if (!target.hash) {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  const openHomeCardPage = useCallback((href) => {
    const target = new URL(href, window.location.origin);
    const nextRoute = resolveRoute(target.pathname);
    if (nextRoute.page === 'not-found' || nextRoute.page === 'home') return;
    window.history.pushState({ thrustHomeCard: true }, '', `${target.pathname}${target.hash}`);
    setHomeCardRoute(nextRoute);
  }, []);

  const closeHomeCardPage = useCallback(() => {
    if (window.history.state?.thrustHomeCard) window.history.back();
    else setHomeCardRoute(null);
  }, []);

  const openInquiry = useCallback(() => {
    setMenuOpen(false);
    setInquiryOpen(true);
  }, []);
  const closeInquiry = useCallback(() => setInquiryOpen(false), []);

  const renderEmbeddedPage = (pageRoute) => {
    if (!pageRoute) return null;
    let page;
    switch (pageRoute.page) {
      case 'projects': page = <Projects onNavigateToProject={(projectId) => navigate(`/projects/${projectId}`)} />; break;
      case 'team': page = <Team onNavigate={navigate} />; break;
      case 'alumni': page = <Alumni initialYear={selectedAlumniYear} />; break;
      case 'join': page = <JoinTeam onNavigate={navigate} onOpenInquiry={openInquiry} />; break;
      case 'blog': page = <Blog />; break;
      case 'gallery': page = <GalleryPage />; break;
      case 'project-detail': page = <ProjectDetail projectId={pageRoute.projectId} onNavigate={navigate} />; break;
      case 'wiki': page = <ComingSoon onNavigate={navigate} />; break;
      default: page = <NotFoundPage onNavigate={navigate} />;
    }
    return <>{page}<Footer onNavigate={navigate} onOpenInquiry={openInquiry} /></>;
  };

  const renderPage = () => {
    switch (route.page) {
      case 'home': return <HomePage onNavigate={navigate} onOpenInquiry={openInquiry} onOpenCardPage={openHomeCardPage} onCloseCardPage={closeHomeCardPage} onStageReady={markStageReady} embeddedPage={renderEmbeddedPage(homeCardRoute)} embeddedPagePath={homeCardRoute?.path} introReady={introReady} />;
      case 'projects': return <Projects onNavigateToProject={(projectId) => navigate(`/projects/${projectId}`)} />;
      case 'team': return <Team onNavigate={navigate} />;
      case 'alumni': return <Alumni initialYear={selectedAlumniYear} />;
      case 'join': return <JoinTeam onNavigate={navigate} onOpenInquiry={openInquiry} />;
      case 'blog': return <Blog />;
      case 'gallery': return <GalleryPage />;
      case 'project-detail': return <ProjectDetail projectId={route.projectId} onNavigate={navigate} />;
      case 'wiki': return <ComingSoon onNavigate={navigate} />;
      default: return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="app-shell">
      <SeoHead path={homeCardRoute?.path || route.path} />
      <a className="skip-link" href="#main-content">{shellContent.skipToContent}</a>
      <Header currentPage={route.page} onNavigate={navigate} onOpenMenu={() => setMenuOpen(true)} introReady={introReady} />
      <main id="main-content" className="site-main" tabIndex="-1">{renderPage()}</main>
      <Footer onNavigate={navigate} onOpenInquiry={openInquiry} />
      <NavMenu open={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={navigate} onOpenInquiry={openInquiry} />
      <RequestModal open={inquiryOpen} onClose={closeInquiry} stopScroll={stopScroll} startScroll={startScroll} />
      {!introReady && <PageLoader ready={route.page !== 'home' || stageReady} onComplete={() => setIntroReady(true)} stopScroll={stopScroll} startScroll={startScroll} />}
    </div>
  );
};

export default App;
