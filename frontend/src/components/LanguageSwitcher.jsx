import { useLanguage } from '../i18n/LanguageContext'
import './LanguageSwitcher.css'

function LanguageSwitcher({ className = '', style, fullText = false, ...rest }) {
  const { language, setLanguage } = useLanguage()

  const hasCustomClass = String(className).trim().length > 0
  const combinedClass = hasCustomClass ? className : 'language-switcher'

  return (
    <button
      type="button"
      className={combinedClass}
      style={style}
      onClick={() => setLanguage(language === 'fr' ? 'en' : 'fr')}
      aria-label={language === 'fr' ? 'Switch to English' : 'Passer en français'}
      title={language === 'fr' ? 'English' : 'Français'}
      {...rest}
    >
      {fullText ? (language === 'fr' ? 'English' : 'Français') : (language === 'fr' ? 'EN' : 'FR')}
    </button>
  )
}

export default LanguageSwitcher