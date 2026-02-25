import Section from './Section';

export default function Resources({ title, subtitle, items }) {
  return (
    <Section id="resources" title={title} subtitle={subtitle}>
      <div className="mini-grid">
        {items.map((item, index) => (
          <article className="mini-card reveal" key={item} style={{ animationDelay: `${index * 100}ms` }}>
            <h3>{item}</h3>
          </article>
        ))}
      </div>
    </Section>
  );
}
