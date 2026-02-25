import { siteContent } from '../data/content';
import PageHero from '../components/PageHero';
import Section from '../components/Section';

export default function ContactPage() {
  const { contact } = siteContent;

  return (
    <main>
      <PageHero
        eyebrow="Contact Us"
        title="Speak With the Carbacount Team"
        subtitle="Connect with product and onboarding specialists for enterprise deployment discussions."
      />
      <Section
        id="contact-page"
        title="Enterprise Contact"
        subtitle="Use these channels for onboarding, technical, and compliance queries."
      >
        <div className="admin-panel reveal">
          <ul>
            <li>Email: {contact.email}</li>
            <li>Phone: {contact.phone}</li>
            <li>Office: {contact.office}</li>
            <li>Response SLA: Within 1 business day for enterprise inquiries</li>
          </ul>
          <p className="admin-note">For urgent reporting timelines, include your target compliance date in your first message.</p>
        </div>
      </Section>
    </main>
  );
}
