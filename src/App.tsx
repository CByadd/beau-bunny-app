import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './Layout';
import { Home } from './pages/Home';
// These are also used in Home.tsx so they're already in the main bundle — static import
import { Programs } from './pages/Programs';
import { Admissions } from './pages/Admissions';
import { Campus } from './pages/Campus';
import { About } from './pages/About';
// CurriculumPage is NOT used on the homepage — genuinely lazy-loadable
const CurriculumPage = lazy(() => import('./pages/Curriculum').then(m => ({ default: m.CurriculumPage })));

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
          <Route path="programs" element={<Programs />} />
          <Route path="curriculum" element={<Suspense fallback={<PageFallback />}><CurriculumPage /></Suspense>} />
          <Route path="admissions" element={<Admissions />} />
          <Route path="contact" element={<Admissions />} />
          <Route path="campus" element={<Campus />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
