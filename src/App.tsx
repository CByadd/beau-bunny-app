import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Layout } from './Layout';
import { Home } from './pages/Home';
import { Programs } from './pages/Programs';
import { CurriculumPage } from './pages/Curriculum';
import { Admissions } from './pages/Admissions';
import { Campus } from './pages/Campus';
import { About } from './pages/About';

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

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="programs" element={<Programs />} />
          <Route path="curriculum" element={<CurriculumPage />} />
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
