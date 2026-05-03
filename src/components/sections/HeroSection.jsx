import { useEffect, useRef } from 'react';
import Button from '../ui/Button';

function HeroSection({ hero, stats, contact }) {
  const heroRef = useRef(null);

  useEffect(() => {
    const node = heroRef.current;

    if (!node) {
      return undefined;
    }

    const updateProgress = () => {
      const distance = Math.max(node.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(-node.getBoundingClientRect().top / distance, 0), 1);
      node.style.setProperty('--hero-progress', progress.toFixed(3));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <section className="hero-shell" id="top" ref={heroRef}>
      <div className="hero-sticky">
        <div className="hero-panel">
          <div className="hero-panel__halo hero-panel__halo--one" />
          <div className="hero-panel__halo hero-panel__halo--two" />

          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow" data-reveal>
                {hero.eyebrow}
              </p>

              <h1 className="hero-title">
                {hero.title.map((line, index) => (
                  <span data-reveal key={line} style={{ transitionDelay: `${index * 120}ms` }}>
                    {line}
                  </span>
                ))}
              </h1>

              <p className="hero-summary" data-reveal>
                {hero.summary}
              </p>

              <div className="hero-tags" data-reveal>
                {hero.signalTags.map((tag) => (
                  <span className="signal-tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <div className="hero-actions" data-reveal>
                <Button href={`mailto:${contact.email}`}>Start a conversation</Button>
                <Button href={contact.resumeHref} variant="secondary" download>
                  Download resume
                </Button>
              </div>
            </div>

            <div className="hero-visual" data-reveal="left">
              <div className="hero-orbit">
                <div className="hero-orbit__ring hero-orbit__ring--large" />
                <div className="hero-orbit__ring hero-orbit__ring--medium" />
                <div className="hero-orbit__ring hero-orbit__ring--small" />

                <div className="hero-core">
                  <span className="hero-core__label">{hero.focusLabel}</span>
                  <h2 className="hero-core__title">{hero.focusTitle}</h2>
                  <p className="hero-core__copy">{hero.focusCopy}</p>
                </div>

                <div className="hero-float-card hero-float-card--top">
                  <span className="hero-float-card__eyebrow">Edge loop</span>
                  <strong>TFLite model profile</strong>
                  <p>Quantize, validate, deploy, benchmark.</p>
                </div>

                <div className="hero-float-card hero-float-card--bottom">
                  <span className="hero-float-card__eyebrow">Agent rail</span>
                  <strong>Retrieval orchestration</strong>
                  <p>Turn raw context into answers a human can trust.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-stats">
            {stats.map((stat, index) => (
              <article
                className="stat-card"
                data-reveal
                key={stat.label}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <span className="stat-card__value">{stat.value}</span>
                <span className="stat-card__label">{stat.label}</span>
              </article>
            ))}
          </div>

          <div className="scroll-prompt" aria-hidden="true">
            <span className="scroll-prompt__mouse" />
            <span className="scroll-prompt__text">Scroll to explore</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
