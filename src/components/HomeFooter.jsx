const columns = [
  {
    title: 'Platform',
    links: ['Carbon Accounting', 'MRV Workflows', 'Compliance Reports', 'Analytics', 'Security']
  },
  {
    title: 'Resources',
    links: ['Blog', 'Guides', 'Webinars', 'Case Studies', 'Help Center']
  },
  {
    title: 'Company',
    links: ['About Carbacount', 'Partners', 'Contact', 'Careers', 'Certifications']
  },
  {
    title: 'Industries',
    links: ['Manufacturing', 'Energy', 'Cement', 'Chemicals', 'Logistics']
  }
];

export default function HomeFooter() {
  return (
    <footer className="home-footer">
      <div className="container footer-grid">
        <section>
          <h3>Carbacount</h3>
          <p>
            Smart MRV and emission management platform for enterprise sustainability teams.
          </p>
          <button className="btn footer-btn" type="button">
            Subscribe
          </button>
        </section>

        {columns.map((column) => (
          <section key={column.title}>
            <h4>{column.title}</h4>
            <ul>
              {column.links.map((link) => (
                <li key={link}>{link}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <div className="container footer-meta">
        <small>© 2026 Carbacount. All rights reserved.</small>
        <small>Privacy • Terms • Security</small>
      </div>
    </footer>
  );
}
