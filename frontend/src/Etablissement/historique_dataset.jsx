import React, { useEffect, useMemo, useRef, useState } from "react";
import "./historique_p2.css";
import { useLanguage } from "../i18n/LanguageContext";
import { getPredictionsDataset } from "../services/etablissement.service";

const ROWS_PER_PAGE = 10;

export default function HistoriqueDataset({ onBack, onViewStudentDetails, selectedDataset }) {
	const { language } = useLanguage();
	const tr = (en, fr) => (language === 'en' ? en : fr)
	const [filters, setFilters] = useState({
		name: "",
		prediction: "",
		status: "",
	});
	const [currentPage, setCurrentPage] = useState(1);
	const [rows, setRows] = useState([]);
	const [summaryDataset, setSummaryDataset] = useState(null);
	const [totalRows, setTotalRows] = useState(0);
	const [totalPages, setTotalPages] = useState(1);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [isMobileView, setIsMobileView] = useState(() =>
		typeof window !== "undefined" ? window.innerWidth <= 640 : false
	);
	const tableRef = useRef(null);
	const safePage = Math.min(currentPage, totalPages || 1);
	const startIndex = (safePage - 1) * ROWS_PER_PAGE;

	const formatStatus = (value) => {
		const status = String(value || "").trim();
		if (!status) return tr("In progress", "En cours");
		const lower = status.toLowerCase();
		if (lower.includes("admis") || lower.includes("admi")) return tr("Admitted", "Admis");
		if (lower.includes("ajourn") || lower.includes("echec") || lower.includes("échou")) return tr("Failed", "Ajourné");
		if (lower.includes("cours") || lower.includes("attente")) return tr("In progress", "En cours");
		if (lower.includes("erreur")) return tr("Error", "Erreur");
		return status;
	};

	const statusClass = (status) => {
		if (status === tr("Admitted", "Admis")) return "status--success";
		if (status === tr("Failed", "Ajourné") || status === tr("Error", "Erreur")) return "status--error";
		return "status--pending";
	};

	const renderStatusIcon = (status) => {
		if (status === tr("Admitted", "Admis")) {
			return (
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
					<path d="M20 6L9 17l-5-5" />
				</svg>
			);
		}

		if (status === tr("Failed", "Ajourné") || status === tr("Error", "Erreur")) {
			return (
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
					<circle cx="12" cy="12" r="10" />
					<path d="M15 9l-6 6" />
					<path d="M9 9l6 6" />
				</svg>
			);
		}

		return (
			<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
				<circle cx="12" cy="12" r="10" />
				<path d="M12 6v6l4 2" />
			</svg>
		);
	};

	const visibleRows = useMemo(() => {
		if (!filters.status) return rows;
		return rows.filter((row) => formatStatus(row.statut) === filters.status);
	}, [rows, filters.status]);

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
					statut: filters.status,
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
	}, [selectedDataset?.dataset_id, filters.name, filters.prediction, filters.status, safePage]);

	useEffect(() => {
		setCurrentPage(1);
	}, [filters.name, filters.prediction, filters.status]);

	useEffect(() => {
		if (currentPage > totalPages) setCurrentPage(totalPages || 1);
	}, [currentPage, totalPages]);

	useEffect(() => {
		tableRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
	}, [safePage]);

	useEffect(() => {
		const onResize = () => setIsMobileView(window.innerWidth <= 640);
		onResize();
		window.addEventListener("resize", onResize);
		return () => window.removeEventListener("resize", onResize);
	}, []);

	const handleFilterChange = (event) => {
		const { name, value } = event.target;
		setFilters((currentFilters) => ({
			...currentFilters,
			[name]: value,
		}));
	};

	const handleResetFilters = () => {
		setFilters({ name: "", prediction: "", status: "" });
		setCurrentPage(1);
	};

	const goToPage = (page) => {
		setCurrentPage(Math.min(Math.max(page, 1), totalPages));
	};

	const datasetSummary = useMemo(() => {
		const fileName = summaryDataset?.nom_fichier || selectedDataset?.fileName || "—";
		const format = summaryDataset?.format_fichier || selectedDataset?.format || "—";
		const importedAt = summaryDataset?.date_importation
			? new Date(summaryDataset.date_importation).toLocaleDateString(language === 'en' ? 'en-GB' : 'fr-FR')
			: (selectedDataset?.importedAt || "—");
		const studentCount = summaryDataset?.nombre_eleves ?? selectedDataset?.students ?? totalRows;

		return [
			{
				id: 1,
				label: tr("File name", "Nom de fichier"),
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
				label: tr("Import date", "Date d'importation"),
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
				label: tr("Number of students", "Nombre d'élèves"),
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
							<h1>{tr('Dataset information', 'Information du dataset')}</h1>
							<p>{tr('Complete prediction analysis', 'Analyse complète des prédictions')}</p>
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
							<h2>{tr('Search filters', 'Filtres de recherche')}</h2>
							<span>{tr('Refine your search', 'Affinez votre recherche')}</span>
						</div>
						<button className="reset-button" type="button" onClick={handleResetFilters}>
							<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
								<polyline points="23 4 23 10 17 10" />
								<path d="M20.49 15A9 9 0 1 1 23 10" />
							</svg>
							{tr('Reset', 'Réinitialiser')}
						</button>
					</div>

					<div className="dataset-filters-grid">
						<label className="dataset-filter-field">
							<span className="dataset-filter-field__label">{tr('Full name', 'Nom complet')}</span>
							<div className="dataset-filter-field__input-wrap">
								<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
									<circle cx="11" cy="11" r="8" />
									<path d="m21 21-4.35-4.35" />
								</svg>
								<input type="text" name="name" value={filters.name} onChange={handleFilterChange} placeholder={tr('Search for a student...', 'Rechercher un élève...')} />
							</div>
						</label>

						<label className="dataset-filter-field">
							<span className="dataset-filter-field__label">{tr('Predicted average', 'Moyenne prédite')}</span>
							<input type="text" name="prediction" value={filters.prediction} onChange={handleFilterChange} placeholder={tr('Ex: 12.0', 'Ex: 12.0')} />
						</label>

						<label className="dataset-filter-field">
							<span className="dataset-filter-field__label">{tr('Status', 'Status')}</span>
							<select name="status" value={filters.status} onChange={handleFilterChange}>
								<option value="">{tr('All', 'Tous')}</option>
								<option value={tr('Admitted', 'Admis')}>{tr('Admitted', 'Admis')}</option>
								<option value={tr('Failed', 'Ajourné')}>{tr('Failed', 'Ajourné')}</option>
								<option value={tr('In progress', 'En cours')}>{tr('In progress', 'En cours')}</option>
							</select>
						</label>
					</div>
				</section>

				<section className="dataset-table-card" ref={tableRef}>
					{loading && <p style={{ padding: '14px 12px' }}>{tr('Loading results...', 'Chargement des résultats...')}</p>}
					{error && <p style={{ color: '#dc2626', padding: '14px 12px' }}>{error}</p>}

					{/* ── TABLE HEADER ── */}
					<div className="dataset-table-head">
						{isMobileView ? (
							<>
								<span>{tr('Full name', 'Nom complet')}</span>
								<span>T1</span>
								<span>T2</span>
								<span>T3</span>
								<span>{tr('Pred.', 'Préd.')}</span>
								<span>{tr('Status', 'Status')}</span>
								<span>{tr('Action', 'Action')}</span>
							</>
						) : (
							<>
								<span>{tr('Full name', 'Nom complet')}</span>
								<span>{tr('Average T1', 'Moyenne T1')}</span>
								<span>{tr('Average T2', 'Moyenne T2')}</span>
								<span>{tr('Average T3', 'Moyenne T3')}</span>
								<span>{tr('Prediction result', 'résultat de prédiction')}</span>
								<span>{tr('Action', 'Action')}</span>
							</>
						)}
					</div>

					<div className="dataset-table-body">
						{!loading && visibleRows.length === 0 && (
							<div className="dataset-table-row">
								<span className="dataset-name">{tr('No results found', 'Aucun résultat trouvé')}</span>
							</div>
						)}
						{visibleRows.map((row, index) => (
							<div className="dataset-table-row" key={`${row.prediction_etab_id || row.full_name}-${index}`}>
								{isMobileView ? (
									<>
										<span className="dataset-name">{row.full_name}</span>
										<span>{row.moyenne_t1}</span>
										<span>{row.moyenne_t2}</span>
										<span>{row.moyenne_t3}</span>
										<span>{row.moyenne_finale_predite}</span>
										<span className={`dataset-badge ${statusClass(formatStatus(row.statut))}`}>
											{renderStatusIcon(formatStatus(row.statut))}
											{formatStatus(row.statut)}
										</span>
										<div className="dataset-actions dataset-actions--icon-only">
											<button
												type="button"
												className="link-action"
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
											</button>
										</div>
									</>
								) : (
									<>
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
												{tr('View details','Voir détails')}
											</button>
										</div>
									</>
								)}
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