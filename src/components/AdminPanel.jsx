import Section from './Section';

export default function AdminPanel({ title, description, note }) {
  const actions = [
    'View and manage incoming demo requests',
    'Approve industries for onboarding',
    'Create login credentials and assign permissions',
    'Monitor registered companies and user roles'
  ];

  return (
    <Section id="admin-panel" title={title} subtitle={description}>
      <div className="admin-panel reveal">
        <ul>
          {actions.map((action) => (
            <li key={action}>{action}</li>
          ))}
        </ul>
        <p className="admin-note">{note}</p>
      </div>
    </Section>
  );
}
