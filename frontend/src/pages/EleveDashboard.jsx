import { useState } from 'react'
import '../eleve.css'
import EleveNavbar             from '../eleve/EleveNavbar'
import EleveSidebar            from '../eleve/EleveSidebar'
import EleveProfil             from '../eleve/EleveProfil'
import EleveNouvellePrediction from '../eleve/EleveNouvellePrediction'
import EleveHistorique         from '../eleve/EleveHistorique'
import EleveExporterRapport    from '../eleve/EleveExporterRapport'

function EleveDashboard() {
  const [activePage, setActivePage] = useState('profil')

  return (
    <div className="eleve-layout">
      <EleveNavbar />
      <div className="eleve-body">
        <EleveSidebar activePage={activePage} setActivePage={setActivePage} />
        <main className="eleve-main">
          {activePage === 'profil'     && <EleveProfil setActivePage={setActivePage} />}
          {activePage === 'prediction' && <EleveNouvellePrediction />}
          {activePage === 'historique' && <EleveHistorique />}
          {activePage === 'rapport'    && <EleveExporterRapport />}
        </main>
      </div>
    </div>
  )
}

export default EleveDashboard
