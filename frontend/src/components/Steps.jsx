import { useLanguage } from '../i18n/LanguageContext'

function Steps() {
  const { t } = useLanguage()

  return (
    <section className="section-steps" id="predire">
      <h2>{t('steps.title')}</h2>

      <p className="steps-subtitle">
        {t('steps.subtitle')}
      </p>

      <div className="steps-grid">
        <div className="step-card">
          <div className="step-number">01</div>
          <div className="step-title">{t('steps.step1Title')}</div>
          <p className="step-desc">
            {t('steps.step1Desc')}
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">02</div>
          <div className="step-title">{t('steps.step2Title')}</div>
          <p className="step-desc">
            {t('steps.step2Desc')}
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">03</div>
          <div className="step-title">{t('steps.step3Title')}</div>
          <p className="step-desc">
            {t('steps.step3Desc')}
          </p>
        </div>

        <div className="step-card">
          <div className="step-number">04</div>
          <div className="step-title">{t('steps.step4Title')}</div>
          <p className="step-desc">
            {t('steps.step4Desc')}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Steps