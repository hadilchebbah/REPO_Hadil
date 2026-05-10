import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import { useTheme } from '../i18n/ThemeContext'
import LanguageSwitcher from '../components/LanguageSwitcher'
import './Authnavbar.css'

function AuthNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { t } = useLanguage()
  const { dark, toggleTheme } = useTheme()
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
          {t('auth.home')}
        </button>

        <LanguageSwitcher
          className="auth-nav-btn auth-nav-btn-ghost"
          style={{ minWidth: 54 }}
        />

        {/* Dark / Light Mode */}
        <button
          type="button"
          onClick={toggleTheme}
          className="auth-nav-btn auth-nav-btn-ghost"
          aria-label="Changer le thème"
          style={{ minWidth: 40, textAlign: 'center' }}
        >
          {dark ? '☀️' : '🌙'}
        </button>

        {/* Se connecter */}
        <button
          onClick={() => goTo('/login')}
          className="auth-nav-btn auth-nav-btn-outline"
        >
          {t('auth.login')}
        </button>

        {/* S'inscrire */}
        <button
          onClick={() => goTo('/inscription')}
          className="auth-nav-btn auth-nav-btn-primary"
        >
          {t('auth.signup')}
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