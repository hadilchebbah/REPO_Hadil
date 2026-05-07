import { useLanguage } from '../i18n/LanguageContext'

function LanguageSwitcher({ className = '', style, ...rest }) {
  const { language, setLanguage } = useLanguage()

  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
      aria-label={language === 'fr' ? 'Switch to English' : 'Passer en français'}
      title={language === 'fr' ? 'English' : 'Français'}
      {...rest}
    >
      {language === 'fr' ? 'EN' : 'FR'}
    </button>
  )
}

export default LanguageSwitcher