import React from "react";
import "./historique_p2.css";

const datasetSummary = [
	{
		id: 1,
		label: "Nom de fichier",
		value: "notes_T1_2024.csv",
		tone: "blue",
		icon: (
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
				<path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z" />
				<polyline points="14 2 14 8 20 8" />
			</svg>
		),
	},
	{
		id: 2,
		label: "Format",
		value: "CSV",
		tone: "orange",
		icon: (
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
				<path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z" />
				<polyline points="14 2 14 8 20 8" />
			</svg>
		),
	},
	{
		id: 3,
		label: "Date d'importation",
		value: "18/4/2020",
		tone: "green",
		icon: (
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
				<rect x="3" y="4" width="18" height="17" rx="3" />
				<path d="M8 2v4" />
				<path d="M16 2v4" />
				<path d="M3 9h18" />
			</svg>
		),
	},
	{
		id: 4,
		label: "Nombre d'élèves",
		value: "202",
		tone: "indigo",
		icon: (
			<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
				<path d="M17 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
				<circle cx="10" cy="7" r="4" />
				<path d="M22 21v-2a3 3 0 0 0-2-2.83" />
				<path d="M16 3.13a4 4 0 0 1 0 7.75" />
			</svg>
		),
	},
];

const datasetRows = [
	{ id: 1, name: "Ahmed Benali", t1: "12", t2: "15.2", t3: "15.2", prediction: "15.2" },
	{ id: 2, name: "Fatima Zahra", t1: "15.5", t2: "15.5", t3: "15.5", prediction: "15.5" },
	{ id: 3, name: "Mohamed Alami", t1: "15.5", t2: "15.5", t3: "15.5", prediction: "15.5" },
	{ id: 4, name: "Amina Rachid", t1: "", t2: "", t3: "", prediction: "" },
	{ id: 5, name: "Youssef Mansouri", t1: "", t2: "", t3: "", prediction: "" },
];

const buildFallbackRow = (id) => {
	const t1 = (10.4 + ((id * 17) % 37) / 10).toFixed(1);
	const t2 = (11.1 + ((id * 13) % 42) / 10).toFixed(1);
	const t3 = (10.8 + ((id * 19) % 39) / 10).toFixed(1);
	const prediction = ((parseFloat(t1) + parseFloat(t2) + parseFloat(t3)) / 3).toFixed(1);

	return { t1, t2, t3, prediction };
};

const completedDatasetRows = datasetRows.map((row, index) => {
	if (row.t1 && row.t2 && row.t3 && row.prediction) {
		return row;
	}

	const previous = index > 0 ? datasetRows[index - 1] : null;
	const previousComplete = previous && previous.t1 && previous.t2 && previous.t3 && previous.prediction;
	const fallback = previousComplete ? previous : buildFallbackRow(row.id);

	return {
		...row,
		t1: row.t1 || fallback.t1,
		t2: row.t2 || fallback.t2,
		t3: row.t3 || fallback.t3,
		prediction: row.prediction || fallback.prediction,
	};
});

export default function HistoriqueDataset({ onBack, onViewStudentDetails }) {
	const visibleRows = completedDatasetRows;

	return (
		<main className="dataset-page">
			<section className="dataset-content">
				<div className="dataset-heading">
					<button type="button" className="back-button" aria-label="Retour" onClick={onBack}>
						<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
							<polyline points="15 18 9 12 15 6" />
						</svg>
					</button>
					<div>
						<h1>Information du dataset</h1>
						<p>Analyse complète des prédictions</p>
					</div>
				</div>

				<section className="summary-card">
					{datasetSummary.map((item) => (
						<div className={`summary-item summary-item--${item.tone}`} key={item.id}>
							<div className="summary-item__label">
								<span className="summary-item__icon">{item.icon}</span>
								<span>{item.label}</span>
							</div>
							<div className="summary-item__value">{item.value}</div>
						</div>
					))}
				</section>

				<section className="dataset-filters-card">
					<div className="dataset-filters-card__header">
						<div>
							<h2>Filtres de recherche</h2>
							<span>Affinez votre recherche</span>
						</div>
						<button className="reset-button" type="button">
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
								<polyline points="23 4 23 10 17 10" />
								<path d="M20.49 15A9 9 0 1 1 23 10" />
							</svg>
							Réinitialiser
						</button>
					</div>

					<div className="dataset-filters-grid">
						<label className="dataset-filter-field">
							<span className="dataset-filter-field__label">Nom complet</span>
							<div className="dataset-filter-field__input-wrap">
								<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
									<circle cx="11" cy="11" r="8" />
									<path d="m21 21-4.35-4.35" />
								</svg>
								<input type="text" placeholder="Rechercher un élève..." />
							</div>
						</label>

						<label className="dataset-filter-field">
							<span className="dataset-filter-field__label">Moyenne prédite</span>
							<input type="text" placeholder="Ex: 12.0" />
						</label>
					</div>
				</section>

				<section className="dataset-table-card">
					<div className="dataset-table-head">
						<span>Nom complet</span>
						<span>Moyenne T1</span>
						<span>Moyenne T2</span>
						<span>Moyenne T3</span>
						<span>résultat de prédiction</span>
						<span>Action</span>
					</div>

					<div className="dataset-table-body">
						{visibleRows.map((row) => (
							<div className="dataset-table-row" key={row.id}>
								<span className="dataset-name">{row.name}</span>
								<span>{row.t1}</span>
								<span>{row.t2}</span>
								<span>{row.t3}</span>
								<span>{row.prediction}</span>
								<div className="dataset-actions">
									<button type="button" className="link-action link-action--small" onClick={onViewStudentDetails}>
										<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
											<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
											<circle cx="12" cy="12" r="3" />
										</svg>
										Voir détails
									</button>
								</div>
							</div>
						))}
					</div>

					<div className="dataset-table-footer">
						<span>Affichage de 1 à 5 sur 100 élèves</span>
						<div className="pagination">
							<button type="button" className="page-nav page-nav--disabled">← Précédent</button>
							<button type="button" className="page-number page-number--active">1</button>
							<button type="button" className="page-number">2</button>
							<button type="button" className="page-number">3</button>
							<button type="button" className="page-nav">Suivant →</button>
						</div>
					</div>
				</section>
			</section>
		</main>
	);
}
