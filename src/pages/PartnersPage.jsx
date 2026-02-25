import { siteContent } from '../data/content';
import PageHero from '../components/PageHero';
import Partners from '../components/Partners';
import InfoGridSection from '../components/InfoGridSection';

export default function PartnersPage() {
  const { partners, partnerProgram } = siteContent;

  return (
    <main>
      <PageHero
        eyebrow="Partners"
        title="Ecosystem Partnerships That Scale Impact"
        subtitle="We collaborate with trusted specialists to ensure practical, auditable, and scalable implementations."
      />
      <InfoGridSection
        id="partner-program"
        title={partnerProgram.title}
        subtitle={partnerProgram.subtitle}
        items={partnerProgram.items}
      />
      <Partners title={partners.title} subtitle={partners.subtitle} items={partners.items} />
    </main>
  );
}
