import { useState } from "react";
import Sidebar from "../../components/admin/Sidebar";
import TopBar from "../../components/admin/TopBar";
import DashboardPage from "./DashboardPage";

export default function AdminLayout() {
  const [activeKey, setActiveKey] = useState("dashboard");

  const renderContent = () => {
    switch (activeKey) {
      case "dashboard": return <DashboardPage />;
      default:
        return (
          <div style={{ padding: 28, background: "#E0ECFD", minHeight: "100%" }}>
            <h2 style={{ color: "#111827" }}>Page : {activeKey}</h2>
            <p style={{ color: "#6b7280" }}>Cette section est en cours de développement.</p>
          </div>
        );
    }
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden" }}>

      {/* Navbar full width en haut */}
      <TopBar adminName="Admin" adminEmail="Administrateur@gmail.com" />

      {/* Sidebar + Contenu en dessous */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>

        {/* Sidebar scroll indépendant */}
        <div style={{ width: 260, overflowY: "auto", flexShrink: 0 }}>
          <Sidebar
            activeKey={activeKey}
            setActiveKey={setActiveKey}
            onLogout={() => alert("Déconnexion...")}
          />
        </div>

        {/* Contenu scroll indépendant */}
        <main style={{ flex: 1, overflowY: "auto", background: "#E0ECFD" }}>
          {renderContent()}
        </main>

      </div>
    </div>
  );
}