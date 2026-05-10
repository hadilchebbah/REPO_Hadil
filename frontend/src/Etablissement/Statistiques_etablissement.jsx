import React, { useEffect, useMemo, useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import './statistiques_etablissement.css';
import { useLanguage } from '../i18n/LanguageContext';
import {
  exporterRapportExcel,
  getHistoriqueDatasets,
  getMonEtablissement,
  getPredictionsDataset,
  getProfilUtilisateur,
  getStatistiquesEtablissement,
  getVisualisationsEtablissement
} from '../services/etablissement.service';

const DEFAULT_SCHOOL_DATA = {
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
};

const buildAnalysis = ({ tauxReussite, admis, ajournes, total }, lang = 'fr') => {
  const isEn = lang === 'en';
  const tendance = tauxReussite >= 60 ? (isEn ? 'positive' : 'positive') : (tauxReussite >= 40 ? (isEn ? 'stable' : 'stable') : (isEn ? 'to improve' : 'à améliorer'));
  return [
    admis >= ajournes
      ? (isEn ? 'The majority of analysed students are admitted' : 'La majorité des élèves analysés sont admis')
      : (isEn ? 'A significant share of students are postponed' : 'Une part importante des élèves est ajournée'),
    isEn
      ? `Success rate ${tauxReussite >= 60 ? 'high' : tauxReussite >= 40 ? 'medium' : 'low'}`
      : `Taux de réussite ${tauxReussite >= 60 ? 'élevé' : tauxReussite >= 40 ? 'moyen' : 'faible'}`,
    isEn
      ? `Overall trend: ${tendance} (${total} students analysed)`
      : `Tendance globale : ${tendance} (${total} élèves analysés)`,
  ];
};

const normalizeStatus = (value) => String(value || '').trim().toLowerCase();

const buildScoreChartFromPredictions = (predictions = []) => {
  const buckets = [
    { label: '5', min: 0, max: 8.99, fill: '#f97316', count: 0 },
    { label: '10', min: 9, max: 10.99, fill: '#fb923c', count: 0 },
    { label: '11.5', min: 11, max: 12.49, fill: '#fbbf24', count: 0 },
    { label: '13', min: 12.5, max: 13.99, fill: '#84cc16', count: 0 },
    { label: '14.5', min: 14, max: 15.49, fill: '#4ade80', count: 0 },
    { label: '20', min: 15.5, max: 20, fill: '#14b8a6', count: 0 }
  ];

  predictions.forEach((item) => {
    const score = Number(item?.moyenne_finale_predite || 0);
    const bucket = buckets.find((entry) => score >= entry.min && score <= entry.max);
    if (bucket) bucket.count += 1;
  });

  return buckets.map((entry) => ({
    grade: entry.label,
    students: entry.count,
    fill: entry.fill
  }));
};

const buildVisualChart = (visualData = {}) => {
  const labels = Array.isArray(visualData.labels) ? visualData.labels : [];
  const valeurs = Array.isArray(visualData.valeurs) ? visualData.valeurs : [];
  const palette = ['#2563eb', '#16a34a', '#f59e0b', '#7c3aed', '#0ea5e9'];

  if (labels.length === 0) return [];

  return labels.map((label, index) => ({
    grade: String(label),
    students: Number(valeurs[index] || 0),
    fill: palette[index % palette.length]
  }));
};

const fetchFallbackStatsFromDataset = async () => {
  const historyResponse = await getHistoriqueDatasets({ page: 1, limit: 1 });
  const latestDataset = historyResponse?.data?.data?.datasets?.[0];

  if (!latestDataset?.dataset_id) return null;

  const allPredictions = [];
  let page = 1;
  let totalPages = 1;

  do {
    const predictionResponse = await getPredictionsDataset(latestDataset.dataset_id, { page, limit: 200 });
    const payload = predictionResponse?.data?.data || {};
    const pagePredictions = Array.isArray(payload.predictions) ? payload.predictions : [];

    allPredictions.push(...pagePredictions);
    totalPages = Number(payload.total_pages || 1);
    page += 1;
  } while (page <= totalPages && page <= 10);

  if (allPredictions.length === 0) return null;

  const admitted = allPredictions.filter((item) => normalizeStatus(item?.statut).includes('admis')).length;
  const postponed = allPredictions.filter((item) => normalizeStatus(item?.statut).includes('ajourn')).length;
  const total = allPredictions.length;

  const tauxReussite = total > 0 ? Math.round((admitted / total) * 100) : 0;
  const tauxEchec = Math.max(0, 100 - tauxReussite);

  return {
    tauxReussite,
    tauxEchec,
    admitted,
    postponed,
    total,
    chartData: buildScoreChartFromPredictions(allPredictions)
  };
};

const StatistiquesEtablissement = () => {
  const { language } = useLanguage();
  const [schoolData, setSchoolData] = useState(() => ({
    ...DEFAULT_SCHOOL_DATA,
    analysis: buildAnalysis({
      tauxReussite: DEFAULT_SCHOOL_DATA.performanceRate,
      admis: DEFAULT_SCHOOL_DATA.students.admitted,
      ajournes: DEFAULT_SCHOOL_DATA.students.postponed,
      total: DEFAULT_SCHOOL_DATA.students.analysed,
    }, language),
  }));
  const [notice, setNotice] = useState('');
  const tr = (en, fr) => (language === 'en' ? en : fr);

  const maxChartValue = useMemo(() => {
    const max = Math.max(...schoolData.chartData.map((d) => d.students), 0);
    return max > 0 ? Math.max(24, max) : 24;
  }, [schoolData.chartData]);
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

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [etabRes, profileRes, statsRes, visualRes] = await Promise.allSettled([
          getMonEtablissement(),
          getProfilUtilisateur(),
          getStatistiquesEtablissement(),
          getVisualisationsEtablissement()
        ]);

        const etab = etabRes.status === 'fulfilled' ? etabRes.value : null;
        const profile = profileRes.status === 'fulfilled' ? profileRes.value : null;
        const statsData = statsRes.status === 'fulfilled' ? (statsRes.value?.data || {}) : {};
        const visualData = visualRes.status === 'fulfilled' ? (visualRes.value?.data || {}) : {};

        const schoolName = etab?.nom || profile?.full_name || DEFAULT_SCHOOL_DATA.schoolName;

          if (statsRes.status === 'fulfilled') {
          const tauxReussite = Number(statsData.taux_reussite || 0);
          const tauxEchec = Number(statsData.taux_echec || 0);
          const admis = Number(statsData.admis || 0);
          const ajournes = Number(statsData.ajournes || 0);
          const total = Number(statsData.nombre_total_eleves || admis + ajournes || 0);

          // Prefer building the distribution from actual predictions when available
          let chartFromPredictions = null;
          try {
            const fallback = await fetchFallbackStatsFromDataset();
            if (fallback && Array.isArray(fallback.chartData) && fallback.chartData.length > 0) {
              chartFromPredictions = fallback.chartData;
            }
          } catch (e) {
            chartFromPredictions = null;
          }

          const chartFromVisual = buildVisualChart(visualData);

          setSchoolData({
            schoolName,
            performanceRate: Math.max(0, Math.min(100, Math.round(tauxReussite))),
            failureRate: Math.max(0, Math.min(100, Math.round(tauxEchec))),
            students: {
              analysed: total,
              admitted: admis,
              postponed: ajournes,
            },
            analysis: buildAnalysis({ tauxReussite, admis, ajournes, total }, language),
            chartData: chartFromPredictions || (chartFromVisual.length > 0 ? chartFromVisual : DEFAULT_SCHOOL_DATA.chartData),
          });
          setNotice('');
          return;
        }

        const fallbackStats = await fetchFallbackStatsFromDataset();

        if (fallbackStats) {
          setSchoolData({
            schoolName,
            performanceRate: fallbackStats.tauxReussite,
            failureRate: fallbackStats.tauxEchec,
            students: {
              analysed: fallbackStats.total,
              admitted: fallbackStats.admitted,
              postponed: fallbackStats.postponed,
            },
            analysis: buildAnalysis({
              tauxReussite: fallbackStats.tauxReussite,
              admis: fallbackStats.admitted,
              ajournes: fallbackStats.postponed,
              total: fallbackStats.total
            }, language),
            chartData: fallbackStats.chartData,
          });
          setNotice(tr('Statistics calculated from the latest available dataset.', 'Statistiques calculées depuis le dernier dataset disponible.'));
          return;
        }

        setSchoolData({
          ...DEFAULT_SCHOOL_DATA,
          schoolName,
          analysis: buildAnalysis({
            tauxReussite: DEFAULT_SCHOOL_DATA.performanceRate,
            admis: DEFAULT_SCHOOL_DATA.students.admitted,
            ajournes: DEFAULT_SCHOOL_DATA.students.postponed,
            total: DEFAULT_SCHOOL_DATA.students.analysed,
          }, language),
        });
        setNotice(tr('Statistics API unavailable for now. Showing default values.','API statistiques indisponible pour le moment. Valeurs par défaut affichées.'));
      } catch {
        setSchoolData({
          ...DEFAULT_SCHOOL_DATA,
          analysis: buildAnalysis({
            tauxReussite: DEFAULT_SCHOOL_DATA.performanceRate,
            admis: DEFAULT_SCHOOL_DATA.students.admitted,
            ajournes: DEFAULT_SCHOOL_DATA.students.postponed,
            total: DEFAULT_SCHOOL_DATA.students.analysed,
          }, language),
        });
        setNotice(tr('Unable to load statistics at the moment.','Impossible de charger les statistiques pour le moment.'));
      }
    };

    loadStats();
  }, [language]);

  const handleExportPDF = async () => {
    try {
      const doc = new jsPDF({ unit: 'pt', format: 'a4' });
      const pageWidth = doc.internal.pageSize.getWidth();
      const generatedAt = new Date().toLocaleString(language === 'en' ? 'en-US' : 'fr-FR');

      doc.setDrawColor(220, 220, 220);
      doc.line(38, 78, pageWidth - 38, 78);
      doc.setTextColor(20, 20, 20);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.text(tr('PrediNajah - Statistics Report', 'PrediNajah - Rapport Statistiques'), 38, 48);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.text(`${tr('Institution','Etablissement')}: ${schoolData.schoolName}`, 38, 66);
      doc.text(`${tr('Generated on','Genere le')}: ${generatedAt}`, pageWidth - 210, 66);

      doc.setTextColor(17, 24, 39);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text(tr('Key indicators','Indicateurs cles'), 38, 104);

      const drawKpi = (x, y, title, value) => {
        doc.setDrawColor(210, 210, 210);
        doc.setFillColor(255, 255, 255);
        doc.roundedRect(x, y, 250, 56, 8, 8, 'FD');
        doc.setTextColor(60, 60, 60);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(12);
        doc.text(title, x + 12, y + 20);
        doc.setTextColor(17, 24, 39);
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(18);
        doc.text(String(value), x + 12, y + 43);
      };

      drawKpi(38, 116, tr('Success rate','Taux de reussite'), `${schoolData.performanceRate}%`);
      drawKpi(306, 116, tr('Failure rate','Taux d echec'), `${schoolData.failureRate}%`);
      drawKpi(38, 182, tr('Students analysed','Eleves analyses'), schoolData.students.analysed);
      drawKpi(306, 182, tr('Admitted / Postponed','Admis / Ajournes'), `${schoolData.students.admitted} / ${schoolData.students.postponed}`);

      doc.setTextColor(17, 24, 39);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.text(tr('Analysis','Analyse'), 38, 267);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      schoolData.analysis.forEach((line, index) => {
        doc.text(`- ${line}`, 44, 288 + index * 16);
      });

      autoTable(doc, {
        startY: 352,
        head: [[tr('Range','Tranche'), tr('Number of students','Nombre d eleves')]],
        body: schoolData.chartData.map((item) => [String(item.grade), String(item.students)]),
        theme: 'grid',
        styles: {
          fontSize: 10,
          cellPadding: 6,
          textColor: [31, 41, 55]
        },
        headStyles: {
          fillColor: [245, 245, 245],
          textColor: [20, 20, 20],
          fontStyle: 'bold'
        },
        alternateRowStyles: {
          fillColor: [252, 252, 252]
        },
        margin: { left: 38, right: 38 }
      });

      const finalY = doc.lastAutoTable ? doc.lastAutoTable.finalY + 24 : 730;
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text(tr('Source: PrediNajah | Report generated from the institution interface.', 'Source: PrediNajah | Rapport genere depuis l interface etablissement.'), 38, Math.min(finalY, 800));

      const fileName = `rapport_statistiques_${Date.now()}.pdf`;
      doc.save(fileName);
    } catch {
      alert(tr('PDF export unavailable right now','Export PDF indisponible pour le moment'));
    }
  };

  const handleExportExcel = async () => {
    try {
      await exporterRapportExcel();
    } catch {
      alert(tr('Excel export unavailable right now','Export Excel indisponible pour le moment'));
    }
  };

  return (
    <div className="statistiques-container">
      <div className="statistiques-main">

        {/* ── Header ── */}
        <header className="statistiques-header">
          <h1>{tr("Institution statistics", "Statistiques d'établissement")}</h1>
        </header>

        <div className="statistiques-content">
          <h2 className="school-name">{schoolData.schoolName}</h2>
          {notice && (
            <p style={{ margin: '0 0 14px', color: '#b45309', fontWeight: 600 }}>
              {notice}
            </p>
          )}

          {/* ══════════════════════════════
               Performance Donut Circles
          ══════════════════════════════ */}
          <div className="performance-card">

            {/* Centred badge — sits above the divider line */}
            <div className="performance-badge">
              {tr('Overall performance very good', 'Performance globale très bonne')}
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
              <p className="circle-label success-label">{tr('Estimated success rate','Taux de réussite estimé')}</p>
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
              <p className="circle-label failure-label">{tr('Estimated failure rate', "Taux d'échec estimé")}</p>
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
                  <span className="stat-unit">{tr(' students',' élèves')}</span>
                </p>
                <p className="stat-label">{tr('Analysed','Analysés')}</p>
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
                  <span className="stat-unit">{tr(' students',' élèves')}</span>
                </p>
                <p className="stat-label">{tr('Admitted','Admis')}</p>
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
                  <span className="stat-unit">{tr(' students',' élèves')}</span>
                </p>
                <p className="stat-label">{tr('Postponed','Ajournés')}</p>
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
                  <h3>{tr('Analysis','Analyse')}</h3>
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
                    <div className="chart-grid-lines" aria-hidden="true">
                      {[24, 18, 12, 6].map((value) => (
                        <span key={value} className="chart-grid-line" />
                      ))}
                    </div>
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
              {tr('Export PDF','Exporter PDF')}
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
              {tr('Export Excel','Exporter Excel')}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default StatistiquesEtablissement;