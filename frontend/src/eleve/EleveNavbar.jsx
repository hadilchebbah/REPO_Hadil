import { useLanguage } from '../i18n/LanguageContext';
import LanguageSwitcher from '../components/LanguageSwitcher';
import { useTheme } from '../i18n/ThemeContext';

const eleveConnecte = {
  prenom: 'Imene',
  email:  'imene@example.com',
}

function EleveNavbar({ sidebarOpen = false, onToggleSidebar }) {
  const { language } = useLanguage();
  const { dark, toggleTheme } = useTheme();
  const user   = JSON.parse(localStorage.getItem('user') || '{}')
  const name   = user.full_name || eleveConnecte.prenom
  const email  = user.email    || eleveConnecte.email
  const avatar = String(name).charAt(0).toUpperCase()

  return (
    <header className="eleve-navbar">
      {/* Hamburger — visible uniquement mobile */}
      <button
        type="button"
        className="mobile-sidebar-toggle"
        aria-label={sidebarOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        aria-expanded={sidebarOpen}
        onClick={onToggleSidebar}
      >
        <span />
        <span />
        <span />
      </button>

      <a href="/" className="enavbar-logo">
        <img src="/logo.png" alt="PrediNajah" />
      </a>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 'auto' }}>
        <div>
          <LanguageSwitcher />
        </div>

        {/* ── Bouton Dark / Light Mode ── */}
        <button onClick={toggleTheme} className="theme-toggle-btn" aria-label="Changer le thème">
          {dark ? '☀️' : '🌙'}
        </button>

        <div className="enavbar-profile">
          <div className="eprofile-avatar">{avatar}</div>
          <div className="eprofile-info">
            <div className="eprofile-name">{name}</div>
            <div className="eprofile-email">{email}</div>
          </div>
          <span className="eprofile-chev">▼</span>
        </div>
      </div>
    </header>
  )
}

export default EleveNavbar