import { useState } from 'react'
import '../../eleve.css'
import EtabNavbar from '../../Etablissement/Etab_navbar'
import Sidebar from '../../Etablissement/Sidebar'
import Profil from '../../Etablissement/Profil'
import ImporterDataSet from '../../Etablissement/importer_data_set'
import HistoriqueP1 from '../../Etablissement/historique_P1'
import HistoriqueDataset from '../../Etablissement/historique_dataset'
import ResultatPredit from '../../Etablissement/ResulatatPredit'
import InformationEleve from "../../Etablissement/Information_d'eleve"
import StatistiquesEtablissement from '../../Etablissement/Statistiques_etablissement'

export default function EtabLayout() {
  const [activePage, setActivePage] = useState('profil')
  const [showDatasetDetails, setShowDatasetDetails] = useState(false)
  const [showStudentDetails, setShowStudentDetails] = useState(false)
  const [selectedDataset, setSelectedDataset] = useState(null)
  const [selectedStudent, setSelectedStudent] = useState(null)

  const handleNavigate = (page) => {
    setShowDatasetDetails(false)
    setShowStudentDetails(false)
    setActivePage(page)
  }

  const handleOpenDatasetDetails = (dataset) => {
    setSelectedDataset(dataset || null)
    setShowDatasetDetails(true)
    setShowStudentDetails(false)
  }

  const handleOpenStudentDetails = (student) => {
    setSelectedStudent(student || null)
    setShowStudentDetails(true)
  }

  const handleImportGenerated = (result) => {
    setSelectedDataset({
      dataset_id: result?.dataset_id,
      fileName: result?.nom_fichier,
      students: result?.nombre_eleves,
      format: result?.nom_fichier?.split('.').pop()?.toUpperCase() || ''
    })
    setShowDatasetDetails(true)
    setShowStudentDetails(false)
    setActivePage('predictions')
  }

  return (
    <div
      className="eleve-layout"
      style={{
        '--nav-h': '74px',
        '--sidebar-w': '265px',
        height: '100vh',
        overflow: 'hidden'
      }}
    >
      <EtabNavbar />
      <div className="eleve-body" style={{ marginTop: 'var(--nav-h)', height: 'calc(100vh - var(--nav-h))', minHeight: 'calc(100vh - var(--nav-h))', overflow: 'hidden' }}>
        <Sidebar activeItem={activePage} onNavigate={handleNavigate} />
        <main className="eleve-main" style={{ marginLeft: 'var(--sidebar-w)', minWidth: 0, height: 'calc(100vh - var(--nav-h))', overflowY: 'auto' }}>
          {activePage === 'profil' && !showDatasetDetails && !showStudentDetails && (
            <Profil
              onGeneratePredictions={() => handleNavigate('predictions')}
              onViewHistory={() => handleNavigate('historique')}
              onChangePassword={() => window.location.assign('/modifier-mdp')}
            />
          )}

          {activePage === 'predictions' && !showDatasetDetails && !showStudentDetails && (
            <ImporterDataSet onGenerate={handleImportGenerated} />
          )}

          {activePage === 'predictions' && showDatasetDetails && !showStudentDetails && (
            <ResultatPredit
              selectedDataset={selectedDataset}
              onBack={() => setShowDatasetDetails(false)}
              onViewStudentDetails={handleOpenStudentDetails}
            />
          )}

          {activePage === 'historique' && !showDatasetDetails && !showStudentDetails && (
            <HistoriqueP1
              onViewDetails={handleOpenDatasetDetails}
              onBack={() => handleNavigate('profil')}
            />
          )}

          {activePage === 'historique' && showDatasetDetails && !showStudentDetails && (
            <HistoriqueDataset
              selectedDataset={selectedDataset}
              onBack={() => setShowDatasetDetails(false)}
              onViewStudentDetails={handleOpenStudentDetails}
            />
          )}

          {activePage === 'historique' && showStudentDetails && (
            <InformationEleve
              selectedStudent={selectedStudent}
              onBack={() => setShowStudentDetails(false)}
            />
          )}

          {activePage === 'predictions' && showStudentDetails && (
            <InformationEleve
              selectedStudent={selectedStudent}
              onBack={() => setShowStudentDetails(false)}
            />
          )}

          {activePage === 'statistiques' && !showDatasetDetails && !showStudentDetails && (
            <StatistiquesEtablissement />
          )}
        </main>
      </div>
    </div>
  )
}
