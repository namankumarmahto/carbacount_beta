const links = [
  { label: 'Home', to: '#/' },
  { label: 'Our Solutions', to: '#/solutions' },
  { label: 'About Us', to: '#/about' },
  { label: 'Partners', to: '#/partners' },
  { label: 'Resources', to: '#/resources' },
  { label: 'Contact Us', to: '#/contact' }
];

export default function NavBar() {
  const currentPath = window.location.hash.replace(/^#/, '') || '/';

  return (
    <nav className="top-nav" aria-label="Primary Navigation">
      <div className="container top-nav-inner">
        <a className="brand" href="#/" aria-label="Carbacount home">
          <img
            className="brand-logo"
            src="/carbacount-logo.png"
            alt="Carbacount logo"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
          />
          <span className="brand-text">
            <strong>Carbacount</strong>
            <small>Measure. Manage. Reduce.</small>
          </span>
        </a>

        <ul className="top-nav-links">
          {links.map((link) => (
            <li key={link.label}>
              <a href={link.to} className={currentPath === link.to.replace(/^#/, '') ? 'active' : ''}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="top-nav-actions">
          <a className="btn top-nav-cta secondary" href="#/book-demo">
            Book Demo
          </a>
          <a className="btn top-nav-cta" href="#/signin">
            Sign In
          </a>
        </div>
      </div>
    </nav>
  );
}
