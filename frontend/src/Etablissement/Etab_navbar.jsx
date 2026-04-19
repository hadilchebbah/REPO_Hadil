import React from "react";
import "./Etab_navbar.css";
import logo from "../assets/Logo.png";

export default function EtabNavbar() {
  return (
    <header className="etab-navbar">
      <div className="etab-brand">
        <div className="etab-brand-icon" aria-hidden="true">
          <img src={logo} alt="PrediNajah" />
        </div>
      </div>

      <button className="etab-account" type="button">
        <span className="etab-avatar">L</span>
        <span className="etab-account-meta">
          <strong>Lycee ibn khaldoun</strong>
          <small>etablissement@example.com</small>
        </span>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </header>
  );
}