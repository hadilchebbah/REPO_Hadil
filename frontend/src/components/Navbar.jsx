import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { useTheme } from '../i18n/ThemeContext'
import LanguageSwitcher from './LanguageSwitcher'

function Navbar() {
  const [activeLink, setActiveLink] = useState('accueil')
  const [mobileOpen, setMobileOpen] = useState(false)
  const { t } = useLanguage()
  const { dark, toggleTheme } = useTheme()
  const navigate = useNavigate()

  useEffect(() => {
    const sections = [
      { id: 'accueil',          nav: 'accueil' },
      { id: 'apropos',          nav: 'apropos' },
      { id: 'apropos-probleme', nav: 'apropos' },
      { id: 'apropos-solution', nav: 'apropos' },
      { id: 'predire',          nav: 'apropos' },
      { id: 'contact',          nav: 'contact' },
    ]

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const found = sections.find(s => s.id === entry.target.id)
            if (found) setActiveLink(found.nav)
          }
        })
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    )

    sections.forEach(s => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const handleNavClick = (e, target) => {
    if (target === 'predire') {
      e.preventDefault()
      navigate('/predire')
      setMobileOpen(false)
      return
    }
    setActiveLink(target)
    setMobileOpen(false)
  }

  return (
    <nav className="navbar">
      <a href="/" className="navbar-logo">
        <img src="/logo.png" alt="PrediNajah Logo" className="logo-img" />
      </a>

      <ul className={"navbar-links" + (mobileOpen ? ' open' : '')}>
        <li>
          <a href="#accueil" className={activeLink === 'accueil' ? 'active' : ''}
            onClick={e => handleNavClick(e, 'accueil')}>{t('nav.accueil')}</a>
        </li>
        <li>
          <a href="#apropos" className={activeLink === 'apropos' ? 'active' : ''}
            onClick={e => handleNavClick(e, 'apropos')}>{t('nav.apropos')}</a>
        </li>
        <li>
          <a href="/predire" className={activeLink === 'predire' ? 'active' : ''}
            onClick={e => handleNavClick(e, 'predire')}>{t('nav.predire')}</a>
        </li>
        <li>
          <a href="#contact" className={activeLink === 'contact' ? 'active' : ''}
            onClick={e => handleNavClick(e, 'contact')}>{t('nav.contact')}</a>
        </li>
        <li className="mobile-login-item">
          <a href="/login" onClick={() => setMobileOpen(false)}>{t('nav.login')}</a>
        </li>

        {/* ✅ Langue + Thème dans le menu mobile */}
        <li className="mobile-lang-item">
          <LanguageSwitcher fullText={true} />
          <button onClick={toggleTheme} className="navbar-theme-btn" aria-label="Changer le thème">
            {dark ? '☀️' : '🌙'}
          </button>
        </li>
      </ul>

      <div className="navbar-desktop-btns" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <LanguageSwitcher
          className="btn-login"
          style={{ minWidth: 54, textAlign: 'center' }}
        />
        <button onClick={toggleTheme} className="navbar-theme-btn" aria-label="Changer le thème">
          {dark ? '☀️' : '🌙'}
        </button>
        <a href="/login" className="btn-login">{t('nav.login')}</a>
      </div>

      <button
        className="mobile-menu-btn navbar-mobile-menu"
        aria-label="Menu"
        onClick={() => setMobileOpen(v => !v)}
      >
        <span className="bar" />
        <span className="bar" />
        <span className="bar" />
      </button>
    </nav>
  )
}

export default Navbar