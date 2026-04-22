import { demanderReinitialisation } from '../services/auth.service'  // 👈
import background from '../assets/background_img.jpg'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthNavbar from './AuthNavbar'
import './MDP_oub.css'

function MDPoubliee() {
  const navigate = useNavigate()
  const [email, setEmail]   = useState('')
  const [erreur, setErreur] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setErreur('')
    setLoading(true)
    try {
      await demanderReinitialisation({ email: email.trim() })

      // Sauvegarder l'email pour la page suivante
      localStorage.setItem('reset_email', email.trim())

      setEmail('')
      navigate('/verification')
    } catch (err) {
      setErreur(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <AuthNavbar />
      <img src={background} alt="background" className="background" />
      <div className='inside_page'>
        <h1>Mot de passe oublié ?</h1>
        <h2 className="subtitle">Pas de souci, on s'en occupe.<br /> Vous recevrez un code.</h2>
        <form onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="email">E-mail</label>
            <div className="input_wrapper">
              <span className="mail_icon">✉</span>
              <input id="email" type="email" placeholder="example@gmail.com"
                autoComplete="email" value={email}
                onChange={e => setEmail(e.target.value)} required />
            </div>
          </div>

          {erreur && (
            <p style={{ color: '#dc2626', fontSize: '0.85rem',
              marginBottom: '0.5rem', textAlign: 'center' }}>
              {erreur}
            </p>
          )}

          <button className="send_btn" type="submit" disabled={loading}>
            {loading ? 'Envoi...' : 'Envoyer code'}
          </button>
          <a href="/login" className="retour_vers_cnx">← Retour vers connexion</a>
        </form>
      </div>
    </div>
  )
}

export default MDPoubliee