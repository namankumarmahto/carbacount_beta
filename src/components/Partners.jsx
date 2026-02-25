import Section from './Section';

export default function Partners({ title, subtitle, items }) {
  return (
    <Section id="partners" title={title} subtitle={subtitle}>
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
