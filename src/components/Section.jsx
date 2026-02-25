export default function Section({ id, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`section reveal ${className}`.trim()}>
      <div className="container">
        {(title || subtitle) && (
          <header className="section-head">
            {title && <h2>{title}</h2>}
            {subtitle && <p>{subtitle}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
