import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext";
import "./Sidebar.css";
import { logout } from "../services/etablissement.service";

const getNavIcons = () => ({
  profil: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  ),
  predictions: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 17 9 11 13 15 21 7"/>
      <polyline points="14 7 21 7 21 14"/>
    </svg>
  ),
  historique: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  statistiques: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="20" x2="18" y2="10"/>
      <line x1="12" y1="20" x2="12" y2="4"/>
      <line x1="6" y1="20" x2="6" y2="14"/>
    </svg>
  ),
});

const getNavItems = (language) => [
  {
    id: "profil",
    icon: getNavIcons().profil,
    label: language === 'en' ? "Profile" : "Profil",
  },
  {
    id: "predictions",
    icon: getNavIcons().predictions,
    label: language === 'en' ? "Generate Predictions" : "Générer prédictions",
  },
  {
    id: "historique",
    icon: getNavIcons().historique,
    label: language === 'en' ? "History" : "Historique",
  },
  {
    id: "statistiques",
    icon: getNavIcons().statistiques,
    label: language === 'en' ? "Institution Statistics" : "Statistiques d'établissement",
  },
];

export default function Sidebar({ activeItem = "profil", onNavigate, isOpen = false, onToggleSidebar }) {
  const { language } = useLanguage();
  const [showLogout, setShowLogout] = useState(false);
  const navigate = useNavigate();
  const navItems = getNavItems(language);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 720) {
        onToggleSidebar?.(false);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleClick = (id) => {
    if (onNavigate) onNavigate(id);
    onToggleSidebar?.(false);
  };

  const handleDeconnexion = () => {
    logout();
    setShowLogout(false);
    onToggleSidebar?.(false);
    navigate('/');
  };

  return (
    <>
      {showLogout && (
        <div style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.45)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          zIndex: 999
        }}>
          <div style={{
            background: '#fff', borderRadius: 16,
            padding: '36px 40px', maxWidth: 400, width: '90%',
            textAlign: 'center',
            boxShadow: '0 8px 32px rgba(0,0,0,0.15)'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 14 }} aria-hidden>
              <svg width="52" height="52" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                <polyline points="16 17 21 12 16 7" stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="21" y1="12" x2="9" y2="12" stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1a1a2e', marginBottom: 8 }}>
              {language === 'en' ? 'Logout' : 'Déconnexion'}
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', marginBottom: 26 }}>
              {language === 'en' ? 'Are you sure you want to logout?' : 'Êtes-vous sûr(e) de vouloir vous déconnecter ?'}
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button
                onClick={() => setShowLogout(false)}
                style={{
                  padding: '10px 26px', borderRadius: 8,
                  border: '1.5px solid #e5e9f5', background: '#fff',
                  cursor: 'pointer', fontFamily: 'Inter, sans-serif',
                  fontSize: '0.85rem', fontWeight: 600, color: '#1a1a2e',
                  transition: 'background 0.15s',
                }}
              >
                {language === 'en' ? 'Cancel' : 'Annuler'}
              </button>
              <button
                onClick={handleDeconnexion}
                style={{
                  padding: '10px 26px', borderRadius: 8,
                  border: 'none', background: '#f97316',
                  color: '#fff', cursor: 'pointer',
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.85rem', fontWeight: 600,
                  transition: 'background 0.15s',
                }}
              >
                {language === 'en' ? 'Logout' : 'Se déconnecter'}
              </button>
            </div>
          </div>
        </div>
      )}

      {isOpen && <button type="button" className="sidebar-overlay" onClick={() => onToggleSidebar?.(false)} aria-label={language === 'en' ? 'Close menu' : 'Fermer le menu'} />}

      <aside className={`sidebar ${isOpen ? 'sidebar--open' : ''}`}>
        <button type="button" className="sidebar-close" onClick={() => onToggleSidebar?.(false)} aria-label={language === 'en' ? 'Close menu' : 'Fermer le menu'}>
          ×
        </button>
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeItem === item.id ? "nav-item--active" : ""}`}
              onClick={() => handleClick(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
              <svg
                className="nav-chevron"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          ))}
        </nav>

        <div className="sidebar-spacer" />

        <button className="logout-btn" onClick={() => setShowLogout(true)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          {language === 'en' ? 'Logout' : 'Déconnexion'}
        </button>
      </aside>
    </>
  );
}