import { ArrowUpRight } from "lucide-react";

export default function StatCard({ label, value, trend, icon: Icon, iconBg = "#dbeafe", iconColor = "#1E40AF" }) {
  return (
    <div style={{
      background: "#ffffff", borderRadius: 14, padding: "22px 26px",
      border: "1px solid #dbeafe", flex: 1, minWidth: 0,
      boxShadow: "0 1px 4px rgba(30,64,175,0.06)",
    }}>
      {Icon && (
        <div style={{
          width: 40, height: 40, borderRadius: 10,
          background: iconBg,
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 14,
        }}>
          <Icon size={20} color={iconColor} />
        </div>
      )}
      <div style={{ fontSize: 32, fontWeight: 800, color: "#111827", marginBottom: 4 }}>
        {typeof value === "number" ? value.toLocaleString("fr-FR") : value}
      </div>
      <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 10 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 13, color: "#22c55e", fontWeight: 500 }}>
        <ArrowUpRight size={14} />
        <span>+{trend} ce mois</span>
      </div>
    </div>
  );
}