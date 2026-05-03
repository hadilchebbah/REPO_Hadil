import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Navbar() {
  const [activeLink, setActiveLink] = useState('accueil')
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  

  // Détecte la section visible pendant le scroll
  useEffect(() => {
    const sections = ['accueil', 'apropos', 'contact']
    const handleScroll = () => {
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveLink(id)
            break
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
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
          <a
            href="#accueil"
            className={activeLink === 'accueil' ? 'active' : ''}
            onClick={e => handleNavClick(e, 'accueil')}
          >Accueil</a>
        </li>
        <li>
          <a
            href="#apropos"
            className={activeLink === 'apropos' ? 'active' : ''}
            onClick={e => handleNavClick(e, 'apropos')}
          >A propos</a>
        </li>
        <li>
          <a
            href="/predire"
            className={activeLink === 'predire' ? 'active' : ''}
            onClick={e => handleNavClick(e, 'predire')}
          >Predire</a>
        </li>
        <li>
          <a
            href="#contact"
            className={activeLink === 'contact' ? 'active' : ''}
            onClick={e => handleNavClick(e, 'contact')}
          >Contact</a>
        </li>
        <li className="mobile-login-item">
          <a
            href="/login"
            onClick={() => setMobileOpen(false)}
          >Se connecter</a>
        </li>
      </ul>

      <a href="/login" className="btn-login">Se connecter</a>

      <button
        className="mobile-menu-btn"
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