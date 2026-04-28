import React from "react";
import "./Etab_navbar.css";
import logo from "../assets/Logo.png";

export default function EtabNavbar() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const name = user.full_name || 'Etablissement';
  const email = user.email || 'etablissement@example.com';
  const loginTime = localStorage.getItem('loginTime');
  const formattedLoginTime = loginTime
    ? new Date(loginTime).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    : '—';
  const avatar = String(name).charAt(0).toUpperCase();

  return (
    <header className="etab-navbar">
      <div className="etab-brand">
        <div className="etab-brand-icon" aria-hidden="true">
          <img src={logo} alt="PrediNajah" />
        </div>
      </div>

      <button className="etab-account" type="button">
        <span className="etab-avatar">{avatar}</span>
        <span className="etab-account-meta">
          <strong>{name}</strong>
          <small>{email}</small>
          {loginTime && <small>Connexion {formattedLoginTime}</small>}
        </span>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </header>
  );
}