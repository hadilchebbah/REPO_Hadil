import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import "./historique_P1.css";
import { getHistoriqueDatasets, supprimerDataset } from "../services/etablissement.service";

const ROWS_PER_PAGE = 5;

const getFilterFields = (language) => [
	{ name: "fileName",   label: language === 'en' ? "File Name" : "Nom de fichier",     placeholder: language === 'en' ? "Search for a file..." : "Rechercher un fichier...", icon: "file" },
	{ name: "format",     label: language === 'en' ? "File Format" : "Format de fichier",  placeholder: language === 'en' ? "Search for a file..." : "Rechercher un fichier...", icon: "file" },
	{ name: "importedAt", label: language === 'en' ? "Import Date" : "Date d'importation", placeholder: language === 'en' ? "Search for a file..." : "Rechercher un fichier...", icon: "calendar" },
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

export default function HistoriqueP1({ onViewDetails, onBack }) {
	const { language } = useLanguage();
	const [rows, setRows] = useState([]);
	const [filters, setFilters] = useState({
		fileName: "",
		format: "",
		importedAt: "",
	});
	const [currentPage, setCurrentPage] = useState(1);
	const [totalRows, setTotalRows] = useState(0);
	const [totalPages, setTotalPages] = useState(1);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");
	const [reloadKey, setReloadKey] = useState(0);
	const [isMobileView, setIsMobileView] = useState(() =>
		typeof window !== "undefined" ? window.innerWidth <= 640 : false
	);
	const tableRef = useRef(null);
	const filteredRows = rows;

	useEffect(() => {
		const run = async () => {
			setLoading(true);
			setError("");
			try {
				const response = await getHistoriqueDatasets({
					nom_fichier: filters.fileName,
					format_fichier: filters.format,
					date: filters.importedAt,
					page: currentPage,
					limit: ROWS_PER_PAGE,
				});

				const payload = response?.data?.data || {};
				setRows(payload.datasets || []);
				setTotalRows(payload.total || 0);
				setTotalPages(payload.total_pages || 1);
			} catch (err) {
				setRows([]);
				setTotalRows(0);
				setTotalPages(1);
				setError(err.message || (language === 'en' ? "Unable to load history." : "Impossible de charger l'historique."));
			} finally {
				setLoading(false);
			}
		};

		run();
	}, [filters.fileName, filters.format, filters.importedAt, currentPage, reloadKey]);

	const safePage = Math.min(currentPage, totalPages);
	const startIndex = (safePage - 1) * ROWS_PER_PAGE;
	const visibleRows = filteredRows;

	useEffect(() => {
		setCurrentPage(1);
	}, [filters.fileName, filters.format, filters.importedAt]);

	useEffect(() => {
		if (currentPage > totalPages) {
			setCurrentPage(totalPages || 1);
		}
	}, [currentPage, totalPages]);

	useEffect(() => {
		tableRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
	}, [safePage]);

	useEffect(() => {
		const handleResize = () => setIsMobileView(window.innerWidth <= 640);
		handleResize();
		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	const handleFilterChange = (event) => {
		const { name, value } = event.target;
		setFilters((currentFilters) => ({
			...currentFilters,
			[name]: value,
		}));
		setCurrentPage(1);
	};

	const handleResetFilters = () => {
		setFilters({
			fileName: "",
			format: "",
			importedAt: "",
		});
		setCurrentPage(1);
	};

	const goToPage = (page) => {
		setCurrentPage(Math.min(Math.max(page, 1), totalPages));
	};

	const handleDeleteRow = async (datasetId) => {
		if (!datasetId) return;
		const confirmed = window.confirm(language === 'en' ? "Do you really want to delete this dataset?" : "Voulez-vous vraiment supprimer ce dataset ?");
		if (!confirmed) return;

		try {
			await supprimerDataset(datasetId);
			setReloadKey((value) => value + 1);
		} catch (err) {
			setError(err.message || (language === 'en' ? "Unable to delete dataset." : "Suppression du dataset impossible."));
		}
	};

	const formatDate = (value) => {
		if (!value) return "—";
		const date = new Date(value);
		if (Number.isNaN(date.getTime())) return value;
		return date.toLocaleDateString("fr-FR", {
			day: "2-digit",
			month: "long",
			year: "numeric",
		});
	};

	const formatStatus = (value) => {
		const status = String(value || "").trim();
		if (!status) return language === 'en' ? "In Progress" : "En cours";
		const lower = status.toLowerCase();
		if (lower.includes("valide") || lower.includes("compl")) return language === 'en' ? "Completed" : "Complété";
		if (lower.includes("erreur") || lower.includes("échou")) return language === 'en' ? "Error" : "Erreur";
		if (lower.includes("cours") || lower.includes("attente")) return language === 'en' ? "In Progress" : "En cours";
		return status;
	};

	const getStatusClass = (value) => {
		const status = formatStatus(value);
		const completedLabel = language === 'en' ? "Completed" : "Complété";
		const errorLabel = language === 'en' ? "Error" : "Erreur";
		if (status === completedLabel) return "status--success";
		if (status === errorLabel) return "status--error";
		return "status--pending";
	};

	const renderStatusIcon = (status) => {
		const completedLabel = language === 'en' ? "Completed" : "Complété";
		const errorLabel = language === 'en' ? "Error" : "Erreur";
		if (status === completedLabel) {
			return (
				<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
					<path d="M20 6L9 17l-5-5" />
				</svg>
			);
		}

		if (status === errorLabel) {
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

	return (
		<main className="historique-page">
			<section className="historique-content">
				<div className="historique-heading">
					<button type="button" className="historique-back-button" aria-label={language === 'en' ? "Back" : "Retour"} onClick={onBack}>
						<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
							<polyline points="15 18 9 12 15 6" />
						</svg>
					</button>
					<div className="historique-heading__text">
						<h1>{language === 'en' ? "Prediction History" : "Historique des prédictions"}</h1>
						<p>{language === 'en' ? "View the complete history of your imported datasets and predictions" : "Consultez l'historique complet de vos datasets importés et vos prédictions"}</p>
					</div>
				</div>

				{/* ── Filters ── */}
				<section className="filters-card">
					<div className="filters-card__header">
						<div>
							<h2>{language === 'en' ? "Search Filters" : "Filtres de recherche"}</h2>
							<span>{language === 'en' ? "Refine your search" : "Affinez votre recherche"}</span>
						</div>
						<button className="reset-button" type="button" onClick={handleResetFilters}>
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
								<polyline points="23 4 23 10 17 10" />
								<path d="M20.49 15A9 9 0 1 1 23 10" />
							</svg>
							{language === 'en' ? "Reset" : "Réinitialiser"}
						</button>
					</div>
					<div className="filters-grid">
						{getFilterFields(language).map((field) => (
							<label className="filter-field" key={field.label}>
								<span className="filter-field__label">
									{field.icon === "calendar" ? <IconCalendar /> : <IconFile />}
									{field.label}
								</span>
								<input type="text" name={field.name} value={filters[field.name]} onChange={handleFilterChange} placeholder={field.placeholder} />
							</label>
						))}
					</div>
				</section>

				{/* ── Table ── */}
				<section className="table-card" ref={tableRef}>
					{!isMobileView && (
					<div className="table-wrapper">
						<table className="data-table">
							<thead>
								<tr>
									<th>{language === 'en' ? "File Name" : "Nom de fichier"}</th>
									<th>{language === 'en' ? "File Format" : "Format de fichier"}</th>
									<th>{language === 'en' ? "Import Date" : "Date importation"}</th>
									<th>{language === 'en' ? "Number of Students" : "Nombre élèves"}</th>
									<th>{language === 'en' ? "Status" : "Status"}</th>
									<th>{language === 'en' ? "Action" : "Action"}</th>
								</tr>
							</thead>
							<tbody>
								{loading && (
									<tr>
										<td colSpan="6" style={{ padding: "20px 16px" }}>{language === 'en' ? "Loading..." : "Chargement..."}</td>
									</tr>
								)}
								{error && !loading && (
									<tr>
										<td colSpan="6" style={{ padding: "20px 16px", color: "#dc2626" }}>{error}</td>
									</tr>
								)}
								{!loading && !error && visibleRows.length === 0 && (
									<tr>
										<td colSpan="6" style={{ padding: "20px 16px" }}>{language === 'en' ? "No dataset found" : "Aucun dataset trouvé"}</td>
									</tr>
								)}
								{visibleRows.map((row) => (
									<tr key={row.dataset_id}>
										{/* Nom de fichier */}
										<td>
											<div className="file-cell">
												<span className="file-icon"><IconFileSmall /></span>
												<span className="file-name">{row.nom_fichier}</span>
											</div>
										</td>

										{/* Format */}
										<td>
											<span className={`format-badge ${String(row.format_fichier || "").toUpperCase() === "CSV" ? "badge--csv" : "badge--excel"}`}>{row.format_fichier}</span>
										</td>

										{/* Date */}
										<td className="date-cell">{formatDate(row.date_importation)}</td>

										{/* Élèves */}
										<td className="students-cell">{row.nombre_eleves}</td>

										{/* Status */}
										<td>
											<span className={`status-badge ${getStatusClass(row.statut)}`}>
												{renderStatusIcon(formatStatus(row.statut))}
												{formatStatus(row.statut)}
											</span>
										</td>

										{/* Action */}
										<td>
											<div className="action-cell">
												<button type="button" className="link-action" onClick={() => onViewDetails({
													dataset_id: row.dataset_id,
													fileName: row.nom_fichier,
													format: row.format_fichier,
													importedAt: row.date_importation,
													students: row.nombre_eleves,
													status: row.statut,
												})}>
													<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
														<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
														<circle cx="12" cy="12" r="3" />
													</svg>
													{language === 'en' ? "View Details" : "Voir détails"}
												</button>
												<button
													type="button"
													className="icon-danger"
													aria-label={language === 'en' ? "Delete" : "Supprimer"}
													onClick={() => handleDeleteRow(row.dataset_id)}
												>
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
					)}

					{isMobileView && (
						<div className="mobile-history-list">
							{loading && <p className="mobile-history-state">{language === 'en' ? "Loading..." : "Chargement..."}</p>}
							{error && !loading && <p className="mobile-history-state mobile-history-state--error">{error}</p>}
							{!loading && !error && visibleRows.length === 0 && (
								<p className="mobile-history-state">{language === 'en' ? "No dataset found" : "Aucun dataset trouvé"}</p>
							)}

							{visibleRows.map((row) => {
								const status = formatStatus(row.statut);
								return (
									<div className="mobile-history-item" key={row.dataset_id}>
										<span className="file-icon mobile-file-icon"><IconFileSmall /></span>

										<div className="mobile-history-body">
											<p className="mobile-history-name">{row.nom_fichier}</p>
											<div className="mobile-history-meta">
												<span className={`format-badge ${String(row.format_fichier || "").toUpperCase() === "CSV" ? "badge--csv" : "badge--excel"}`}>{row.format_fichier}</span>
												<span>{formatDate(row.date_importation)}</span>
												<span>{row.nombre_eleves} élèves</span>
											</div>
										</div>

										<div className="mobile-history-actions">
											<span className={`status-badge ${getStatusClass(row.statut)}`}>
												{renderStatusIcon(status)}
												{status}
											</span>
											<button
												type="button"
												className="link-action mobile-link-action"
												onClick={() => onViewDetails({
													dataset_id: row.dataset_id,
													fileName: row.nom_fichier,
													format: row.format_fichier,
													importedAt: row.date_importation,
													students: row.nombre_eleves,
													status: row.statut,
												})}
											>
												<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
													<path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
													<circle cx="12" cy="12" r="3" />
												</svg>
												Détails
											</button>
										</div>

										<button
											type="button"
											className="icon-danger mobile-delete"
											aria-label="Supprimer"
											onClick={() => handleDeleteRow(row.dataset_id)}
										>
											<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
												<path d="M3 6h18" />
												<path d="M8 6V4h8v2" />
												<path d="M19 6l-1 14H6L5 6" />
												<path d="M10 11v6" />
												<path d="M14 11v6" />
											</svg>
										</button>
									</div>
								);
							})}
						</div>
					)}

					<div className="table-footer">
						<span>
							Affichage de {totalRows === 0 ? 0 : startIndex + 1} à {Math.min(startIndex + ROWS_PER_PAGE, totalRows)} sur {totalRows} datasets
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