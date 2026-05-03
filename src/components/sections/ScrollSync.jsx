import { useEffect, useRef, useState } from 'react';
import SectionTitle from '../ui/SectionTitle';

function ScrollSync({ capabilities }) {
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeCapability = capabilities[activeIndex];

  useEffect(() => {
    const cards = cardRefs.current.filter(Boolean);

    if (!cards.length) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio);

        if (visible[0]) {
          setActiveIndex(Number(visible[0].target.dataset.index));
        }
      },
      {
        threshold: [0.35, 0.6, 0.85],
        rootMargin: '-15% 0px -25% 0px',
      },
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, [capabilities.length]);

  return (
    <section className="section-shell systems-shell" id="systems">
      <div className="container">
        <SectionTitle
          eyebrow="Systems"
          title="From raw signals to dependable AI products."
          body="The reference site uses scroll as storytelling. This section translates that energy into your own work with a sticky control panel, active state transitions, and layered cards that update as people move down the page."
        />

        <div className="sync-layout">
          <aside className="sync-panel" data-reveal="left">
            <div className="sync-panel__eyebrow">{activeCapability.accent}</div>
            <h3 className="sync-panel__title">{activeCapability.panelTitle}</h3>
            <p className="sync-panel__body">{activeCapability.panelBody}</p>

            <div className="sync-screen">
              <div className="sync-screen__topbar">
                <span />
                <span />
                <span />
              </div>

              <div className="sync-screen__grid">
                {activeCapability.metrics.map((metric) => (
                  <div className="sync-metric" key={metric}>
                    {metric}
                  </div>
                ))}
              </div>

              <div className="sync-screen__signal">
                <span className="sync-screen__signal-line" />
                <span className="sync-screen__signal-line" />
                <span className="sync-screen__signal-line" />
              </div>
            </div>
          </aside>

          <div className="sync-cards">
            {capabilities.map((capability, index) => (
              <article
                className={`sync-card ${index === activeIndex ? 'is-active' : ''}`}
                data-index={index}
                data-reveal="up"
                key={capability.kicker}
                ref={(element) => {
                  cardRefs.current[index] = element;
                }}
              >
                <span className="sync-card__kicker">{capability.kicker}</span>
                <h3 className="sync-card__title">{capability.title}</h3>
                <p className="sync-card__description">{capability.description}</p>

                <ul className="sync-card__list">
                  {capability.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ScrollSync;
