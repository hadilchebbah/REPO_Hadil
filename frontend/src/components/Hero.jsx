function Hero() {
  return (
    <section className="hero" id="accueil">
      <div className="hero-content">
        <h1>
          Anticipe ton <span>résultat</span><br />
          avant même l'examen
        </h1>
        <p>
          PreditNajah est une plateforme dédiée aux élèves du BEM et du BAC
          permettant d'estimer leurs chances de réussite à partir des résultats
          trimestriels. Anticipez vos résultats et abordez vos examens avec plus
          de confiance.
        </p>
        <div className="hero-buttons">
          <a href="/predire" className="btn-primary">Lancer une prédiction</a>
          <a href="/inscription" className="btn-secondary">S'inscrire</a>
        </div>
      </div>

      <div className="hero-image">
        <img src="/hero.png" alt="Illustration hero" />
      </div>
    </section>
  )
}

export default Hero