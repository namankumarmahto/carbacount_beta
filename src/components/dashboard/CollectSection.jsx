import { useState } from 'react';
import { devices, uploadHistory } from '../../data/dashboardData';
import UploadModal from './UploadModal';

export default function CollectSection({ tick }) {
  const [collectMode, setCollectMode] = useState('iot');
  const [showUpload, setShowUpload] = useState(false);
  const [step, setStep] = useState(1);

  return (
    <>
      <h1>Collect & update data</h1>
      <p className="db-sub">
        Industrial data intake hub combining IoT live feeds with manual and bulk data collection.
      </p>

      <div className="db-live-strip">
        <article className="db-kpi-card ok">
          <span>Devices Online</span>
          <strong>12/14 Active</strong>
        </article>
        <article className="db-kpi-card ok">
          <span>Last Data Sync</span>
          <strong>{8 + (tick % 3)} seconds ago</strong>
        </article>
        <article className="db-kpi-card ok">
          <span>Data Completion</span>
          <strong>82%</strong>
        </article>
        <article className="db-kpi-card warn">
          <span>Missing / Incomplete Fields</span>
          <strong>27 records</strong>
        </article>
      </div>

      <div className="db-mode-tabs">
        <button type="button" className={collectMode === 'iot' ? 'active' : ''} onClick={() => setCollectMode('iot')}>
          IoT Live Data
        </button>
        <button type="button" className={collectMode === 'manual' ? 'active' : ''} onClick={() => setCollectMode('manual')}>
          Manual Entry
        </button>
        <button type="button" className={collectMode === 'bulk' ? 'active' : ''} onClick={() => setCollectMode('bulk')}>
          Bulk Upload
        </button>
      </div>

      {collectMode === 'iot' && (
        <section className="db-device-grid">
          {devices.map((device, idx) => (
            <article className={`db-device-card ${device.status === 'online' ? 'pulse' : ''}`} key={device.name}>
              <div className="row">
                <h3>{device.name}</h3>
                <span className={`status ${device.status}`}>{device.status}</span>
              </div>
              <p>Last updated: {10 + ((tick + idx) % 9)}s ago</p>
              <p>
                {device.metric}: <strong>{device.value}</strong>
              </p>
              <p>Temperature / State: {device.temp}</p>
              <svg viewBox="0 0 200 60" className="spark">
                <polyline
                  fill="none"
                  stroke="#11a261"
                  strokeWidth="2"
                  points="0,44 20,38 40,40 60,30 80,34 100,26 120,29 140,20 160,25 180,18 200,22"
                />
              </svg>
              <div className="actions">
                <button type="button" className="db-btn ghost">View Details</button>
                <button type="button" className="db-btn ghost">Calibrate Device</button>
                <button type="button" className="db-btn ghost">Disconnect</button>
              </div>
            </article>
          ))}
        </section>
      )}

      {collectMode === 'manual' && (
        <section className="db-manual">
          {[
            ['Fuel Consumption', 'Diesel, petrol, natural gas, coal inputs'],
            ['Electricity Usage', 'kWh input, billing period, upload electricity bill'],
            ['Transportation Data', 'Vehicle type, distance covered, fuel type'],
            ['Production Data', 'Units produced, machine operating hours']
          ].map(([title, subtitle]) => (
            <details key={title} open className="db-manual-card">
              <summary>{title}</summary>
              <p>{subtitle}</p>
              <div className="db-inline-inputs">
                <input placeholder={`${title} value`} />
                <input placeholder="Period / Source" />
              </div>
              <div className="actions">
                <button type="button" className="db-btn">Save</button>
              </div>
            </details>
          ))}
        </section>
      )}

      {collectMode === 'bulk' && (
        <section className="db-bulk">
          <article className="db-card">
            <h3>Bulk upload</h3>
            <div className="db-dropzone">Drag & drop Excel, CSV, PDF utility bills here</div>
            <div className="db-modal-actions">
              <button type="button" className="db-btn" onClick={() => { setStep(1); setShowUpload(true); }}>
                Upload files
              </button>
              <button type="button" className="db-btn ghost">Download Template</button>
            </div>
          </article>
          <article className="db-card">
            <h3>Upload history</h3>
            <table className="db-table">
              <thead>
                <tr>
                  <th>File name</th>
                  <th>Uploaded by</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {uploadHistory.map((row) => (
                  <tr key={row.file}>
                    <td>{row.file}</td>
                    <td>{row.by}</td>
                    <td>{row.date}</td>
                    <td>
                      <span className={`badge ${row.status.toLowerCase()}`}>{row.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </article>
        </section>
      )}

      <section className="db-chart-card">
        <h3>Data Validation & Quality</h3>
        <div className="db-alert-grid">
          <article className="ok">Data Accuracy Score: <strong>96%</strong></article>
          <article className="warn">Missing data warnings: <strong>9 fields</strong></article>
          <article className="warn">Abnormal value alerts: <strong>3 anomalies</strong></article>
          <article className="warn">Duplicate entry notifications: <strong>2 duplicates</strong></article>
        </div>
      </section>

      <section className="db-chart-card">
        <h3>Activity Log</h3>
        <ul className="db-log">
          <li><strong>10:42 AM</strong> IoT sync completed for Stack Emission Sensor.</li>
          <li><strong>10:36 AM</strong> Manual entry updated for Purchased electricity.</li>
          <li><strong>10:22 AM</strong> Bulk file <code>scope2_utility_march.xlsx</code> processed successfully.</li>
          <li><strong>10:11 AM</strong> Duplicate warning generated for Fleet fuel record set.</li>
        </ul>
      </section>

      {showUpload && <UploadModal step={step} setStep={setStep} onClose={() => setShowUpload(false)} />}
    </>
  );
}
