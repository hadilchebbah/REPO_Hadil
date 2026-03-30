import background from '../assets/background_img.jpg'
import { useNavigate } from 'react-router-dom'
import AuthNavbar from './AuthNavbar'
import './Nv_MDP.css'

function NvMdp() {
  const navigate = useNavigate()

  return (
    <div className="nv-page">
      <AuthNavbar />
      <img src={background} alt="background" className="nv-background" />
      <div className="nv-card">
        <h1 className="nv-title">Creer un nouveau<br />mot de passe</h1>

        <div className="nv-field">
          <label htmlFor="newPassword">Nouveau mot de passe</label>
          <div className="nv-input-wrapper">
            <span className="nv-lock-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="11" width="16" height="9" rx="2" stroke="currentColor" strokeWidth="1.9" />
                <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
              </svg>
            </span>
            <input id="newPassword" type="password" placeholder="...................." />
            <span className="nv-right-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" stroke="currentColor" strokeWidth="1.9" />
                <circle cx="12" cy="12" r="2.8" fill="currentColor" />
              </svg>
            </span>
          </div>
        </div>

        <div className="nv-field">
          <label htmlFor="confirmPassword">Confirmer mot de passe</label>
          <div className="nv-input-wrapper">
            <span className="nv-lock-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="4" y="11" width="16" height="9" rx="2" stroke="currentColor" strokeWidth="1.9" />
                <path d="M8 11V8a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
                <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
              </svg>
            </span>
            <input id="confirmPassword" type="password" placeholder="Entrez a nouveau le mot de passe" />
            <span className="nv-right-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" stroke="currentColor" strokeWidth="1.9" />
                <circle cx="12" cy="12" r="2.8" fill="currentColor" />
              </svg>
            </span>
          </div>
        </div>

        <button className="nv-reset-btn" onClick={() => navigate('/mdp-change')}>Reinitialiser</button>
      </div>
    </div>
  )
}

export default NvMdp