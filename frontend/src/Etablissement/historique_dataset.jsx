import React, { useEffect, useMemo, useRef, useState } from "react";
import "./historique_p2.css";
import { getPredictionsDataset } from "../services/etablissement.service";

const ROWS_PER_PAGE = 10;

export default function HistoriqueDataset({ onBack, onViewStudentDetails, selectedDataset }) {
	const [filters, setFilters] = useState({
		name: "",
		prediction: "",
	});
	const [currentPage, setCurrentPage] = useState(1);
	const [rows, setRows] = useState([]);
	const [summaryDataset, setSummaryDataset] = useState(null);
	const [totalRows, setTotalRows] = useState(0);
	const [totalPages, setTotalPages] = useState(1);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const tableRef = useRef(null);
	const safePage = Math.min(currentPage, totalPages || 1);
	const startIndex = (safePage - 1) * ROWS_PER_PAGE;
	const visibleRows = rows;

	useEffect(() => {
		const datasetId = selectedDataset?.dataset_id || selectedDataset?.id_dataset || selectedDataset?.id;
		if (!datasetId) return;

		const run = async () => {
			setLoading(true);
			setError("");
			try {
				const response = await getPredictionsDataset(datasetId, {
					full_name: filters.name,
					moyenne_min: filters.prediction,
					page: safePage,
					limit: ROWS_PER_PAGE,
				});

				const payload = response?.data?.data || {};
				setRows(payload.predictions || []);
				setSummaryDataset(payload.dataset || null);
				setTotalRows(payload.total || 0);
				setTotalPages(payload.total_pages || 1);
			} catch (err) {
				setError(err.message || "Impossible de charger les résultats du dataset.");
				setRows([]);
				setTotalRows(0);
				setTotalPages(1);
			} finally {
				setLoading(false);
			}
		};

		run();
	}, [selectedDataset?.dataset_id, filters.name, filters.prediction, safePage]);

	useEffect(() => {
		setCurrentPage(1);
	}, [filters.name, filters.prediction]);

	useEffect(() => {
		if (currentPage > totalPages) setCurrentPage(totalPages || 1);
	}, [currentPage, totalPages]);

	useEffect(() => {
		tableRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
	}, [safePage]);

	const handleFilterChange = (event) => {
		const { name, value } = event.target;
		setFilters((currentFilters) => ({
			...currentFilters,
			[name]: value,
		}));
	};

	const handleResetFilters = () => {
		setFilters({ name: "", prediction: "" });
		setCurrentPage(1);
	};

	const goToPage = (page) => {
		setCurrentPage(Math.min(Math.max(page, 1), totalPages));
	};

	const datasetSummary = useMemo(() => {
		const fileName = summaryDataset?.nom_fichier || selectedDataset?.fileName || "—";
		const format = summaryDataset?.format_fichier || selectedDataset?.format || "—";
		const importedAt = summaryDataset?.date_importation
			? new Date(summaryDataset.date_importation).toLocaleDateString('fr-FR')
			: (selectedDataset?.importedAt || "—");
		const studentCount = summaryDataset?.nombre_eleves ?? selectedDataset?.students ?? totalRows;

		return [
			{
				id: 1,
				label: "Nom de fichier",
				value: fileName,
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
				value: format,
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
				value: importedAt,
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
				value: String(studentCount),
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
	}, [selectedDataset, summaryDataset, totalRows]);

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
						<button className="reset-button" type="button" onClick={handleResetFilters}>
							<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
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
								<input type="text" name="name" value={filters.name} onChange={handleFilterChange} placeholder="Rechercher un élève..." />
							</div>
						</label>

						<label className="dataset-filter-field">
							<span className="dataset-filter-field__label">Moyenne prédite</span>
							<input type="text" name="prediction" value={filters.prediction} onChange={handleFilterChange} placeholder="Ex: 12.0" />
						</label>
					</div>
				</section>

				<section className="dataset-table-card" ref={tableRef}>
					{loading && <p style={{ padding: '14px 12px' }}>Chargement des résultats...</p>}
					{error && <p style={{ color: '#dc2626', padding: '14px 12px' }}>{error}</p>}
					<div className="dataset-table-head">
						<span>Nom complet</span>
						<span>Moyenne T1</span>
						<span>Moyenne T2</span>
						<span>Moyenne T3</span>
						<span>résultat de prédiction</span>
						<span>Action</span>
					</div>

					<div className="dataset-table-body">
						{!loading && visibleRows.length === 0 && (
							<div className="dataset-table-row">
								<span className="dataset-name">Aucun résultat trouvé</span>
							</div>
						)}
						{visibleRows.map((row, index) => (
							<div className="dataset-table-row" key={`${row.prediction_etab_id || row.full_name}-${index}`}>
								<span className="dataset-name">{row.full_name}</span>
								<span>{row.moyenne_t1}</span>
								<span>{row.moyenne_t2}</span>
								<span>{row.moyenne_t3}</span>
								<span>{row.moyenne_finale_predite}</span>
								<div className="dataset-actions">
									<button
										type="button"
										className="link-action link-action--small"
																				onClick={() => onViewStudentDetails?.({
																					...row,
																					name: row.full_name,
																					t1: row.moyenne_t1,
																					t2: row.moyenne_t2,
																					t3: row.moyenne_t3,
																					prediction: row.moyenne_finale_predite,
																				})}
									>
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
						<span>
							Affichage de {totalRows === 0 ? 0 : startIndex + 1} à {Math.min(startIndex + ROWS_PER_PAGE, totalRows)} sur {totalRows} élèves
						</span>
						<div className="pagination">
							<button type="button" className="page-nav" disabled={safePage === 1} onClick={() => goToPage(safePage - 1)}>← Précédent</button>
							{Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
								<button
									type="button"
									key={page}
									className={`page-number ${safePage === page ? "page-number--active" : ""}`}
									onClick={() => goToPage(page)}
								>
									{page}
								</button>
							))}
							<button type="button" className="page-nav" disabled={safePage === totalPages} onClick={() => goToPage(safePage + 1)}>Suivant →</button>
						</div>
					</div>
				</section>
			</section>
		</main>
	);
}
