import { reinitialiserMotDePasse } from '../services/auth.service'  // 👈
import background from '../assets/background_img.jpg'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthNavbar from './AuthNavbar'
import { useLanguage } from '../i18n/LanguageContext'
import './Nv_MDP.css'

function NvMdp() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [newPassword,     setNewPassword]     = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNew,         setShowNew]         = useState(false)
  const [showConfirm,     setShowConfirm]     = useState(false)
  const [erreur,          setErreur]          = useState('')
  const [loading,         setLoading]         = useState(false)

  const handleSubmit = async () => {
    setErreur('')

    // Validations frontend
    if (!newPassword || !confirmPassword) {
      setErreur(t('auth.fillAllFields') || 'Veuillez remplir tous les champs.')
      return
    }
    if (newPassword.length < 6) {
      setErreur(t('auth.passwordTooShort') || 'Le mot de passe doit contenir au moins 6 caractères.')
      return
    }
    if (newPassword !== confirmPassword) {
      setErreur(t('auth.passwordMismatch') || 'Les mots de passe ne correspondent pas.')
      return
    }

    // Récupérer email et code sauvegardés depuis les pages précédentes
    const email = localStorage.getItem('reset_email')
    const code  = localStorage.getItem('reset_code')

    if (!email || !code) {
      setErreur(t('auth.sessionExpired') || 'Session expirée. Recommencez depuis le début.')
      navigate('/forgot-password')
      return
    }

    setLoading(true)
    try {
      await reinitialiserMotDePasse({
        email,
        code,
        nouveau_mot_de_passe: newPassword
      })

      // Nettoyer localStorage
      localStorage.removeItem('reset_email')
      localStorage.removeItem('reset_code')

      navigate('/mdp-change')

    } catch (err) {
      setErreur(err.message)
    } finally {
      setLoading(false)
    }
  }

  const LockIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="11" width="16" height="9" rx="2" stroke="currentColor" strokeWidth="1.9" />
      <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
    </svg>
  )

  const EyeOpen = () => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="12" cy="12" r="2.8" fill="currentColor" />
    </svg>
  )

  const EyeClosed = () => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="12" cy="12" r="2.8" fill="currentColor" />
      <path d="M4 4 20 20" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  )

  return (
    <div className="nv-page">
      <AuthNavbar />
      <img src={background} alt="background" className="nv-background" />
      <div className="nv-card">
        <h1 className="nv-title">{t('auth.newPasswordTitle')}<br />{''}</h1>

        {/* Nouveau mot de passe */}
        <div className="nv-field">
          <label htmlFor="newPassword">{t('auth.newPassword')}</label>
          <div className="nv-input-wrapper">
            <span className="nv-lock-icon" aria-hidden="true"><LockIcon /></span>
            <input
              id="newPassword"
              type={showNew ? 'text' : 'password'}
              placeholder="...................."
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
            />
            <button type="button" className="nv-right-icon"
              onClick={() => setShowNew(p => !p)}
              onMouseDown={e => e.preventDefault()}
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              {showNew ? <EyeOpen /> : <EyeClosed />}
            </button>
          </div>
        </div>

        {/* Confirmer mot de passe */}
        <div className="nv-field">
          <label htmlFor="confirmPassword">{t('auth.confirmPassword')}</label>
          <div className="nv-input-wrapper">
            <span className="nv-lock-icon" aria-hidden="true"><LockIcon /></span>
            <input
              id="confirmPassword"
              type={showConfirm ? 'text' : 'password'}
              placeholder={t('auth.confirmPlaceholder')}
              value={confirmPassword}
              onChange={e => setConfirmPassword(e.target.value)}
            />
            <button type="button" className="nv-right-icon"
              onClick={() => setShowConfirm(p => !p)}
              onMouseDown={e => e.preventDefault()}
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
              {showConfirm ? <EyeOpen /> : <EyeClosed />}
            </button>
          </div>
        </div>

        {/* Message erreur */}
        {erreur && (
          <p style={{ color: '#dc2626', fontSize: '0.85rem',
            marginBottom: '0.5rem', textAlign: 'center' }}>
            {erreur}
          </p>
        )}

        <button className="nv-reset-btn" onClick={handleSubmit} disabled={loading}>
          {loading ? t('auth.loading') : t('auth.resetPassword')}
        </button>
      </div>
    </div>
  )
}

export default NvMdp