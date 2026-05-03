import Button from '../ui/Button';

function Navbar({ links, contact }) {
  return (
    <header className="nav-shell">
      <nav className="nav-bar">
        <a className="brand-mark" href="#top" aria-label="Go to top">
          <span className="brand-mark__main">KD</span>
          <span className="brand-mark__sub">ML / EDGE</span>
        </a>

        <div className="nav-links">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a className="nav-link nav-link--muted" href={contact.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <Button href={contact.resumeHref} variant="secondary" download>
            Resume
          </Button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
