import { ChevronDown } from "lucide-react";

export default function TopBar({ adminName = "Admin", adminEmail = "Administrateur@gmail.com" }) {
  return (
    <div style={{
      height: 64, background: "#ffffff",
      borderBottom: "1px solid #e5e7eb",
      display: "flex", alignItems: "center",
      justifyContent: "space-between",
      padding: "0 28px",
      position: "sticky", top: 0, zIndex: 10,
    }}>
      {/* Logo */}
      <img src="/logo.png" alt="PrediNajah" style={{ height: 40, objectFit: "contain" }} />

      {/* Admin info */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
        <div style={{
          width: 38, height: 38,
          background: "#1E40AF",
          borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>A</span>
        </div>
        <div>
          <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{adminName}</div>
          <div style={{ fontSize: 12, color: "#6b7280" }}>{adminEmail}</div>
        </div>
        <ChevronDown size={14} color="#6b7280" />
      </div>
    </div>
  );
}