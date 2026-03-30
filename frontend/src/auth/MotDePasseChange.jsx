import background from '../assets/background_img.jpg'
import { useNavigate } from 'react-router-dom'
import AuthNavbar from './AuthNavbar'
import './MotDePasse_change.css'

function MotDePasseChange() {
  const navigate = useNavigate()
  return (
    <div className="page">
      <AuthNavbar />
      <img src={background} alt="background" className="background" />
      <div className="card">
        <h1>Mot de passe changé!</h1>
        <p className="subtitle">
          Votre mot de passe<br />
          a été réinitialisé<br />
          <span className="bold-line">avec succès!</span>
        </p>
        <button className="cont_btn" onClick={() => navigate('/login')}>Continuer</button>
      </div>
    </div>
  )
}

export default MotDePasseChange