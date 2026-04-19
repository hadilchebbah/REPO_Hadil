import React from "react";
import "./historique_P1.css";

const historyRows = [
	{
		id: 1,
		fileName: "notes_trimestre_1_2024.csv",
		format: "CSV",
		formatClass: "badge--csv",
		importedAt: "12 juillet 2024",
		students: 206,
		status: "Complété",
		statusClass: "status--success",
	},
	{
		id: 2,
		fileName: "donnees_eleves_janvier.xlsx",
		format: "Excel",
		formatClass: "badge--excel",
		importedAt: "08 janvier 2024",
		students: 189,
		status: "Erreur",
		statusClass: "status--error",
	},
	{
		id: 3,
		fileName: "saisie_notes_mars.csv",
		format: "CSV",
		formatClass: "badge--csv",
		importedAt: "21 mars 2024",
		students: 312,
		status: "En cours",
		statusClass: "status--pending",
	},
	{
		id: 4,
		fileName: "resultats_terminales.xlsx",
		format: "Excel",
		formatClass: "badge--excel",
		importedAt: "03 avril 2024",
		students: 145,
		status: "Complété",
		statusClass: "status--success",
	},
	{
		id: 5,
		fileName: "predictions_2024.csv",
		format: "CSV",
		formatClass: "badge--csv",
		importedAt: "17 mai 2024",
		students: 278,
		status: "Erreur",
		statusClass: "status--error",
	},
];

const filterFields = [
	{ label: "Nom de fichier",     placeholder: "Rechercher un fichier...", icon: "file"     },
	{ label: "Format de fichier",  placeholder: "Rechercher un fichier...", icon: "file"     },
	{ label: "Date d'importation", placeholder: "Rechercher un fichier...", icon: "calendar" },
];

const IconFile = () => (
	<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
		<path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z" />
		<polyline points="14 2 14 8 20 8" />
		<path d="M8 13h8" /><path d="M8 17h8" />
	</svg>
);

const IconCalendar = () => (
	<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
		<rect x="3" y="4" width="18" height="17" rx="3" />
		<path d="M8 2v4" /><path d="M16 2v4" /><path d="M3 9h18" />
	</svg>
);

const IconFileSmall = () => (
	<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z" />
		<polyline points="14 2 14 8 20 8" />
	</svg>
);

export default function HistoriqueP1({ onViewDetails }) {
	return (
		<main className="historique-page">
			<section className="historique-content">
				<div className="historique-heading">
					<h1>Historique des prédictions</h1>
					<p>Consultez l'historique complet de vos datasets importés et vos prédictions</p>
				</div>

				{/* ── Filters ── */}
				<section className="filters-card">
					<div className="filters-card__header">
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
					<div className="filters-grid">
						{filterFields.map((field) => (
							<label className="filter-field" key={field.label}>
								<span className="filter-field__label">
									{field.icon === "calendar" ? <IconCalendar /> : <IconFile />}
									{field.label}
								</span>
								<input type="text" placeholder={field.placeholder} />
							</label>
						))}
					</div>
				</section>

				{/* ── Table ── */}
				<section className="table-card">
					<div className="table-wrapper">
						<table className="data-table">
							<thead>
								<tr>
									<th>Nom de fichier</th>
									<th>Format de fichier</th>
									<th>Date importation</th>
									<th>Nombre élèves</th>
									<th>Status</th>
									<th>Action</th>
								</tr>
							</thead>
							<tbody>
								{historyRows.map((row) => (
									<tr key={row.id}>
										{/* Nom de fichier */}
										<td>
											<div className="file-cell">
												<span className="file-icon"><IconFileSmall /></span>
												<span className="file-name">{row.fileName}</span>
											</div>
										</td>

										{/* Format */}
										<td>
											<span className={`format-badge ${row.formatClass}`}>{row.format}</span>
										</td>

										{/* Date */}
										<td className="date-cell">{row.importedAt}</td>

										{/* Élèves */}
										<td className="students-cell">{row.students}</td>

										{/* Status */}
										<td>
											<span className={`status-badge ${row.statusClass}`}>
												{row.status === "Complété" && (
													<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
														<path d="M20 6L9 17l-5-5" />
													</svg>
												)}
												{row.status === "Erreur" && (
													<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
														<circle cx="12" cy="12" r="10" /><path d="M15 9l-6 6" /><path d="M9 9l6 6" />
													</svg>
												)}
												{row.status === "En cours" && (
													<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
														<circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" />
													</svg>
												)}
												{row.status}
											</span>
										</td>

										{/* Action */}
										<td>
											<div className="action-cell">
												<button type="button" className="link-action" onClick={onViewDetails}>
													<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
														<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
														<circle cx="12" cy="12" r="3" />
													</svg>
													Voir détails
												</button>
												<button type="button" className="icon-danger" aria-label="Supprimer">
													<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
														<path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" />
														<path d="M10 11v6" /><path d="M14 11v6" />
													</svg>
												</button>
											</div>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					<div className="table-footer">
						<span>Affichage de 1 à 5 sur 12 datasets</span>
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