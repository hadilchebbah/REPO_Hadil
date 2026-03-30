const eleveConnecte = {
  prenom: 'Imene',
  email:  'imene@example.com',
}

function EleveNavbar() {
  return (
    <header className="eleve-navbar">
      <a href="/" className="enavbar-logo">
        <img src="/logo.png" alt="PrediNajah" />
      </a>

      <div className="enavbar-profile">
        {/* Cercle couleur #5866D6 */}
        <div className="eprofile-avatar">
          {eleveConnecte.prenom.charAt(0).toUpperCase()}
        </div>
        <div className="eprofile-info">
          <div className="eprofile-name">{eleveConnecte.prenom}</div>
          <div className="eprofile-email">{eleveConnecte.email}</div>
        </div>
        <span className="eprofile-chev">▼</span>
      </div>
    </header>
  )
}

export default EleveNavbar