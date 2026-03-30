import StatCard from "../../components/admin/StatCard";
import RecentUsersTable from "../../components/admin/RecentUsersTable";

const stats = [
  { label: "Élèves inscrits",        value: 1284, trend: "+48" },
  { label: "Prédictions effectuées", value: 1240, trend: "+120" },
  { label: "Prédictions BEM",        value: 480,  trend: "+32" },
  { label: "Prédictions BAC",        value: 760,  trend: "+88" },
];

export default function DashboardPage() {
  return (
    <div style={{ padding: 28, background: "#E0ECFD", minHeight: "100%" }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, color: "#111827", margin: "0 0 4px" }}>
          Tableau de bord
        </h1>
        <p style={{ fontSize: 14, color: "#6b7280", margin: 0 }}>
          Bienvenue, voici un aperçu global de la plateforme
        </p>
      </div>
      <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
        {stats.map((s, i) => (
          <StatCard key={i} label={s.label} value={s.value} trend={s.trend} />
        ))}
      </div>
      <RecentUsersTable />
    </div>
  );
}