import PageHero from '../components/PageHero';
import DemoForm from '../components/DemoForm';

export default function BookDemoPage() {
  return (
    <main>
      <PageHero
        eyebrow="Book a Demo"
        title="Start Your Carbon Accounting Onboarding"
        subtitle="Share your operational context and we will schedule a guided workflow demonstration with next-step assessment planning."
      />
      <DemoForm />
    </main>
  );
}
