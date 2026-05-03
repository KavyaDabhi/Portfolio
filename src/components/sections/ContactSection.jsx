import Button from '../ui/Button';
import SectionTitle from '../ui/SectionTitle';

function ContactSection({ highlights, leadership, contact }) {
  return (
    <section className="section-shell contact-shell" id="contact">
      <div className="container">
        <SectionTitle
          eyebrow="Contact"
          title="Let’s build machine learning that can leave the notebook."
          body="I am most interested in projects where AI has to meet practical constraints: edge deployment, hardware integration, retrieval-backed products, and high-context engineering work."
        />

        <div className="contact-layout">
          <div className="contact-column">
            <article className="detail-card" data-reveal="up">
              <h3 className="detail-card__title">Trajectory</h3>
              <ul className="detail-list">
                {highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>

            <article className="detail-card" data-reveal="up">
              <h3 className="detail-card__title">Leadership and momentum</h3>
              <div className="detail-chip-grid">
                {leadership.map((item) => (
                  <span className="detail-chip" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </div>

          <aside className="contact-panel" data-reveal="left">
            <span className="contact-panel__eyebrow">Available for ambitious builds</span>
            <h3 className="contact-panel__name">Kavya Dabhi</h3>
            <p className="contact-panel__location">{contact.location}</p>

            <div className="contact-panel__links">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <a href={`tel:${contact.phone.replace(/\s+/g, '')}`}>{contact.phone}</a>
              <a href={contact.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </div>

            <div className="contact-panel__actions">
              <Button href={`mailto:${contact.email}`}>Start a conversation</Button>
              <Button href={contact.resumeHref} variant="secondary" download>
                Download resume
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
