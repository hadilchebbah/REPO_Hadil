import React, { useEffect, useState } from "react";
import "./Etab_navbar.css";
import logo from "../assets/Logo.png";
import { getMonEtablissement, getProfilUtilisateur } from "../services/etablissement.service";

export default function EtabNavbar() {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const [schoolName, setSchoolName] = useState(user.full_name || 'Etablissement');
  const [email, setEmail] = useState(user.email || 'etablissement@example.com');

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
        const nextEmail = userProfile?.email || user.email || 'etablissement@example.com';

        setSchoolName(nextName);
        setEmail(nextEmail);
      } catch {
        if (!isMounted) return;
        setSchoolName(user.full_name || 'Etablissement');
        setEmail(user.email || 'etablissement@example.com');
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
      <div className="etab-brand">
        <div className="etab-brand-icon" aria-hidden="true">
          <img src={logo} alt="PrediNajah" />
        </div>
      </div>

      <button className="etab-account" type="button">
        <span className="etab-avatar">{avatar}</span>
        <span className="etab-account-meta">
          <strong>{schoolName}</strong>
          <small>{email}</small>
        </span>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </header>
  );
}