import React, { useState, useRef } from "react";
import "./impoeter_data_set.css";
import { importerDataset } from "../services/etablissement.service";
import { useLanguage } from '../i18n/LanguageContext'

// instructions will be derived from the selected language inside the component

export default function ImporterDataSet({ onGenerate }) {
  const [file, setFile] = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const fileInputRef = useRef(null);
  const { language } = useLanguage()

  const instructions = language === 'en'
    ? ["Student name", "Term average 1", "Term average 2", "Term average 3"]
    : ["Nom élève", "Moyenne trimestre 1", "Moyenne trimestre 2", "Moyenne trimestre 3"]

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

  const handleDownloadTemplate = () => {
    const headers = language === 'en'
      ? ['Student name', 'Term average 1', 'Term average 2', 'Term average 3']
      : ['Nom élève', 'Moyenne trimestre 1', 'Moyenne trimestre 2', 'Moyenne trimestre 3'];
    const csvContent = `${headers.join(',')}\n`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = language === 'en' ? 'predictions-template.csv' : 'modele-predictions.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleGenerate = async () => {
    if (!file) {
      setError(language === 'en' ? 'Please choose a CSV or Excel file.' : 'Veuillez choisir un fichier CSV ou Excel.');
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
        setError(language === 'en'
          ? 'No predictions generated. Check the file data and the AI server.'
          : 'Aucune prédiction générée. Vérifiez les données du fichier et le serveur IA.');
        return;
      }

      setSuccess(language === 'en'
        ? `Import completed: ${generatedCount} predictions generated.`
        : `Import terminé: ${generatedCount} prédictions générées.`);

      if (onGenerate) {
        onGenerate(result);
      }
    } catch (err) {
      setError(err.message || (language === 'en' ? "Failed to import file." : "Échec de l'import du fichier."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="import-page">
      <header className="import-page__header">
        <div>
          <h1>{language === 'en' ? 'Generate Predictions' : 'Générer prédictions'}</h1>
          <p>
            {language === 'en'
              ? 'Upload a CSV or Excel file containing student data to generate predictions'
              : 'Importer un fichier CSV ou Excel contenant les données des élevés pour générer des prédictions'}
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
            <p className="upload-text">{language === 'en' ? 'Drop your file here or' : 'Déposez votre fichier ici ou'}</p>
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
            {file ? (language === 'en' ? 'Change file' : 'Changer le fichier') : (language === 'en' ? 'Choose a file' : 'Choisir un fichier')}
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept=".csv,.xlsx,.xls"
            style={{ display: "none" }}
            onChange={handleFileChange}
          />

          <p className="upload-hint">{language === 'en' ? 'Accepted format: CSV (.csv) or Excel (.xlsx)' : 'Format accepté : CSV (.csv) ou Excel (.xlsx)'}</p>
        </div>

        {/* Instructions card */}
        <aside className="instructions-card">
          <h2>{language === 'en' ? 'Instructions and file format' : 'Instructions et format du fichier'}</h2>
          <p>{language === 'en' ? 'The file must contain:' : 'Le fichier doit contenir :'}</p>
          <ul>
            {instructions.map((inst) => (
              <li key={inst}>{inst}</li>
            ))}
          </ul>
          <button className="template-link" type="button" onClick={handleDownloadTemplate}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12" />
              <polyline points="8 11 12 15 16 11" />
              <path d="M20 21H4" />
            </svg>
            {language === 'en' ? 'Download CSV/Excel template' : 'Télécharger modèle CSV/Excel'}
          </button>
        </aside>
      </section>

      {/* Bottom actions */}
      <section className="import-actions">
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
            {language === 'en' ? 'Cancel' : 'Annuler'}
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
            {isSubmitting ? (language === 'en' ? 'Generating...' : 'Génération...') : (language === 'en' ? 'Generate predictions' : 'Générer prédictions')}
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