function Steps() {
  return (
    <section className="section-steps" id="predire">
      <h2>Comment ça marche ?</h2>

      <p className="steps-subtitle">
        En 4 étapes simples, notre système d'intelligence artificielle prédit tes
        résultats et te guide vers la réussite.
      </p>

      <div className="steps-grid">
        <div className="step-card">
          <div className="step-number">01</div>
          <div className="step-title">Saisie des notes</div>
          <p className="step-desc">
            Tu entres tes moyennes des 3 trimestres ainsi que ton type d'examen
            (BEM ou BAC).
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">02</div>
          <div className="step-title">Analyse par l'IA</div>
          <p className="step-desc">
            Le modèle de Machine Learning traite tes données et calcule ta moyenne
            finale prédite.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">03</div>
          <div className="step-title">Résultat & Mention</div>
          <p className="step-desc">
            Tu reçois ta prédiction : moyenne, mention (Passable à Excellent),
            statut Admis/Ajourné.
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">04</div>
          <div className="step-title">Message motivant</div>
          <p className="step-desc">
            Un message personnalisé t'encourage à maintenir l'effort ou à combler
            tes lacunes.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Steps