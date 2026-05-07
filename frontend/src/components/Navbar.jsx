import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Navbar() {
  const [activeLink, setActiveLink] = useState('accueil')
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()

  

  // Détecte la section visible pendant le scroll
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
      {
        rootMargin: '-40% 0px -40% 0px', // déclenche quand la section est dans les 20% centraux
        threshold: 0,
      }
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