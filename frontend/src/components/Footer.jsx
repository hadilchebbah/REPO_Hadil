import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

function Footer() {
  const navigate = useNavigate()
  const { t } = useLanguage()

  return (
    <footer className="footer" id="contact">
      <div className="footer-top">

        {/* Colonne 1 - Brand */}
        <div className="footer-brand">
          <div className="logo-text">
            <span>{t('accueil.title1')}</span>{t('accueil.title2')}
          </div>
          <p className="tagline">{t('footer.tagline')}</p>
          <p>
            {t('footer.description')}
          </p>
        </div>

        {/* Colonne 2 - Liens */}
        <div className="footer-links">
          <h4>{t('footer.sections')}</h4>
          <ul>
            <li><a href="#accueil">.{t('footer.home')}</a></li>
            <li><a href="#apropos">.{t('footer.about')}</a></li>
            <li>
              <a
                href="/predire"
                onClick={e => { e.preventDefault(); navigate('/predire') }}
              >
                .{t('footer.predict')}
              </a>
            </li>
            <li><a href="#contact">.{t('footer.contact')}</a></li>
          </ul>
        </div>

        {/* Colonne 3 - Application */}
        <div className="footer-app">
          <h4>{t('footer.app')}</h4>
          <p>
            {t('footer.createdBy')} <a href="#">Assirem</a><br />
            <a href="https://www.esi.dz/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--orange)', fontWeight: 600, textDecoration: 'none' }}>
              {t('footer.location')}
            </a>
          </p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>{t('footer.copyright')}</p>
      </div>
    </footer>
  )
}

export default Footer