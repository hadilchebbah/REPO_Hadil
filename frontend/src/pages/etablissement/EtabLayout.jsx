import { useState, useEffect } from 'react'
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
  const [sidebarOpen, setSidebarOpen] = useState(false)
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

  const handleSidebarToggle = (nextState) => {
    if (typeof nextState === 'boolean') {
      setSidebarOpen(nextState)
      return
    }
    setSidebarOpen(prev => !prev)
  }

  // Responsive nav height: desktop 74px, mobile 54px
  const [navH, setNavH] = useState(typeof window !== 'undefined' && window.innerWidth <= 920 ? '54px' : '74px')
  useEffect(() => {
    const onResize = () => setNavH(window.innerWidth <= 920 ? '54px' : '74px')
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <div
      className="eleve-layout"
      style={{
        '--nav-h': navH,
        '--sidebar-w': '265px',
        minHeight: '100dvh'
      }}
    >
      <EtabNavbar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={handleSidebarToggle}
      />
      <div
        className="eleve-body"
        style={{
          minHeight: 'calc(100dvh - var(--nav-h))'
        }}
      >
        <Sidebar
          activeItem={activePage}
          onNavigate={handleNavigate}
          isOpen={sidebarOpen}
          onToggleSidebar={handleSidebarToggle}
        />
        <main
          className="eleve-main"
          style={{
            marginLeft: 'var(--sidebar-w)',
            minWidth: 0,
            minHeight: 'calc(100dvh - var(--nav-h))',
            overflowY: 'auto',
            overflowX: 'hidden',
            WebkitOverflowScrolling: 'touch'
          }}
        >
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
