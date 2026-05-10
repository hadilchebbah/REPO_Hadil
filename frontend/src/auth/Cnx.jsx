import { login } from '../services/auth.service'
import background from '../assets/background_img.jpg'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthNavbar from './AuthNavbar'
import { useLanguage } from '../i18n/LanguageContext'
import './cnx.css'

function Cnx() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [erreur, setErreur] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErreur('')
    try {
      await login({ email, mot_de_passe: password })
      navigate('/redirect')   // ✅ redirige selon le rôle automatiquement
    } catch (err) {
      setErreur(err.message)
    }
  }

  const togglePasswordVisibility = () => setShowPassword(prev => !prev)

  return (
    <div className="page">
      <AuthNavbar />
      <img src={background} alt="background" className="background" />
      <div className='inside_page'>
        <h1>{t('auth.cnxTitle')}</h1>
        <h2 className="subtitle">{t('auth.cnxSubtitle')}</h2>

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">{t('auth.email')}</label>
            <div className="input-wrap">
              <span className="mail_icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
                  <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <input id="email" type="email" placeholder="example@gmail.com"
                value={email} onChange={e => setEmail(e.target.value)} required />
            </div>

            <label htmlFor="password">{t('auth.password')}</label>
            <div className="input_wrapper">
              <span className="lock_icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="4" y="11" width="16" height="9" rx="2" stroke="currentColor" strokeWidth="1.9" />
                  <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                  <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
                </svg>
              </span>
              <input
                key={showPassword ? 'visible' : 'hidden'}
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="................"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
              />
              <button className="right_icon" type="button"
                onMouseDown={e => e.preventDefault()}
                onClick={togglePasswordVisibility}>
                {showPassword ? (
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" stroke="currentColor" strokeWidth="1.9" />
                    <circle cx="12" cy="12" r="2.8" fill="currentColor" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" stroke="currentColor" strokeWidth="1.9" />
                    <circle cx="12" cy="12" r="2.8" fill="currentColor" />
                    <path d="M4 4 20 20" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className='mdp_oub'>
            <div className='Se_souvenir'>
              <input type="checkbox" id="remember" checked={rememberMe}
                onChange={e => setRememberMe(e.target.checked)} />
              <label htmlFor="remember">{t('auth.remember')}</label>
            </div>
            <a href="/forgot-password" className="retour_vers_cnx">{t('auth.forgot')}</a>
          </div>

          {erreur && (
            <p style={{
              color: '#dc2626',
              fontSize: '0.85rem',
              marginBottom: '0.5rem',
              textAlign: 'center'
            }}>
              {erreur}
            </p>
          )}

          <button className="send_btn" type="submit">{t('auth.submitLogin')}</button>
        </form>

        <p className="footer-text">
          {t('auth.noAccount')}
          <a href="/inscription"> {t('auth.createAccount')}</a>
        </p>
      </div>
    </div>
  )
}

export default Cnx