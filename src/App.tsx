import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './Layout';
import { Home } from './pages/Home';

const Programs = lazy(() => import('./pages/Programs').then(m => ({ default: m.Programs })));
const CurriculumPage = lazy(() => import('./pages/Curriculum').then(m => ({ default: m.CurriculumPage })));
const Admissions = lazy(() => import('./pages/Admissions').then(m => ({ default: m.Admissions })));
const Campus = lazy(() => import('./pages/Campus').then(m => ({ default: m.Campus })));
const About = lazy(() => import('./pages/About').then(m => ({ default: m.About })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    if ((window as any).lenis) {
      (window as any).lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
}

const PageFallback = () => (
  <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ width: 40, height: 40, border: '3px solid #FF9F1C', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="programs" element={<Suspense fallback={<PageFallback />}><Programs /></Suspense>} />
          <Route path="curriculum" element={<Suspense fallback={<PageFallback />}><CurriculumPage /></Suspense>} />
          <Route path="admissions" element={<Suspense fallback={<PageFallback />}><Admissions /></Suspense>} />
          <Route path="contact" element={<Suspense fallback={<PageFallback />}><Admissions /></Suspense>} />
          <Route path="campus" element={<Suspense fallback={<PageFallback />}><Campus /></Suspense>} />
          <Route path="about" element={<Suspense fallback={<PageFallback />}><About /></Suspense>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

