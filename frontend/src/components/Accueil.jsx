import { useLanguage } from '../i18n/LanguageContext'

function Accueil() {
  const { t } = useLanguage()

  return (
    <section className="section-accueil" id="apropos">
      <p className="section-label">{t('accueil.label')}</p>
      <h2 className="brand-title">
        <span className="predi">{t('accueil.title1')}</span>
        <span className="najah">{t('accueil.title2')}</span>
      </h2>
      <p className="brand-subtitle">
        {t('accueil.subtitle1')}<br />
        {t('accueil.subtitle2')}
      </p>
    </section>
  )
}

export default Accueil