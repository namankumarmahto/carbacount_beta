import PageHero from '../components/PageHero';
import Section from '../components/Section';

export default function SignUpPage() {
  return (
    <main>
      <PageHero
        eyebrow="Create Account"
        title="Create your free account"
        subtitle="Start with Carbacount and set up your organization for carbon accounting workflows."
      />
      <Section id="signup" title="Sign Up" subtitle="No credit card required for initial onboarding.">
        <form className="demo-form" onSubmit={(event) => event.preventDefault()}>
          <label>
            First Name
            <input type="text" required />
          </label>
          <label>
            Last Name
            <input type="text" required />
          </label>
          <label>
            Email
            <input type="email" required />
          </label>
          <label>
            Company Name
            <input type="text" required />
          </label>
          <label className="full-width">
            <input type="checkbox" required /> I agree to the Terms and Privacy Policy
          </label>
          <div className="form-actions full-width">
            <button className="btn btn-primary" type="submit">
              Sign Up
            </button>
          </div>
        </form>
      </Section>
    </main>
  );
}
