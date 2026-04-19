import React, { useState } from "react";
import "./profil.css";

const recentActivity = [
  {
    id: 1,
    fileName: "import_notes.csv",
    date: "15 avril 2024",
    students: 87,
    status: "Valide",
  },
  {
    id: 2,
    fileName: "fichier_notes.csv",
    date: "6 avril 2024",
    students: 125,
    status: "Invalide",
  },
];

const etablissementDetails = [
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="9" x2="15" y2="9"/><line x1="9" y1="13" x2="15" y2="13"/></svg>
    ),
    label: "Nom d'établissement",
    value: "Ibn Khaldoun",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
    ),
    label: "Type",
    value: "Lycée",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
    ),
    label: "Adresse",
    value: "Bab ezzouar",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
    ),
    label: "Wilaya",
    value: "Alger",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.7 13.5 19.79 19.79 0 0 1 1.61 4.93 2 2 0 0 1 3.58 2.72h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.28 17.28 2 2 0 0 1 22 16.92z"/></svg>
    ),
    label: "Telephone",
    value: "022222222",
  },
  {
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
    ),
    label: "Date de création de compte",
    value: "18/03/2026",
  },
];

export default function Profil({ onGeneratePredictions, onViewHistory }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="profil-page">
      <h1 className="profil-title">Profil</h1>

      {/* Header card */}
      <div className="profil-header-card">
        <div className="profil-header-info">
          <h2 className="etablissement-name">LYCEE IBN KHALDOUN</h2>
          <p className="etablissement-email">etablissement@example.com</p>
        </div>
        <button className="btn-import" onClick={onGeneratePredictions}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          Générer prédictions
        </button>
      </div>

      {/* Two-column section */}
      <div className="profil-grid">
        {/* Détails établissement */}
        <div className="profil-card">
          <h3 className="card-title">Détails d'établissement</h3>
          <div className="details-list">
            {etablissementDetails.map((item, i) => (
              <div className="detail-row" key={i}>
                <div className="detail-label">
                  <span className="detail-icon">{item.icon}</span>
                  {item.label}
                </div>
                <span className="detail-value">{item.value}</span>
              </div>
            ))}
          </div>
          <div className="card-actions">
            <button className="btn-modifier">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
              Modifier
            </button>
            <button className="btn-password">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              Changer mot de passe
            </button>
          </div>
        </div>

        {/* Activité récente */}
        <div className="profil-card">
          <h3 className="card-title">Activité récente (dataset récent)</h3>
          <div className="activity-table">
            <div className="table-header">
              <span>Nom de fichier</span>
              <span>Date d'importation</span>
              <span className="col-center">Nombre d'élèves</span>
              <span className="col-center">Statut</span>
            </div>
            <div className="table-body">
              {recentActivity.map((row) => (
                <div className="table-row" key={row.id}>
                  <span className="file-name">{row.fileName}</span>
                  <span className="file-date">{row.date}</span>
                  <span className={`student-count col-center ${row.status === "Valide" ? "count-green" : "count-orange"}`}>
                    {row.students}
                  </span>
                  <span className="col-center">
                    <span className={`status-badge ${row.status === "Valide" ? "badge-valid" : "badge-invalid"}`}>
                      {row.status === "Valide" ? "✓" : "⚠"} {row.status}
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="activity-footer">
            <button className="btn-history" onClick={onViewHistory}>
              Voir l'historique complet
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}