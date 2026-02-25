import Section from './Section';

export default function HowItWorks({ title, subtitle, steps }) {
  return (
    <Section id="how-it-works" title={title} subtitle={subtitle}>
      <div className="workflow-grid">
        {steps.map((step, index) => (
          <article className="workflow-card reveal" key={step.id} style={{ animationDelay: `${index * 110}ms` }}>
            <span className="workflow-index">{step.id}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
