import { siteContent } from '../data/content';
import PageHero from '../components/PageHero';
import Resources from '../components/Resources';
import InfoGridSection from '../components/InfoGridSection';

export default function ResourcesPage() {
  const { resources, resourceLibrary } = siteContent;

  return (
    <main>
      <PageHero
        eyebrow="Resources"
        title="Frameworks, Guides, and Practical Toolkits"
        subtitle="Equip your teams with implementation assets for compliance planning and carbon governance."
      />
      <InfoGridSection
        id="resource-library"
        title={resourceLibrary.title}
        subtitle={resourceLibrary.subtitle}
        items={resourceLibrary.items}
      />
      <Resources title={resources.title} subtitle={resources.subtitle} items={resources.items} />
    </main>
  );
}
