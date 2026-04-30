import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, GraduationCap, Building2,
  BarChart2, Brain, TrendingUp, LogOut, ChevronDown,
  UserPlus, UserX,
} from "lucide-react";

const menuConfig = [
  {
    section: "PRINCIPAL",
    items: [
      { label: "Tableau de bord", icon: LayoutDashboard, key: "dashboard" },
    ],
  },
  {
    section: "GESTION",
    items: [
      {
        label: "Gestion utilisateurs",
        icon: Users,
        key: "users",
        children: [
          {
            label: "Élèves",
            icon: GraduationCap,
            key: "eleves",
            children: [
              { label: "Chercher & Supprimer", icon: UserX, key: "eleves-chercher" },
            ],
          },
          {
            label: "Établissement",
            icon: Building2,
            key: "etablissement",
            children: [
              { label: "Chercher & Supprimer",           icon: UserX,   key: "etab-chercher" },
              { label: "Création de compte",             icon: UserPlus, key: "etab-creation" },
            ],
          },
        ],
      },
    ],
  },
  {
    section: "ANALYSE",
    items: [
      { label: "Modèle AI",             icon: Brain,      key: "modele" },
      { label: "Statistiques globales", icon: TrendingUp, key: "stats"  },
    ],
  },
];

function MenuItem({ item, activeKey, setActiveKey, depth = 0 }) {
  const [open, setOpen] = useState(
    item.key === "users" || item.key === "eleves" || item.key === "etablissement"
  );
  const hasChildren = item.children && item.children.length > 0;
  const isActive = activeKey === item.key;
  const pl = depth === 0 ? 18 : depth === 1 ? 36 : 52;

  return (
    <div>
      <button
        onClick={() => { hasChildren ? setOpen(!open) : setActiveKey(item.key); }}
        style={{
          width: "calc(100% - 16px)", margin: "1px 8px",
          display: "flex", alignItems: "center", gap: 10,
          padding: `10px 12px 10px ${pl}px`,
          background: isActive ? "rgba(255,255,255,0.18)" : "transparent",
          border: "none", borderRadius: 8,
          color: "#ffffff",
          fontSize: depth >= 2 ? 13 : 14, cursor: "pointer", textAlign: "left",
          transition: "background 0.15s", fontFamily: "Poppins, sans-serif",
        }}
        onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.09)"; }}
        onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
      >
        <item.icon size={depth >= 2 ? 15 : 17} style={{ flexShrink: 0, color: "#ffffff" }} />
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
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const handleConfirmLogout = () => {
    setShowModal(false);
    if (onLogout) onLogout();
    navigate('/');
  };

  return (
    <>
      {showModal && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.45)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:9999 }}>
          <div style={{ background:'#fff', borderRadius:16, padding:'36px 40px', maxWidth:400, width:'90%', textAlign:'center', boxShadow:'0 8px 32px rgba(0,0,0,0.15)', fontFamily:'Poppins, sans-serif' }}>
            <div style={{ fontSize:'2.5rem', marginBottom:14 }} aria-hidden>
              <svg width="52" height="52" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="16 17 21 12 16 7" stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="21" y1="12" x2="9" y2="12" stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 style={{ fontSize:'1.05rem', fontWeight:700, color:'#1a1a2e', marginBottom:8 }}>Déconnexion</h3>
            <p style={{ fontSize:'0.85rem', color:'#6b7280', marginBottom:26 }}>Êtes-vous sûr(e) de vouloir vous déconnecter ?</p>
            <div style={{ display:'flex', gap:12, justifyContent:'center' }}>
              <button onClick={() => setShowModal(false)} style={{ padding:'10px 26px', borderRadius:8, border:'1.5px solid #e5e9f5', background:'#fff', cursor:'pointer', fontFamily:'Poppins, sans-serif', fontSize:'0.85rem', fontWeight:600, color:'#1a1a2e' }}>Annuler</button>
              <button onClick={handleConfirmLogout} style={{ padding:'10px 26px', borderRadius:8, border:'none', background:'#f97316', color:'#fff', cursor:'pointer', fontFamily:'Poppins, sans-serif', fontSize:'0.85rem', fontWeight:600 }}>Se déconnecter</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ width: 290, minHeight:"100vh", background:"#1E40AF", display:"flex", flexDirection:"column", flexShrink:0, fontFamily:"Poppins, sans-serif" }}>
        <div
          className="sidebar-scroll"
          style={{ flex:1, overflowY:"auto", padding:"12px 0" }}
        >
          {menuConfig.map(section => (
            <div key={section.section} style={{ marginBottom:8 }}>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.5)", padding:"8px 24px 4px", letterSpacing:"0.08em", fontWeight:600 }}>
                {section.section}
              </div>
              {section.items.map(item => (
                <MenuItem key={item.key} item={item} activeKey={activeKey} setActiveKey={setActiveKey} depth={0} />
              ))}
            </div>
          ))}
        </div>

        <div style={{ padding:"12px 8px", borderTop:"1px solid rgba(255,255,255,0.15)" }}>
          <button onClick={() => setShowModal(true)}
            style={{ width:"100%", display:"flex", alignItems:"center", gap:10, padding:"10px 16px", background:"transparent", border:"none", color:"#f97316", fontSize:14, cursor:"pointer", borderRadius:8, textAlign:"left", fontFamily:"Poppins, sans-serif" }}
            onMouseEnter={e => e.currentTarget.style.background="rgba(249,115,22,0.1)"}
            onMouseLeave={e => e.currentTarget.style.background="transparent"}
          >
            <LogOut size={16} color="#f97316" />
            Déconnexion
          </button>
        </div>
      </div>
    </>
  );
}