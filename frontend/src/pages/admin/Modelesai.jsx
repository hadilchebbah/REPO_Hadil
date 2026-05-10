import { useState, useEffect } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import { getModeles, activerModele } from "../../services/Admin.service";

// ─── Imports des images depuis src/assets/images/ ─────────────────────────────
import distLinear   from "../../assets/images/dist_linear_regression.png";
import distRandom   from "../../assets/images/dist_random_forest.png";
import distXgboost  from "../../assets/images/dist_xgboost.png";
import distLightbgm from "../../assets/images/dist_lightbgm.png";
import distCatboost from "../../assets/images/dist_catboos.png";

import compareRmse  from "../../assets/images/compare_rmse.png";
import compareR2    from "../../assets/images/compare_r2.png";
import compareMae   from "../../assets/images/compare_mae.png";
// ─────────────────────────────────────────────────────────────────────────────

// ─── Custom SVG Icons ─────────────────────────────────────────────────────────
const IconLinearRegression = ({ color = "#4F8EF7", size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <polyline points="2,14 6,14 8,7 11,17 14,5 17,14 22,14" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);
const IconRandomForest = ({ color = "#22C55E", size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <polygon points="12,3 21,17 3,17" fill={color}/>
    <rect x="10.5" y="17" width="3" height="4" rx="0.5" fill={color}/>
  </svg>
);
const IconXGBoost = ({ color = "#A855F7", size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <rect x="2"  y="13" width="5.5" height="9"  rx="1" fill={color}/>
    <rect x="9.3" y="7" width="5.5" height="15" rx="1" fill={color}/>
    <rect x="16.5" y="3" width="5.5" height="19" rx="1" fill={color}/>
  </svg>
);
const IconLightGBM = ({ color = "#F59E0B", size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill={color}/>
  </svg>
);
const IconCatBoost = ({ color = "#EC4899", size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <line x1="12" y1="2"  x2="12" y2="22" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
    <line x1="3.1" y1="7"  x2="20.9" y2="17" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
    <line x1="20.9" y1="7" x2="3.1" y2="17"  stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
    <circle cx="12" cy="12" r="2.2" fill={color}/>
  </svg>
);
// ─────────────────────────────────────────────────────────────────────────────

export default function ModelesAI() {
  const { language } = useLanguage()
  const tr = (en, fr) => (language === 'en' ? en : fr)
  const [activeModelId, setActiveModelId]   = useState(null);   // version_id du modèle actif
  const [modeles, setModeles]               = useState([]);      // liste depuis l'API
  const [loading, setLoading]               = useState(true);
  const [error, setError]                   = useState(null);
  const [activating, setActivating]         = useState(null);    // version_id en cours d'activation
  const [activeComparison, setActiveComparison] = useState("rmse");

  const modelsMeta = {
    linear_regression: {
      name: "Linear Regression", IconComponent: IconLinearRegression, iconColor: "#4F8EF7",
      description: tr("Simple, interpretable linear model", "Modèle linéaire simple et interprétable"),
      precision: "92.1%", complexity: tr("Low", "Faible"), vitesse: tr("Very fast", "Très rapide"), inference: "0.12s", distImage: distLinear,
    },
    random_forest: {
      name: "Random Forest", IconComponent: IconRandomForest, iconColor: "#22C55E",
      description: tr("Ensemble of trees for robust predictions", "Ensemble d'arbres pour prédictions robustes"),
      precision: "89.34%", complexity: tr("Medium", "Moyenne"), vitesse: tr("Fast", "Rapide"), inference: "0.28s", distImage: distRandom,
    },
    xgboost: {
      name: "XGBoost", IconComponent: IconXGBoost, iconColor: "#A855F7",
      description: tr("High-performance gradient boosting", "Gradient Boosting haute performance"),
      precision: "91.07%", complexity: tr("High", "Élevée"), vitesse: tr("Fast", "Rapide"), inference: "0.35s", distImage: distXgboost,
    },
    lightgbm: {
      name: "LightBGM", IconComponent: IconLightGBM, iconColor: "#F59E0B",
      description: tr("Fast and efficient on large datasets", "Rapide et efficace pour les grandes données"),
      precision: "90.18%", complexity: tr("Medium", "Moyenne"), vitesse: tr("Very fast", "Très rapide"), inference: "0.09s", distImage: distLightbgm,
    },
    catboost: {
      name: "CatBoost", IconComponent: IconCatBoost, iconColor: "#EC4899",
      description: tr("Excellent for categorical data", "Excellent pour données catégorielles"),
      precision: "96.7%", complexity: tr("Medium", "Moyenne"), vitesse: tr("Fast", "Rapide"), inference: "0.31s", distImage: distCatboost,
    },
  };

  const comparisonTabs = [
    { id: "rmse", label: tr("RMSE (Root Mean Squared Error)", "RMSE (Erreur Quadratique Moyenne)"), image: compareRmse, title: tr("RMSE (Root Mean Squared Error):", "RMSE (Erreur Quadratique Moyenne Racine) :"), description: tr("Measures the average size of prediction errors, giving more weight to large errors", "Mesure l'ampleur moyenne des erreurs de prédiction en donnant plus d'importance aux grandes erreurs"), badge: tr("the lower it is, the better", "plus elle est faible, mieux c'est."), badgeColor: "#22C55E", chartLeft: true },
    { id: "r2",   label: tr("R² (coefficient of determination)", "R² (coefficient de détermination)"), image: compareR2,   title: tr("R² (coefficient of determination):", "R² (coefficient de détermination) :"), description: tr("Shows how well the model explains the observed data. The closer it is to 1, the better the predictions.", "Indique dans quelle mesure le modèle explique les données observées. Plus sa valeur est proche de 1, meilleures sont les prédictions."), badge: tr("the closer it is to 1, the better", "plus elle est proche de 1, mieux c'est."), badgeColor: "#22C55E", chartLeft: false },
    { id: "mae",  label: tr("MAE (Mean Absolute Error)", "MAE (Erreur Absolue Moyenne)"),      image: compareMae,  title: tr("MAE (Mean Absolute Error):", "MAE (Erreur Absolue Moyenne) :"), description: tr("Measures the average difference between predicted and actual values in a simple, easy-to-understand way", "Mesure la différence moyenne entre les valeurs prédites et les valeurs réelles de manière simple et facile à comprendre"), badge: tr("the lower it is, the better", "plus elle est faible, mieux c'est."), badgeColor: "#22C55E", chartLeft: true },
  ];

  // ─── Chargement initial ──────────────────────────────────────────────────
  useEffect(() => {
    const charger = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getModeles();   // [{ modele_id, version_id, statut, ... }]
        setModeles(data || []);
        const actif = (data || []).find(m => m.statut === 'actif');
        if (actif) setActiveModelId(actif.version_id);
        else if (data?.length) setActiveModelId(data[0].version_id);
      } catch (err) {
        setError(err.message || tr('Error loading models', 'Erreur chargement modèles'));
      } finally {
        setLoading(false);
      }
    };
    charger();
  }, []);

  // ─── Activation ─────────────────────────────────────────────────────────
  const handleActivate = async (version_id) => {
    const modele = modeles.find(m => m.version_id === version_id);
    if (!modele) return;
    setActivating(version_id);
    try {
      await activerModele(modele.modele_id);
      setActiveModelId(version_id);
      // Mettre à jour statut localement
      setModeles(prev => prev.map(m => ({ ...m, statut: m.version_id === version_id ? 'actif' : 'archivé' })));
    } catch (err) {
      alert(err.message || tr('Error while activating', 'Erreur lors de l\'activation'));
    } finally {
      setActivating(null);
    }
  };

  // ─── Fusion API + meta UI ────────────────────────────────────────────────
  // On garde l'ordre défini dans MODELS_META, on n'affiche que les modèles
  // retournés par l'API (avec fallback sur tous si API vide)
  const modelsToShow = Object.keys(modelsMeta)
    .filter(vid => modeles.length === 0 || modeles.some(m => m.version_id === vid))
    .map(vid => ({ id: vid, ...modelsMeta[vid] }));

  const currentMeta  = modelsMeta[activeModelId] || Object.values(modelsMeta)[0];
  const currentComparison = comparisonTabs.find(t => t.id === activeComparison);
  const topRow    = modelsToShow.slice(0, 3);
  const bottomRow = modelsToShow.slice(3);

  // ─── Rendu ───────────────────────────────────────────────────────────────
  if (loading) return (
    <div style={{ padding: 60, textAlign: 'center', fontFamily: "'Segoe UI', sans-serif", color: '#64748B' }}>
      {tr('Loading models...', 'Chargement des modèles...')}
    </div>
  );

  if (error) return (
    <div style={{ padding: 60, textAlign: 'center', fontFamily: "'Segoe UI', sans-serif" }}>
      <p style={{ color: '#ef4444', marginBottom: 16 }}>{error}</p>
      <button onClick={() => window.location.reload()}
        style={{ padding: '8px 20px', borderRadius: 8, border: 'none', background: '#1563E0', color: '#fff', cursor: 'pointer', fontWeight: 600 }}>
        {tr('Retry', 'Réessayer')}
      </button>
    </div>
  );

  return (
    <div className="ai-page" style={styles.page}>
      {/* ── Header ──────────────────────────────────────────────────────── */}
      <div style={styles.header}>
        <h1 style={styles.pageTitle}>{tr('AI Model Management', 'Gestion des Modèles AI')}</h1>
        <p style={styles.pageSubtitle}>{tr("Track and manage the prediction models used by the team", "Suivre et gérer les modèles de prédiction utilisés par l'équipe")}</p>
      </div>

      {/* ── Modèle Actuel ───────────────────────────────────────────────── */}
      {currentMeta && (
        <div className="ai-current-card" style={styles.currentModelCard}>
          <div style={styles.currentModelLeft}>
            <span style={styles.currentModelLabel}>{tr('Current model', 'Modèle actuel')}</span>
            <div style={styles.currentModelNameRow}>
              <h2 style={styles.currentModelName}>{currentMeta.name}</h2>
              <span style={styles.activeBadge}>✔ Actif</span>
            </div>
            <p style={styles.currentModelDesc}>{currentMeta.description}</p>
          </div>
          <div style={styles.currentModelCenter}>
            <div style={styles.statBox}>
              <span style={styles.statLabel}>{tr('Accuracy', 'Accuracy')}</span>
              <span style={styles.statValue}>{currentMeta.precision}</span>
            </div>
            <div style={styles.statDivider} />
            <div style={styles.statBox}>
              <span style={styles.statLabel}>{tr('Inference time', "Temps d'inférence")}</span>
              <span style={styles.statValue}><span style={styles.statArrow}>↑</span> {currentMeta.inference}</span>
            </div>
          </div>
          <div style={styles.currentModelRight}>
            <span style={styles.chartLabel}>{tr('Residual distribution', 'Distribution des Résidus')}</span>
            <img src={currentMeta.distImage} alt={`Distribution - ${currentMeta.name}`} style={styles.distChart}/>
          </div>
        </div>
      )}

      {/* ── Liste des modèles ────────────────────────────────────────────── */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>{tr('Available models', 'Liste des modèles disponibles')}</h2>
        <p style={styles.sectionSubtitle}>{tr('Compare performance across models to choose the best one.', 'Comparer les performances entre différents modèles pour sélectionner le meilleur choix.')}</p>

        <div className="ai-models-grid-top" style={styles.modelsGridTop}>
          {topRow.map(model => (
            <ModelCard key={model.id} model={model} isActive={model.id === activeModelId}
              onActivate={handleActivate} activating={activating === model.id} tr={tr}/>
          ))}
        </div>
        <div className="ai-models-grid-bottom" style={styles.modelsGridBottom}>
          {bottomRow.map(model => (
            <div key={model.id} style={styles.modelsGridBottomItem}>
              <ModelCard model={model} isActive={model.id === activeModelId}
                onActivate={handleActivate} activating={activating === model.id} tr={tr}/>
            </div>
          ))}
        </div>

        <div style={styles.hint}>
          <span style={styles.hintIcon}>ℹ</span>
          <span style={styles.hintText}>{tr('Select a model and click activate to put it into production', 'Sélectionnez un modèle et cliquez sur activer pour le mettre en production')}</span>
        </div>
      </div>

      {/* ── Comparaison ─────────────────────────────────────────────────── */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>{tr('Comparison between available models', 'Comparaison entre les modèles disponibles')}</h2>
        <div style={styles.tabsRow}>
          {comparisonTabs.map(tab => (
            <button key={tab.id} onClick={() => setActiveComparison(tab.id)}
              style={{ ...styles.tabBtn, ...(activeComparison === tab.id ? styles.tabBtnActive : {}) }}>
              {tab.label}
            </button>
          ))}
        </div>
        {currentComparison && (
          <div className="ai-comparison-panel" style={{ ...styles.comparisonPanel, flexDirection: currentComparison.chartLeft ? "row" : "row-reverse" }}>
            <div style={styles.comparisonChart}>
              <img src={currentComparison.image} alt={currentComparison.title} style={styles.compareChartImg}/>
            </div>
            <div style={styles.comparisonInfo}>
              <h3 style={styles.comparisonTitle}>{currentComparison.title}</h3>
              <p style={styles.comparisonDesc}>{currentComparison.description}</p>
              <span style={{ ...styles.comparisonBadge, backgroundColor: currentComparison.badgeColor + "20", color: currentComparison.badgeColor, border: `1px solid ${currentComparison.badgeColor}40` }}>
                {currentComparison.badge}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* ── Conseil ─────────────────────────────────────────────────────── */}
      <div style={styles.conseil}>
        <span style={styles.hintIcon}>ℹ</span>
        <span style={styles.hintText}>
          <strong>{tr('Tip!', 'Conseil !')}</strong> {tr('CatBoost often gives the best results on educational data with many categories', 'Le modèle CatBoost donne souvent les meilleurs résultats sur les données éducatives qui contiennent beaucoup de catégories')}
        </span>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .ai-page { padding: 24px 20px !important; }
          .ai-models-grid-top {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .ai-models-grid-bottom {
            flex-wrap: wrap !important;
          }
          .ai-models-grid-bottom > div {
            width: calc(50% - 8px) !important;
          }
        }
        @media (max-width: 640px) {
          .ai-page { padding: 16px 12px !important; }
          .ai-current-card {
            flex-direction: column !important;
            gap: 16px !important;
            padding: 18px !important;
          }
          .ai-models-grid-top {
            grid-template-columns: 1fr !important;
          }
          .ai-models-grid-bottom {
            flex-direction: column !important;
          }
          .ai-models-grid-bottom > div {
            width: 100% !important;
          }
          .ai-comparison-panel {
            flex-direction: column !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </div>
  );
}

// ─── ModelCard ────────────────────────────────────────────────────────────────
function ModelCard({ model, isActive, onActivate, activating, tr }) {
  const { IconComponent, iconColor } = model;
  return (
    <div style={{ ...styles.modelCard, ...(isActive ? styles.modelCardActive : {}) }}>
      <div style={styles.modelCardHeader}>
        <div style={{ ...styles.modelIcon, backgroundColor: iconColor + "20" }}>
          <IconComponent color={iconColor} size={22}/>
        </div>
        <div style={styles.modelCardHeaderText}>
          <div style={styles.modelCardNameRow}>
            <span style={styles.modelCardName}>{model.name}</span>
            {isActive && <span style={styles.modelCardBadge}>{tr('ACTIVE', 'ACTIF')}</span>}
          </div>
          <p style={styles.modelCardDesc}>{model.description}</p>
        </div>
      </div>
      <div style={styles.modelMetrics}>
        <div style={styles.metricItem}>
          <span style={styles.metricLabel}>{tr('Precision', 'Précision')}</span>
          <span style={styles.metricValue}>{model.precision}</span>
        </div>
        <div style={styles.metricItem}>
          <span style={styles.metricLabel}>{tr('Complexity', 'Complexité')}</span>
          <span style={styles.metricValue}>{model.complexity}</span>
        </div>
        <div style={styles.metricItem}>
          <span style={styles.metricLabel}>{tr('Speed', 'Vitesse')}</span>
          <span style={styles.metricValue}>{model.vitesse}</span>
        </div>
      </div>
      {isActive ? (
        <button style={styles.btnActive} disabled>{tr('✓ Active model', '✓ Modèle actif')}</button>
      ) : (
        <button style={{ ...styles.btnActivate, opacity: activating ? 0.7 : 1, cursor: activating ? 'not-allowed' : 'pointer' }}
          onClick={() => onActivate(model.id)} disabled={!!activating}>
          {activating ? tr('Activating...', 'Activation...') : tr('Activate this model', 'Activer ce modèle')}
        </button>
      )}
    </div>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = {
  page: { padding: "32px 36px", fontFamily: "'Segoe UI', sans-serif", backgroundColor: "#F0F4FF", minHeight: "100vh", color: "#1E293B" },
  header: { marginBottom: 24 },
  pageTitle: { fontSize: 28, fontWeight: 700, margin: 0, color: "#0F172A" },
  pageSubtitle: { fontSize: 14, color: "#64748B", margin: "4px 0 0" },
  currentModelCard: { background: "#fff", borderRadius: 16, padding: "24px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: 32 },
  currentModelLeft: { flex: 1.2 },
  currentModelLabel: { fontSize: 12, color: "#64748B", fontWeight: 500 },
  currentModelNameRow: { display: "flex", alignItems: "center", gap: 12, marginTop: 4 },
  currentModelName: { fontSize: 26, fontWeight: 700, color: "#1563E0", margin: 0 },
  activeBadge: { background: "#DCFCE7", color: "#16A34A", fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 20, border: "1px solid #BBF7D0" },
  currentModelDesc: { fontSize: 13, color: "#475569", marginTop: 6 },
  currentModelCenter: { display: "flex", alignItems: "center", justifyContent: "center", gap: 28, flex: 1, padding: "0 16px" },
  statBox: { display: "flex", flexDirection: "column", alignItems: "center", gap: 2 },
  statLabel: { fontSize: 11, color: "#94A3B8", fontWeight: 500 },
  statValue: { fontSize: 22, fontWeight: 700, color: "#0F172A" },
  statArrow: { color: "#22C55E", marginRight: 4 },
  statDivider: { width: 1, height: 40, background: "#E2E8F0" },
  currentModelRight: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8, minWidth: 260 },
  chartLabel: { fontSize: 12, color: "#94A3B8", fontWeight: 500 },
  distChart: { width: 260, height: 130, objectFit: "cover", borderRadius: 10, border: "1px solid #E2E8F0", background: "#F8FAFC" },
  section: { marginBottom: 36 },
  sectionTitle: { fontSize: 20, fontWeight: 700, margin: "0 0 4px", color: "#0F172A" },
  sectionSubtitle: { fontSize: 13, color: "#64748B", margin: "0 0 20px" },
  modelsGridTop: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 16 },
  modelsGridBottom: { display: "flex", justifyContent: "center", gap: 16, marginBottom: 16 },
  modelsGridBottomItem: { width: "calc(33.333% - 11px)" },
  modelCard: { background: "#fff", borderRadius: 14, padding: "18px 20px", border: "2px solid transparent", boxShadow: "0 1px 6px rgba(0,0,0,0.06)", transition: "all 0.2s ease" },
  modelCardActive: { border: "2px solid #22C55E", background: "#F0FFF4" },
  modelCardHeader: { display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14 },
  modelIcon: { width: 44, height: 44, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  modelCardHeaderText: { flex: 1 },
  modelCardNameRow: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  modelCardName: { fontSize: 15, fontWeight: 700, color: "#0F172A" },
  modelCardBadge: { background: "#22C55E", color: "#fff", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 20, letterSpacing: "0.5px" },
  modelCardDesc: { fontSize: 12, color: "#64748B", margin: "3px 0 0" },
  modelMetrics: { display: "flex", gap: 12, marginBottom: 14, paddingTop: 10, borderTop: "1px solid #F1F5F9" },
  metricItem: { display: "flex", flexDirection: "column", gap: 2 },
  metricLabel: { fontSize: 10, color: "#94A3B8", fontWeight: 500 },
  metricValue: { fontSize: 13, fontWeight: 700, color: "#1E293B" },
  btnActivate: { width: "100%", padding: "10px", background: "#1563E0", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, transition: "background 0.15s" },
  btnActive: { width: "100%", padding: "10px", background: "#22C55E", color: "#fff", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "not-allowed" },
  hint: { display: "flex", alignItems: "center", gap: 8, background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8, padding: "10px 16px" },
  hintIcon: { fontSize: 16, color: "#3B82F6" },
  hintText: { fontSize: 13, color: "#1D4ED8" },
  tabsRow: { display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" },
  tabBtn: { padding: "8px 16px", borderRadius: 8, border: "1.5px solid #CBD5E1", background: "#fff", color: "#475569", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "all 0.15s" },
  tabBtnActive: { background: "#EFF6FF", border: "1.5px solid #3B82F6", color: "#1D4ED8", fontWeight: 600 },
  comparisonPanel: { display: "flex", gap: 24, background: "#fff", borderRadius: 16, padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", alignItems: "center", minHeight: 220 },
  comparisonChart: { flex: 1.2 },
  compareChartImg: { width: "100%", height: 200, objectFit: "contain", borderRadius: 10, background: "#F8FAFC", border: "1px solid #E2E8F0" },
  comparisonInfo: { flex: 1, paddingLeft: 16 },
  comparisonTitle: { fontSize: 17, fontWeight: 700, color: "#0F172A", margin: "0 0 10px" },
  comparisonDesc: { fontSize: 13, color: "#475569", lineHeight: 1.6, marginBottom: 16 },
  comparisonBadge: { display: "inline-block", padding: "6px 14px", borderRadius: 20, fontSize: 13, fontWeight: 600 },
  conseil: { display: "flex", alignItems: "center", gap: 8, background: "#EFF6FF", border: "1px solid #BFDBFE", borderRadius: 8, padding: "12px 16px", marginTop: 8 },
};