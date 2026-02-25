import { useMemo, useState } from 'react';
import { reportBars, reportTrend } from '../../data/dashboardData';
import ReportPreviewModal from './ReportPreviewModal';

const sourceRows = [
  { source: 'Boiler Units', emissions: 62340, share: '29%' },
  { source: 'Electricity Consumption', emissions: 55720, share: '26%' },
  { source: 'Transportation', emissions: 39280, share: '18%' },
  { source: 'Generators', emissions: 32765, share: '15%' },
  { source: 'Process Emissions', emissions: 28325, share: '12%' }
];

const archiveData = [
  { period: 'Q4 2025', total: '218,430', intensity: '0.28', change: '-6%', status: 'Verified' },
  { period: 'Q3 2025', total: '232,310', intensity: '0.31', change: '+2%', status: 'Verified' },
  { period: 'Q2 2025', total: '227,940', intensity: '0.30', change: '-1%', status: 'Verified' },
  { period: 'Q1 2025', total: '230,770', intensity: '0.32', change: '+3%', status: 'Archived' }
];

export default function ReportSection() {
  const [showPreview, setShowPreview] = useState(false);
  const [query, setQuery] = useState('');
  const [reportConfig, setReportConfig] = useState({
    type: 'Compliance Report',
    period: 'Quarterly',
    facility: 'All Facilities',
    scope: 'All Scopes',
    standard: 'GHG Protocol Structure'
  });

  const totalReport = 218430;
  const filteredArchive = useMemo(
    () => archiveData.filter((row) => row.period.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  return (
    <>
      <h1>Report Emissions</h1>
      <p className="db-sub">
        Structured reporting and compliance center for executive disclosures, audit workflows, and government submissions.
      </p>

      <section className="db-card report2-config">
        <h3>Report Configuration Panel</h3>
        <div className="report2-grid">
          <label>
            Report Type
            <select value={reportConfig.type} onChange={(e) => setReportConfig((c) => ({ ...c, type: e.target.value }))}>
              <option>Compliance Report</option>
              <option>ESG Report</option>
              <option>Executive Summary</option>
              <option>Government Submission</option>
              <option>Internal Audit Report</option>
            </select>
          </label>
          <label>
            Reporting Period
            <select value={reportConfig.period} onChange={(e) => setReportConfig((c) => ({ ...c, period: e.target.value }))}>
              <option>Monthly</option>
              <option>Quarterly</option>
              <option>Annual</option>
              <option>Custom Range</option>
            </select>
          </label>
          <label>
            Facility / Plant
            <select value={reportConfig.facility} onChange={(e) => setReportConfig((c) => ({ ...c, facility: e.target.value }))}>
              <option>All Facilities</option>
              <option>Plant A</option>
              <option>Plant B</option>
              <option>Plant C</option>
            </select>
          </label>
          <label>
            Emission Scope
            <select value={reportConfig.scope} onChange={(e) => setReportConfig((c) => ({ ...c, scope: e.target.value }))}>
              <option>All Scopes</option>
              <option>Scope 1</option>
              <option>Scope 2</option>
              <option>Scope 3</option>
            </select>
          </label>
          <label>
            Report Format Standard
            <select value={reportConfig.standard} onChange={(e) => setReportConfig((c) => ({ ...c, standard: e.target.value }))}>
              <option>GHG Protocol Structure</option>
              <option>ISO 14064</option>
              <option>ESG Format</option>
              <option>Custom Corporate Template</option>
            </select>
          </label>
        </div>
        <button className="db-btn" type="button">Generate Report</button>
      </section>

      <section className="report2-verify">
        <span>Data Locked for Reporting Period</span>
        <span>IoT Data Coverage: 96%</span>
        <span>Manual Adjustments: 2 Approved Entries</span>
        <span>Data Reviewed by Sustainability Manager</span>
        <span>Report Verified on 25 Feb 2026</span>
      </section>

      <section className="db-card report2-summary">
        <h3>Executive Summary</h3>
        <div className="report2-headline">
          <span>Total CO2e Emissions</span>
          <strong>{totalReport.toLocaleString()} tCO2e</strong>
          <em>6% lower than previous quarter</em>
        </div>
        <div className="report2-scope-rows">
          <div><span>Scope 1 - Direct</span><strong>92,340 tCO2e</strong><i>-5%</i></div>
          <div><span>Scope 2 - Electricity</span><strong>68,720 tCO2e</strong><i>-7%</i></div>
          <div><span>Scope 3 - Value Chain</span><strong>57,370 tCO2e</strong><i>-6%</i></div>
        </div>
        <p>
          Overall emissions decreased by 6% compared to the previous quarter primarily due to reduced fuel consumption and improved energy efficiency across production lines.
        </p>
      </section>

      <section className="db-card report2-viz">
        <h3>Structured Data Visualization</h3>
        <article className="db-chart-card">
          <h4>Emission trend by reporting period</h4>
          <svg viewBox="0 0 760 220" className="trend-svg static">
            <polyline
              fill="none"
              stroke="#2f6072"
              strokeWidth="3"
              points={reportTrend.map((v, i) => `${24 + i * 62},${196 - v * 3}`).join(' ')}
            />
            {reportTrend.map((v, i) => (
              <circle key={i} cx={24 + i * 62} cy={196 - v * 3} r="3.5" fill="#2f6072" />
            ))}
          </svg>
        </article>

        <article className="db-chart-card">
          <h4>Emissions by source</h4>
          <div className="db-hbars">
            {sourceRows.map((row) => (
              <div key={row.source}>
                <span>{row.source}</span>
                <div className="bar"><i style={{ width: row.share }} /></div>
                <strong>{row.share}</strong>
              </div>
            ))}
          </div>
        </article>

        <article className="db-chart-card">
          <h4>Department-wise distribution table</h4>
          <table className="db-table report2-table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Total Emissions (tCO2e)</th>
                <th>Share</th>
                <th>Change vs Previous</th>
              </tr>
            </thead>
            <tbody>
              {reportBars.map((row) => (
                <tr key={row.unit}>
                  <td>{row.unit}</td>
                  <td>{Math.round((row.value / 100) * totalReport).toLocaleString()}</td>
                  <td>{row.value}%</td>
                  <td>{row.value > 65 ? '-4%' : '-2%'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>
      </section>

      <section className="db-card report2-compliance">
        <h3>Compliance & Regulatory Mapping</h3>
        <details open>
          <summary>ISO 14064 Mapping</summary>
          <ul>
            <li>Organizational boundary and operational control mapped to facility-level inventory.</li>
            <li>Quantification methods documented with factor source traceability.</li>
          </ul>
        </details>
        <details>
          <summary>GHG Protocol Alignment</summary>
          <ul>
            <li>Scope 1, 2, and 3 disclosures structured by category and activity type.</li>
            <li>Base-year adjustments and recalculation policy references attached.</li>
          </ul>
        </details>
        <details>
          <summary>ESG Disclosure Summary</summary>
          <ul>
            <li>Executive ESG narrative and KPI panel aligned to investor reporting format.</li>
            <li>Intensity indicators aligned to internal sustainability commitments.</li>
          </ul>
        </details>
        <details>
          <summary>Government Compliance Checklist</summary>
          <ul>
            <li>Submission-ready structure with mandatory data fields completed.</li>
            <li>Supporting evidence index and data retention references included.</li>
          </ul>
        </details>
      </section>

      <section className="db-card report2-audit">
        <h3>Audit Trail & Data Traceability Timeline</h3>
        <ul className="report2-timeline">
          <li><strong>2026-02-18 09:14</strong><span>Operations Analyst</span><em>Data entry completed for fuel and utility records</em></li>
          <li><strong>2026-02-19 10:02</strong><span>IoT Integration Service</span><em>IoT data sync completed</em></li>
          <li><strong>2026-02-20 16:30</strong><span>Sustainability Lead</span><em>Manual adjustment approved</em></li>
          <li><strong>2026-02-22 11:20</strong><span>Internal Auditor</span><em>Internal review completed</em></li>
          <li><strong>2026-02-24 15:10</strong><span>Compliance Officer</span><em>Final report generated</em></li>
          <li><strong>2026-02-25 09:00</strong><span>Program Manager</span><em>Report shared with stakeholders</em></li>
        </ul>
      </section>

      <section className="db-card report2-archive">
        <h3>Scenario Comparison & Historical Archive</h3>
        <div className="report2-compare-table">
          <table className="db-table">
            <thead>
              <tr>
                <th>Period</th>
                <th>Total Emissions</th>
                <th>Intensity</th>
                <th>Change</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {archiveData.map((row) => (
                <tr key={row.period}>
                  <td>{row.period}</td>
                  <td>{row.total} tCO2e</td>
                  <td>{row.intensity} tCO2e/unit</td>
                  <td>{row.change}</td>
                  <td>{row.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="report2-browser">
          <label>
            Search archive
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by period (e.g., Q4 2025)" />
          </label>
          <ul>
            {filteredArchive.map((row) => (
              <li key={row.period}>
                <span>{row.period}</span>
                <button className="db-btn ghost" type="button">Open</button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="db-card report2-distribution">
        <h3>Download & Distribution Center</h3>
        <div className="export-actions">
          <button className="db-btn" type="button">Download Official PDF</button>
          <button className="db-btn ghost" type="button">Download Executive Summary PDF</button>
          <button className="db-btn ghost" type="button">Export Excel Data</button>
          <button className="db-btn ghost" type="button">Export Raw CSV</button>
          <button className="db-btn ghost" type="button">Share Secure Report Link</button>
          <button className="db-btn ghost" type="button">Email to Stakeholders</button>
          <button className="db-btn" type="button" onClick={() => setShowPreview(true)}>Preview Report</button>
        </div>
      </section>

      <section className="db-card report2-advanced">
        <h3>Advanced Reporting Features</h3>
        <div className="report2-feature-grid">
          <article><span>Digital Signature Integration</span><strong>Approved by: Head of Sustainability</strong></article>
          <article><span>Watermark Option</span><strong>Draft watermark enabled for internal versions</strong></article>
          <article><span>Auto-scheduled Reporting</span><strong>Monthly auto-generate and email: Enabled</strong></article>
          <article><span>Multi-language Export</span><strong>English, Hindi, German</strong></article>
          <article><span>Carbon Intensity Benchmark</span><strong>6% better than industry average</strong></article>
          <article><span>ESG Scorecard Summary</span><strong>Overall ESG Score: 82/100</strong></article>
        </div>
        <article className="report2-commentary">
          <h4>Executive Commentary</h4>
          <p>
            The current reporting cycle demonstrates measurable progress in emissions governance, with strong data integrity and improved cross-functional accountability. Focus remains on Scope 1 fuel optimization and supplier engagement for sustained quarterly reductions.
          </p>
        </article>
      </section>

      {showPreview && (
        <ReportPreviewModal
          reportConfig={reportConfig}
          totalReport={totalReport}
          onClose={() => setShowPreview(false)}
        />
      )}
    </>
  );
}
