export default function UploadModal({ step, setStep, onClose }) {
  return (
    <div className="db-modal-backdrop" role="presentation">
      <div className="db-modal" role="dialog" aria-modal="true">
        <div className="db-steps">
          <span className={step >= 1 ? 'active' : ''}>Upload</span>
          <span className={step >= 2 ? 'active' : ''}>Match Columns</span>
          <span className={step >= 3 ? 'active' : ''}>Review Entries</span>
        </div>

        {step === 1 && (
          <div className="db-step-panel">
            <h3>Upload</h3>
            <p>Drag your file here or browse to upload.</p>
            <div className="db-dropzone">XLSX • CSV • TSV • JSON</div>
            <div className="db-modal-actions">
              <button className="db-btn" type="button" onClick={() => setStep(2)}>
                Select file
              </button>
              <button className="db-btn ghost" type="button" onClick={onClose}>
                Cancel
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="db-step-panel">
            <h3>Match Columns</h3>
            <div className="db-map-grid">
              {[
                ['From', 'Start date'],
                ['To', 'End date'],
                ['Office name', 'Entity'],
                ['Country', 'Location'],
                ['Expenditures', 'Spend'],
                ['Currency', 'Currency']
              ].map(([a, b]) => (
                <div key={a}>
                  <strong>{a}</strong>
                  <span>{b}</span>
                </div>
              ))}
            </div>
            <div className="db-modal-actions">
              <button className="db-btn" type="button" onClick={() => setStep(3)}>
                Continue
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="db-step-panel">
            <h3>Review Entries</h3>
            <table className="db-table">
              <thead>
                <tr>
                  <th>start date</th>
                  <th>end date</th>
                  <th>entity</th>
                  <th>location</th>
                  <th>spend</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>2024-01-30</td>
                  <td>2024-02-02</td>
                  <td>Berlin</td>
                  <td>DE</td>
                  <td>565.40</td>
                </tr>
                <tr>
                  <td>2024-06-30</td>
                  <td>2024-06-30</td>
                  <td>New York</td>
                  <td>US</td>
                  <td>2300.80</td>
                </tr>
              </tbody>
            </table>
            <div className="db-modal-actions">
              <button className="db-btn" type="button" onClick={onClose}>
                Finish import
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
