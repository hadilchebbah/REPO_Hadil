import { useState } from "react";
import {
  LayoutDashboard, Users, GraduationCap, Building2,
  BarChart2, Brain, TrendingUp, LogOut, ChevronDown,
  Search, Edit, Trash2, UserPlus,
} from "lucide-react";

const menuConfig = [
  {
    section: "PRINCIPAL",
    items: [
      { label: "Tableau de bord", icon: LayoutDashboard, key: "dashboard", iconColor: "#ffffff" },
    ],
  },
  {
    section: "GESTION",
    items: [
      {
        label: "Gestion utilisateurs",
        icon: Users,
        key: "users",
        iconColor: "#ffffff",
        children: [
          {
            label: "Élèves",
            icon: GraduationCap,
            key: "eleves",
            iconColor: "#22c55e",
            children: [
              { label: "Chercher",  icon: Search, key: "eleves-chercher",  iconColor: "#60a5fa" },
              { label: "Modifier",  icon: Edit,   key: "eleves-modifier",  iconColor: "#f97316" },
              { label: "Supprimer", icon: Trash2, key: "eleves-supprimer", iconColor: "#ffffff" },
            ],
          },
          {
            label: "Établissement",
            icon: Building2,
            key: "etablissement",
            iconColor: "#ffffff",
            children: [
              { label: "Chercher",  icon: Search,   key: "etab-chercher",  iconColor: "#60a5fa" },
              { label: "Modifier",  icon: Edit,     key: "etab-modifier",  iconColor: "#f97316" },
              { label: "Supprimer", icon: Trash2,   key: "etab-supprimer", iconColor: "#ffffff" },
              { label: "Création de compte établissement", icon: UserPlus, key: "etab-creation", iconColor: "#ffffff" },
            ],
          },
        ],
      },
    ],
  },
  {
    section: "ANALYSE",
    items: [
      { label: "Données académiques",   icon: BarChart2,  key: "donnees", iconColor: "#60a5fa" },
      { label: "Modèle AI",             icon: Brain,      key: "modele",  iconColor: "#60a5fa" },
      { label: "Statistiques globales", icon: TrendingUp, key: "stats",   iconColor: "#22c55e" },
    ],
  },
];

function MenuItem({ item, activeKey, setActiveKey, depth = 0 }) {
  const [open, setOpen] = useState(item.key === "users" || item.key === "eleves");
  const hasChildren = item.children && item.children.length > 0;
  const isActive = activeKey === item.key;
  const pl = depth === 0 ? 16 : depth === 1 ? 32 : 48;

  return (
    <div>
      <button
        onClick={() => { hasChildren ? setOpen(!open) : setActiveKey(item.key); }}
        style={{
          width: "calc(100% - 16px)", margin: "1px 8px",
          display: "flex", alignItems: "center", gap: 10,
          padding: `9px 12px 9px ${pl}px`,
          background: isActive ? "rgba(255,255,255,0.15)" : "transparent",
          border: "none", borderRadius: 8,
          color: "#ffffff",
          fontSize: depth >= 2 ? 13 : 14, cursor: "pointer", textAlign: "left",
          transition: "background 0.15s",
        }}
        onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.08)"; }}
        onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
      >
        <item.icon size={depth >= 2 ? 14 : 16} style={{ flexShrink: 0, color: item.iconColor || "#ffffff" }} />
        <span style={{ flex: 1 }}>{item.label}</span>
        {hasChildren && (
          <ChevronDown size={14} style={{ transform: open ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s", color: "#ffffff" }} />
        )}
      </button>
      {hasChildren && open && (
        <div>
          {item.children.map(child => (
            <MenuItem key={child.key} item={child} activeKey={activeKey} setActiveKey={setActiveKey} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function Sidebar({ activeKey, setActiveKey, onLogout }) {
  return (
    <div style={{ width: 260, minHeight: "100vh", background: "#1E40AF", display: "flex", flexDirection: "column", flexShrink: 0 }}>

      {/* Nav */}
      <div style={{ flex: 1, overflowY: "auto", padding: "12px 0" }}>
        {menuConfig.map(section => (
          <div key={section.section} style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.5)", padding: "8px 24px 4px", letterSpacing: "0.08em", fontWeight: 600 }}>
              {section.section}
            </div>
            {section.items.map(item => (
              <MenuItem key={item.key} item={item} activeKey={activeKey} setActiveKey={setActiveKey} depth={0} />
            ))}
          </div>
        ))}
      </div>

      {/* Déconnexion */}
      <div style={{ padding: "12px 8px", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
        <button
          onClick={onLogout}
          style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", background: "transparent", border: "none", color: "#f97316", fontSize: 14, cursor: "pointer", borderRadius: 8, textAlign: "left" }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(249,115,22,0.1)"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        >
          <LogOut size={16} color="#f97316" />
          Déconnexion
        </button>
      </div>
    </div>
  );
}