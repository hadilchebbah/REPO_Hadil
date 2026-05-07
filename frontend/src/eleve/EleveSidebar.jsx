import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getProfil } from '../services/user.service'
import { useLanguage } from '../i18n/LanguageContext'

function EleveSidebar({ activePage, setActivePage, sidebarOpen = false, onCloseSidebar }) {
  const [showLogout,    setShowLogout]    = useState(false)
  const [currentNiveau, setCurrentNiveau] = useState('BAC')
  const { t, language } = useLanguage()
  const navigate = useNavigate()

  const handleDeconnexion = () => {
    setShowLogout(false)
    navigate('/')
  }

  const handlePageChange = (page) => {
    setActivePage(page)
    setTimeout(() => {
      if (onCloseSidebar) onCloseSidebar()
    }, 10)
  }

  // ── Au montage : appel API profil pour obtenir la vraie classe (BEM ou BAC)
  // Même logique que EleveProfil.jsx → résultat garanti correct
  useEffect(() => {
    const chargerNiveau = async () => {
      try {
        const result = await getProfil()
        const classe = result?.data?.classe || result?.data?.niveau || 'BAC'
        setCurrentNiveau(classe)
        // Sync localStorage pour cohérence
        const u = JSON.parse(localStorage.getItem('user') || '{}')
        if (u.classe !== classe) {
          localStorage.setItem('user', JSON.stringify({ ...u, classe }))
        }
      } catch {
        // Fallback localStorage si l'API échoue
        const u = JSON.parse(localStorage.getItem('user') || '{}')
        setCurrentNiveau(u.classe || u.niveau || 'BAC')
      }
    }

    chargerNiveau()

    // Réagir aux mises à jour de profil dans le même onglet
    const onStorage = () => {
      const u = JSON.parse(localStorage.getItem('user') || '{}')
      if (u.classe) setCurrentNiveau(u.classe)
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const orientationPage  = currentNiveau === 'BEM' ? 'orientation-bem' : 'orientation-bac'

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
              {t('eleve.logout')}
            </h3>
            <p style={{ fontSize:'0.85rem', color:'#6b7280', marginBottom:26 }}>
              {language === 'en' ? 'Are you sure you want to log out?' : 'Êtes-vous sûr(e) de vouloir vous déconnecter ?'}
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
                {t('eleve.cancel')}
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
                {t('eleve.logout')}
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
          <p className="esidebar-label">{t('eleve.space')}</p>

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
            {t('eleve.profile')}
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
            {t('eleve.newPrediction')}
          </button>

          {/* ===== S'orienter — label dynamique BEM / BAC ===== */}
          <button
            type="button"
            className={`esidebar-item ${activePage === orientationPage ? 'active' : ''}`}
            onClick={() => handlePageChange(orientationPage)}
          >
            <svg className="eico" viewBox="0 0 24 24" fill="none"
              stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <polygon points="16.24,7.76 14.12,14.12 7.76,16.24 9.88,9.88"/>
            </svg>
            {currentNiveau === 'BEM' ? t('eleve.orientationBem') : t('eleve.orientationBac')}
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
            {t('eleve.history')}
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
            {t('eleve.report')}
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
            {t('eleve.logout')}
          </button>
        </div>
      </aside>
    </>
  )
}

export default EleveSidebar