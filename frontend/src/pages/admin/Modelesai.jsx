import { useState } from "react";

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

// ─── Custom SVG Icons (matching reference UI) ────────────────────────────────

// Linear Regression: EKG / activity zigzag line
const IconLinearRegression = ({ color = "#4F8EF7", size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polyline
      points="2,14 6,14 8,7 11,17 14,5 17,14 22,14"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Random Forest: single solid pine tree
const IconRandomForest = ({ color = "#22C55E", size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <polygon points="12,3 21,17 3,17" fill={color}/>
    <rect x="10.5" y="17" width="3" height="4" rx="0.5" fill={color}/>
  </svg>
);

// XGBoost: 3 vertical bars (bar chart)
const IconXGBoost = ({ color = "#A855F7", size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="2"  y="13" width="5.5" height="9" rx="1" fill={color}/>
    <rect x="9.3" y="7"  width="5.5" height="15" rx="1" fill={color}/>
    <rect x="16.5" y="3" width="5.5" height="19" rx="1" fill={color}/>
  </svg>
);

// LightBGM: lightning bolt
const IconLightGBM = ({ color = "#F59E0B", size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill={color}/>
  </svg>
);

// CatBoost: 6-branch asterisk / sparkle (like the reference UI)
const IconCatBoost = ({ color = "#EC4899", size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <line x1="12" y1="2"  x2="12" y2="22" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
    <line x1="3.1" y1="7"  x2="20.9" y2="17" stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
    <line x1="20.9" y1="7" x2="3.1" y2="17"  stroke={color} strokeWidth="2.2" strokeLinecap="round"/>
    <circle cx="12" cy="12" r="2.2" fill={color}/>
  </svg>
);
// ─────────────────────────────────────────────────────────────────────────────

const MODELS = [
  {
    id: "linear_regression",
    name: "Linear Regression",
    tag: null,
    IconComponent: IconLinearRegression,
    iconColor: "#4F8EF7",
    description: "Modèle linéaire simple et interprétable",
    precision: "92.1%",
    complexity: "Faible",
    vitesse: "Très rapide",
    inference: "0.12s",
    distImage: distLinear,
  },
  {
    id: "random_forest",
    name: "Random Forest",
    tag: "ACTIF",
    IconComponent: IconRandomForest,
    iconColor: "#22C55E",
    description: "Ensemble d'arbres pour prédictions robustes",
    precision: "89.34%",
    complexity: "Moyenne",
    vitesse: "Rapide",
    inference: "0.28s",
    distImage: distRandom,
  },
  {
    id: "xgboost",
    name: "XGBoost",
    tag: null,
    IconComponent: IconXGBoost,
    iconColor: "#A855F7",
    description: "Gradient Boosting haute performance",
    precision: "91.07%",
    complexity: "Élevée",
    vitesse: "Rapide",
    inference: "0.35s",
    distImage: distXgboost,
  },
  {
    id: "lightbgm",
    name: "LightBGM",
    tag: null,
    IconComponent: IconLightGBM,
    iconColor: "#F59E0B",
    description: "Rapide et efficace pour les grandes données",
    precision: "90.18%",
    complexity: "Moyenne",
    vitesse: "Très rapide",
    inference: "0.09s",
    distImage: distLightbgm,
  },
  {
    id: "catboost",
    name: "CatBoost",
    tag: null,
    IconComponent: IconCatBoost,
    iconColor: "#EC4899",
    description: "Excellent pour données catégorielles",
    precision: "96.7%",
    complexity: "Moyenne",
    vitesse: "Rapide",
    inference: "0.31s",
    distImage: distCatboost,
  },
];

const COMPARISON_TABS = [
  {
    id: "rmse",
    label: "RMSE (Erreur Quadratique Moyenne)",
    image: compareRmse,
    title: "RMSE (Erreur Quadratique Moyenne Racine) :",
    description:
      "Mesure l'ampleur moyenne des erreurs de prédiction en donnant plus d'importance aux grandes erreurs",
    badge: "plus elle est faible, mieux c'est.",
    badgeColor: "#22C55E",
    chartLeft: true,
  },
  {
    id: "r2",
    label: "R² (coefficient de détermination)",
    image: compareR2,
    title: "R² (coefficient de détermination) :",
    description:
      "Indique dans quelle mesure le modèle explique les données observées. Plus sa valeur est proche de 1, meilleures sont les prédictions.",
    badge: "plus elle est proche de 1, mieux c'est.",
    badgeColor: "#22C55E",
    chartLeft: false,
  },
  {
    id: "mae",
    label: "MAE (Erreur Absolue Moyenne)",
    image: compareMae,
    title: "MAE (Erreur Absolue Moyenne) :",
    description:
      "Mesure la différence moyenne entre les valeurs prédites et les valeurs réelles de manière simple et facile à comprendre",
    badge: "plus elle est faible, mieux c'est.",
    badgeColor: "#22C55E",
    chartLeft: true,
  },
];

export default function ModelesAI() {
  const [activeModel, setActiveModel] = useState("random_forest");
  const [activeComparison, setActiveComparison] = useState("rmse");

  const currentModel = MODELS.find((m) => m.id === activeModel);
  const currentComparison = COMPARISON_TABS.find((t) => t.id === activeComparison);

  const handleActivate = (modelId) => {
    setActiveModel(modelId);
  };

  // Split models: top row (3) + bottom row (2 centered)
  const topRow = MODELS.slice(0, 3);
  const bottomRow = MODELS.slice(3);

  return (
    <div style={styles.page}>
      {/* ── Header ─────────────────────────────────────────────────────── */}
      <div style={styles.header}>
        <h1 style={styles.pageTitle}>Gestion des Modèles AI</h1>
        <p style={styles.pageSubtitle}>
          Suivre et gérer les modèles de prédiction utilisés par l'équipe
        </p>
      </div>

      {/* ── Modèle Actuel ──────────────────────────────────────────────── */}
      <div style={styles.currentModelCard}>
        <div style={styles.currentModelLeft}>
          <span style={styles.currentModelLabel}>Modèle actuel</span>
          <div style={styles.currentModelNameRow}>
            <h2 style={styles.currentModelName}>{currentModel.name}</h2>
            <span style={styles.activeBadge}>✔ Actif</span>
          </div>
          <p style={styles.currentModelDesc}>{currentModel.description}</p>
        </div>

        {/* Stats centered in the card */}
        <div style={styles.currentModelCenter}>
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Accuracy</span>
            <span style={styles.statValue}>{currentModel.precision}</span>
          </div>
          <div style={styles.statDivider} />
          <div style={styles.statBox}>
            <span style={styles.statLabel}>Temps d'inférence</span>
            <span style={styles.statValue}>
              <span style={styles.statArrow}>↑</span> {currentModel.inference}
            </span>
          </div>
        </div>

        <div style={styles.currentModelRight}>
          <span style={styles.chartLabel}>Distribution des Résidus</span>
          <img
            src={currentModel.distImage}
            alt={`Distribution des résidus - ${currentModel.name}`}
            style={styles.distChart}
          />
        </div>
      </div>

      {/* ── Liste des modèles ───────────────────────────────────────────── */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Liste des modèles disponibles</h2>
        <p style={styles.sectionSubtitle}>
          Comparer les performances entre différents modèles pour sélectionner le meilleur choix.
        </p>

        {/* Top row: 3 cards */}
        <div style={styles.modelsGridTop}>
          {topRow.map((model) => (
            <ModelCard
              key={model.id}
              model={model}
              isActive={model.id === activeModel}
              onActivate={handleActivate}
            />
          ))}
        </div>

        {/* Bottom row: 2 cards centered */}
        <div style={styles.modelsGridBottom}>
          {bottomRow.map((model) => (
            <div key={model.id} style={styles.modelsGridBottomItem}>
              <ModelCard
                model={model}
                isActive={model.id === activeModel}
                onActivate={handleActivate}
              />
            </div>
          ))}
        </div>

        {/* Info hint */}
        <div style={styles.hint}>
          <span style={styles.hintIcon}>ℹ</span>
          <span style={styles.hintText}>
            Sélectionnez un modèle et cliquez sur activer pour le mettre en production
          </span>
        </div>
      </div>

      {/* ── Comparaison ────────────────────────────────────────────────── */}
      <div style={styles.section}>
        <h2 style={styles.sectionTitle}>Comparaison entre les modèles disponibles</h2>

        {/* Tabs */}
        <div style={styles.tabsRow}>
          {COMPARISON_TABS.map((tab) => (
            <button
              key={tab.id}
              style={{
                ...styles.tabBtn,
                ...(activeComparison === tab.id ? styles.tabBtnActive : {}),
              }}
              onClick={() => setActiveComparison(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Comparison panel */}
        {currentComparison && (
          <div
            style={{
              ...styles.comparisonPanel,
              flexDirection: currentComparison.chartLeft ? "row" : "row-reverse",
            }}
          >
            <div style={styles.comparisonChart}>
              <img
                src={currentComparison.image}
                alt={currentComparison.title}
                style={styles.compareChartImg}
              />
            </div>
            <div style={styles.comparisonInfo}>
              <h3 style={styles.comparisonTitle}>{currentComparison.title}</h3>
              <p style={styles.comparisonDesc}>{currentComparison.description}</p>
              <span
                style={{
                  ...styles.comparisonBadge,
                  backgroundColor: currentComparison.badgeColor + "20",
                  color: currentComparison.badgeColor,
                  border: `1px solid ${currentComparison.badgeColor}40`,
                }}
              >
                {currentComparison.badge}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* ── Conseil ────────────────────────────────────────────────────── */}
      <div style={styles.conseil}>
        <span style={styles.hintIcon}>ℹ</span>
        <span style={styles.hintText}>
          <strong>Conseil !</strong> Le modèle CatBoost donne souvent les meilleurs résultats
          sur les données éducatives qui contiennent beaucoup de catégories
        </span>
      </div>
    </div>
  );
}

// ─── ModelCard sub-component ──────────────────────────────────────────────────
function ModelCard({ model, isActive, onActivate }) {
  const { IconComponent, iconColor } = model;
  return (
    <div
      style={{
        ...styles.modelCard,
        ...(isActive ? styles.modelCardActive : {}),
      }}
    >
      {/* Card header */}
      <div style={styles.modelCardHeader}>
        <div
          style={{
            ...styles.modelIcon,
            backgroundColor: iconColor + "20",
          }}
        >
          <IconComponent color={iconColor} size={22} />
        </div>
        <div style={styles.modelCardHeaderText}>
          <div style={styles.modelCardNameRow}>
            <span style={styles.modelCardName}>{model.name}</span>
            {isActive && (
              <span style={styles.modelCardBadge}>ACTIF</span>
            )}
          </div>
          <p style={styles.modelCardDesc}>{model.description}</p>
        </div>
      </div>

      {/* Metrics */}
      <div style={styles.modelMetrics}>
        <div style={styles.metricItem}>
          <span style={styles.metricLabel}>Précision</span>
          <span style={styles.metricValue}>{model.precision}</span>
        </div>
        <div style={styles.metricItem}>
          <span style={styles.metricLabel}>Complexité</span>
          <span style={styles.metricValue}>{model.complexity}</span>
        </div>
        <div style={styles.metricItem}>
          <span style={styles.metricLabel}>Vitesse</span>
          <span style={styles.metricValue}>{model.vitesse}</span>
        </div>
      </div>

      {/* Button */}
      {isActive ? (
        <button style={styles.btnActive} disabled>
          ✓ Modèle actif
        </button>
      ) : (
        <button
          style={styles.btnActivate}
          onClick={() => onActivate(model.id)}
        >
          Activer ce modèle
        </button>
      )}
    </div>
  );
}

// ─── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  page: {
    padding: "32px 36px",
    fontFamily: "'Segoe UI', sans-serif",
    backgroundColor: "#F0F4FF",
    minHeight: "100vh",
    color: "#1E293B",
  },

  // Header
  header: { marginBottom: 24 },
  pageTitle: { fontSize: 28, fontWeight: 700, margin: 0, color: "#0F172A" },
  pageSubtitle: { fontSize: 14, color: "#64748B", margin: "4px 0 0" },

  // ── Current model card ──────────────────────────────────────────────
  // Now uses 3 sections: left (name/desc), center (stats), right (chart)
  currentModelCard: {
    background: "#fff",
    borderRadius: 16,
    padding: "24px 28px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 24,
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    marginBottom: 32,
  },
  currentModelLeft: { flex: 1.2 },
  currentModelLabel: { fontSize: 12, color: "#64748B", fontWeight: 500 },
  currentModelNameRow: { display: "flex", alignItems: "center", gap: 12, marginTop: 4 },
  currentModelName: { fontSize: 26, fontWeight: 700, color: "#1563E0", margin: 0 },
  activeBadge: {
    background: "#DCFCE7",
    color: "#16A34A",
    fontSize: 12,
    fontWeight: 600,
    padding: "3px 10px",
    borderRadius: 20,
    border: "1px solid #BBF7D0",
  },
  currentModelDesc: { fontSize: 13, color: "#475569", marginTop: 6 },

  // Center stats — horizontally centered between left text and right chart
  currentModelCenter: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 28,
    flex: 1,
    padding: "0 16px",
  },
  statBox: { display: "flex", flexDirection: "column", alignItems: "center", gap: 2 },
  statLabel: { fontSize: 11, color: "#94A3B8", fontWeight: 500 },
  statValue: { fontSize: 22, fontWeight: 700, color: "#0F172A" },
  statArrow: { color: "#22C55E", marginRight: 4 },
  statDivider: { width: 1, height: 40, background: "#E2E8F0" },

  currentModelRight: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 8,
    minWidth: 260,
  },
  chartLabel: { fontSize: 12, color: "#94A3B8", fontWeight: 500 },
  distChart: {
    width: 260,
    height: 130,
    objectFit: "cover",
    borderRadius: 10,
    border: "1px solid #E2E8F0",
    background: "#F8FAFC",
  },

  // Section
  section: { marginBottom: 36 },
  sectionTitle: { fontSize: 20, fontWeight: 700, margin: "0 0 4px", color: "#0F172A" },
  sectionSubtitle: { fontSize: 13, color: "#64748B", margin: "0 0 20px" },

  // ── Models grid — top row 3, bottom row 2 centered ──────────────────
  modelsGridTop: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 16,
    marginBottom: 16,
  },
  modelsGridBottom: {
    display: "flex",
    justifyContent: "center",
    gap: 16,
    marginBottom: 16,
  },
  modelsGridBottomItem: {
    width: "calc(33.333% - 11px)", // same width as a top-row card
  },

  modelCard: {
    background: "#fff",
    borderRadius: 14,
    padding: "18px 20px",
    border: "2px solid transparent",
    boxShadow: "0 1px 6px rgba(0,0,0,0.06)",
    transition: "all 0.2s ease",
    cursor: "default",
  },
  modelCardActive: {
    border: "2px solid #22C55E",
    background: "#F0FFF4",
  },
  modelCardHeader: { display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 14 },
  modelIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  modelCardHeaderText: { flex: 1 },
  modelCardNameRow: { display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" },
  modelCardName: { fontSize: 15, fontWeight: 700, color: "#0F172A" },
  modelCardBadge: {
    background: "#22C55E",
    color: "#fff",
    fontSize: 10,
    fontWeight: 700,
    padding: "2px 8px",
    borderRadius: 20,
    letterSpacing: "0.5px",
  },
  modelCardDesc: { fontSize: 12, color: "#64748B", margin: "3px 0 0" },
  modelMetrics: {
    display: "flex",
    gap: 12,
    marginBottom: 14,
    paddingTop: 10,
    borderTop: "1px solid #F1F5F9",
  },
  metricItem: { display: "flex", flexDirection: "column", gap: 2 },
  metricLabel: { fontSize: 10, color: "#94A3B8", fontWeight: 500 },
  metricValue: { fontSize: 13, fontWeight: 700, color: "#1E293B" },

  // Buttons
  btnActivate: {
    width: "100%",
    padding: "10px",
    background: "#1563E0",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    transition: "background 0.15s",
  },
  btnActive: {
    width: "100%",
    padding: "10px",
    background: "#22C55E",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    fontSize: 13,
    fontWeight: 600,
    cursor: "not-allowed",
  },

  // Hint
  hint: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "#EFF6FF",
    border: "1px solid #BFDBFE",
    borderRadius: 8,
    padding: "10px 16px",
  },
  hintIcon: { fontSize: 16, color: "#3B82F6" },
  hintText: { fontSize: 13, color: "#1D4ED8" },

  // Comparison tabs
  tabsRow: { display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" },
  tabBtn: {
    padding: "8px 16px",
    borderRadius: 8,
    border: "1.5px solid #CBD5E1",
    background: "#fff",
    color: "#475569",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    transition: "all 0.15s",
  },
  tabBtnActive: {
    background: "#EFF6FF",
    border: "1.5px solid #3B82F6",
    color: "#1D4ED8",
    fontWeight: 600,
  },

  // Comparison panel
  comparisonPanel: {
    display: "flex",
    gap: 24,
    background: "#fff",
    borderRadius: 16,
    padding: "24px",
    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
    alignItems: "center",
    minHeight: 220,
  },
  comparisonChart: { flex: 1.2 },
  compareChartImg: {
    width: "100%",
    height: 200,
    objectFit: "contain",
    borderRadius: 10,
    background: "#F8FAFC",
    border: "1px solid #E2E8F0",
  },
  comparisonInfo: { flex: 1, paddingLeft: 16 },
  comparisonTitle: { fontSize: 17, fontWeight: 700, color: "#0F172A", margin: "0 0 10px" },
  comparisonDesc: { fontSize: 13, color: "#475569", lineHeight: 1.6, marginBottom: 16 },
  comparisonBadge: {
    display: "inline-block",
    padding: "6px 14px",
    borderRadius: 20,
    fontSize: 13,
    fontWeight: 600,
  },

  // Conseil
  conseil: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    background: "#EFF6FF",
    border: "1px solid #BFDBFE",
    borderRadius: 8,
    padding: "12px 16px",
    marginTop: 8,
  },
};