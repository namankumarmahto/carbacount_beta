import PageHero from '../components/PageHero';
import Section from '../components/Section';

export default function SignInPage() {
  const handleSubmit = (event) => {
    event.preventDefault();
    window.location.hash = '/dashboard';
  };

  return (
    <main>
      <PageHero
        eyebrow="Welcome Back"
        title="Sign in to Carbacount"
        subtitle="Access your organization dashboard and continue your MRV workflows."
      />
      <Section id="signin" title="Sign In" subtitle="Use your registered account credentials.">
        <form className="demo-form" onSubmit={handleSubmit}>
          <label className="full-width">
            Email
            <input type="email" required />
          </label>
          <label className="full-width">
            Password
            <input type="password" required />
          </label>
          <div className="form-actions full-width">
            <button className="btn btn-primary" type="submit">
              Sign In
            </button>
          </div>
        </form>
      </Section>
    </main>
  );
}
