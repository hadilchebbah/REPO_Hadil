import background from '../assets/background_img.jpg'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthNavbar from './AuthNavbar'
import './MDP_oub.css'

function MDPoubliee() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('MDP oublié:', { email: email.trim() })
    navigate('/verification')
    setEmail('')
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
          <button className="send_btn" type="submit">Envoyer code</button>
          <a href="/login" className="retour_vers_cnx">← Retour vers connexion</a>
        </form>
      </div>
    </div>
  )
}

export default MDPoubliee