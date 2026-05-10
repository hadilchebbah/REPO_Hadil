import { useState } from "react";
import { useLanguage } from "../../i18n/LanguageContext";
import Sidebar from "../../components/admin/Sidebar";
import TopBar from "../../components/admin/TopBar";
import DashboardPage from "./DashboardPage";
import ElevesGestion  from './ElevesGestion'
import EtabGestion    from './EtabGestion'
import EtabCreation   from './EtabCreation'
import ModelesAI from './Modelesai'
import StatistiquesGlobales from './StatistiquesGlobales'
import '../../styles/admin-dark.css'

export default function AdminLayout() {
  const { language } = useLanguage();
  const [activeKey, setActiveKey] = useState("dashboard");

  const renderContent = () => {
    switch (activeKey) {
      case "dashboard":       return <DashboardPage />
      case "eleves-chercher": return <ElevesGestion />
      case "etab-chercher":   return <EtabGestion />
      case "etab-creation":   return <EtabCreation />
      case "modele":          return <ModelesAI />
      case "stats":           return <StatistiquesGlobales />
      default:
        return (
          <div style={{ padding: 28, background: "#E0ECFD", minHeight: "100%" }}>
            <h2 style={{ color: "#111827" }}>{language === 'en' ? 'Page' : 'Page'} : {activeKey}</h2>
            <p style={{ color: "#6b7280" }}>{language === 'en' ? 'This section is under development.' : 'Cette section est en cours de développement.'}</p>
          </div>
        )
    }
  }

  return (
    <div className="admin-layout-root">

      {/* Navbar full width en haut */}
      <TopBar adminName="Admin" adminEmail="Administrateur@gmail.com" />

      {/* Sidebar + Contenu */}
      <div className="admin-layout-body">

        {/* Sidebar — toujours dans le DOM pour que hamburger fonctionne */}
        <Sidebar
          activeKey={activeKey}
          setActiveKey={setActiveKey}
          onLogout={() => alert(language === 'en' ? 'Logging out...' : 'Déconnexion...')}
        />

        {/* Zone de contenu principale */}
        <main className="admin-main">
          {renderContent()}
        </main>

      </div>

      <style>{`
        /* ── Reset box-sizing ── */
        *, *::before, *::after { box-sizing: border-box; }

        /* ── Racine : colonne verticale pleine hauteur ── */
        .admin-layout-root {
          display: flex;
          flex-direction: column;
          height: 100vh;
          overflow: hidden;
        }

        /* ── Corps : sidebar + contenu côte à côte ── */
        .admin-layout-body {
          display: flex;
          flex: 1;
          overflow: hidden;
          min-height: 0;
        }

        /* ── Contenu principal ── */
        .admin-main {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
          background: #E0ECFD;
          min-width: 0;
        }

        /* ══════════════════════════════
           Mobile (≤ 768px)
           Le sidebar desktop se cache via
           .sidebar-desktop dans Sidebar.jsx
           Le hamburger reste visible car
           Sidebar est toujours dans le DOM
        ══════════════════════════════ */
        @media (max-width: 768px) {
          .admin-main {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}