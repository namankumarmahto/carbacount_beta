import { useMemo, useState } from 'react';
import {
  comparisonData,
  departmentBars,
  intensityMetrics,
  sourceShare,
  trendPoints
} from '../../data/dashboardData';

const alertFeed = [
  {
    level: 'critical',
    title: 'Boiler Unit 2 exceeding permitted emission limit by 14%',
    details: 'Steam-load surge and reduced burner efficiency detected over last 35 minutes.',
    trend: [22, 24, 25, 29, 31, 34]
  },
  {
    level: 'warn',
    title: 'Sudden electricity spike detected in Plant B',
    details: 'Peak load crossed baseline by 18%. Possible compressor cycle overlap in utility block.',
    trend: [18, 17, 19, 22, 21, 24]
  },
  {
    level: 'warn',
    title: 'Sensor data missing for 5 minutes - Fleet Tracker 03',
    details: 'Network latency increased. Backup telemetry stream switched on automatically.',
    trend: [15, 15, 14, 13, 12, 12]
  }
];

const deviceDetails = {
  'Boiler Units': { uptime: '99.1%', calibration: 'Calibrated 3 days ago', latency: '1.8s', output: '142 kg CO2e/h' },
  Generators: { uptime: '97.8%', calibration: 'Calibration due in 9 days', latency: '2.4s', output: '96 kg CO2e/h' },
  Electricity: { uptime: '99.7%', calibration: 'Auto-verified today', latency: '1.1s', output: '110 kg CO2e/h' },
  Transportation: { uptime: '96.9%', calibration: 'Calibrated 11 days ago', latency: '3.2s', output: '74 kg CO2e/h' },
  Machinery: { uptime: '98.6%', calibration: 'Calibrated 6 days ago', latency: '2.1s', output: '61 kg CO2e/h' },
  'Process Emissions': { uptime: '97.1%', calibration: 'Calibration due in 4 days', latency: '2.7s', output: '53 kg CO2e/h' }
};

export default function MeasureSection({ tick }) {
  const [trendView, setTrendView] = useState('Weekly');
  const [selectedBreakdown, setSelectedBreakdown] = useState('Department');
  const [selectedCompare, setSelectedCompare] = useState('Month-to-month');
  const [selectedAlert, setSelectedAlert] = useState(alertFeed[0]);
  const [selectedDevice, setSelectedDevice] = useState(null);
  const [scenario, setScenario] = useState({ fuel: 10, renewable: 18, efficiency: 12 });

  const liveUpdated = 6 + (tick % 4);
  const lineShift = tick % 4;
  const forecastReduction = Math.round((scenario.fuel * 1.9 + scenario.renewable * 2.2 + scenario.efficiency * 1.5) * 42);
  const projectedTotal = 318200 - forecastReduction;
  const complianceRisk = projectedTotal > 305000 ? 'Moderate' : 'Low';

  const scopedMetrics = useMemo(
    () => [
      {
        title: 'Total CO2e Emissions - Current Period',
        value: `${(328431.39 + (tick % 5) * 94).toLocaleString()} tCO2e`,
        delta: '↑ 3.4% vs previous period',
        deltaClass: 'up'
      },
      {
        title: 'Scope 1 - Direct Emissions',
        value: `${(145230 + (tick % 3) * 37).toLocaleString()} tCO2e`,
        delta: '↓ 1.8% vs previous period',
        deltaClass: 'down'
      },
      {
        title: 'Scope 2 - Indirect Electricity Emissions',
        value: `${(98320 + (tick % 4) * 28).toLocaleString()} tCO2e`,
        delta: '↑ 2.1% vs previous period',
        deltaClass: 'up'
      },
      {
        title: 'Scope 3 - Value Chain Emissions',
        value: `${(84870 + (tick % 2) * 23).toLocaleString()} tCO2e`,
        delta: '↑ 0.9% vs previous period',
        deltaClass: 'up'
      },
      {
        title: 'Emission Intensity per Unit Produced',
        value: `${(0.28 + (tick % 3) * 0.01).toFixed(2)} tCO2e/unit`,
        delta: '↓ 2.4% vs previous period',
        deltaClass: 'down'
      }
    ],
    [tick]
  );

  return (
    <>
      <h1>Measure Emissions</h1>
      <p className="db-sub">
        Live industrial carbon command center for real-time monitoring, calculation transparency, predictive analytics, and intelligent control.
      </p>

      <div className="db-kpis measure measure-live-row">
        {scopedMetrics.map((metric) => (
          <article key={metric.title}>
            <div className="metric-top">
              <span>{metric.title}</span>
              <i className="live-pill">Live</i>
            </div>
            <strong>{metric.value}</strong>
            <em className={`trend ${metric.deltaClass}`}>{metric.delta}</em>
            <small>Updated {liveUpdated} seconds ago</small>
          </article>
        ))}
      </div>

      <section className="db-rate-banner live-banner">
        <div>
          Current Emission Rate: <strong>{(0.52 + ((tick % 5) * 0.01)).toFixed(2)} kg CO2 per minute</strong>
        </div>
        <div className="live-status-row">
          <span><i className="dot good" /> IoT Network Status: Active</span>
          <span><i className="dot good" /> Sensor Coverage: 96%</span>
          <span><i className="dot good" /> Last Data Sync: {liveUpdated} seconds ago</span>
        </div>
      </section>

      <section className="db-measure-grid">
        <article className="db-chart-card">
          <div className="chart-head">
            <h3>Real-time emission trend</h3>
            <div className="toggle">
              {['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Custom Date Range'].map((label) => (
                <button key={label} type="button" className={trendView === label ? 'active' : ''} onClick={() => setTrendView(label)}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="chart-toolbar">
            <button type="button" className="db-btn ghost">Zoom In</button>
            <button type="button" className="db-btn ghost">Zoom Out</button>
            <span>View: {trendView}</span>
          </div>
          <svg viewBox="0 0 680 240" className="trend-svg">
            <polyline
              fill="none"
              stroke="#11a261"
              strokeWidth="3"
              points={trendPoints.map((v, i) => `${24 + i * 58},${220 - (v + lineShift) * 4}`).join(' ')}
            />
            {trendPoints.map((v, i) => (
              <circle key={i} cx={24 + i * 58} cy={220 - (v + lineShift) * 4} r="4" fill="#0f7f4a" />
            ))}
          </svg>
        </article>

        <article className="db-chart-card donut-card">
          <h3>Emissions by source</h3>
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
                  <button type="button" className="source-link" onClick={() => setSelectedDevice(s.label)}>
                    <span style={{ background: s.color }} />
                    {s.label} - {s.value}% | {Math.round((s.value / 100) * 328431)} tCO2e
                  </button>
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
            <select value={selectedBreakdown} onChange={(e) => setSelectedBreakdown(e.target.value)}>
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
          <p>Activity Data × Emission Factor = CO2e. Real-time IoT streams are validated and converted before scope allocation.</p>
          <details>
            <summary>Calculation transparency and factor references</summary>
            <ul className="factor-list">
              <li>Formula pipeline: sensor stream → quality check → factor mapping → CO2e conversion</li>
              <li>Factor database: IPCC + National Grid + Supplier factors</li>
              <li>Factor source last updated: 2026-02-12 07:20</li>
              <li>Data validation: anomaly screening, duplicate suppression, missing-value interpolation</li>
            </ul>
          </details>
          <div className="mini-stats">
            <article><span>Data Accuracy Score</span><strong>96.4%</strong></article>
            <article><span>Manual Adjustment Count</span><strong>12</strong></article>
          </div>
        </article>

        <article className="db-card">
          <h3>Real-Time Alert & Anomaly Detection</h3>
          <div className="alerts">
            {alertFeed.map((alert) => (
              <button
                key={alert.title}
                type="button"
                className={`alert ${alert.level} ${selectedAlert.title === alert.title ? 'active' : ''}`}
                onClick={() => setSelectedAlert(alert)}
              >
                {alert.title}
              </button>
            ))}
          </div>
          <div className="alert-diagnostics">
            <h4>Diagnostics</h4>
            <p>{selectedAlert.details}</p>
            <svg viewBox="0 0 220 60">
              <polyline
                fill="none"
                stroke="#d65858"
                strokeWidth="2"
                points={selectedAlert.trend.map((v, i) => `${10 + i * 40},${52 - v}`).join(' ')}
              />
            </svg>
          </div>
        </article>
      </section>

      <section className="db-chart-card forecast-section">
        <div className="chart-head">
          <h3>Predictive Emission Forecasting</h3>
          <span className={`risk-pill ${complianceRisk === 'Low' ? 'low' : 'moderate'}`}>
            Projected compliance risk: {complianceRisk}
          </span>
        </div>
        <div className="forecast-grid">
          <article>
            <span>Projected end-of-month total</span>
            <strong>{projectedTotal.toLocaleString()} tCO2e</strong>
            <p>Forecast adjusts continuously from live operating signals.</p>
            <svg viewBox="0 0 320 120" className="forecast-svg">
              <polyline fill="none" stroke="#2ca5b4" strokeWidth="3" points="8,88 48,80 88,78 128,74 168,68 208,62 248,56 288,52" />
              <polyline fill="none" stroke="#8ca4b3" strokeDasharray="4 5" strokeWidth="2" points="8,92 48,90 88,88 128,86 168,84 208,82 248,80 288,78" />
            </svg>
          </article>
          <article>
            <h4>Scenario simulator</h4>
            <label>Reduce fuel usage ({scenario.fuel}%)<input type="range" min="0" max="30" value={scenario.fuel} onChange={(e) => setScenario((s) => ({ ...s, fuel: Number(e.target.value) }))} /></label>
            <label>Increase renewable mix ({scenario.renewable}%)<input type="range" min="0" max="40" value={scenario.renewable} onChange={(e) => setScenario((s) => ({ ...s, renewable: Number(e.target.value) }))} /></label>
            <label>Improve equipment efficiency ({scenario.efficiency}%)<input type="range" min="0" max="25" value={scenario.efficiency} onChange={(e) => setScenario((s) => ({ ...s, efficiency: Number(e.target.value) }))} /></label>
            <div className="sim-inline">Predicted reduction outcome: <strong>{forecastReduction.toLocaleString()} tCO2e</strong></div>
          </article>
        </div>
      </section>

      <section className="db-chart-card">
        <h3>Carbon Efficiency & Performance Metrics</h3>
        <div className="intensity-grid four">
          {[...intensityMetrics, { title: 'Emission per Employee', value: '1.82 tCO2e/FTE', spark: [7, 7, 6, 6, 5, 5] }].map((m) => (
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

      <section className="db-chart-card">
        <div className="chart-head">
          <h3>Benchmark & Intelligent Comparison</h3>
          <div className="selectors">
            <select value={selectedCompare} onChange={(e) => setSelectedCompare(e.target.value)}>
              <option>Month-to-month</option>
              <option>Year-to-year</option>
              <option>Plant-to-plant</option>
            </select>
          </div>
        </div>
        <div className="benchmark-row">
          <article><span>Emission Efficiency Score</span><strong>82/100</strong></article>
          <article><span>Industry benchmark</span><strong>+6% better</strong></article>
          <article><span>Automated peak detection</span><strong>4 peaks flagged</strong></article>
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

      {selectedDevice && (
        <div className="db-modal-backdrop" role="presentation" onClick={() => setSelectedDevice(null)}>
          <div className="db-modal device-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div className="db-step-panel">
              <h3>{selectedDevice} - Device Monitoring Drill-down</h3>
              <div className="device-grid">
                <article><span>Sensor uptime</span><strong>{deviceDetails[selectedDevice].uptime}</strong></article>
                <article><span>Calibration status</span><strong>{deviceDetails[selectedDevice].calibration}</strong></article>
                <article><span>Data latency</span><strong>{deviceDetails[selectedDevice].latency}</strong></article>
                <article><span>Live output</span><strong>{deviceDetails[selectedDevice].output}</strong></article>
              </div>
              <svg viewBox="0 0 420 110" className="forecast-svg">
                <polyline fill="none" stroke="#10a261" strokeWidth="3" points="8,92 48,80 88,86 128,74 168,70 208,65 248,60 288,58 328,50 368,46 408,42" />
              </svg>
              <div className="db-modal-actions">
                <button className="db-btn" type="button" onClick={() => setSelectedDevice(null)}>Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
