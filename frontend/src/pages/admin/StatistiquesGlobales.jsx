import { useState, useEffect } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import { getStatsGlobales } from "../../services/Admin.service";
import { exporterRapportPdf, exporterRapportExcel } from "../../services/etablissement.service";

// ─── Donut Chart Component ────────────────────────────────────────────────────
function DonutChart({ percentage, color, trackColor, size = 180, strokeWidth = 18 }) {
  const [animated, setAnimated] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animated / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => setAnimated(percentage), 100);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={trackColor} strokeWidth={strokeWidth} />
      <circle
        cx={size / 2} cy={size / 2} r={radius} fill="none"
        stroke={color} strokeWidth={strokeWidth}
        strokeDasharray={circumference} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }}
      />
    </svg>
  );
}

// ─── Mini Bar Chart ───────────────────────────────────────────────────────────
function BarChart({ admis = 0, ajournes = 0 }) {
  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(t);
  }, []);

  const barData = [
    { x: "Admis",     value: admis,    color: "#22C55E" },
    { x: "Ajournés",  value: ajournes, color: "#F59E0B" },
  ];

  const maxVal = Math.max(admis, ajournes, 1);
  const chartH = 100;
  const chartW = 280;
  const barW = 60;
  const gap = chartW / barData.length;

  const yLabels = [maxVal, Math.round(maxVal * 0.75), Math.round(maxVal * 0.5), Math.round(maxVal * 0.25), 0];

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 24, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        {yLabels.map((v) => (
          <span key={v} style={{ fontSize: 10, color: "#94A3B8" }}>{v}</span>
        ))}
      </div>
      <svg width="100%" viewBox={`0 0 ${chartW} ${chartH + 24}`} style={{ marginLeft: 24 }}>
        {barData.map((bar, i) => {
          const barH = animated ? (bar.value / maxVal) * chartH : 0;
          const x = i * gap + gap / 2 - barW / 2;
          const y = chartH - barH;
          return (
            <g key={i}>
              <rect x={x} y={y} width={barW} height={barH} rx={4} fill={bar.color}
                style={{ transition: `height 0.8s cubic-bezier(0.4,0,0.2,1) ${i * 0.08}s, y 0.8s cubic-bezier(0.4,0,0.2,1) ${i * 0.08}s` }}
              />
              <text x={x + barW / 2} y={chartH + 16} textAnchor="middle" fontSize={9} fill="#94A3B8">
                {bar.x}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ icon, value, label, iconBg, iconColor, delay = 0 }) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div style={{
      ...styles.statCard,
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(16px)",
      transition: "opacity 0.5s ease, transform 0.5s ease",
    }}>
      <div style={{ ...styles.statIcon, background: iconBg }}>
        <IconSVG name={icon} color={iconColor} />
      </div>
      <div>
        <div style={styles.statValue}>{value}</div>
        <div style={styles.statLabel}>{label}</div>
      </div>
    </div>
  );
}

// ─── SVG Icons ────────────────────────────────────────────────────────────────
function IconSVG({ name, color = "#fff", size = 20 }) {
  if (name === "building") return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke={color} strokeWidth="1.8"/>
      <rect x="7" y="7" width="3" height="3" rx="0.5" fill={color}/>
      <rect x="14" y="7" width="3" height="3" rx="0.5" fill={color}/>
      <rect x="7" y="13" width="3" height="3" rx="0.5" fill={color}/>
      <rect x="14" y="13" width="3" height="3" rx="0.5" fill={color}/>
    </svg>
  );
  if (name === "graduate") return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <polygon points="12,4 22,9 12,14 2,9" fill={color}/>
      <path d="M6 11.5v5c0 2 2.7 3.5 6 3.5s6-1.5 6-3.5v-5" stroke={color} strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    </svg>
  );
  if (name === "trending-up") return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <polyline points="3,17 9,11 13,15 21,7" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="15,7 21,7 21,13" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  if (name === "trending-down") return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <polyline points="3,7 9,13 13,9 21,17" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      <polyline points="15,17 21,17 21,11" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
  if (name === "search") return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke={color} strokeWidth="2"/>
      <line x1="16.5" y1="16.5" x2="21" y2="21" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
  if (name === "pdf") return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="4" y="2" width="12" height="16" rx="1.5" stroke={color} strokeWidth="1.8" fill="none"/>
      <path d="M12 2v5h8" stroke={color} strokeWidth="1.8" strokeLinecap="round"/>
      <line x1="7" y1="11" x2="13" y2="11" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="7" y1="14" x2="11" y2="14" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
  if (name === "excel") return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke={color} strokeWidth="1.8" fill="none"/>
      <line x1="3" y1="9" x2="21" y2="9" stroke={color} strokeWidth="1.2"/>
      <line x1="3" y1="15" x2="21" y2="15" stroke={color} strokeWidth="1.2"/>
      <line x1="9" y1="3" x2="9" y2="21" stroke={color} strokeWidth="1.2"/>
      <line x1="15" y1="3" x2="15" y2="21" stroke={color} strokeWidth="1.2"/>
    </svg>
  );
  return null;
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function StatistiquesGlobales() {
  const { language } = useLanguage()
  const tr = (en, fr) => (language === 'en' ? en : fr)
  const [headerVisible, setHeaderVisible] = useState(false);

  // ── State données API
  const [stats, setStats]       = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);

  // ── State exports
  const [exportingPdf,   setExportingPdf]   = useState(false);
  const [exportingExcel, setExportingExcel] = useState(false);
  const [exportError,    setExportError]    = useState(null);



  // ── Chargement des stats
  useEffect(() => {
    const t = setTimeout(() => setHeaderVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getStatsGlobales();
        setStats(data);
      } catch (err) {
        setError(err.message || tr('Error loading statistics.', "Erreur lors du chargement des statistiques."));
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // ── Calculs dynamiques
  const totalEleves        = stats?.total_eleves         ?? 0;
  const totalEtablissements= stats?.total_etablissements ?? 0;
  const admis              = stats?.admis                ?? 0;
  const ajournes           = stats?.ajournes             ?? 0;

  const tauxReussite = stats?.taux_reussite != null ? Math.round(stats.taux_reussite) : (totalEleves > 0 ? Math.round((admis / totalEleves) * 100) : 0);
  const tauxEchec    = stats?.taux_echec    != null ? Math.round(stats.taux_echec)    : (totalEleves > 0 ? Math.round((ajournes / totalEleves) * 100) : 0);

  const performanceLabel =
    tauxReussite >= 75 ? tr('Excellent overall performance', 'Performance globale très bonne') :
    tauxReussite >= 50 ? tr('Good overall performance', 'Performance globale correcte')   :
               tr('Overall performance needs improvement', 'Performance globale à améliorer');

  const analyseItems = [
    admis > ajournes
      ? tr('Most analyzed students are admitted', 'La majorité des élèves analysés sont admis')
      : tr('More students failed than passed — attention required', "Plus d'élèves ajournés qu'admis — attention requise"),
    tauxReussite >= 75 ? tr('High success rate', 'Taux de réussite élevé') : tr('Success rate needs improvement', 'Taux de réussite à améliorer'),
    tauxReussite >= 50 ? tr('Overall trend: positive', 'Tendance globale : positive') : tr('Overall trend: needs monitoring', 'Tendance globale : à surveiller'),
  ];

  // ── Handlers export
  const handleExportPdf = async () => {
    try {
      setExportingPdf(true);
      setExportError(null);
      await exporterRapportPdf();
    } catch (err) {
      setExportError(err.message || tr('PDF export error', 'Erreur export PDF'));
    } finally {
      setExportingPdf(false);
    }
  };

  const handleExportExcel = async () => {
    try {
      setExportingExcel(true);
      setExportError(null);
      await exporterRapportExcel();
    } catch (err) {
      setExportError(err.message || tr('Excel export error', 'Erreur export Excel'));
    } finally {
      setExportingExcel(false);
    }
  };

  // ── Loading / Error states
  if (loading) return (
    <div style={{ ...styles.page, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", color: "#1563E0" }}>
        <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 8 }}>{tr('Loading statistics…', 'Chargement des statistiques…')}</div>
        <div style={{ fontSize: 13, color: "#94A3B8" }}>{tr('Connecting to server', 'Connexion au serveur en cours')}</div>
      </div>
    </div>
  );

  if (error) return (
    <div style={{ ...styles.page, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", color: "#EF4444", background: "#FEF2F2", padding: "24px 32px", borderRadius: 14, border: "1px solid #FECACA" }}>
        <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{tr('❌ Error', '❌ Erreur')}</div>
        <div style={{ fontSize: 13 }}>{error}</div>
      </div>
    </div>
  );

  return (
    <div className="stats-page" style={styles.page}>
      {/* Title */}
      <h1 style={{
        ...styles.pageTitle,
        opacity: headerVisible ? 1 : 0,
        transform: headerVisible ? "translateY(0)" : "translateY(-12px)",
        transition: "opacity 0.5s ease, transform 0.5s ease",
      }}>
        {tr('Global statistics', 'Statistiques globales')}
      </h1>

      {/* ── Top donut card ───────────────────────────────────────────── */}
      <div className="stats-donut-card" style={styles.donutCard}>
        <div style={styles.performanceLabel}>
            <span>{performanceLabel}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ marginLeft: 6 }}>
            <polyline points="3,17 9,11 13,15 21,7" stroke="#22C55E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            <polyline points="15,7 21,7 21,13" stroke="#22C55E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>

        <div className="stats-donut-row" style={styles.donutRow}>
          {/* Réussite */}
          <div style={styles.donutItem}>
            <div style={styles.donutWrapper}>
              <DonutChart percentage={tauxReussite} color="#22C55E" trackColor="#FCD34D" size={180} strokeWidth={18} />
              <div style={styles.donutCenter}>
                <span style={{ ...styles.donutPct, color: "#22C55E" }}>{tauxReussite}%</span>
              </div>
            </div>
            <span style={{ ...styles.donutLabel, color: "#1563E0" }}>{tr('Estimated success rate', 'Taux de réussite estimé')}</span>
          </div>

          <div className="stats-donut-divider" style={styles.donutDivider} />

          {/* Échec */}
          <div style={styles.donutItem}>
            <div style={styles.donutWrapper}>
              <DonutChart percentage={tauxEchec} color="#FB923C" trackColor="#FED7AA" size={180} strokeWidth={18} />
              <div style={styles.donutCenter}>
                <span style={{ ...styles.donutPct, color: "#FB923C" }}>{tauxEchec}%</span>
              </div>
            </div>
            <span style={{ ...styles.donutLabel, color: "#1563E0" }}>{tr('Estimated failure rate', "Taux d'échec estimé")}</span>
          </div>
        </div>
      </div>

      {/* ── Stats grid 2x2 ───────────────────────────────────────────── */}
      <div className="stats-grid" style={styles.statsGrid}>
        <StatCard icon="building"      value={`${totalEtablissements} ${tr('institution', 'établissement')}${totalEtablissements > 1 ? tr('s', 's') : ""}`} label={tr('Registered', 'Enregistrés')} iconBg="#6366F120" iconColor="#6366F1" delay={100}/>
        <StatCard icon="graduate"      value={`${totalEleves} ${tr('student', 'élève')}${totalEleves > 1 ? tr('s', 's') : ""}`}                         label={tr('Analyzed', 'Analysés')}    iconBg="#D97706"     iconColor="#fff"    delay={200}/>
        <StatCard icon="trending-up"   value={`${admis} ${tr('student', 'élève')}${admis > 1 ? tr('s', 's') : ""}`}                                     label={tr('Admitted', 'Admis')}       iconBg="#22C55E"     iconColor="#fff"    delay={300}/>
        <StatCard icon="trending-down" value={`${ajournes} ${tr('student', 'élève')}${ajournes > 1 ? tr('s', 's') : ""}`}                               label={tr('Failed', 'Ajournés')}    iconBg="#EF4444"     iconColor="#fff"    delay={400}/>
      </div>

      {/* ── Analysis + Chart ─────────────────────────────────────────── */}
      <div className="stats-analysis-card" style={styles.analysisCard}>
        <div style={styles.analysisLeft}>
          <div style={styles.analysisTitle}>
            <IconSVG name="search" color="#1563E0" size={18} />
            <span style={{ color: "#1563E0", fontWeight: 700, fontSize: 16, marginLeft: 8 }}>{tr('Analysis', 'Analyse')}</span>
          </div>
          <ul style={styles.analysisList}>
            {analyseItems.map((item, i) => (
              <li key={i} style={styles.analysisItem}>
                <span style={styles.analysisDot} />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div style={styles.analysisRight}>
          <BarChart admis={admis} ajournes={ajournes} />
        </div>
      </div>

      {/* ── Export error ─────────────────────────────────────────────── */}
      {exportError && (
        <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 10, padding: "10px 16px", marginBottom: 12, color: "#EF4444", fontSize: 13 }}>
          ❌ {exportError}
        </div>
      )}

      {/* ── Export buttons ───────────────────────────────────────────── */}
      <div className="stats-export-row" style={styles.exportRow}>
        <button style={{ ...styles.btnPdf, opacity: exportingPdf ? 0.6 : 1 }} onClick={handleExportPdf} disabled={exportingPdf}>
          <IconSVG name="pdf" color="#EF4444" size={22} />
          <span>{exportingPdf ? tr('Exporting…', 'Export en cours…') : tr('Export PDF', 'Exporter PDF')}</span>
        </button>
        <button style={{ ...styles.btnExcel, opacity: exportingExcel ? 0.6 : 1 }} onClick={handleExportExcel} disabled={exportingExcel}>
          <IconSVG name="excel" color="#16A34A" size={22} />
          <span>{exportingExcel ? tr('Exporting…', 'Export en cours…') : tr('Export Excel', 'Exporter Excel')}</span>
        </button>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .stats-page { padding: 24px 20px !important; }
          .stats-donut-row { gap: 20px !important; }
        }
        @media (max-width: 640px) {
          .stats-page { padding: 16px 12px !important; }
          .stats-donut-row {
            flex-direction: column !important;
            gap: 24px !important;
            align-items: center !important;
          }
          .stats-donut-divider {
            width: 80% !important;
            height: 1px !important;
          }
          .stats-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 10px !important;
          }
          .stats-analysis-card {
            flex-direction: column !important;
            gap: 16px !important;
          }
          .stats-export-row {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 380px) {
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

// ─── Styles ──────────────────────────────────────────────────────────────────
const styles = {
  page: { padding: "32px 36px", fontFamily: "'Segoe UI', sans-serif", backgroundColor: "#F0F4FF", minHeight: "100vh", color: "#1E293B" },
  pageTitle: { fontSize: 28, fontWeight: 800, color: "#0F172A", margin: "0 0 24px" },
  donutCard: { background: "#fff", borderRadius: 16, padding: "20px 28px 28px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: 20 },
  performanceLabel: { display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 500, color: "#475569", marginBottom: 20 },
  donutRow: { display: "flex", alignItems: "center", justifyContent: "center", gap: 40 },
  donutItem: { display: "flex", flexDirection: "column", alignItems: "center", gap: 14, flex: 1 },
  donutWrapper: { position: "relative", display: "inline-flex", alignItems: "center", justifyContent: "center" },
  donutCenter: { position: "absolute", display: "flex", alignItems: "center", justifyContent: "center" },
  donutPct: { fontSize: 32, fontWeight: 700, letterSpacing: "-1px" },
  donutLabel: { fontSize: 15, fontWeight: 600, textAlign: "center" },
  donutDivider: { width: 1, height: 160, background: "#E2E8F0", flexShrink: 0 },
  statsGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 },
  statCard: { background: "#fff", borderRadius: 14, padding: "18px 22px", display: "flex", alignItems: "center", gap: 16, boxShadow: "0 1px 6px rgba(0,0,0,0.06)" },
  statIcon: { width: 46, height: 46, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  statValue: { fontSize: 20, fontWeight: 700, color: "#1563E0", lineHeight: 1.2 },
  statLabel: { fontSize: 12, color: "#94A3B8", marginTop: 2 },
  analysisCard: { background: "#fff", borderRadius: 14, padding: "20px 24px", boxShadow: "0 1px 6px rgba(0,0,0,0.06)", display: "flex", gap: 24, alignItems: "flex-start", marginBottom: 20 },
  analysisLeft: { flex: 1 },
  analysisTitle: { display: "flex", alignItems: "center", marginBottom: 14 },
  analysisList: { listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 10 },
  analysisItem: { display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#334155" },
  analysisDot: { width: 6, height: 6, borderRadius: "50%", background: "#1563E0", flexShrink: 0 },
  analysisRight: { flex: 1.2, paddingTop: 4 },
  exportRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 },
  btnPdf: { display: "flex", alignItems: "center", justifyContent: "center", gap: 12, padding: "16px", background: "#FEF2F2", border: "1.5px solid #FECACA", borderRadius: 12, color: "#EF4444", fontSize: 15, fontWeight: 700, cursor: "pointer", transition: "background 0.15s" },
  btnExcel: { display: "flex", alignItems: "center", justifyContent: "center", gap: 12, padding: "16px", background: "#F0FDF4", border: "1.5px solid #BBF7D0", borderRadius: 12, color: "#16A34A", fontSize: 15, fontWeight: 700, cursor: "pointer", transition: "background 0.15s" },
};