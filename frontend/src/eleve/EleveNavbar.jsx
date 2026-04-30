function EleveNavbar() {
  // ✅ Lire l'utilisateur connecté depuis localStorage
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const prenom = user.full_name?.split(' ')[0] || 'Élève'
  const email  = user.email || ''

  return (
    <header className="eleve-navbar">
      <a href="/" className="enavbar-logo">
        <img src="/logo.png" alt="PrediNajah" />
      </a>

      <div className="enavbar-profile">
        <div className="eprofile-avatar">
          {prenom.charAt(0).toUpperCase()}
        </div>
        <div className="eprofile-info">
          <div className="eprofile-name">{prenom}</div>
          <div className="eprofile-email">{email}</div>  {/* ✅ email réel */}
        </div>
        <span className="eprofile-chev">▼</span>
      </div>
    </header>
  )
}

export default EleveNavbar