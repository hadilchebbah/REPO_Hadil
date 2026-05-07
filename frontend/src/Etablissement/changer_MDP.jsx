import background from '../assets/background_img.jpg';
import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import './Modifier_MDP.css';
import { changerMotDePasse } from '../services/etablissement.service'

function ModifierMDP() {
  const { language } = useLanguage();
  const [formValues, setFormValues] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState({
    oldPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  const [submitMessage, setSubmitMessage] = useState('');
  const [submitMessageType, setSubmitMessageType] = useState('');

  const handleInputChange = (event) => {
    const { id, value } = event.target;
    setFormValues((prev) => ({ ...prev, [id]: value }));
    if (submitMessage) {
      setSubmitMessage('');
      setSubmitMessageType('');
    }
  };

  const togglePasswordVisibility = (fieldName) => {
    setShowPassword((prev) => ({
      ...prev,
      [fieldName]: !prev[fieldName],
    }));
  };

 

// Dans le composant, ajoute cet import en haut
// Remplace le handleSubmit existant par :

const handleSubmit = async (event) => {
  event.preventDefault()

  const oldPwd     = formValues.oldPassword.trim()
  const newPwd     = formValues.newPassword.trim()
  const confirmPwd = formValues.confirmPassword.trim()

  if (!oldPwd || !newPwd || !confirmPwd) {
    setSubmitMessage(language === 'en' ? 'Please fill in all fields.' : 'Veuillez remplir tous les champs.')
    setSubmitMessageType('error')
    return
  }
  if (newPwd.length < 8) {
    setSubmitMessage(language === 'en' ? 'Password must be at least 8 characters.' : 'Le mot de passe doit contenir au moins 8 caractères.')
    setSubmitMessageType('error')
    return
  }
  if (newPwd !== confirmPwd) {
    setSubmitMessage(language === 'en' ? 'Passwords do not match.' : 'Les mots de passe ne correspondent pas.')
    setSubmitMessageType('error')
    return
  }

  try {
    await changerMotDePasse(oldPwd, newPwd)
    setSubmitMessage(language === 'en' ? 'Password changed successfully ✓' : 'Mot de passe modifié avec succès ✓')
    setSubmitMessageType('success')
    setFormValues({ oldPassword: '', newPassword: '', confirmPassword: '' })
  } catch (err) {
    setSubmitMessage(err.message)
    setSubmitMessageType('error')
  }
}

  return (
    <div className="page">
      <img src={background} alt="background" className="background" />
      <form className="inside_page" onSubmit={handleSubmit}>
        <h1>{language === 'en' ? 'Change Password' : 'Modifier le mot de'}<br />{language === 'en' ? '' : 'passe'}</h1>

        <div className="field">
          <label htmlFor="oldPassword">{language === 'en' ? 'Old Password' : 'Ancien mot de passe'}</label>
          <div className="input_wrapper">
            <span className="lock_icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="11" width="16" height="9" rx="2" stroke="currentColor" strokeWidth="1.9" />
                <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
              </svg>
            </span>
            <input
              id="oldPassword"
              type={showPassword.oldPassword ? 'text' : 'password'}
              placeholder="...................."
              value={formValues.oldPassword}
              onChange={handleInputChange}
              autoComplete="current-password"
            />
            <button
              type="button"
              className="right_icon"
              onClick={() => togglePasswordVisibility('oldPassword')}
              onMouseDown={(event) => event.preventDefault()}
              aria-label={showPassword.oldPassword ? (language === 'en' ? 'Hide password' : 'Masquer le mot de passe') : (language === 'en' ? 'Show password' : 'Afficher le mot de passe')}
            >
              {showPassword.oldPassword ? (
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

        <div className="field">
          <label htmlFor="newPassword">{language === 'en' ? 'New Password' : 'Nouveau mot de passe'}</label>
          <div className="input_wrapper">
            <span className="lock_icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="11" width="16" height="9" rx="2" stroke="currentColor" strokeWidth="1.9" />
                <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
              </svg>
            </span>
            <input
              id="newPassword"
              type={showPassword.newPassword ? 'text' : 'password'}
              placeholder={language === 'en' ? 'Create a new password' : 'Creer un nouveau mot de passe'}
              value={formValues.newPassword}
              onChange={handleInputChange}
              autoComplete="new-password"
            />
            <button
              type="button"
              className="right_icon"
              onClick={() => togglePasswordVisibility('newPassword')}
              onMouseDown={(event) => event.preventDefault()}
              aria-label={showPassword.newPassword ? (language === 'en' ? 'Hide password' : 'Masquer le mot de passe') : (language === 'en' ? 'Show password' : 'Afficher le mot de passe')}
            >
              {showPassword.newPassword ? (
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

        <div className="field">
          <label htmlFor="confirmPassword">{language === 'en' ? 'Confirm Password' : 'Confirmer mot de passe'}</label>
          <div className="input_wrapper">
            <span className="lock_icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="11" width="16" height="9" rx="2" stroke="currentColor" strokeWidth="1.9" />
                <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
              </svg>
            </span>
            <input
              id="confirmPassword"
              type={showPassword.confirmPassword ? 'text' : 'password'}
              placeholder={language === 'en' ? 'Re-enter the password' : 'Entrez a nouveau le mot de passe'}
              value={formValues.confirmPassword}
              onChange={handleInputChange}
              autoComplete="new-password"
            />
            <button
              type="button"
              className="right_icon"
              onClick={() => togglePasswordVisibility('confirmPassword')}
              onMouseDown={(event) => event.preventDefault()}
              aria-label={showPassword.confirmPassword ? (language === 'en' ? 'Hide password' : 'Masquer le mot de passe') : (language === 'en' ? 'Show password' : 'Afficher le mot de passe')}
            >
              {showPassword.confirmPassword ? (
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

        {submitMessage && (
          <p className={`form_feedback ${submitMessageType === 'success' ? 'success' : 'error'}`}>
            {submitMessage}
          </p>
        )}

        <button className="modifier_btn" type="submit">{language === 'en' ? 'Change' : 'Modifier'}</button>
      </form>
    </div>
  );
}

export default ModifierMDP;