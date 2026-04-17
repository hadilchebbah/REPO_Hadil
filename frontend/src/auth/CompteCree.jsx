import background from '../assets/background_img.jpg'
import { useNavigate } from 'react-router-dom'
import AuthNavbar from './AuthNavbar'
import './Compte_cree.css'

function CompteCree() {
  const navigate = useNavigate()
  return (
    <div className="page">
      <AuthNavbar />
      <img src={background} alt="background" className="background" />
      <div className='card'>
        <h1>Compte crée!</h1>
        <p className='beinvenue'>Bienvenu(e) à</p>
        <p className='brand'>
          <span className='predi'>Predi</span>
          <span className='najah'>Najah</span>
        </p>
        <button className="cont_btn" onClick={() => navigate('/eleve')}>Continuer</button>
      </div>
    </div>
  )
}

export default CompteCree