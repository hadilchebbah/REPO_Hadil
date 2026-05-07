import background from '../assets/background_img.jpg'
import { useNavigate } from 'react-router-dom'
import AuthNavbar from './AuthNavbar'
import { useLanguage } from '../i18n/LanguageContext'
import './Compte_cree.css'

function CompteCree() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  return (
    <div className="page">
      <AuthNavbar />
      <img src={background} alt="background" className="background" />
      <div className='card'>
        <h1>{t('auth.accountCreatedTitle')}</h1>
        <p className='beinvenue'>{t('auth.welcome')}</p>
        <p className='brand'>
          <span className='predi'>Predi</span>
          <span className='najah'>Najah</span>
        </p>
        <button className="cont_btn" onClick={() => navigate('/eleve')}>{t('auth.continue')}</button>
      </div>
    </div>
  )
}

export default CompteCree