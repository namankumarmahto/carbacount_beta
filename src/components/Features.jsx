import Section from './Section';

export default function Features({ title, subtitle, items }) {
  return (
    <Section id="features" title={title} subtitle={subtitle}>
      <div className="feature-grid">
        {items.map((item, index) => (
          <article className="feature-card reveal" key={item.title} style={{ animationDelay: `${index * 90}ms` }}>
            <span className="feature-icon" aria-hidden="true">
              {item.icon}
            </span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
