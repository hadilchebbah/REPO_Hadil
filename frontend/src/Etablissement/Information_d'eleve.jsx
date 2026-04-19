import React from "react";
import studentImage from "../assets/eleve_img.png";
import "./Information_d'eleve.css";

const personalInfo = [
	{ label: "Nom complet", value: "Ahmed Benali" },
	{ label: "Email", value: "xx@example.com" },
	{ label: "Date de naissance", value: "14/03/2007 (19ans)" },
];

const examInfo = [
	{ label: "Type d'examen", value: "Baccalauréat (BAC)" },
	{ label: "Trimestre 1", value: "14.00 / 20" },
	{ label: "Trimestre 2", value: "13.60 / 20" },
	{ label: "Trimestre 3", value: "15.00 / 20" },
];

export default function InformationEleve({ onBack }) {
	return (
		<main className="student-page">
			<section className="student-page__shell">
				<header className="student-header">
					<button type="button" className="back-button" aria-label="Retour" onClick={onBack}>
						<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
							<polyline points="15 18 9 12 15 6" />
						</svg>
					</button>

					<div className="student-header__text">
						<h1>Information de l’élève</h1>
						<p>
							Vous consultez les détails de <strong>Ahmed Benali</strong>
						</p>
					</div>
				</header>

				<section className="student-grid">
					<div className="student-left">
						<article className="card card--personal">
							<div className="card-title-row">
								<span className="card-title-icon card-title-icon--gold">
									<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
										<path d="M10 5.83301V17.4997" stroke="#D08700" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
										<path d="M2.49984 15C2.27882 15 2.06686 14.9122 1.91058 14.7559C1.7543 14.5996 1.6665 14.3877 1.6665 14.1667V3.33333C1.6665 3.11232 1.7543 2.90036 1.91058 2.74408C2.06686 2.5878 2.27882 2.5 2.49984 2.5H6.6665C7.55056 2.5 8.39841 2.85119 9.02353 3.47631C9.64865 4.10143 9.99984 4.94928 9.99984 5.83333C9.99984 4.94928 10.351 4.10143 10.9761 3.47631C11.6013 2.85119 12.4491 2.5 13.3332 2.5H17.4998C17.7209 2.5 17.9328 2.5878 18.0891 2.74408C18.2454 2.90036 18.3332 3.11232 18.3332 3.33333V14.1667C18.3332 14.3877 18.2454 14.5996 18.0891 14.7559C17.9328 14.9122 17.7209 15 17.4998 15H12.4998C11.8368 15 11.2009 15.2634 10.7321 15.7322C10.2632 16.2011 9.99984 16.837 9.99984 17.5C9.99984 16.837 9.73645 16.2011 9.2676 15.7322C8.79876 15.2634 8.16288 15 7.49984 15H2.49984Z" stroke="#D08700" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
									</svg>
								</span>
								<h2>Informations personnelles</h2>
							</div>

							<div className="personal-card__body">
								<div className="student-avatar" aria-hidden="true">
									<img src={studentImage} alt="Ahmed Benali" className="student-avatar__image" />
								</div>

								<div className="personal-details">
									<h3>Ahmed Benali</h3>
									{personalInfo.map((item) => (
										<div className="detail-line" key={item.label}>
											<span>{item.label}</span>
											<strong>{item.value}</strong>
										</div>
									))}
								</div>
							</div>
						</article>

					<article className="card card--personal">
						<div className="card-title-row">
								<span className="card-title-icon card-title-icon--gold">
									<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
										<path d="M10 5.83301V17.4997" stroke="#D08700" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
										<path d="M2.49984 15C2.27882 15 2.06686 14.9122 1.91058 14.7559C1.7543 14.5996 1.6665 14.3877 1.6665 14.1667V3.33333C1.6665 3.11232 1.7543 2.90036 1.91058 2.74408C2.06686 2.5878 2.27882 2.5 2.49984 2.5H6.6665C7.55056 2.5 8.39841 2.85119 9.02353 3.47631C9.64865 4.10143 9.99984 4.94928 9.99984 5.83333C9.99984 4.94928 10.351 4.10143 10.9761 3.47631C11.6013 2.85119 12.4491 2.5 13.3332 2.5H17.4998C17.7209 2.5 17.9328 2.5878 18.0891 2.74408C18.2454 2.90036 18.3332 3.11232 18.3332 3.33333V14.1667C18.3332 14.3877 18.2454 14.5996 18.0891 14.7559C17.9328 14.9122 17.7209 15 17.4998 15H12.4998C11.8368 15 11.2009 15.2634 10.7321 15.7322C10.2632 16.2011 9.99984 16.837 9.99984 17.5C9.99984 16.837 9.73645 16.2011 9.2676 15.7322C8.79876 15.2634 8.16288 15 7.49984 15H2.49984Z" stroke="#D08700" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
									</svg>
								</span>
								<h2>Informations d'examen</h2>
							</div>

							<div className="exam-details">
								{examInfo.map((item, index) => (
									<div className={`exam-row ${index > 0 ? "exam-row--sub" : ""}`} key={item.label}>
										<span>{item.label}</span>
										<strong>{item.value}</strong>
									</div>
								))}
							</div>
						</article>
					</div>

					<aside className="card card--result">
						<div className="result-header">
							<div className="card-title-row card-title-row--compact">
								<span className="card-title-icon card-title-icon--blue">
									<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1E48AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
										<path d="M3 17l6-6 4 4 8-8" />
										<path d="M14 7h7v7" />
									</svg>
								</span>
								<h2>Résultat prédit</h2>
							</div>
							<span className="result-date">03 avril 2026</span>
						</div>

						<div className="prediction-score">
							<div className="score-ring">
								<div className="score-ring__inner">
									<span>14.2</span>
								</div>
							</div>

							<div className="prediction-meta">
								<div className="result-block">
									<span>Mention :</span>
									<strong className="result-mention">Bien</strong>
								</div>
								<div className="result-block">
									<span>Statut :</span>
									<strong>Admis(e)</strong>
								</div>
							</div>
						</div>

						<div className="confidence-card">
							<div className="confidence-card__head">
								<span>Niveau de confiance</span>
								<strong>82%</strong>
							</div>

							<div className="confidence-track" aria-hidden="true">
								<div className="confidence-track__fill" />
							</div>

							<div className="confidence-scale">
								<span>Faible</span>
								<span>Élevé</span>
							</div>
						</div>

						<div className="success-banner">
							<div className="success-banner__icon">
								<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
									<path d="M20 6L9 17l-5-5" />
									<circle cx="12" cy="12" r="10" />
								</svg>
							</div>
							<div>
								<strong>Excellentes chances de réussite !</strong>
								<p>Continuez sur cette voie pour atteindre votre objectif.</p>
							</div>
						</div>

						<div className="prediction-note">
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
								<circle cx="12" cy="12" r="10" />
								<path d="M12 16v-4" />
								<path d="M12 8h.01" />
							</svg>
							<span>Prédiction basée sur 12400+ élèves ayant un profil similaire</span>
						</div>
					</aside>
				</section>
			</section>
		</main>
	);
}
