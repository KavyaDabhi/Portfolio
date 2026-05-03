import { useEffect } from 'react';
import AmbientBg from './components/canvas/AmbientBg';
import CustomCursor from './components/layout/CustomCursor';
import Navbar from './components/layout/Navbar';
import ContactSection from './components/sections/ContactSection';
import HeroSection from './components/sections/HeroSection';
import Manifesto from './components/sections/Manifesto';
import Marquee from './components/sections/Marquee';
import ProjectsSection from './components/sections/ProjectsSection';
import ScrollSync from './components/sections/ScrollSync';
import { portfolioData } from './data/portfolio';
import { useSmoothScroll } from './hooks/useSmoothScroll';

function App() {
  useSmoothScroll();

  useEffect(() => {
    const items = Array.from(document.querySelectorAll('[data-reveal]'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      items.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: '0px 0px -10% 0px',
      },
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  const {
    navLinks,
    hero,
    stats,
    capabilities,
    projects,
    principles,
    marquee,
    highlights,
    leadership,
    contact,
  } = portfolioData;

  return (
    <div className="site-shell">
      <AmbientBg />
      <CustomCursor />
      <Navbar links={navLinks} contact={contact} />

      <main className="site-main">
        <HeroSection hero={hero} stats={stats} contact={contact} />
        <ScrollSync capabilities={capabilities} />
        <ProjectsSection projects={projects} />
        <Manifesto principles={principles} />
        <Marquee items={marquee} />
        <ContactSection highlights={highlights} leadership={leadership} contact={contact} />
      </main>
    </div>
  );
}

export default App;
