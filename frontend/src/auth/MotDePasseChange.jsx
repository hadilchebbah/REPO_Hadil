import background from '../assets/background_img.jpg'
import { useNavigate } from 'react-router-dom'
import AuthNavbar from './AuthNavbar'
import { useLanguage } from '../i18n/LanguageContext'
import './MotDePasse_change.css'

function MotDePasseChange() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  return (
    <div className="page">
      <AuthNavbar />
      <img src={background} alt="background" className="background" />
      <div className="card">
        <h1>{t('auth.passwordChangedTitle')}</h1>
        <p className="subtitle">
          {t('auth.passwordChangedText')}
        </p>
        <button className="cont_btn" onClick={() => navigate('/login')}>{t('auth.continue')}</button>
      </div>
    </div>
  )
}

export default MotDePasseChange