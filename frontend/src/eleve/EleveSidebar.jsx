import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function EleveSidebar({ activePage, setActivePage, sidebarOpen = false, onCloseSidebar }) {
  const [showLogout, setShowLogout] = useState(false)
  const navigate = useNavigate()

  const handleDeconnexion = () => {
    setShowLogout(false)
    navigate('/')
  }

  // ── Fix : navigation d'abord, fermeture après petit délai
  const handlePageChange = (page) => {
    setActivePage(page)
    setTimeout(() => {
      if (onCloseSidebar) onCloseSidebar()
    }, 10)
  }

  return (
    <>
      {/* ===== MODAL DECONNEXION ===== */}
      {showLogout && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.45)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 999
        }}>
          <div style={{
            background: '#fff', borderRadius: 16,
            padding: '36px 40px', maxWidth: 400, width: '90%',
            textAlign: 'center',
            boxShadow: '0 8px 32px rgba(0,0,0,0.15)'
          }}>
            <div style={{ marginBottom: 14 }}>
              <svg width="52" height="52" viewBox="0 0 24 24" fill="none">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"
                  stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="16 17 21 12 16 7"
                  stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="21" y1="12" x2="9" y2="12"
                  stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 style={{ fontSize:'1.05rem', fontWeight:700, color:'#1a1a2e', marginBottom:8 }}>
              Déconnexion
            </h3>
            <p style={{ fontSize:'0.85rem', color:'#6b7280', marginBottom:26 }}>
              Êtes-vous sûr(e) de vouloir vous déconnecter ?
            </p>
            <div style={{ display:'flex', gap:12, justifyContent:'center' }}>
              <button
                type="button"
                onClick={() => setShowLogout(false)}
                style={{
                  padding:'10px 26px', borderRadius:8,
                  border:'1.5px solid #e5e9f5', background:'#fff',
                  cursor:'pointer', fontFamily:'Poppins, sans-serif',
                  fontSize:'0.85rem', fontWeight:600, color:'#1a1a2e',
                }}
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleDeconnexion}
                style={{
                  padding:'10px 26px', borderRadius:8,
                  border:'none', background:'#f97316',
                  color:'#fff', cursor:'pointer',
                  fontFamily:'Poppins, sans-serif',
                  fontSize:'0.85rem', fontWeight:600,
                }}
              >
                Se déconnecter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===== SIDEBAR ===== */}
      <aside
        className={`eleve-sidebar ${sidebarOpen ? 'open' : ''}`}
        onClick={e => e.stopPropagation()}
      >
        <nav className="eleve-sidebar-nav">
          <p className="esidebar-label">Mon espace</p>

          <button
            type="button"
            className={`esidebar-item ${activePage === 'profil' ? 'active' : ''}`}
            onClick={() => handlePageChange('profil')}
          >
            <svg className="eico" viewBox="0 0 24 24" fill="none"
              stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4"/>
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
            </svg>
            Profil
          </button>

          <button
            type="button"
            className={`esidebar-item ${activePage === 'prediction' ? 'active' : ''}`}
            onClick={() => handlePageChange('prediction')}
          >
            <svg className="eico" viewBox="0 0 24 24" fill="none"
              stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
              <polyline points="16 7 22 7 22 13"/>
            </svg>
            Nouvelle prédiction
          </button>

          <button
            type="button"
            className={`esidebar-item ${activePage === 'historique' ? 'active' : ''}`}
            onClick={() => handlePageChange('historique')}
          >
            <svg className="eico" viewBox="0 0 24 24" fill="none"
              stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            Historique
          </button>

          <button
            type="button"
            className={`esidebar-item ${activePage === 'rapport' ? 'active' : ''}`}
            onClick={() => handlePageChange('rapport')}
          >
            <svg className="eico" viewBox="0 0 24 24" fill="none"
              stroke="#C084FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
            Exporter rapport
          </button>
        </nav>

        <div className="eleve-sidebar-logout">
          <button
            type="button"
            className="esidebar-item"
            onClick={() => setShowLogout(true)}
          >
            <svg className="eico" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Déconnexion
          </button>
        </div>
      </aside>
    </>
  )
}

export default EleveSidebar