import { siteContent } from '../data/content';
import PageHero from '../components/PageHero';
import Features from '../components/Features';
import InfoGridSection from '../components/InfoGridSection';

export default function SolutionsPage() {
  const { features, solutionsNarrative } = siteContent;

  return (
    <main>
      <PageHero
        eyebrow="Our Solutions"
        title="Designed for Real-World Industrial MRV"
        subtitle="Carbacount combines data integrity, compliance workflows, and enterprise control layers in one operating system."
      />
      <InfoGridSection
        id="solution-pillars"
        title={solutionsNarrative.title}
        subtitle={solutionsNarrative.subtitle}
        items={solutionsNarrative.items}
      />
      <Features title={features.title} subtitle={features.subtitle} items={features.items} />
    </main>
  );
}
