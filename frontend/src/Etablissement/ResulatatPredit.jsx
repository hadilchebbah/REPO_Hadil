import React, { useEffect, useMemo, useState } from "react";
import "./Resulatat_predit.css";
import { getPredictionsDataset } from "../services/etablissement.service";
import { useLanguage } from '../i18n/LanguageContext'

const PAGE_SIZE = 10;

const formatStatus = (status) => {
  const value = String(status || "").trim().toLowerCase();
  if (!value) return "";
  if (value.includes("ajourn")) return "Ajourné(e)";
  if (value.includes("admis") || value.includes("admi")) return "Admis(e)";
  return status;
};

export default function ResultatPredit({ selectedDataset, onViewStudentDetails }) {
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState([]);
  const [totalRows, setTotalRows] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isMobileView, setIsMobileView] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 900 : false
  );

  const { language } = useLanguage()

  const datasetId = useMemo(
    () => selectedDataset?.dataset_id || selectedDataset?.id_dataset || selectedDataset?.id,
    [selectedDataset]
  );

  useEffect(() => {
    if (!datasetId) return;

    const run = async () => {
      setLoading(true);
      setError("");
      try {
        const response = await getPredictionsDataset(datasetId, {
          page,
          limit: PAGE_SIZE,
        });
        const payload = response?.data?.data || {};
        setRows(payload.predictions || []);
        setTotalRows(payload.total || 0);
        setTotalPages(payload.total_pages || 1);
      } catch (err) {
        setRows([]);
        setTotalRows(0);
        setTotalPages(1);
        setError(err.message || (language === 'en' ? 'Unable to load results.' : 'Impossible de charger les résultats.'));
      } finally {
        setLoading(false);
      }
    };

    run();
  }, [datasetId, page]);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages || 1);
  }, [page, totalPages]);

  useEffect(() => {
    const handleResize = () => setIsMobileView(window.innerWidth <= 900);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const shownCount = Math.min(page * PAGE_SIZE, totalRows);

  return (
    <main className="resultat-page">
      <header className="resultat-page__header">
        <h1>{language === 'en' ? 'Generate Predictions' : 'Générer prédictions'}</h1>
      </header>

      <section className="resultat-card">
        <h2 className="resultat-title">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
            stroke="#2563eb" strokeWidth="2.5"
            strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
            <polyline points="16 7 22 7 22 13" />
          </svg>
          {language === 'en' ? 'Predicted result' : 'Résultat prédit'}
        </h2>

        <div className="resultat-table">
          {/* Header */}
          {!isMobileView && (
            <div className="resultat-row resultat-row--head">
              <span>{language === 'en' ? 'Student name' : 'Nom élève'}</span>
              <span>{language === 'en' ? 'Term average 1' : 'Moyenne trimestre 1'}</span>
              <span>{language === 'en' ? 'Term average 2' : 'Moyenne trimestre 2'}</span>
              <span>{language === 'en' ? 'Term average 3' : 'Moyenne trimestre 3'}</span>
              <span>{language === 'en' ? 'Predicted result' : 'Résultat prévu'}</span>
              <span>{language === 'en' ? 'Status' : 'Statut'}</span>
            </div>
          )}

          {loading && (
            <div className="resultat-row">
              <span>{language === 'en' ? 'Loading...' : 'Chargement...'}</span>
            </div>
          )}

          {error && !loading && (
            <div className="resultat-row">
              <span style={{ color: "#dc2626" }}>{error}</span>
            </div>
          )}

          {!loading && !error && rows.length === 0 && (
            <div className="resultat-row">
              <span>{language === 'en' ? 'No results found' : 'Aucun résultat trouvé'}</span>
            </div>
          )}

          {/* Rows */}
          {rows.map((row, index) => {
            const status = formatStatus(row.statut);
            const initials = String(row.full_name || "?").trim().charAt(0).toUpperCase();
            return (
            <div
              className="resultat-row"
              key={`${row.prediction_etab_id || row.full_name}-${index}`}
              onClick={() => onViewStudentDetails?.({
                ...row,
                name: row.full_name,
                t1: row.moyenne_t1,
                t2: row.moyenne_t2,
                t3: row.moyenne_t3,
                prediction: row.moyenne_finale_predite,
              })}
              style={{ cursor: onViewStudentDetails ? 'pointer' : 'default' }}
            >
              <div className="resultat-mobile-top">
                <span className="resultat-mobile-avatar" aria-hidden="true">{initials}</span>
                <strong className="resultat-mobile-name">{row.full_name}</strong>
                <span className={
                  status === "Admis(e)" ? "status status--admis" :
                  status === "Ajourné(e)" ? "status status--ajourn" : ""
                }>
                  {status}
                </span>
              </div>

              <div className="resultat-mobile-metrics">
                <div className="resultat-mobile-metric">
                  <span>{language === 'en' ? 'Avg. T1' : 'Moy. T1'}</span>
                  <strong>{row.moyenne_t1}</strong>
                </div>
                <div className="resultat-mobile-metric">
                  <span>{language === 'en' ? 'Avg. T2' : 'Moy. T2'}</span>
                  <strong>{row.moyenne_t2}</strong>
                </div>
                <div className="resultat-mobile-metric">
                  <span>{language === 'en' ? 'Avg. T3' : 'Moy. T3'}</span>
                  <strong>{row.moyenne_t3}</strong>
                </div>
                <div className="resultat-mobile-metric resultat-mobile-metric--pred">
                  <span>{language === 'en' ? 'Predicted result' : 'Résultat prévu'}</span>
                  <strong>{row.moyenne_finale_predite}</strong>
                </div>
              </div>

              <span className="resultat-cell resultat-cell--name">{row.full_name}</span>
              <span className="resultat-cell">{row.moyenne_t1}</span>
              <span className="resultat-cell">{row.moyenne_t2}</span>
              <span className="resultat-cell">{row.moyenne_t3}</span>
              <span className="resultat-cell">{row.moyenne_finale_predite}</span>
              <span className={
                status === "Admis(e)"    ? "status status--admis" :
                status === "Ajourné(e)" ? "status status--ajourn" : ""
              }>
                {status}
              </span>
            </div>
          )})}
        </div>

        {/* Pagination */}
        <div className="resultat-pagination">
          <span className="pagination-info">
            {language === 'en'
              ? `Showing ${totalRows === 0 ? 0 : ((page - 1) * PAGE_SIZE) + 1} to ${Math.min(page * PAGE_SIZE, totalRows)} of ${totalRows} students`
              : `Affichage de ${totalRows === 0 ? 0 : ((page - 1) * PAGE_SIZE) + 1} à ${Math.min(page * PAGE_SIZE, totalRows)} sur ${totalRows} élèves`}
          </span>
          <span className="pagination-info pagination-info--mobile">
            {language === 'en' ? `Showing ${shownCount} of ${totalRows} students` : `Affichage de ${shownCount} sur ${totalRows} élèves`}
          </span>
          <div className="pagination-controls">
            <button
              className="page-btn page-btn--nav"
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
            >
              {language === 'en' ? '← Previous' : '← Précédent'}
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <button
                key={p}
                className={`page-btn${page === p ? " page-btn--active" : ""}`}
                onClick={() => setPage(p)}
              >
                {p}
              </button>
            ))}

            <button
              className="page-btn page-btn--nav"
              disabled={page === totalPages}
              onClick={() => setPage(p => p + 1)}
            >
              {language === 'en' ? 'Next →' : 'Suivant →'}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}