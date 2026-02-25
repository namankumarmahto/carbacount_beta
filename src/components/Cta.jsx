import Section from './Section';

export default function Cta() {
  return (
    <Section id="contact" className="cta-shell">
      <div className="cta-panel">
        <h2>Enterprise-Ready Carbon Intelligence</h2>
        <p>
          Carbacount is built to scale across industries with secure cloud architecture, role-based controls,
          and implementation support from onboarding to training.
        </p>
        <a className="btn btn-primary" href="#/book-demo">
          Book Demo
        </a>
      </div>
    </Section>
  );
}
