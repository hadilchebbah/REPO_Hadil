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
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <Sidebar activeKey={activeKey} setActiveKey={setActiveKey} onLogout={() => alert("Déconnexion...")} />

      {/* Contenu principal avec sa propre navbar */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <TopBar adminName="Admin" adminEmail="Administrateur@gmail.com" />
        <main style={{ flex: 1, overflowY: "auto" }}>
          {renderContent()}
        </main>
      </div>
    </div>
  );
}