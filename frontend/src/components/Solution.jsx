import { useLanguage } from '../i18n/LanguageContext'

function Solution() {
  const { t } = useLanguage()

  return (
    <section className="section-solution">
      <h2>{t('solution.title')}</h2>
      <p className="solution-text">
        {t('solution.text')}
      </p>
    </section>
  )
}

export default Solution