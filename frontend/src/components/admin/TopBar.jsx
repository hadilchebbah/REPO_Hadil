import { ChevronDown } from "lucide-react";
import LanguageSwitcher from '../../components/LanguageSwitcher';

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
      {/* Logo — pushed right on mobile to leave room for hamburger */}
      <img
        src="/logo.png"
        alt="PrediNajah"
        className="topbar-logo"
        style={{ height: 40, objectFit: "contain" }}
      />

      {/* Right side: admin info + language switcher */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
          <div style={{
            width: 38, height: 38,
            background: "#1E40AF",
            borderRadius: "50%",
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <span style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>A</span>
          </div>
          <div className="topbar-admin-info">
            <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{adminName}</div>
            <div style={{ fontSize: 12, color: "#6b7280" }}>{adminEmail}</div>
          </div>
          <ChevronDown size={14} color="#6b7280" />
        </div>

        <div style={{ marginLeft: 4 }}>
          <LanguageSwitcher />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          /* Logo shifts right to not overlap the hamburger button */
          .topbar-logo {
            margin-left: 48px;
          }
          /* Hide email on small screens */
          .topbar-admin-info div:last-child {
            display: none;
          }
        }
        @media (max-width: 400px) {
          .topbar-admin-info {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}