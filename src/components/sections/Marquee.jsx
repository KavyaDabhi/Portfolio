function Marquee({ items }) {
  const repeatedItems = [...items, ...items];

  return (
    <section className="marquee-shell" aria-label="Technology stack">
      <div className="marquee-row">
        <div className="marquee-track">
          {repeatedItems.map((item, index) => (
            <span className="marquee-chip" key={`forward-${item}-${index}`}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="marquee-row marquee-row--reverse">
        <div className="marquee-track">
          {repeatedItems.map((item, index) => (
            <span className="marquee-chip marquee-chip--ghost" key={`reverse-${item}-${index}`}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Marquee;
