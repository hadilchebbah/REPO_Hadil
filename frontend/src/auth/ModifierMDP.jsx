import { modifierMotDePasse } from '../services/auth.service'   // 👈 ajouté
import background from '../assets/background_img.jpg'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthNavbar from './AuthNavbar'
import { useLanguage } from '../i18n/LanguageContext'
import './Modifier_MDP.css'

function ModifierMDP() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const [formValues, setFormValues] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' })
  const [showPassword, setShowPassword] = useState({ oldPassword: false, newPassword: false, confirmPassword: false })
  const [submitMessage, setSubmitMessage] = useState('')
  const [submitMessageType, setSubmitMessageType] = useState('')

  const handleInputChange = (event) => {
    const { id, value } = event.target
    setFormValues(prev => ({ ...prev, [id]: value }))
    if (submitMessage) { setSubmitMessage(''); setSubmitMessageType('') }
  }

  const togglePasswordVisibility = (fieldName) =>
    setShowPassword(prev => ({ ...prev, [fieldName]: !prev[fieldName] }))

  const handleSubmit = async (event) => {   // 👈 modifié
    event.preventDefault()
    const { oldPassword: old, newPassword: nw, confirmPassword: conf } = formValues

    // Validations frontend
    if (!old.trim() || !nw.trim() || !conf.trim()) {
      setSubmitMessage(t('auth.fillAllFields') || 'Veuillez remplir tous les champs.')
      setSubmitMessageType('error')
      return
    }
    if (nw.length < 6) {
      setSubmitMessage(t('auth.passwordTooShort') || 'Le nouveau mot de passe doit contenir au moins 6 caractères.')
      setSubmitMessageType('error')
      return
    }
    if (nw !== conf) {
      setSubmitMessage(t('auth.passwordMismatch') || 'Le mot de passe confirmé ne correspond pas.')
      setSubmitMessageType('error')
      return
    }

    try {
      // Récupérer l'utilisateur connecté depuis localStorage
      const user = JSON.parse(localStorage.getItem('user'))

      await modifierMotDePasse({
        utilisateur_id:      user.utilisateur_id,
        ancien_mot_de_passe: old,
        nouveau_mot_de_passe: nw
      })

      setSubmitMessage(t('auth.passwordUpdated') || 'Mot de passe modifié avec succès !')
      setSubmitMessageType('success')
      setFormValues({ oldPassword: '', newPassword: '', confirmPassword: '' })
      setTimeout(() => navigate('/mdp-change'), 1500)

    } catch (err) {
      setSubmitMessage(err.message)
      setSubmitMessageType('error')
    }
  }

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
  const LockIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="11" width="16" height="9" rx="2" stroke="currentColor" strokeWidth="1.9" />
      <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
    </svg>
  )

  const fields = [
    { id: 'oldPassword',     label: t('auth.oldPassword'),     placeholder: '....................' },
    { id: 'newPassword',     label: t('auth.newPasswordLabel'), placeholder: t('auth.newPasswordPlaceholder') || 'Créer un nouveau mot de passe' },
    { id: 'confirmPassword', label: t('auth.confirmPasswordLabel'), placeholder: t('auth.confirmPlaceholder') },
  ]

  return (
    <div className="page">
      <AuthNavbar />
      <img src={background} alt="background" className="background" />
      <form className="inside_page" onSubmit={handleSubmit}>
        <h1>{t('auth.modifyPasswordTitle')}<br />{''}</h1>

        {fields.map(({ id, label, placeholder }) => (
          <div className="field" key={id}>
            <label htmlFor={id}>{label}</label>
            <div className="input_wrapper">
              <span className="lock_icon" aria-hidden="true"><LockIcon /></span>
              <input id={id} type={showPassword[id] ? 'text' : 'password'}
                placeholder={placeholder} value={formValues[id]}
                onChange={handleInputChange} />
              <button type="button" className="right_icon"
                onClick={() => togglePasswordVisibility(id)}
                onMouseDown={e => e.preventDefault()}>
                {showPassword[id] ? <EyeOpen /> : <EyeClosed />}
              </button>
            </div>
          </div>
        ))}

        {submitMessage && (
          <p className={`form_feedback ${submitMessageType === 'success' ? 'success' : 'error'}`}>
            {submitMessage}
          </p>
        )}

        <button className="modifier_btn" type="submit">{t('auth.submitModify')}</button>
      </form>
    </div>
  )
}

export default ModifierMDP
