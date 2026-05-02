import { useState } from 'react'
import '../eleve.css'
import EleveNavbar             from '../eleve/EleveNavbar'
import EleveSidebar            from '../eleve/EleveSidebar'
import EleveProfil             from '../eleve/EleveProfil'
import EleveNouvellePrediction from '../eleve/EleveNouvellePrediction'
import EleveHistorique         from '../eleve/EleveHistorique'

function ComingSoon({ titre }) {
  return (
    <div className="eleve-content" style={{
      display:'flex', alignItems:'center',
      justifyContent:'center', minHeight:'60vh'
    }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ fontSize:'3rem', marginBottom:16 }}>🚧</div>
        <h2 style={{ color:'#1E40AF', marginBottom:8 }}>{titre}</h2>
        <p style={{ color:'#6b7280' }}>Cette section sera disponible prochainement.</p>
      </div>
    </div>
  )
}

function EleveDashboard() {
  const [activePage,  setActivePage]  = useState('profil')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleToggleSidebar = () => setSidebarOpen(prev => !prev)

  // ── Fix : délai court pour laisser setActivePage s'appliquer avant de fermer
  const handleCloseSidebar = () => {
    setTimeout(() => setSidebarOpen(false), 10)
  }

  return (
    <div className="eleve-layout">
      <EleveNavbar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={handleToggleSidebar}
      />

      {/* Overlay — visible uniquement mobile quand sidebar ouverte */}
      {sidebarOpen && (
        <div
          className="eleve-sidebar-overlay"
          onClick={handleCloseSidebar}
          style={{ pointerEvents: 'all' }}
        />
      )}

      <div className="eleve-body">
        <EleveSidebar
          activePage={activePage}
          setActivePage={setActivePage}
          sidebarOpen={sidebarOpen}
          onCloseSidebar={handleCloseSidebar}
        />
        <main className="eleve-main">
          {activePage === 'profil'     && <EleveProfil setActivePage={setActivePage} />}
          {activePage === 'prediction' && <EleveNouvellePrediction />}
          {activePage === 'historique' && <EleveHistorique />}
          {activePage === 'rapport'    && <ComingSoon titre="Exporter rapport" />}
        </main>
      </div>
    </div>
  )
}

export default EleveDashboard