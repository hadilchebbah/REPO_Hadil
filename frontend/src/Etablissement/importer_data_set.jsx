import React, { useState, useRef } from "react";
import "./impoeter_data_set.css";
import { importerDataset } from "../services/etablissement.service";

const instructions = [
  "Nom élève",
  "Moyenne trimestre 1",
  "Moyenne trimestre 2",
  "Moyenne trimestre 3",
];

export default function ImporterDataSet({ onGenerate }) {
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [generateAfterImport, setGenerateAfterImport] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      setError("");
      setSuccess("");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) {
      setFile(dropped);
      setError("");
      setSuccess("");
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => setDragOver(false);

  const handleGenerate = async () => {
    if (!file) {
      setError("Veuillez choisir un fichier CSV ou Excel.");
      return;
    }

    setError("");
    setSuccess("");
    setIsSubmitting(true);

    try {
      const response = await importerDataset(file);
      const result = response?.data || {};
      const generatedCount = result.predictions_reussies ?? 0;

      if (generatedCount === 0) {
        setError("Aucune prédiction générée. Vérifiez les données du fichier et le serveur IA.");
        return;
      }

      setSuccess(`Import terminé: ${generatedCount} prédictions générées.`);

      if (onGenerate) {
        onGenerate(result);
      }
    } catch (err) {
      setError(err.message || "Échec de l'import du fichier.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="import-page">
      <header className="import-page__header">
        <div>
          <h1>Générer prédictions</h1>
          <p>
            Importer un fichier CSV ou Excel contenant les données des élevés
            pour générer des prédictions
          </p>
        </div>
      </header>

      <section className="import-grid">
        {/* Upload card */}
        <div
          className={`upload-card${dragOver ? " upload-card--drag" : ""}${file ? " upload-card--has-file" : ""}`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          <div className="upload-icon">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
              <path d="M12 12v9" />
              <path d="m16 16-4-4-4 4" />
            </svg>
          </div>

          {file ? (
            <p className="upload-filename">📄 {file.name}</p>
          ) : (
            <p className="upload-text">Déposez votre fichier ici ou</p>
          )}

          <button
            className="upload-button"
            type="button"
            onClick={() => fileInputRef.current.click()}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
              <path d="M12 12v9" />
              <path d="m16 16-4-4-4 4" />
            </svg>
            {file ? "Changer le fichier" : "Choisir un fichier"}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />

          <p className="upload-hint">Format accepté : CSV (.csv) ou Excel (.xlsx)</p>
        </div>

        {/* Instructions card */}
        <aside className="instructions-card">
          <h2>Instructions et format du fichier</h2>
          <p>Le fichier doit contenir :</p>
          <ul>
            {instructions.map((inst) => (
              <li key={inst}>{inst}</li>
            ))}
          </ul>
          <button className="template-link" type="button">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12" />
              <polyline points="8 11 12 15 16 11" />
              <path d="M20 21H4" />
            </svg>
            Télécharger modèle CSV/Excel
          </button>
        </aside>
      </section>

      {/* Bottom actions */}
      <section className="import-actions">
        <label className="prediction-toggle">
          <span>Générer les prédictions après import</span>
          <input
            type="checkbox"
            checked={generateAfterImport}
            onChange={(e) => setGenerateAfterImport(e.target.checked)}
          />
          <span className="toggle-track" aria-hidden="true">
            <span className="toggle-thumb" />
          </span>
        </label>

        <div className="action-buttons">
          <button
            type="button"
            className="btn-cancel"
            onClick={() => {
              setFile(null);
              setError("");
              setSuccess("");
            }}
            disabled={isSubmitting}
          >
            Annuler
          </button>
          <button
            type="button"
            className="btn-generate"
            onClick={handleGenerate}
            disabled={isSubmitting}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5"
              strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            {isSubmitting ? "Génération..." : "Générer prédictions"}
          </button>
        </div>
      </section>

      {error && (
        <p style={{ color: "#dc2626", marginTop: 10, fontWeight: 500 }}>
          {error}
        </p>
      )}

      {success && (
        <p style={{ color: "#15803d", marginTop: 10, fontWeight: 500 }}>
          {success}
        </p>
      )}
    </main>
  );
}