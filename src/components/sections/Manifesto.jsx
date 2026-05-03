import SectionTitle from '../ui/SectionTitle';

function Manifesto({ principles }) {
  return (
    <section className="section-shell manifesto-shell" id="manifesto">
      <div className="container">
        <SectionTitle
          eyebrow="Manifesto"
          title="Build it for the real environment, not the demo."
          body="This is the through-line in my work, whether I am optimizing firmware, shaping a retrieval layer, or deploying an ML service that needs to stay calm under pressure."
        />

        <div className="manifesto-grid">
          {principles.map((principle, index) => (
            <article
              className="manifesto-card"
              key={principle.title}
              data-reveal={index % 2 === 0 ? 'right' : 'left'}
            >
              <span className="manifesto-card__index">{`0${index + 1}`}</span>
              <div className="manifesto-card__content">
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="manifesto-quote" data-reveal>
          Build systems that stay fast, legible, and useful when the signal gets messy.
        </div>
      </div>
    </section>
  );
}

export default Manifesto;
