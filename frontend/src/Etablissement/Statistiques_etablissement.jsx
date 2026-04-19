import React, { useState } from 'react';
import './statistiques_etablissement.css';

const StatistiquesEtablissement = () => {
  const [schoolData] = useState({
    schoolName: 'Lycée Ibn Khaldoun',
    performanceRate: 83,
    failureRate: 17,
    students: {
      analysed: 82,
      admitted: 68,
      postponed: 14,
    },
    analysis: [
      'La majorité des élèves analysés sont admis',
      'Taux de réussite élevé',
      'Tendance globale : positive',
    ],
    chartData: [
      { grade: '5',    students: 8,  fill: '#f97316' },
      { grade: '10',   students: 10, fill: '#fb923c' },
      { grade: '11.5', students: 15, fill: '#fbbf24' },
      { grade: '13',   students: 18, fill: '#4ade80' },
      { grade: '14.5', students: 16, fill: '#22c55e' },
      { grade: '15',   students: 12, fill: '#16a34a' },
      { grade: '20',   students: 5,  fill: '#14b8a6' },
    ],
  });

  const maxChartValue = 24;
  const chartHeight   = 130;

  /* ── SVG donut helpers ── */
  const r   = 62;
  const cx  = 80;
  const cy  = 80;
  const C   = 2 * Math.PI * r;            // full circumference

  // Success ring: green segment = 83 %, yellow accent fills the remaining gap visually
  const greenPct  = schoolData.performanceRate / 100;   // 0.83
  const yellowPct = 1 - greenPct;                        // 0.17 — fills the gap

  // Failure ring: orange covers the full 360° (ring style), lighter track behind
  // Looking at the image, the 17% circle is almost fully orange (thick ring),
  // suggesting the design uses full orange ring to indicate the failure proportion visually
  // as a "danger level ring" rather than a pie slice.
  const failurePct = schoolData.failureRate / 100;       // 0.17 — arc length

  const handleExportPDF   = () => alert('Export PDF — Fonctionnalité en cours de développement');
  const handleExportExcel = () => alert('Export Excel — Fonctionnalité en cours de développement');

  return (
    <div className="statistiques-container">
      <div className="statistiques-main">

        {/* ── Header ── */}
        <header className="statistiques-header">
          <h1>Statistiques d'établissement</h1>
        </header>

        <div className="statistiques-content">
          <h2 className="school-name">{schoolData.schoolName}</h2>

          {/* ══════════════════════════════
               Performance Donut Circles
          ══════════════════════════════ */}
          <div className="performance-card">

            {/* Centred badge — sits above the divider line */}
            <div className="performance-badge">
              Performance globale très bonne
              <svg viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                <polyline points="16 7 22 7 22 13" />
              </svg>
            </div>

            {/* ── Success circle (83 %) ── */}
            <div className="performance-circle-container">
              <svg width="170" height="170" viewBox="0 0 160 160">
                {/* Track */}
                <circle cx={cx} cy={cy} r={r}
                  fill="none" stroke="#e8edf5" strokeWidth="16" />
                {/* Green arc (83 %) */}
                <circle cx={cx} cy={cy} r={r}
                  fill="none"
                  stroke="#38c15b"
                  strokeWidth="16"
                  strokeDasharray={`${C * greenPct} ${C}`}
                  strokeDashoffset={0}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${cx} ${cy})`}
                />
                {/* Yellow accent arc (17 % gap) */}
                <circle cx={cx} cy={cy} r={r}
                  fill="none"
                  stroke="#facc15"
                  strokeWidth="16"
                  strokeDasharray={`${C * yellowPct - 4} ${C}`}
                  strokeDashoffset={-(C * greenPct + 2)}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${cx} ${cy})`}
                />
                {/* Label */}
                <text x={cx} y={cy + 10}
                  textAnchor="middle"
                  fontSize="30" fontWeight="600" fill="#4a6572"
                >
                  {schoolData.performanceRate}%
                </text>
              </svg>
              <p className="circle-label success-label">Taux de réussite estimé</p>
            </div>

            {/* Divider */}
            <div className="circle-divider" />

            {/* ── Failure circle (17 %) ── */}
            <div className="performance-circle-container">
              <svg width="170" height="170" viewBox="0 0 160 160">
                {/* Track */}
                <circle cx={cx} cy={cy} r={r}
                  fill="none" stroke="#e8edf5" strokeWidth="16" />
                {/* Orange arc — full ring to show "danger level" as in image */}
                <circle cx={cx} cy={cy} r={r}
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="16"
                  strokeDasharray={`${C * (1 - failurePct * 0.12)} ${C}`}
                  strokeDashoffset={0}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${cx} ${cy})`}
                />
                {/* Label */}
                <text x={cx} y={cy + 10}
                  textAnchor="middle"
                  fontSize="30" fontWeight="600" fill="#4a6572"
                >
                  {schoolData.failureRate}%
                </text>
              </svg>
              <p className="circle-label failure-label">Taux d'échec estimé</p>
            </div>

          </div>

          {/* ══════════════════════════════
               Stat Cards
          ══════════════════════════════ */}
          <div className="student-stats">

            {/* Analysed */}
            <div className="stat-card analysed">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </div>
              <div className="stat-content">
                <p className="stat-number">
                  {schoolData.students.analysed}
                  <span className="stat-unit"> élèves</span>
                </p>
                <p className="stat-label">Analysés</p>
              </div>
            </div>

            {/* Admitted */}
            <div className="stat-card admitted">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                  <polyline points="16 7 22 7 22 13" />
                </svg>
              </div>
              <div className="stat-content">
                <p className="stat-number">
                  {schoolData.students.admitted}
                  <span className="stat-unit"> élèves</span>
                </p>
                <p className="stat-label">Admis</p>
              </div>
            </div>

            {/* Postponed */}
            <div className="stat-card postponed">
              <div className="stat-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                  stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                  <polyline points="16 17 22 17 22 11" />
                </svg>
              </div>
              <div className="stat-content">
                <p className="stat-number">
                  {schoolData.students.postponed}
                  <span className="stat-unit"> élèves</span>
                </p>
                <p className="stat-label">Ajournés</p>
              </div>
            </div>

          </div>

          {/* ══════════════════════════════
               Analysis + Bar Chart
          ══════════════════════════════ */}
          <div className="analysis-section">
            <div className="analysis-inner">

              {/* Left: text */}
              <div className="analysis-left">
                <div className="analysis-header">
                  <svg className="analysis-icon" viewBox="0 0 24 24"
                    fill="none" stroke="#2563eb" strokeWidth="2"
                    strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <h3>Analyse</h3>
                </div>
                <div className="analysis-list">
                  {schoolData.analysis.map((item, i) => (
                    <p key={i} className="analysis-item">
                      <span className="analysis-dot" />
                      {item}
                    </p>
                  ))}
                </div>
              </div>

              {/* Right: bar chart */}
              <div className="analysis-right">
                <div className="chart-wrapper">
                  <div className="chart-y-axis">
                    <span>24</span>
                    <span>18</span>
                    <span>12</span>
                    <span>6</span>
                    <span>0</span>
                  </div>
                  <div className="chart-bars-area">
                    <div className="chart-bars">
                      {schoolData.chartData.map((item, i) => (
                        <div key={i} className="bar-group">
                          <div
                            className="bar"
                            style={{
                              height: `${Math.round((item.students / maxChartValue) * chartHeight)}px`,
                              backgroundColor: item.fill,
                            }}
                          />
                        </div>
                      ))}
                    </div>
                    {/* X-axis labels */}
                    <div style={{
                      display: 'flex',
                      gap: '5px',
                      paddingLeft: '5px',
                      paddingRight: '4px',
                    }}>
                      {schoolData.chartData.map((item, i) => (
                        <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                          <span className="bar-label">{item.grade}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* ══════════════════════════════
               Export Buttons
          ══════════════════════════════ */}
          <div className="export-buttons">
            <button className="btn-pdf" onClick={handleExportPDF}>
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
              Exporter PDF
            </button>
            <button className="btn-excel" onClick={handleExportExcel}>
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2"
                strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="3" y1="9" x2="21" y2="9" />
                <line x1="3" y1="15" x2="21" y2="15" />
                <line x1="9" y1="3" x2="9" y2="21" />
              </svg>
              Exporter Excel
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StatistiquesEtablissement;