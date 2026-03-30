import { TrendingUp } from "lucide-react";

export default function StatCard({ label, value, trend }) {
  return (
    <div style={{
      background: "#ffffff", borderRadius: 14, padding: "22px 26px",
      border: "1px solid #dbeafe", flex: 1, minWidth: 0,
      boxShadow: "0 1px 4px rgba(30,64,175,0.06)",
    }}>
      <div style={{ fontSize: 32, fontWeight: 800, color: "#111827", marginBottom: 6 }}>
        {value.toLocaleString("fr-FR")}
      </div>
      <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 10 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, color: "#22c55e", fontWeight: 500 }}>
        <TrendingUp size={13} />
        <span>↑ {trend} ce mois</span>
      </div>
    </div>
  );
}