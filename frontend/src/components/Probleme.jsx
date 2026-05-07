import { useLanguage } from '../i18n/LanguageContext'

function Probleme() {
  const { t } = useLanguage()

  return (
    <section className="section-probleme">
      <h2>{t('probleme.title')}</h2>
      <div className="probleme-content">
        <div className="probleme-text">
          {t('probleme.text')}
        </div>

        <img src="/probleme.png" alt="Élève stressé" className="probleme-img" />
      </div>
    </section>
  )
}

export default Probleme