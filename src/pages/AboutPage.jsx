import { siteContent } from '../data/content';
import PageHero from '../components/PageHero';
import HowItWorks from '../components/HowItWorks';
import AdminPanel from '../components/AdminPanel';
import InfoGridSection from '../components/InfoGridSection';

export default function AboutPage() {
  const { howItWorks, aboutNarrative, adminPanel, demoFlowNote } = siteContent;

  return (
    <main>
      <PageHero
        eyebrow="About Carbacount"
        title="Built for Measurable Carbon Outcomes"
        subtitle="We help industry teams move from fragmented data to accountable, decision-grade carbon management."
      />
      <InfoGridSection
        id="about-approach"
        title={aboutNarrative.title}
        subtitle={aboutNarrative.subtitle}
        items={aboutNarrative.items}
      />
      <HowItWorks title={howItWorks.title} subtitle={howItWorks.subtitle} steps={howItWorks.steps} />
      <AdminPanel title={adminPanel.title} description={adminPanel.description} note={demoFlowNote} />
    </main>
  );
}
