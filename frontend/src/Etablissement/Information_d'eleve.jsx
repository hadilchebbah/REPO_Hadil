import React, { useMemo } from "react";
import studentImage from "../assets/eleve_img.png";
import { useLanguage } from "../i18n/LanguageContext";
import "./Information_d'eleve.css";

const DEFAULT_STUDENT = {
	name: "Ahmed Benali",
	t1: "14.0",
	t2: "13.6",
	t3: "15.0",
	prediction: "14.2",
};

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

const parseScore = (value) => {
	const parsed = Number.parseFloat(String(value));
	return Number.isFinite(parsed) ? parsed : 0;
};

const getMention = (score, language) => {
	if (language === 'en') {
		if (score >= 16) return "Excellent";
		if (score >= 14) return "Very good";
		if (score >= 12) return "Good";
		if (score >= 10) return "Pass";
		return "Fail";
	}
	if (score >= 16) return "Très bien";
	if (score >= 14) return "Bien";
	if (score >= 12) return "Assez bien";
	if (score >= 10) return "Passable";
	return "Insuffisant";
};

const computeConfidence = (scores, prediction) => {
	const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
	const variance = scores.reduce((sum, score) => sum + (score - average) ** 2, 0) / scores.length;
	const stdDev = Math.sqrt(variance);
	const consistencyBonus = clamp(16 - stdDev * 10, 0, 16);
	const performanceBonus = clamp((prediction - 10) * 2.3, 0, 18);
	return Math.round(clamp(55 + consistencyBonus + performanceBonus, 45, 98));
};

export default function InformationEleve({ onBack, selectedStudent }) {
	const { language } = useLanguage();
	const tr = (en, fr) => (language === 'en' ? en : fr)
	const student = selectedStudent || DEFAULT_STUDENT;

	const predictionData = useMemo(() => {
		const t1 = parseScore(student.t1);
		const t2 = parseScore(student.t2);
		const t3 = parseScore(student.t3);
		const mean = (t1 + t2 + t3) / 3;
		const predicted = Number.isFinite(parseScore(student.prediction)) && parseScore(student.prediction) > 0
			? parseScore(student.prediction)
			: mean;
		const mention = getMention(predicted, language);
		const status = predicted >= 10 ? tr("Admitted", "Admis(e)") : tr("Failed", "Ajourné(e)");
		const confidence = computeConfidence([t1, t2, t3], predicted);

		return {
			t1,
			t2,
			t3,
			predicted,
			mention,
			status,
			confidence,
			date: new Date().toLocaleDateString(language === 'en' ? 'en-GB' : 'fr-FR', {
				day: "2-digit",
				month: "long",
				year: "numeric",
			}),
		};
	}, [student, language]);

	const studentName = student.name || DEFAULT_STUDENT.name;
	const email = `${studentName.toLowerCase().replace(/\s+/g, ".")}@example.com`;
	const statusClass = predictionData.status === tr("Admitted", "Admis(e)") ? "result-status--admis" : "result-status--ajourne";
	const bannerClass = predictionData.status === tr("Admitted", "Admis(e)") ? "success-banner" : "success-banner success-banner--alert";
	const confidenceClass = predictionData.status === tr("Admitted", "Admis(e)") ? "confidence-track__fill" : "confidence-track__fill confidence-track__fill--warn";

	const personalInfo = [
		{ label: tr("Email", "Email"), value: email },
		{ label: tr("Birth date", "Date de naissance"), value: tr("14/03/2007 (19 years old)", "14/03/2007 (19ans)") },
	];

	const examInfo = [
		{ label: tr("Exam type", "Type d'examen"), value: tr("Baccalaureate (BAC)", "Baccalauréat (BAC)") },
		{ label: tr("Quarterly averages:", "Moyennes trimestrielles :"), value: "", isSection: true },
		{ label: tr("Term 1", "Trimestre 1"), value: `${predictionData.t1.toFixed(2)} / 20` },
		{ label: tr("Term 2", "Trimestre 2"), value: `${predictionData.t2.toFixed(2)} / 20` },
		{ label: tr("Term 3", "Trimestre 3"), value: `${predictionData.t3.toFixed(2)} / 20` },
	];

	return (
		<main className="student-page">
			<section className="student-page__shell">
				<header className="student-header">
						<button type="button" className="student-back-button" aria-label={tr('Back', 'Retour')} onClick={onBack}>
						<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
							<polyline points="15 18 9 12 15 6" />
						</svg>
					</button>

					<div className="student-header__text">
							<h1>{tr('Student information', 'Information de l’élève')}</h1>
							<p>
								{tr('You are viewing the details of', 'Vous consultez les détails de')} <strong>{studentName}</strong>
						</p>
					</div>
				</header>

				<section className="student-grid">
					<div className="student-left">
						<article className="student-card student-card--personal">
							<div className="student-card-title-row">
								<span className="student-card-title-icon student-card-title-icon--gold">
									<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
										<path d="M10 5.83301V17.4997" stroke="#D08700" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
										<path d="M2.49984 15C2.27882 15 2.06686 14.9122 1.91058 14.7559C1.7543 14.5996 1.6665 14.3877 1.6665 14.1667V3.33333C1.6665 3.11232 1.7543 2.90036 1.91058 2.74408C2.06686 2.5878 2.27882 2.5 2.49984 2.5H6.6665C7.55056 2.5 8.39841 2.85119 9.02353 3.47631C9.64865 4.10143 9.99984 4.94928 9.99984 5.83333C9.99984 4.94928 10.351 4.10143 10.9761 3.47631C11.6013 2.85119 12.4491 2.5 13.3332 2.5H17.4998C17.7209 2.5 17.9328 2.5878 18.0891 2.74408C18.2454 2.90036 18.3332 3.11232 18.3332 3.33333V14.1667C18.3332 14.3877 18.2454 14.5996 18.0891 14.7559C17.9328 14.9122 17.7209 15 17.4998 15H12.4998C11.8368 15 11.2009 15.2634 10.7321 15.7322C10.2632 16.2011 9.99984 16.837 9.99984 17.5C9.99984 16.837 9.73645 16.2011 9.2676 15.7322C8.79876 15.2634 8.16288 15 7.49984 15H2.49984Z" stroke="#D08700" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
									</svg>
								</span>
								<h2>{tr('Personal information', 'Informations personnelles')}</h2>
							</div>

							<div className="personal-card__body">
								<div className="student-avatar" aria-hidden="true">
									<img src={studentImage} alt={studentName} className="student-avatar__image" />
								</div>

								<div className="personal-details">
										<h3>{studentName}</h3>
										{personalInfo.map((item, idx) => (
											<div className="detail-line" key={item.label || idx}>
												{item.label === tr('Email', 'Email') ? (
													<strong>{item.value}</strong>
												) : (
													<>
														<span>{item.label}</span>
														<strong>{item.value}</strong>
													</>
												)}
											</div>
										))}
								</div>
							</div>
						</article>

						<article className="student-card student-card--exam">
						<div className="student-card-title-row">
								<span className="student-card-title-icon student-card-title-icon--gold">
									<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none">
										<path d="M10 5.83301V17.4997" stroke="#D08700" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
										<path d="M2.49984 15C2.27882 15 2.06686 14.9122 1.91058 14.7559C1.7543 14.5996 1.6665 14.3877 1.6665 14.1667V3.33333C1.6665 3.11232 1.7543 2.90036 1.91058 2.74408C2.06686 2.5878 2.27882 2.5 2.49984 2.5H6.6665C7.55056 2.5 8.39841 2.85119 9.02353 3.47631C9.64865 4.10143 9.99984 4.94928 9.99984 5.83333C9.99984 4.94928 10.351 4.10143 10.9761 3.47631C11.6013 2.85119 12.4491 2.5 13.3332 2.5H17.4998C17.7209 2.5 17.9328 2.5878 18.0891 2.74408C18.2454 2.90036 18.3332 3.11232 18.3332 3.33333V14.1667C18.3332 14.3877 18.2454 14.5996 18.0891 14.7559C17.9328 14.9122 17.7209 15 17.4998 15H12.4998C11.8368 15 11.2009 15.2634 10.7321 15.7322C10.2632 16.2011 9.99984 16.837 9.99984 17.5C9.99984 16.837 9.73645 16.2011 9.2676 15.7322C8.79876 15.2634 8.16288 15 7.49984 15H2.49984Z" stroke="#D08700" strokeWidth="1.66667" strokeLinecap="round" strokeLinejoin="round" />
									</svg>
								</span>
								<h2>{tr("Exam information", "Informations d'examen")}</h2>
							</div>

							<div className="exam-details">
								{examInfo.map((item, index) => (
									<div className={`exam-row ${item.isSection ? "exam-row--section" : (index > 1 ? "exam-row--sub" : "")}`} key={item.label}>
										<span>{item.label}</span>
										<strong>{item.value}</strong>
									</div>
								))}
							</div>
						</article>
					</div>

					<aside className="student-card student-card--result">
						<div className="result-header">
							<div className="student-card-title-row student-card-title-row--compact">
								<span className="student-card-title-icon student-card-title-icon--blue">
									<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1E48AF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
										<path d="M3 17l6-6 4 4 8-8" />
										<path d="M14 7h7v7" />
									</svg>
								</span>
										<h2>{tr('Predicted result', 'Résultat prédit')}</h2>
							</div>
							<span className="result-date">{predictionData.date}</span>
						</div>

						<div className="prediction-score">
							<div className="score-ring">
								<div className="score-ring__inner">
									<span>{predictionData.predicted.toFixed(1)}</span>
								</div>
							</div>

							<div className="prediction-meta">
								<div className="result-block">
										<span>{tr('Mention:', 'Mention :')}</span>
									<strong className="result-mention">{predictionData.mention}</strong>
								</div>
								<div className="result-block">
										<span>{tr('Status:', 'Statut :')}</span>
									<strong className={statusClass}>{predictionData.status}</strong>
								</div>
							</div>
						</div>

						<div className="confidence-card">
							<div className="confidence-card__head">
									<span>{tr('Confidence level', 'Niveau de confiance')}</span>
								<strong>{predictionData.confidence}%</strong>
							</div>

							<div className="confidence-track" aria-hidden="true">
								<div className={confidenceClass} style={{ width: `${predictionData.confidence}%` }} />
							</div>

							<div className="confidence-scale">
									<span>{tr('Low', 'Faible')}</span>
									<span>{tr('High', 'Élevé')}</span>
							</div>
						</div>

						<div className={bannerClass}>
							<div className="success-banner__icon">
								<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
									<path d="M20 6L9 17l-5-5" />
									<circle cx="12" cy="12" r="10" />
								</svg>
							</div>
							<div>
								<strong>
										{predictionData.status === tr("Admitted", "Admis(e)") ? tr('Excellent chance of success!', 'Excellentes chances de réussite !') : tr("Risk of failure to monitor", "Risque d'échec à surveiller")}
								</strong>
								<p>
										{predictionData.status === tr("Admitted", "Admis(e)")
											? tr('Keep going on this path to reach your goal.', 'Continuez sur cette voie pour atteindre votre objectif.')
											: tr('Targeted support is recommended to improve results.', 'Un accompagnement ciblé est recommandé pour améliorer les résultats.')}
								</p>
							</div>
						</div>

						<div className="prediction-note">
							<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
								<circle cx="12" cy="12" r="10" />
								<path d="M12 16v-4" />
								<path d="M12 8h.01" />
							</svg>
								<span>{tr('Prediction based on 12400+ students with a similar profile', 'Prédiction basée sur 12400+ élèves ayant un profil similaire')}</span>
						</div>
					</aside>
				</section>
			</section>
		</main>
	);
}
