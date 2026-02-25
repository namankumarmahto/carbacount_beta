import Section from './Section';

export default function DemoForm() {
  return (
    <Section
      id="demo-form"
      title="Book a Demo"
      subtitle="Submit your industry profile and requirements. Our system stores the lead, alerts the admin, and starts your onboarding workflow."
    >
      <form className="demo-form reveal" onSubmit={(event) => event.preventDefault()}>
        <label>
          Industry Name
          <input type="text" name="industryName" placeholder="Enter company name" required />
        </label>
        <label>
          Contact Person
          <input type="text" name="contactPerson" placeholder="Full name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" placeholder="name@company.com" required />
        </label>
        <label>
          Phone Number
          <input type="tel" name="phone" placeholder="+1 (___) ___-____" required />
        </label>
        <label>
          Industry Type
          <select name="industryType" defaultValue="" required>
            <option value="" disabled>
              Select industry type
            </option>
            <option>Manufacturing</option>
            <option>Energy</option>
            <option>Cement</option>
            <option>Chemicals</option>
            <option>Metals and Mining</option>
            <option>Food Processing</option>
            <option>Logistics</option>
            <option>Other</option>
          </select>
        </label>
        <label>
          Location
          <input type="text" name="location" placeholder="City, State, Country" required />
        </label>
        <label>
          Estimated Annual Emissions
          <input type="text" name="emissions" placeholder="e.g., 12,500 tCO2e" required />
        </label>
        <label className="full-width">
          Message / Requirements
          <textarea
            name="requirements"
            rows="4"
            placeholder="Share key operational details, reporting needs, and compliance expectations"
            required
          />
        </label>
        <div className="form-actions full-width">
          <button className="btn btn-primary" type="submit">
            Submit Demo Request
          </button>
          <p className="form-note">
            Lead data is recorded securely, admin is notified, and a live demo is scheduled before on-site assessment.
          </p>
        </div>
      </form>
    </Section>
  );
}
