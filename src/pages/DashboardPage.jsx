import { useEffect, useMemo, useState } from 'react';
import '../styles/dashboard.css';

const modules = ['Collect & update data', 'Measure emissions', 'Report emissions', 'Reduce emissions'];

const sidebar = {
  collect: ['Overview', 'Organisational data', 'Scope 1', 'Stationary combustion', 'Mobile combustion', 'Scope 2', 'Purchased electricity', 'Purchased heat', 'Scope 3', 'Purchased goods and services'],
  measure: ['General', 'Company emissions', 'Scope 1', 'Stationary combustion', 'Mobile combustion', 'Scope 2', 'Purchased electricity', 'Scope 3', 'Purchased goods and services'],
  report: ['Export data', 'Report templates', 'Disclosure packs'],
  reduce: ['Targets', 'Actions', 'Analytics', 'Marketplace']
};

const bars = [42, 35, 44, 46, 38, 36, 47, 43];
const trendPoints = [28, 31, 34, 32, 36, 39, 37, 40, 43, 41, 45, 48];
const sourceShare = [
  { label: 'Boiler Units', value: 32, color: '#0ea45e' },
  { label: 'Generators', value: 18, color: '#1f8fb2' },
  { label: 'Electricity', value: 24, color: '#3bb2d1' },
  { label: 'Fleet', value: 14, color: '#6c8bc2' },
  { label: 'Machinery', value: 12, color: '#8cbf7d' }
];
const departmentBars = [
  { name: 'Plant A', value: 82 },
  { name: 'Plant B', value: 64 },
  { name: 'Plant C', value: 71 },
  { name: 'Logistics', value: 58 },
  { name: 'Utilities', value: 47 }
];
const comparisonData = [
  { label: 'Month-to-month', left: 81, right: 75 },
  { label: 'Year-to-year', left: 89, right: 78 },
  { label: 'Plant-to-plant', left: 74, right: 69 }
];
const intensityMetrics = [
  { title: 'Emission per Unit Produced', value: '0.28 tCO2e/unit', spark: [8, 7, 7, 6, 6, 5] },
  { title: 'Emission per Revenue', value: '1.14 kg CO2e / $', spark: [9, 8, 8, 7, 7, 6] },
  { title: 'Emission per Operating Hour', value: '42.8 kg CO2e/h', spark: [10, 9, 9, 8, 8, 7] }
];
const reportTrend = [48, 46, 45, 43, 41, 39, 38, 36, 35, 34, 33, 31];
const reportSource = [
  { label: 'Boiler Units', value: 29, color: '#0ea45e' },
  { label: 'Electricity', value: 26, color: '#1f8fb2' },
  { label: 'Transportation', value: 18, color: '#5fa8cf' },
  { label: 'Generators', value: 15, color: '#7aa389' },
  { label: 'Process Emissions', value: 12, color: '#8ba4cf' }
];
const reportBars = [
  { unit: 'Plant A', value: 82 },
  { unit: 'Plant B', value: 71 },
  { unit: 'Plant C', value: 66 },
  { unit: 'Utilities', value: 58 },
  { unit: 'Logistics', value: 51 }
];
const devices = [
  { name: 'Boiler Emission Sensor', status: 'online', metric: 'CO2 output', value: '214 kg/h', temp: '186 C' },
  { name: 'Smart Energy Meter', status: 'online', metric: 'Electricity', value: '1,240 kWh', temp: 'Stable' },
  { name: 'Generator Monitor', status: 'offline', metric: 'Fuel flow', value: '32 L/h', temp: 'N/A' },
  { name: 'Stack Emission Sensor', status: 'online', metric: 'NOx/CO2', value: '92 ppm / 318 kg/h', temp: '221 C' },
  { name: 'Fleet GPS Tracker', status: 'online', metric: 'Operating hours', value: '18.4 h/day', temp: 'Route live' }
];
const uploadHistory = [
  { file: 'scope2_utility_march.xlsx', by: 'Aditi Sharma', date: '2026-02-24 09:42', status: 'Processed' },
  { file: 'fleet_fuel_feb.csv', by: 'Rohan Mehta', date: '2026-02-24 11:08', status: 'Pending' },
  { file: 'generator_logs_q1.pdf', by: 'Ops Team', date: '2026-02-25 08:15', status: 'Error' }
];

const collectViews = {
  Overview: {
    title: 'Collect & update data',
    subtitle:
      'Centralize your raw activity records across all scopes. Select a section from the left panel to update specific datasets.',
    cards: [
      {
        title: 'Data quality status',
        text: '87% of required fields are complete across your current reporting period.'
      },
      {
        title: 'Pending uploads',
        text: '4 sections still require fresh data to finalize this month’s calculations.'
      }
    ]
  },
  'Organisational data': {
    title: 'Organisational data',
    subtitle:
      'Maintain legal entity, facility, geography, and reporting boundary information for accurate allocation and consolidation.',
    cards: [
      { title: 'Entity structure', text: '12 active entities mapped to group reporting hierarchy.' },
      { title: 'Reporting boundary', text: 'Operational control model currently applied.' }
    ]
  },
  'Scope 1': {
    title: 'Scope 1 data',
    subtitle:
      'Capture direct emissions from owned or controlled sources. Start with stationary and mobile combustion datasets.',
    cards: [
      { title: 'Stationary combustion', text: 'Fuel invoices and meter logs are required monthly.' },
      { title: 'Mobile combustion', text: 'Fleet fuel and mileage data required for company vehicles.' }
    ]
  },
  'Stationary combustion': {
    title: 'Stationary combustion',
    subtitle:
      'Upload boiler, furnace, and generator fuel consumption records with fuel type, quantity, and unit conversion fields.',
    cards: [
      { title: 'Required columns', text: 'Date, facility, fuel type, quantity, unit, emission factor reference.' },
      { title: 'Update cadence', text: 'Monthly upload recommended for accurate trend tracking.' }
    ]
  },
  'Mobile combustion': {
    title: 'Mobile combustion',
    subtitle:
      'Track emissions from company-owned transport and equipment by combining fuel spend and distance-activity data.',
    cards: [
      { title: 'Required columns', text: 'Vehicle class, fuel type, distance, liters/gallons, period.' },
      { title: 'Validation checks', text: 'Outlier alerts compare current month against historical averages.' }
    ]
  },
  'Scope 2': {
    title: 'Scope 2 data',
    subtitle:
      'Import purchased electricity and heat records to calculate location-based and market-based emissions.',
    cards: [
      { title: 'Purchased electricity', text: 'Utility bills, meter exports, and contract tariff data.' },
      { title: 'Purchased heat', text: 'District heat/steam procurement records by facility and period.' }
    ]
  },
  'Purchased electricity': {
    title: 'Purchased electricity',
    subtitle:
      'Maintain electricity consumption at site-level granularity with supplier and tariff metadata where available.',
    cards: [
      { title: 'Required columns', text: 'Site, period, kWh, supplier, country, grid factor source.' },
      { title: 'Reconciliation', text: 'Consumption totals reconciled against finance utility spend records.' }
    ]
  },
  'Purchased heat': {
    title: 'Purchased heat',
    subtitle:
      'Upload district heat and steam data to capture thermal energy-related emissions with reliable conversion factors.',
    cards: [
      { title: 'Required columns', text: 'Site, period, thermal unit, quantity, supplier, factor source.' },
      { title: 'Data checks', text: 'Unit conversion guardrails reduce misreporting risk.' }
    ]
  },
  'Scope 3': {
    title: 'Scope 3 data',
    subtitle:
      'Collect value-chain activity and spend data for upstream and downstream categories according to your materiality scope.',
    cards: [
      { title: 'Priority category', text: 'Purchased goods and services currently contributes highest impact.' },
      { title: 'Coverage', text: 'Category coverage at 72%; expand supplier-level datasets for better precision.' }
    ]
  },
  'Purchased goods and services': {
    title: 'Purchased goods and services',
    subtitle:
      'Import spend and supplier activity data. Use mapping templates to align procurement records with emission categories.',
    cards: [
      { title: 'Preferred method', text: 'Spend-based method with category-level emission factors.' },
      { title: 'Template upload', text: 'Manual template available for quick onboarding.' }
    ]
  }
};

function UploadModal({ step, setStep, onClose }) {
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

export default function DashboardPage() {
  const [active, setActive] = useState('Collect & update data');
  const [showUpload, setShowUpload] = useState(false);
  const [step, setStep] = useState(1);
  const [selectedNav, setSelectedNav] = useState('Overview');
  const [collectMode, setCollectMode] = useState('iot');
  const [tick, setTick] = useState(0);
  const [showPreview, setShowPreview] = useState(false);
  const [reportConfig, setReportConfig] = useState({
    period: 'Quarterly',
    facility: 'All Facilities',
    scope: 'All Scopes',
    type: 'Compliance Report'
  });

  useEffect(() => {
    const interval = setInterval(() => setTick((t) => t + 1), 4000);
    return () => clearInterval(interval);
  }, []);

  const key = useMemo(() => {
    if (active.startsWith('Collect')) return 'collect';
    if (active.startsWith('Measure')) return 'measure';
    if (active.startsWith('Report')) return 'report';
    return 'reduce';
  }, [active]);

  const navItems = sidebar[key];
  const currentCollectView = collectViews[selectedNav] || collectViews.Overview;
  const totalReport = 218430 + (tick % 4) * 120;

  return (
    <div className="dashboard-shell">
      <header className="db-topbar">
        <div className="db-brand">Carbacount</div>
        <nav>
          {modules.map((tab) => (
            <button
              key={tab}
              type="button"
              className={tab === active ? 'active' : ''}
              onClick={() => setActive(tab)}
            >
              {tab}
            </button>
          ))}
        </nav>
        <div className="db-user">CSRD manager</div>
      </header>

      <div className={`db-body ${key === 'collect' || key === 'measure' ? 'collect-full' : ''}`}>
        {key !== 'collect' && key !== 'measure' && (
          <aside className="db-sidebar">
            {navItems.map((item, i) => (
              <button
                type="button"
                key={item}
                className={selectedNav === item || i === 0 ? 'selected' : ''}
                onClick={() => setSelectedNav(item)}
              >
                {item}
              </button>
            ))}
          </aside>
        )}

        <main className="db-main">
          {key === 'collect' && (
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
            </>
          )}

          {key === 'measure' && (
            <>
              <h1>Measure Emissions</h1>
              <p className="db-sub">
                Live industrial carbon monitoring with automated calculation logic from IoT and verified operational data.
              </p>

              <div className="db-kpis measure">
                <article>
                  <span>Total CO2e Emissions (Current Period)</span>
                  <strong>{(328431.39 + (tick % 5) * 94).toLocaleString()} tCO2e</strong>
                  <em className="trend up">↑ 3.4% vs last month</em>
                </article>
                <article>
                  <span>Scope 1 - Direct Emissions</span>
                  <strong>{(145230 + (tick % 3) * 37).toLocaleString()} tCO2e</strong>
                  <em className="trend down">↓ 1.8% vs last month</em>
                </article>
                <article>
                  <span>Scope 2 - Indirect Electricity</span>
                  <strong>{(98320 + (tick % 4) * 28).toLocaleString()} tCO2e</strong>
                  <em className="trend up">↑ 2.1% vs last month</em>
                </article>
                <article>
                  <span>Scope 3 - Value Chain</span>
                  <strong>{(84870 + (tick % 2) * 23).toLocaleString()} tCO2e</strong>
                  <em className="trend up">↑ 0.9% vs last month</em>
                </article>
              </div>

              <div className="db-rate-banner">
                Current Emission Rate: <strong>{(0.45 + ((tick % 6) * 0.01)).toFixed(2)} kg CO2 per minute</strong>
              </div>

              <section className="db-measure-grid">
                <article className="db-chart-card">
                  <div className="chart-head">
                    <h3>Emission trends (real-time + historical)</h3>
                    <div className="toggle">
                      <button type="button">Daily</button>
                      <button type="button" className="active">Weekly</button>
                      <button type="button">Monthly</button>
                    </div>
                  </div>
                  <svg viewBox="0 0 680 240" className="trend-svg">
                    <polyline
                      fill="none"
                      stroke="#11a261"
                      strokeWidth="3"
                      points={trendPoints.map((v, i) => `${24 + i * 58},${220 - v * 4}`).join(' ')}
                    />
                    {trendPoints.map((v, i) => (
                      <circle key={i} cx={24 + i * 58} cy={220 - v * 4} r="4" fill="#0f7f4a" />
                    ))}
                  </svg>
                </article>

                <article className="db-chart-card donut-card">
                  <h3>Emission contribution by source</h3>
                  <div className="donut-wrap">
                    <svg viewBox="0 0 220 220" className="donut-svg">
                      {(() => {
                        let acc = 0;
                        return sourceShare.map((item) => {
                          const start = (acc / 100) * 360;
                          acc += item.value;
                          const end = (acc / 100) * 360;
                          return (
                            <circle
                              key={item.label}
                              cx="110"
                              cy="110"
                              r="70"
                              fill="none"
                              stroke={item.color}
                              strokeWidth="28"
                              strokeDasharray={`${(end - start) * 4.4} ${440}`}
                              strokeDashoffset={-start * 4.4}
                              transform="rotate(-90 110 110)"
                            />
                          );
                        });
                      })()}
                    </svg>
                    <ul>
                      {sourceShare.map((s) => (
                        <li key={s.label}>
                          <span style={{ background: s.color }} />
                          {s.label} - {s.value}%
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </section>

              <section className="db-chart-card">
                <div className="chart-head">
                  <h3>Emissions by department / plant / operational unit</h3>
                  <div className="selectors">
                    <select defaultValue="Department">
                      <option>Department</option>
                      <option>Plant location</option>
                      <option>Operational unit</option>
                    </select>
                    <select defaultValue="Current period">
                      <option>Current period</option>
                      <option>Last month</option>
                      <option>Last quarter</option>
                    </select>
                  </div>
                </div>
                <div className="db-hbars">
                  {departmentBars.map((d) => (
                    <div key={d.name}>
                      <span>{d.name}</span>
                      <div className="bar"><i style={{ width: `${d.value}%` }} /></div>
                      <strong>{d.value}%</strong>
                    </div>
                  ))}
                </div>
              </section>

              <section className="db-measure-grid lower">
                <article className="db-card">
                  <h3>Emission Calculation Engine</h3>
                  <p>Formula: fuel type × quantity × emission factor. Automatic scope mapping and conversion logic applied.</p>
                  <details>
                    <summary>Emission factor database references</summary>
                    <ul className="factor-list">
                      <li>IPCC default factors - updated 2026-01-04</li>
                      <li>National grid factors - updated 2026-02-01</li>
                      <li>Supplier-specific factors - updated 2026-02-12</li>
                    </ul>
                  </details>
                </article>

                <article className="db-card">
                  <h3>Real-Time Alert Panel</h3>
                  <div className="alerts">
                    <button type="button" className="alert warn">Boiler Unit 2 exceeding permitted limit by 12% - View details</button>
                    <button type="button" className="alert critical">Electricity consumption spike detected in Plant B - View analytics</button>
                    <button type="button" className="alert warn">Generator Monitor intermittent data gap - investigate source</button>
                  </div>
                </article>
              </section>

              <section className="db-chart-card">
                <div className="chart-head">
                  <h3>Comparison tools</h3>
                  <div className="selectors">
                    <select defaultValue="Month-to-month">
                      <option>Month-to-month</option>
                      <option>Year-to-year</option>
                      <option>Plant-to-plant</option>
                    </select>
                  </div>
                </div>
                <div className="compare-grid">
                  {comparisonData.map((c) => (
                    <article key={c.label}>
                      <h4>{c.label}</h4>
                      <div className="mini-bars">
                        <span style={{ height: `${c.left}%` }} />
                        <span style={{ height: `${c.right}%` }} />
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="db-chart-card">
                <h3>Emission Intensity</h3>
                <div className="intensity-grid">
                  {intensityMetrics.map((m) => (
                    <article key={m.title}>
                      <span>{m.title}</span>
                      <strong>{m.value}</strong>
                      <svg viewBox="0 0 140 34">
                        <polyline
                          fill="none"
                          stroke="#1f8fb2"
                          strokeWidth="2"
                          points={m.spark.map((v, i) => `${6 + i * 25},${30 - v * 2.6}`).join(' ')}
                        />
                      </svg>
                    </article>
                  ))}
                </div>
              </section>
            </>
          )}

          {key === 'report' && (
            <>
              <h1>Report Emissions</h1>
              <p className="db-sub">
                Compliance-ready reporting workspace for sustainability officers, compliance teams, and executive review.
              </p>

              <section className="db-card report-control">
                <h3>Report Generation Control Panel</h3>
                <div className="report-grid">
                  <label>
                    Time Period
                    <select value={reportConfig.period} onChange={(e) => setReportConfig((c) => ({ ...c, period: e.target.value }))}>
                      <option>Daily</option>
                      <option>Weekly</option>
                      <option>Monthly</option>
                      <option>Quarterly</option>
                      <option>Annual</option>
                      <option>Custom Date Range</option>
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
                    Report Type
                    <select value={reportConfig.type} onChange={(e) => setReportConfig((c) => ({ ...c, type: e.target.value }))}>
                      <option>Compliance Report</option>
                      <option>ESG Report</option>
                      <option>Internal Review</option>
                      <option>Executive Summary</option>
                    </select>
                  </label>
                </div>
                <button className="db-btn" type="button">Generate Report</button>
              </section>

              <section className="report-verify">
                <span><i className="dot good" /> Data Source: 94% IoT Verified | 6% Manual Entry</span>
                <span><i className="dot good" /> Last Data Sync: {12 + (tick % 4)} seconds ago</span>
                <span><i className="dot good" /> Sensor Network Status: All Devices Active</span>
              </section>

              <section className="db-card">
                <h3>Executive Emission Summary</h3>
                <div className="exec-summary">
                  <article className="big">
                    <span>Total CO2e Emissions</span>
                    <strong>{totalReport.toLocaleString()} tCO2e</strong>
                    <em className="trend down">↓ 7% reduction compared to last quarter</em>
                  </article>
                  <article><span>Scope 1</span><strong>92,340 tCO2e</strong></article>
                  <article><span>Scope 2</span><strong>68,720 tCO2e</strong></article>
                  <article><span>Scope 3</span><strong>57,370 tCO2e</strong></article>
                </div>
              </section>

              <section className="db-measure-grid">
                <article className="db-chart-card">
                  <h3>Emission trend (selected period)</h3>
                  <svg viewBox="0 0 680 240" className="trend-svg">
                    <polyline
                      fill="none"
                      stroke="#11814d"
                      strokeWidth="3"
                      points={reportTrend.map((v, i) => `${24 + i * 58},${220 - v * 4}`).join(' ')}
                    />
                    {reportTrend.map((v, i) => (
                      <circle key={i} cx={24 + i * 58} cy={220 - v * 4} r="4" fill="#0f7f4a" />
                    ))}
                  </svg>
                </article>

                <article className="db-chart-card donut-card">
                  <h3>Emissions by Source</h3>
                  <div className="donut-wrap">
                    <svg viewBox="0 0 220 220" className="donut-svg">
                      {(() => {
                        let acc = 0;
                        return reportSource.map((item) => {
                          const start = (acc / 100) * 360;
                          acc += item.value;
                          const end = (acc / 100) * 360;
                          return (
                            <circle
                              key={item.label}
                              cx="110"
                              cy="110"
                              r="70"
                              fill="none"
                              stroke={item.color}
                              strokeWidth="28"
                              strokeDasharray={`${(end - start) * 4.4} ${440}`}
                              strokeDashoffset={-start * 4.4}
                              transform="rotate(-90 110 110)"
                            />
                          );
                        });
                      })()}
                    </svg>
                    <ul>
                      {reportSource.map((s) => (
                        <li key={s.label}><span style={{ background: s.color }} />{s.label} - {s.value}%</li>
                      ))}
                    </ul>
                  </div>
                </article>
              </section>

              <section className="db-chart-card">
                <div className="chart-head">
                  <h3>Emissions by Department / Production Unit / Plant</h3>
                  <div className="selectors">
                    <select defaultValue="Plant">
                      <option>Plant</option>
                      <option>Department</option>
                      <option>Production Unit</option>
                    </select>
                  </div>
                </div>
                <div className="db-hbars">
                  {reportBars.map((r) => (
                    <div key={r.unit}>
                      <span>{r.unit}</span>
                      <div className="bar"><i style={{ width: `${r.value}%` }} /></div>
                      <strong>{r.value}%</strong>
                    </div>
                  ))}
                </div>
              </section>

              <section className="report-standards">
                {[
                  ['GHG Protocol', 'Structured for Scope 1, 2, and 3 disclosure requirements.'],
                  ['ISO 14064', 'Aligned format for organization-level greenhouse gas reporting.'],
                  ['ESG Summary', 'Board-ready climate performance snapshot for ESG disclosures.'],
                  ['Government Submission', 'Export layout compatible with statutory filing formats.']
                ].map(([title, text]) => (
                  <article key={title}>
                    <h4>{title}</h4>
                    <p>{text}</p>
                  </article>
                ))}
              </section>

              <section className="db-card report-export">
                <h3>Download & Export</h3>
                <div className="export-actions">
                  <button className="db-btn" type="button">Download PDF</button>
                  <button className="db-btn ghost" type="button">Download Excel</button>
                  <button className="db-btn ghost" type="button">Download CSV</button>
                  <button className="db-btn ghost" type="button">Email Report to Management</button>
                  <button className="db-btn" type="button" onClick={() => setShowPreview(true)}>Preview Report</button>
                </div>
              </section>

              <section className="db-chart-card">
                <h3>Audit Trail & Activity Log</h3>
                <ul className="db-log report-log">
                  <li><strong>09:48</strong> Fuel Data Updated by Operations Manager</li>
                  <li><strong>09:41</strong> IoT Sync Completed - Plant B Sensor Network</li>
                  <li><strong>09:27</strong> Manual Adjustment Approved by Sustainability Lead</li>
                  <li><strong>09:18</strong> Report Generated and Shared with Compliance Team</li>
                </ul>
              </section>

              <section className="db-card reliability">
                <h3>Data Reliability & Coverage</h3>
                <div className="reliability-grid">
                  <article><span>IoT Sensor Uptime</span><strong>99.2%</strong></article>
                  <article><span>Missing Data</span><strong>1.8%</strong></article>
                  <article><span>Manual Overrides</span><strong>12</strong></article>
                  <article><span>Data Accuracy Score</span><strong>96.4%</strong></article>
                </div>
              </section>
            </>
          )}
          {key === 'reduce' && (
            <>
              <h1>Targets and Actions</h1>
              <div className="db-card-row">
                <article className="db-card">
                  <h3>Targets</h3>
                  <p>SBT 2030 | Absolute | Scope 1, 2 & 3</p>
                  <button className="db-btn" type="button">Set target</button>
                </article>
                <article className="db-card">
                  <h3>Actions</h3>
                  <p>Plan predefined and custom actions with emissions reduction potential tracking.</p>
                </article>
              </div>
              <section className="db-chart-card">
                <h3>Emissions forecast</h3>
                <div className="db-bars stacked">
                  {bars.map((bar, index) => (
                    <div key={index}>
                      <span style={{ height: `${bar * 2.6}px` }} />
                      <small>{2023 + index}</small>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
        </main>
      </div>

      {showUpload && <UploadModal step={step} setStep={setStep} onClose={() => setShowUpload(false)} />}
      {showPreview && (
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
                <button className="db-btn" type="button" onClick={() => setShowPreview(false)}>Close Preview</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
