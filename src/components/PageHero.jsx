export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="page-hero reveal" aria-label={title}>
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-subtitle">{subtitle}</p>
      </div>
    </section>
  );
}
