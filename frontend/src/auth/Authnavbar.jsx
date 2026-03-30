import { useNavigate } from 'react-router-dom'

function AuthNavbar() {
  const navigate = useNavigate()

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      height: 65,
      background: 'rgba(238, 244, 252, 0.7)',
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      borderBottom: '1px solid rgba(255,255,255,0.4)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 48px',
      zIndex: 500,
    }}>

      {/* Logo → retour accueil */}
      <a href="/" style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none' }}>
        <img src="/logo.png" alt="PrediNajah" style={{ height:36, objectFit:'contain' }} />
      </a>

      {/* Boutons droite */}
      <div style={{ display:'flex', alignItems:'center', gap:12 }}>

        {/* ← Accueil */}
        <button
          onClick={() => navigate('/')}
          style={{
            padding:'8px 20px', borderRadius:8,
            border:'none', background:'none',
            cursor:'pointer', fontFamily:'Poppins, sans-serif',
            fontSize:'0.85rem', fontWeight:600, color:'#2347c5',
          }}
        >
          ← Accueil
        </button>

        {/* Se connecter */}
        <button
          onClick={() => navigate('/login')}
          style={{
            padding:'8px 20px', borderRadius:8,
            border:'1.5px solid #c5d4ef',
            background:'rgba(255,255,255,0.6)',
            cursor:'pointer', fontFamily:'Poppins, sans-serif',
            fontSize:'0.85rem', fontWeight:600, color:'#2347c5',
          }}
        >
          Se connecter
        </button>

        {/* S'inscrire */}
        <button
          onClick={() => navigate('/inscription')}
          style={{
            padding:'8px 20px', borderRadius:8,
            border:'none',
            background:'linear-gradient(90deg, #1E48AF, #2356D4)',
            color:'#fff', cursor:'pointer',
            fontFamily:'Poppins, sans-serif',
            fontSize:'0.85rem', fontWeight:600,
          }}
        >
          S'inscrire
        </button>

      </div>
    </nav>
  )
}

export default AuthNavbar