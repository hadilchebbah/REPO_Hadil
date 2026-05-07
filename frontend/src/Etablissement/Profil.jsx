import React, { useEffect, useMemo, useState } from 'react'
import { useLanguage } from '../i18n/LanguageContext'
import './profil.css'
import {
  getHistoriqueDatasets,
  getMonEtablissement,
  getProfilUtilisateur,
  modifierMonEtablissement
} from '../services/etablissement.service'

// ===== HOOK MOBILE =====
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768)
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return isMobile
}

const detailIcons = {
  schoolName: (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="9" y1="9" x2="15" y2="9"/><line x1="9" y1="13" x2="15" y2="13"/></svg>),
  type:       (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>),
  address:    (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>),
  wilaya:     (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>),
  phone:      (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.7 13.5 19.79 19.79 0 0 1 1.61 4.93 2 2 0 0 1 3.58 2.72h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.28 17.28z"/></svg>),
  createdAt:  (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>),
}

const formatDisplayDate = (value) => {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return String(value)
  return date.toLocaleDateString('fr-FR')
}

const toInputDate = (value) => {
  if (!value) return ''
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10)
}

export default function Profil({ onGeneratePredictions, onViewHistory, onChangePassword }) {
  const { language } = useLanguage()
  const isMobile   = useIsMobile()
  const currentUser = JSON.parse(localStorage.getItem('user') || '{}')

  const getDetailLabels = () => ({
    schoolName: language === 'en' ? 'School Name' : "Nom d'établissement",
    type: language === 'en' ? 'Type' : 'Type',
    address: language === 'en' ? 'Address' : 'Adresse',
    wilaya: language === 'en' ? 'Province' : 'Wilaya',
    phone: language === 'en' ? 'Phone' : 'Téléphone',
    createdAt: language === 'en' ? 'Creation Date' : 'Date de création',
  })

  const [details, setDetails] = useState({
    id_etab: null,
    schoolName: '',
    email: currentUser.email || '',
    type: 'CEM',
    address: '',
    wilaya: '',
    phone: '',
    createdAt: ''
  })
  const [recentActivity, setRecentActivity] = useState([])
  const [isEditingDetails, setIsEditingDetails] = useState(false)
  const [editValues, setEditValues] = useState({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [canEditDetails, setCanEditDetails] = useState(false)

  const labels = getDetailLabels()

  const etablissementDetails = useMemo(() => ([
    { key: 'schoolName', icon: detailIcons.schoolName, label: labels.schoolName, value: details.schoolName || '—' },
    { key: 'type',       icon: detailIcons.type,       label: labels.type,        value: details.type || '—' },
    { key: 'address',    icon: detailIcons.address,    label: labels.address,     value: details.address || '—' },
    { key: 'wilaya',     icon: detailIcons.wilaya,     label: labels.wilaya,      value: details.wilaya || '—' },
    { key: 'phone',      icon: detailIcons.phone,      label: labels.phone,       value: details.phone || '—' },
    { key: 'createdAt',  icon: detailIcons.createdAt,  label: labels.createdAt,   value: formatDisplayDate(details.createdAt) },
  ]), [details, labels])

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      setError('')
      try {
        const [etabResult, profileResult, historyResult] = await Promise.allSettled([
          getMonEtablissement(),
          getProfilUtilisateur(),
          getHistoriqueDatasets({ page: 1, limit: 5 })
        ])

        const etab = etabResult.status === 'fulfilled' ? etabResult.value : null
        const userProfile = profileResult.status === 'fulfilled' ? profileResult.value : null
        const historyResp = historyResult.status === 'fulfilled' ? historyResult.value : null

        const fallbackName = userProfile?.full_name || currentUser.full_name || currentUser.email || 'Etablissement'
        const fallbackEmail = userProfile?.email || currentUser.email || '—'
        const fallbackCreatedAt = userProfile?.date_creation || localStorage.getItem('loginTime') || ''

        const mapped = {
          id_etab:    etab?.id_etab || null,
          schoolName: etab?.nom || fallbackName,
          email:      fallbackEmail,
          type:       etab?.type || 'CEM',
          address:    etab?.adresse || '—',
          wilaya:     etab?.wilaya || '—',
          phone:      etab?.telephone || '—',
          createdAt:  etab?.date_creation || fallbackCreatedAt
        }

        setDetails(mapped)
        setEditValues(mapped)
        setRecentActivity(historyResp?.data?.data?.datasets || [])
        setCanEditDetails(Boolean(etab?.id_etab))

        if (etabResult.status === 'rejected') {
          setError(language === 'en' ? "Full institution information is not available at the moment." : "Les informations complètes de l'établissement ne sont pas disponibles pour le moment.")
        } else if (historyResult.status === 'rejected') {
          setError(language === 'en' ? "Recent activity is temporarily unavailable." : "L'activité récente est temporairement indisponible.")
        }
      } catch {
        const fallbackName = currentUser.full_name || currentUser.email || 'Etablissement'
        const fallbackEmail = currentUser.email || '—'
        setDetails({ id_etab:null, schoolName:fallbackName, email:fallbackEmail, type:'CEM', address:'—', wilaya:'—', phone:'—', createdAt:localStorage.getItem('loginTime')||'' })
        setEditValues({ id_etab:null, schoolName:fallbackName, email:fallbackEmail, type:'CEM', address:'—', wilaya:'—', phone:'—', createdAt:localStorage.getItem('loginTime')||'' })
        setRecentActivity([])
        setCanEditDetails(false)
        setError(language === 'en' ? "Unable to load profile data at the moment." : "Impossible de charger les données du profil pour le moment.")
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  const handleStartEdit = () => {
    if (!canEditDetails) { setError(language === 'en' ? "Modification unavailable: institution data not loaded." : "Modification indisponible: données d'établissement non chargées."); return }
    setEditValues(details); setSuccess(''); setError(''); setIsEditingDetails(true)
  }
  const handleCancelEdit = () => { setEditValues(details); setIsEditingDetails(false); setError('') }
  const handleEditChange = (event) => { const { name, value } = event.target; setEditValues(prev => ({ ...prev, [name]: value })) }
  const handleSaveDetails = async (event) => {
    event.preventDefault()
    if (!canEditDetails) { setError(language === 'en' ? "Modification unavailable: institution data not loaded." : "Modification indisponible: données d'établissement non chargées."); return }
    setSaving(true); setError('')
    try {
      await modifierMonEtablissement({ nom:editValues.schoolName, adresse:editValues.address, wilaya:editValues.wilaya, telephone:editValues.phone, type:editValues.type })
      setDetails(editValues); setIsEditingDetails(false)
      setSuccess(language === 'en' ? 'Profile updated successfully ✓' : 'Profil mis à jour avec succès ✓')
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) { setError(err.message) }
    finally { setSaving(false) }
  }

  if (loading) return <div className="profil-page"><p>{language === 'en' ? 'Loading...' : 'Chargement...'}</p></div>

  return (
    <div className="profil-page">
      <h1 className="profil-title">{language === 'en' ? 'Profile' : 'Profil'}</h1>

      {success && <p style={{ color:'#15803d', marginBottom:12 }}>{success}</p>}
      {error   && <p style={{ color:'#dc2626', marginBottom:12 }}>{error}</p>}

      {/* Header card */}
      <div className="profil-header-card">
        <div className="profil-header-info">
          <h2 className="etablissement-name">{(details.schoolName || 'Etablissement').toUpperCase()}</h2>
          <p className="etablissement-email">{details.email || '—'}</p>
        </div>
        <button className="btn-import" onClick={onGeneratePredictions}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="17 8 12 3 7 8"/>
            <line x1="12" y1="3" x2="12" y2="15"/>
          </svg>
          {language === 'en' ? 'Generate Predictions' : 'Générer prédictions'}
        </button>
      </div>

      <div className="profil-grid">

        {/* ── Détails établissement (inchangé) ── */}
        <div className="profil-card">
          <h3 className="card-title">{language === 'en' ? 'Institution Details' : 'Détails d\'établissement'}</h3>
          {isEditingDetails ? (
            <form className="edit-details-form" onSubmit={handleSaveDetails}>
              <div className="edit-grid edit-grid--two">
                <div className="edit-field">
                  <label htmlFor="schoolName">{language === 'en' ? 'School Name' : 'Nom d\'établissement'}</label>
                  <input id="schoolName" name="schoolName" type="text" value={editValues.schoolName} onChange={handleEditChange} required />
                </div>
                <div className="edit-field">
                  <label htmlFor="email">E-mail</label>
                  <input id="email" name="email" type="email" value={editValues.email} disabled />
                </div>
              </div>
              <div className="edit-grid edit-grid--two">
                <div className="edit-field">
                  <label htmlFor="type">{language === 'en' ? 'Type' : 'Type'}</label>
                  <select id="type" name="type" value={editValues.type} onChange={handleEditChange}>
                    <option value="LYCEE">{language === 'en' ? 'Secondary School' : 'Lycée'}</option>
                    <option value="CEM">{language === 'en' ? 'Middle School' : 'CEM'}</option>
                  </select>
                </div>
                <div className="edit-field">
                  <label htmlFor="wilaya">{language === 'en' ? 'Province' : 'Wilaya'}</label>
                  <input id="wilaya" name="wilaya" type="text" value={editValues.wilaya} onChange={handleEditChange} required />
                </div>
              </div>
              <div className="edit-field">
                <label htmlFor="address">{language === 'en' ? 'Address' : 'Adresse'}</label>
                <input id="address" name="address" type="text" value={editValues.address} onChange={handleEditChange} required />
              </div>
              <div className="edit-grid edit-grid--two">
                <div className="edit-field">
                  <label htmlFor="phone">{language === 'en' ? 'Phone' : 'Téléphone'}</label>
                  <input id="phone" name="phone" type="text" value={editValues.phone} onChange={handleEditChange} required />
                </div>
                <div className="edit-field">
                  <label htmlFor="createdAt">{language === 'en' ? 'Creation Date' : 'Date de création'}</label>
                  <input id="createdAt" name="createdAt" type="date" value={toInputDate(editValues.createdAt)} disabled />
                </div>
              </div>
              <div className="edit-actions">
                <button className="btn-save" type="submit" disabled={saving}>{saving ? (language === 'en' ? 'Saving...' : 'Enregistrement...') : (language === 'en' ? '✓ Save' : '✓ Enregistrer')}</button>
                <button className="btn-cancel" type="button" onClick={handleCancelEdit}>✕ {language === 'en' ? 'Cancel' : 'Annuler'}</button>
              </div>
            </form>
          ) : (
            <>
              <div className="details-list">
                {etablissementDetails.map((item) => (
                  <div className="detail-row" key={item.key}>
                    <div className="detail-label"><span className="detail-icon">{item.icon}</span>{item.label}</div>
                    <span className="detail-value">{item.value}</span>
                  </div>
                ))}
              </div>
              <div className="card-actions">
                <button className="btn-modifier" type="button" onClick={handleStartEdit} disabled={!canEditDetails}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                  {language === 'en' ? 'Edit' : 'Modifier'}
                </button>
                <button className="btn-password" type="button" onClick={onChangePassword}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  </svg>
                  {language === 'en' ? 'Change Password' : 'Changer mot de passe'}
                </button>
              </div>
            </>
          )}
        </div>

        {/* ── Activité récente ── */}
        <div className="profil-card">
          <h3 className="card-title">{language === 'en' ? 'Recent Activity (Latest Dataset)' : 'Activité récente (dataset récent)'}</h3>

          {recentActivity.length === 0 ? (
            <p style={{color:'#9ca3af', fontSize:13, padding:'12px 0'}}>{language === 'en' ? 'No dataset imported' : 'Aucun dataset importé'}</p>
          ) : isMobile ? (
            /* ── MOBILE: mini-table with blue header ── */
            <div style={{borderRadius:10, overflow:'hidden', border:'1px solid #e5e7eb'}}>
              {/* Header */}
              <div style={{
                display:'grid',
                gridTemplateColumns:'1.6fr 0.9fr 0.6fr 0.85fr',
                background:'#1E40AF',
                padding:'10px 12px',
                gap:6,
                alignItems:'center',
              }}>
                {[language === 'en' ? 'File' : 'Fichier', language === 'en' ? 'Date' : 'Date', language === 'en' ? 'Students' : 'Élèves', language === 'en' ? 'Status' : 'Statut'].map(h => (
                  <span key={h} style={{fontSize:'0.68rem', fontWeight:600, color:'#fff', lineHeight:1.2}}>{h}</span>
                ))}
              </div>
              {/* Rows */}
              {recentActivity.map((row, i) => {
                const isValid = String(row.statut || '').toLowerCase() === 'valide'
                return (
                  <div key={row.dataset_id} style={{
                    display:'grid',
                    gridTemplateColumns:'1.6fr 0.9fr 0.6fr 0.85fr',
                    padding:'11px 12px',
                    gap:6,
                    alignItems:'center',
                    borderBottom: i < recentActivity.length - 1 ? '1px solid #f0f4ff' : 'none',
                    background: i % 2 === 0 ? '#fff' : '#fafbff',
                  }}>
                    {/* Fichier */}
                    <span style={{fontSize:'0.73rem', color:'#374151', fontWeight:600, overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'}}>
                      {row.nom_fichier}
                    </span>
                    {/* Date */}
                    <span style={{fontSize:'0.7rem', color:'#6b7280'}}>
                      {formatDisplayDate(row.date_importation)}
                    </span>
                    {/* Nombre élèves */}
                    <span style={{fontSize:'0.82rem', fontWeight:700, color: isValid ? '#16a34a' : '#f59e0b', textAlign:'center'}}>
                      {row.nombre_eleves}
                    </span>
                    {/* Statut badge */}
                    <span style={{
                      display:'inline-flex', alignItems:'center', justifyContent:'center',
                      background: isValid ? '#dcfce7' : '#fef3c7',
                      color:      isValid ? '#16a34a' : '#d97706',
                      padding:'3px 7px', borderRadius:20,
                      fontSize:'0.62rem', fontWeight:700, whiteSpace:'nowrap',
                    }}>
                      {isValid ? '✓' : '⚠'} {row.statut}
                    </span>
                  </div>
                )
              })}
            </div>
          ) : (
            /* ── DESKTOP: original table (untouched) ── */
            <div className="activity-table">
              <div className="table-header">
                <span>{language === 'en' ? 'File Name' : 'Nom de fichier'}</span>
                <span>{language === 'en' ? 'Import Date' : 'Date d\'importation'}</span>
                <span className="col-center">{language === 'en' ? 'Number of Students' : 'Nombre d\'élèves'}</span>
                <span className="col-center">{language === 'en' ? 'Status' : 'Statut'}</span>
              </div>
              <div className="table-body">
                {recentActivity.map((row) => {
                  const isValid = String(row.statut || '').toLowerCase() === 'valide'
                  return (
                    <div className="table-row" key={row.dataset_id}>
                      <span className="file-name">{row.nom_fichier}</span>
                      <span className="file-date">{formatDisplayDate(row.date_importation)}</span>
                      <span className={`student-count col-center ${isValid ? 'count-green' : 'count-orange'}`}>{row.nombre_eleves}</span>
                      <span className="col-center">
                        <span className={`status-badge ${isValid ? 'badge-valid' : 'badge-invalid'}`}>
                          {isValid ? '✓' : '⚠'} {row.statut}
                        </span>
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          <div className="activity-footer">
            <button className="btn-history" onClick={onViewHistory}>
              {language === 'en' ? 'View Full History' : 'Voir l\'historique complet'}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}