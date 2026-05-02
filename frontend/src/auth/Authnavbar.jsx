import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import './Authnavbar.css'

function AuthNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const goTo = (path) => {
    setMenuOpen(false)
    navigate(path)
  }

  return (
    <nav className="auth-nav">

      {/* Logo → retour accueil */}
      <a href="/" className="auth-nav-logo" onClick={() => setMenuOpen(false)}>
        <img src="/logo.png" alt="PrediNajah" className="auth-nav-logo-img" />
      </a>

      {/* Boutons droite */}
      <div className={`auth-nav-actions ${menuOpen ? 'open' : ''}`}>

        {/* ← Accueil */}
        <button
          onClick={() => goTo('/')}
          className="auth-nav-btn auth-nav-btn-ghost"
        >
          ← Accueil
        </button>

        {/* Se connecter */}
        <button
          onClick={() => goTo('/login')}
          className="auth-nav-btn auth-nav-btn-outline"
        >
          Se connecter
        </button>

        {/* S'inscrire */}
        <button
          onClick={() => goTo('/inscription')}
          className="auth-nav-btn auth-nav-btn-primary"
        >
          S'inscrire
        </button>

      </div>

      <button
        className="auth-nav-menu-btn"
        aria-label="Menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(v => !v)}
      >
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>
    </nav>
  )
}

export default AuthNavbar