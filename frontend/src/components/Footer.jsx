import { useNavigate } from 'react-router-dom'

function Footer() {
  const navigate = useNavigate()

  return (
    <footer className="footer" id="contact">
      <div className="footer-top">

        {/* Colonne 1 - Brand */}
        <div className="footer-brand">
          <div className="logo-text">
            <span>Predi</span>Najah
          </div>
          <p className="tagline">Anticiper.Ameliorer.Reussir</p>
          <p>
            PrediNajah aide les élèves du BEM et du BAC à évaluer leurs chances de
            réussite selon leurs moyennes trimestrielles. Anticipez vos résultats et
            préparez vos examens avec confiance.
          </p>
        </div>

        {/* Colonne 2 - Liens */}
        <div className="footer-links">
          <h4>Sections</h4>
          <ul>
            <li><a href="#accueil">.Accueil</a></li>
            <li><a href="#apropos">.A propos</a></li>
            <li>
              <a
                href="/predire"
                onClick={e => { e.preventDefault(); navigate('/predire') }}
              >
                .Predire
              </a>
            </li>
            <li><a href="#contact">.Contact</a></li>
          </ul>
        </div>

        {/* Colonne 3 - Application */}
        <div className="footer-app">
          <h4>Application Web</h4>
          <p>
            Application de <a href="#">Assirem</a><br />
            Realisé à{' '}
            <a href="https://www.esi.dz/" target="_blank" rel="noreferrer">
              Ecole National Superieur d'informatique, Algiers
            </a>
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 PrediNajah — Tous droits réservés</p>
      </div>
    </footer>
  )
}

export default Footer