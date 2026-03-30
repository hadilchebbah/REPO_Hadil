function Navbar() {
  return (
    <nav className="navbar">
      <a href="#" className="navbar-logo">
        <img src="/logo.png" alt="PrediNajah Logo" className="logo-img" />
      </a>

      <ul className="navbar-links">
        <li><a href="#accueil" className="active">Accueil</a></li>
        <li><a href="#apropos">A propos</a></li>
        <li><a href="#predire">Predire</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>

      <a href="#login" className="btn-login">Se connecter</a>
    </nav>
  )
}

export default Navbar