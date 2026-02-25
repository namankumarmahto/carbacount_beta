export default function Hero({ eyebrow, title, subtitle, primaryCta, secondaryCta, panelTitle, panelPoints, stats }) {
  return (
    <header id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-inner">
          <p className="eyebrow">{eyebrow}</p>
          <h1 id="hero-title">{title}</h1>
          <p className="hero-subtitle">{subtitle}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#/book-demo">
              {primaryCta}
            </a>
            <a className="btn btn-ghost" href="#/signin">
              {secondaryCta}
            </a>
          </div>
        </div>

        <aside className="hero-panel" aria-label="Platform Highlights">
          <h3>{panelTitle}</h3>
          <ul>
            {panelPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <div className="hero-stats">
            {stats.map((item) => (
              <div className="hero-stat" key={item.label}>
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
      <div className="hero-glow hero-glow-a" aria-hidden="true" />
      <div className="hero-glow hero-glow-b" aria-hidden="true" />
    </header>
  );
}
