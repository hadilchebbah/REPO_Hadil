import { useLanguage } from '../i18n/LanguageContext'

function Hero() {
  const { t } = useLanguage()

  return (
    <section className="hero" id="accueil">
      <div className="hero-content">
        <h1>
          {t('hero.title1')} <span>{t('hero.title2')}</span><br />
          {t('hero.title3')}
        </h1>
        <p>
          {t('hero.description')}
        </p>
        <div className="hero-buttons">
          <a href="/predire" className="btn-primary">{t('hero.predict')}</a>
          <a href="/inscription" className="btn-secondary">{t('hero.signup')}</a>
        </div>
      </div>

      <div className="hero-image">
        <img src="/hero.png" alt="Illustration hero" />
      </div>
    </section>
  )
}

export default Hero