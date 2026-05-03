function SectionTitle({ eyebrow, title, body }) {
  return (
    <div className="section-header">
      <p className="eyebrow" data-reveal>
        {eyebrow}
      </p>
      <h2 className="section-title" data-reveal>
        {title}
      </h2>
      <p className="section-copy" data-reveal>
        {body}
      </p>
    </div>
  );
}

export default SectionTitle;
