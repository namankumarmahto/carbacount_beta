export default function ReportPreviewModal({ reportConfig, totalReport, onClose }) {
  return (
    <div className="db-modal-backdrop" role="presentation">
      <div className="db-modal" role="dialog" aria-modal="true">
        <div className="db-step-panel">
          <h3>Report Preview</h3>
          <p>
            {reportConfig.type} | {reportConfig.period} | {reportConfig.scope} | {reportConfig.facility}
          </p>
          <div className="preview-block">
            <h4>Total CO2e Emissions: {totalReport.toLocaleString()} tCO2e</h4>
            <p>Scope 1: 92,340 | Scope 2: 68,720 | Scope 3: 57,370</p>
            <p>Status: Audit-ready format with GHG Protocol and ISO 14064 structure.</p>
          </div>
          <div className="db-modal-actions">
            <button className="db-btn" type="button" onClick={onClose}>Close Preview</button>
          </div>
        </div>
      </div>
    </div>
  );
}
