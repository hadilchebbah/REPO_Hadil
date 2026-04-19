import React from "react";
import "./impoeter_data_set.css";

const sampleRows = [
	{ id: 1, name: "Ali Ahmed", t1: "11.3", t2: "14.9", t3: "13.55", filiere: "Mathématiques" },
	{ id: 2, name: "Lina Belkacem", t1: "11.7", t2: "8.8", t3: "12.42", filiere: "Lettres" },
	{ id: 3, name: "Karim Dahmane", t1: "10.6", t2: "9.3", t3: "11.29", filiere: "Mathématiques" },
	{ id: 4, name: "Sara Menani", t1: "11.0", t2: "13.3", t3: "12.01", filiere: "Lettres" },
];

const instructions = [
	"Nom élève",
	"Moyenne trimestre 1",
	"Moyenne trimestre 2",
	"Moyenne trimestre 3",
	"Filière (optionnel)",
];

export default function ImporterDataSet() {
	return (
		<main className="import-page">
			<header className="import-page__header">
				<div>
					<h1>Générer prédictions</h1>
					<p>Importer un fichier CSV ou Excel contenant les données des élèves pour générer des prédictions</p>
				</div>
			</header>

			<section className="import-grid">
				{/* Upload card — cloud icon + dashed border like image 2 */}
				<div className="upload-card">
					<div className="upload-icon">
						{/* Cloud upload icon (image 2 style) */}
						<svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
							<polyline points="16 16 12 12 8 16" />
							<line x1="12" y1="12" x2="12" y2="21" />
							<path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
						</svg>
					</div>

					<p className="upload-text">Déposez votre fichier ici ou</p>
					<button className="upload-button" type="button">
						{/* Small upload icon inside button */}
						<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
							<polyline points="16 16 12 12 8 16" />
							<line x1="12" y1="12" x2="12" y2="21" />
							<path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
						</svg>
						Choisir un fichier
					</button>
					<p className="upload-hint">Format accepté : CSV (.csv) ou Excel (.xlsx)</p>
				</div>

				<aside className="instructions-card">
					<h2>Instructions et format du fichier</h2>
					<p>Le fichier doit contenir :</p>
					<ul>
						{instructions.map((instruction) => (
							<li key={instruction}>{instruction}</li>
						))}
					</ul>
					<button className="template-link" type="button">
						<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
							<path d="M12 3v12" />
							<polyline points="8 11 12 15 16 11" />
							<path d="M20 21H4" />
						</svg>
						Télécharger modèle CSV/Excel
					</button>
				</aside>
			</section>

			<section className="dataset-card">
				<div className="dataset-card__title">
					<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<rect x="3" y="3" width="18" height="18" rx="2" />
						<path d="M8 3v18" />
						<path d="M3 8h18" />
					</svg>
					<span>dataset_notes.csv</span>
				</div>

				<div className="dataset-table">
					<div className="dataset-row dataset-row--head">
						<span>Nom élève</span>
						<span>Moyenne trimestre 1</span>
						<span>Moyenne trimestre 2</span>
						<span>Moyenne trimestre 3</span>
						<span>Filière(machi sure lazem ykoun)</span>
					</div>
					{sampleRows.map((row) => (
						<div className="dataset-row" key={row.id}>
							<span>{row.name}</span>
							<span>{row.t1}</span>
							<span>{row.t2}</span>
							<span>{row.t3}</span>
							<span>{row.filiere}</span>
						</div>
					))}
				</div>
			</section>

			{/* Feedback rows — larger icons like image 2 */}
			<section className="import-feedback">
				<div className="feedback-row">
					<span className="feedback-icon feedback-icon--success">✓</span>
					<span>120 élèves détectés</span>
				</div>
				<div className="feedback-row">
					<span className="feedback-icon feedback-icon--error">✕</span>
					<span>La colonne "Filière" est optionnelle mais doit contenir au moins une valeur</span>
				</div>
			</section>

			<section className="import-actions">
				<label className="prediction-toggle">
					<span>Générer les prédictions après import</span>
					<input type="checkbox" defaultChecked />
					<span className="toggle-track" aria-hidden="true"><span className="toggle-thumb" /></span>
				</label>

				<div className="action-buttons">
					<button type="button" className="btn-secondary">Annuler</button>
					<button type="button" className="btn-secondary">Valider et importer</button>
					{/* Primary button with icon + label matching image 2 */}
					<button type="button" className="btn-primary">
						<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
							<polyline points="16 16 12 12 8 16" />
							<line x1="12" y1="12" x2="12" y2="21" />
							<path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
						</svg>
						Importer • Générer prédictions
					</button>
				</div>
			</section>
		</main>
	);
}