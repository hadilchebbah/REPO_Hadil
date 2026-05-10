import React, { useEffect, useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { useTheme } from "../i18n/ThemeContext";
import LanguageSwitcher from '../components/LanguageSwitcher';
import "./Etab_navbar.css";
import logo from "../assets/Logo.png";
import { getMonEtablissement, getProfilUtilisateur } from "../services/etablissement.service";

export default function EtabNavbar({ sidebarOpen = false, onToggleSidebar }) {
  const { language } = useLanguage();
  const { dark, toggleTheme } = useTheme();
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [schoolName, setSchoolName] = useState(user.full_name || 'Etablissement');
  const [schoolEmail, setSchoolEmail] = useState(user.email || '');

  useEffect(() => {
    let isMounted = true;

    const loadIdentity = async () => {
      try {
        const [etab, profile] = await Promise.allSettled([
          getMonEtablissement(),
          getProfilUtilisateur()
        ]);

        if (!isMounted) return;

        const establishment = etab.status === 'fulfilled' ? etab.value : null;
        const userProfile = profile.status === 'fulfilled' ? profile.value : null;
        const nextName = establishment?.nom || userProfile?.full_name || user.full_name || 'Etablissement';
        const nextEmail = userProfile?.email || user.email || '';

        setSchoolName(nextName);
        setSchoolEmail(nextEmail);
      } catch {
        if (!isMounted) return;
        setSchoolName(user.full_name || 'Etablissement');
        setSchoolEmail(user.email || '');
      }
    };

    loadIdentity();

    return () => {
      isMounted = false;
    };
  }, [user.email, user.full_name]);

  const avatar = String(schoolName).charAt(0).toUpperCase();

  return (
    <header className="etab-navbar">
      <button
        type="button"
        className="etab-menu-btn"
        aria-label={sidebarOpen ? (language === 'en' ? 'Close menu' : 'Fermer le menu') : (language === 'en' ? 'Open menu' : 'Ouvrir le menu')}
        aria-expanded={sidebarOpen}
        onClick={onToggleSidebar}
      >
        <span />
        <span />
        <span />
      </button>

      <div className="etab-brand">
        <div className="etab-brand-icon" aria-hidden="true">
          <img src={logo} alt="PrediNajah" />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 'auto' }}>
        <LanguageSwitcher />

        {/* ── Bouton Dark / Light Mode ── */}
        <button onClick={toggleTheme} className="navbar-theme-btn" aria-label="Changer le thème">
          {dark ? '☀️' : '🌙'}
        </button>

        <button className="etab-account" type="button">
          <span className="etab-avatar">{avatar}</span>
          <div className="etab-account-info">
            <div style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>{schoolName}</div>
            <div style={{ fontSize: 12, color: "#6b7280" }}>{schoolEmail}</div>
          </div>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}