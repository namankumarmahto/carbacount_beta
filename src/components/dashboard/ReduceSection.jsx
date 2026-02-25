import { useState } from 'react';
import { actionPlan, hotspots, recommendationCards, thresholdAlerts } from '../../data/dashboardData';

export default function ReduceSection() {
  const [selectedHotspot, setSelectedHotspot] = useState(hotspots[0]);
  const [scenario, setScenario] = useState({
    diesel: 22,
    renewable: 34,
    efficiency: 28,
    logistics: 19
  });

  const netZeroProgress = 46;
  const simulatedReduction = Math.round((scenario.diesel * 0.9 + scenario.renewable * 1.1 + scenario.efficiency * 0.8 + scenario.logistics * 0.6) * 21);
  const simulatedSavings = Math.round(simulatedReduction * 1450);
  const complianceScore = Math.min(99, 71 + Math.round(simulatedReduction / 220));

  return (
    <>
      <h1>Reduce Emissions</h1>
      <p className="db-sub">
        Intelligent reduction center using real-time IoT signals, predictive insights, and measurable action planning.
      </p>

      <section className="db-card reduce-summary">
        <div className="left">
          <h3>Executive Reduction Summary</h3>
          <div className="reduce-grid">
            <article><span>Net-Zero Target Year</span><strong>2035</strong></article>
            <article><span>Annual Reduction Target</span><strong>12%</strong></article>
            <article><span>Current Year Reduction</span><strong>8.4%</strong></article>
            <article><span>Current vs Target Emissions</span><strong>214k vs 198k tCO2e</strong></article>
          </div>
        </div>
        <div className="progress-ring">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="48" />
            <circle cx="60" cy="60" r="48" style={{ strokeDasharray: `${netZeroProgress * 3.01} 301` }} />
          </svg>
          <strong>{netZeroProgress}%</strong>
          <span>Net-Zero Progress</span>
        </div>
      </section>

      <section className="db-measure-grid lower">
        <article className="db-card">
          <h3>Real-Time Emission Hotspot Analysis</h3>
          <div className="hotspot-list">
            {hotspots.map((h) => (
              <button type="button" key={h.name} className={selectedHotspot.name === h.name ? 'active' : ''} onClick={() => setSelectedHotspot(h)}>
                <span>{h.name}</span>
                <strong>{h.contribution}%</strong>
                <em>{h.rate}</em>
              </button>
            ))}
          </div>
        </article>
        <article className="db-card">
          <h3>Source Breakdown</h3>
          <p><strong>{selectedHotspot.name}</strong></p>
          <p>Contribution: {selectedHotspot.contribution}%</p>
          <p>Live emission rate: {selectedHotspot.rate}</p>
          <p>Trend: {selectedHotspot.trend}</p>
          <p>Emission intensity: {selectedHotspot.intensity}</p>
          <div className="db-hbars">
            <div><span>Fuel consumption trend</span><div className="bar"><i style={{ width: '78%' }} /></div><strong>+4%</strong></div>
            <div><span>Efficiency index</span><div className="bar"><i style={{ width: '64%' }} /></div><strong>64</strong></div>
          </div>
        </article>
      </section>

      <section className="db-chart-card">
        <h3>Smart Recommendation Engine</h3>
        <div className="recommend-grid">
          {recommendationCards.map((r) => (
            <article key={r.title}>
              <h4>{r.title}</h4>
              <p>{r.text}</p>
              <ul>
                <li>Estimated reduction: {r.reduction}</li>
                <li>Estimated savings: {r.savings}</li>
                <li>ROI period: {r.roi}</li>
                <li>Difficulty: {r.difficulty}</li>
              </ul>
              <div className="actions">
                <button className="db-btn ghost" type="button">View Impact</button>
                <button className="db-btn" type="button">Add to Action Plan</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="db-card">
        <h3>Interactive Scenario Simulator</h3>
        <div className="scenario-grid">
          {[
            ['diesel', 'Reduce Diesel Usage (%)'],
            ['renewable', 'Increase Renewable Energy (%)'],
            ['efficiency', 'Improve Equipment Efficiency (%)'],
            ['logistics', 'Optimize Logistics (%)']
          ].map(([keyName, label]) => (
            <label key={keyName}>
              {label}
              <input
                type="range"
                min="0"
                max="100"
                value={scenario[keyName]}
                onChange={(e) => setScenario((s) => ({ ...s, [keyName]: Number(e.target.value) }))}
              />
              <span>{scenario[keyName]}%</span>
            </label>
          ))}
        </div>
        <div className="sim-result">
          <article><span>Projected annual reduction</span><strong>{simulatedReduction.toLocaleString()} tCO2e</strong></article>
          <article><span>Estimated financial savings</span><strong>₹{simulatedSavings.toLocaleString()}</strong></article>
          <article><span>Projected compliance score</span><strong>{complianceScore}/100</strong></article>
        </div>
      </section>

      <section className="db-chart-card">
        <h3>Action Plan Tracker</h3>
        <table className="db-table">
          <thead>
            <tr>
              <th>Action Name</th>
              <th>Department</th>
              <th>Deadline</th>
              <th>Estimated Reduction</th>
              <th>Status</th>
              <th>Progress</th>
            </tr>
          </thead>
          <tbody>
            {actionPlan.map((a) => (
              <tr key={a.name}>
                <td>{a.name}</td>
                <td>{a.dept}</td>
                <td>{a.deadline}</td>
                <td>{a.reduction}</td>
                <td>{a.status}</td>
                <td>
                  <div className="mini-progress"><i style={{ width: `${a.progress}%` }} /></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="db-chart-card">
        <h3>Threshold Alert & Preventive Control</h3>
        <div className="alerts">
          {thresholdAlerts.map((a) => (
            <article key={a} className="alert critical">
              {a}
              <div className="actions">
                <button className="db-btn ghost" type="button">View Live Data</button>
                <button className="db-btn ghost" type="button">Schedule Maintenance</button>
                <button className="db-btn ghost" type="button">Adjust Parameters</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
