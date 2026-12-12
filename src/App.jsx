import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './components/HomePage.jsx';
import Team from './components/Team.jsx';
import Alumni from './components/Alumni.jsx';
import JoinTeam from './components/JoinTeam.jsx';
import Blog from './components/Blog.jsx';
import GalleryPage from './components/GalleryPage.jsx';
import ProjectDetail from './components/ProjectDetail.jsx';
import ComingSoon from './components/ComingSoon.jsx';
import NotFoundPage from './components/NotFoundPage.jsx';
import SeoHead from './components/SeoHead.jsx';
import { getArchivedProject } from './data/projects.js';
import { shellContent } from './data/site.js';

const resolveRoute = (path) => {
  const normalizedPath = path.replace(/\/+$/, '') || '/';
  const routes = {
    '/': 'home',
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
  const [selectedAlumniYear, setSelectedAlumniYear] = useState(null);
  const [pendingSection, setPendingSection] = useState(() => window.location.hash.slice(1));
  const lenisRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (reducedMotion.matches || !finePointer.matches) return undefined;

    const lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.9,
      lerp: 0.11,
      respectReducedMotion: true,
      stopInertiaOnNavigate: true
    });
    lenisRef.current = lenis;

    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const nextRoute = resolveRoute(window.location.pathname);
      setRoute(nextRoute);
      setPendingSection(window.location.hash.slice(1));
      if (nextRoute.page !== 'alumni') setSelectedAlumniYear(null);
      if (!window.location.hash) {
        if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
        else window.scrollTo({ top: 0, behavior: 'instant' });
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (pendingSection) {
      const section = document.getElementById(pendingSection);
      if (section) {
        if (lenisRef.current) lenisRef.current.scrollTo(section, { offset: -96 });
        else section.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
      }
      setPendingSection('');
    }
  }, [route, pendingSection]);

  const navigate = useCallback((href, options = {}) => {
    const target = new URL(href, window.location.origin);
    const nextRoute = resolveRoute(target.pathname);
    if (options.alumniYear) setSelectedAlumniYear(options.alumniYear);
    else if (nextRoute.page !== 'alumni') setSelectedAlumniYear(null);

    window.history.pushState({}, '', `${target.pathname}${target.hash}`);
    setRoute(nextRoute);
    setPendingSection(target.hash.slice(1));

    if (!target.hash) {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  const renderPage = () => {
    switch (route.page) {
      case 'home': return <HomePage onNavigate={navigate} />;
      case 'team': return <Team onNavigate={navigate} />;
      case 'alumni': return <Alumni initialYear={selectedAlumniYear} />;
      case 'join': return <JoinTeam onNavigate={navigate} />;
      case 'blog': return <Blog />;
      case 'gallery': return <GalleryPage />;
      case 'project-detail': return <ProjectDetail projectId={route.projectId} onNavigate={navigate} />;
      case 'wiki': return <ComingSoon onNavigate={navigate} />;
      default: return <NotFoundPage onNavigate={navigate} />;
    }
  };

  return (
    <div className="app-shell">
      <SeoHead path={route.path} />
      <a className="skip-link" href="#main-content">{shellContent.skipToContent}</a>
      <Header currentPage={route.page} onNavigate={navigate} />
      <main id="main-content" className="site-main" tabIndex="-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
};

export default App;
