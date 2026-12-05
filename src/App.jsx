import { useEffect, useRef } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import MissionSection from './components/sections/MissionSection';
import AboutSection from './components/sections/AboutSection';
import SolutionsSection from './components/sections/SolutionsSection';
import InquirySection from './components/sections/InquirySection';
import ProductView from './components/sections/ProductView';
import { divisions } from './data/solutions';
import { useRoute, navigate, openDivision } from './router';

export default function App() {
  const { hash, route } = useRoute();
  const smoothNext = useRef(false);

  const division =
    route.type === 'division'
      ? divisions.find((d) => d.id === route.divisionId)
      : null;

  // Scroll after every navigation: top for product screens, the requested
  // section for home screens. Smooth only for in-page navbar jumps.
  useEffect(() => {
    const behavior = smoothNext.current ? 'smooth' : 'instant';
    smoothNext.current = false;

    if (division) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const section = route.section;
    if (!section || section === 'home') {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    // Wait for the home sections to be rendered
    const raf = requestAnimationFrame(() => {
      document.getElementById(section)?.scrollIntoView({ behavior, block: 'start' });
    });
    return () => cancelAnimationFrame(raf);
  }, [hash]); // eslint-disable-line react-hooks/exhaustive-deps

  // Navbar link: go to a home section (from anywhere)
  const goTo = (id) => {
    const target = `#${id}`;
    if (target === hash) {
      // Same destination: just scroll, no duplicate history entry
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    smoothNext.current = !division;
    navigate(target);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#fafafa] text-slate-800 antialiased font-sans selection:bg-gold-500 selection:text-slate-900 overflow-x-clip">
      <Navbar
        onNavigate={goTo}
        onSelectSolution={openDivision}
        inProductView={!!division}
      />

      <main className="flex-1">
        {division ? (
          <>
            <ProductView key={division.id} division={division} route={route} />
            <InquirySection solutionName={division.shortName} />
          </>
        ) : (
          <>
            <Hero />
            <AboutSection />
            <MissionSection />
            <SolutionsSection onSelect={openDivision} />
            <InquirySection />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
