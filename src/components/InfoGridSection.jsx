import Section from './Section';

export default function InfoGridSection({ id, title, subtitle, items }) {
  return (
    <Section id={id} title={title} subtitle={subtitle}>
      <div className="mini-grid">
        {items.map((item, index) => (
          <article className="mini-card reveal" key={item.title} style={{ animationDelay: `${index * 90}ms` }}>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
