import Hero from '../components/Hero';
import Cta from '../components/Cta';
import { siteContent } from '../data/content';
import HomeFooter from '../components/HomeFooter';

const enterpriseLogos = [
  'Apex Steel',
  'GreenGrid Energy',
  'Urban Cement',
  'BlueRiver Chemicals',
  'Helios Logistics',
  'Nova Manufacturing',
  'Vertex Metals',
  'Atlas Infra',
  'Meridian Foods',
  'EcoPulse Power',
  'Orion Process',
  'Summit Utilities'
];

const productCards = [
  {
    badge: 'PRO',
    title: 'Scope 1, 2, and 3 footprint management for multi-site industrial operations.',
    cta: 'Explore Platform',
    image:
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80'
  },
  {
    badge: 'ADVANCED',
    title: 'Assurance-grade reporting aligned to regulatory and investor disclosure needs.',
    cta: 'Regulatory Reporting',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80'
  },
  {
    badge: 'PRO',
    title: 'Net-zero target planning, reduction modeling, and supplier engagement tracking.',
    cta: 'Decarbonization Management',
    image:
      'https://images.unsplash.com/photo-1467533003447-e295ff1b0435?auto=format&fit=crop&w=1200&q=80'
  },
  {
    badge: 'ADVANCED',
    title: 'Financed emissions analytics for institutions and portfolio-level visibility.',
    cta: 'Financial Emissions Overview',
    image:
      'https://images.unsplash.com/photo-1486401899868-0e435ed85128?auto=format&fit=crop&w=1200&q=80'
  }
];

const partnerCards = [
  {
    name: 'Patch Consulting',
    image:
      'https://images.unsplash.com/photo-1473773508845-188df298d2d1?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Connor Group',
    image:
      'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'AWS Integration',
    image:
      'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Bain & Company',
    image:
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80'
  }
];

export default function HomePage() {
  const { hero } = siteContent;

  return (
    <>
      <Hero
        eyebrow={hero.eyebrow}
        title={hero.title}
        subtitle={hero.subtitle}
        primaryCta={hero.primaryCta}
        secondaryCta={hero.secondaryCta}
        panelTitle={hero.panelTitle}
        panelPoints={hero.panelPoints}
        stats={hero.stats}
      />

      <main>
        <section className="container logo-wall-wrap">
          <p className="logo-wall-title">Trusted by leading sustainability and operations teams</p>
          <div className="logo-wall">
            {enterpriseLogos.map((logo) => (
              <span key={logo}>{logo}</span>
            ))}
          </div>
        </section>

        <section className="container home-section-title">
          <h2>Measure, Report, Decarbonize.</h2>
        </section>

        <section className="container product-grid">
          {productCards.map((card) => (
            <article className="product-card" key={card.title}>
              <div className="product-card-content">
                <span className="pill">{card.badge}</span>
                <h3>{card.title}</h3>
                <a href="#/solutions">{card.cta} →</a>
              </div>
              <img src={card.image} alt={card.title} loading="lazy" />
            </article>
          ))}
        </section>

        <section className="container ai-section">
          <h2>The Carbon & Sustainability AI Layer</h2>
          <div className="ai-panel">
            <div className="ai-bubble">What emissions are relevant for my business?</div>
            <div className="ai-answer">
              Carbacount AI detects emission sources from operational context and maps records to applicable
              methodologies for faster reporting.
            </div>
          </div>
          <p>
            Persefoni-style concept adapted for Carbacount: AI-assisted factor mapping, anomaly detection, and guided
            disclosure preparation for industrial teams.
          </p>
          <a href="#/solutions">Meet Carbacount AI →</a>
        </section>

        <section className="container analyst-card">
          <div>
            <h3>Independent recognition for enterprise carbon management execution.</h3>
            <a href="#/resources">Read the full analyst brief →</a>
          </div>
          <div className="analyst-graph" aria-hidden="true">
            <div className="dot a" />
            <div className="dot b" />
            <div className="dot c" />
            <div className="dot d" />
            <div className="line" />
          </div>
        </section>

        <section className="partner-strip-wrap">
          <div className="container partner-strip-head">
            <h3>We partner globally with leading climate solution providers.</h3>
            <a href="#/partners">Meet our partners →</a>
          </div>
          <div className="partner-strip">
            {partnerCards.map((partner) => (
              <article key={partner.name}>
                <img src={partner.image} alt={partner.name} loading="lazy" />
                <span>{partner.name}</span>
              </article>
            ))}
          </div>
        </section>

        <Cta />
      </main>

      <HomeFooter />
    </>
  );
}
