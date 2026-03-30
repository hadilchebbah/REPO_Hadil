import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

// ========== DONNEES DEPUIS LOCALSTORAGE ==========
function getEleveData() {
  try {
    const saved = localStorage.getItem('eleveData')
    if (saved) return JSON.parse(saved)
  } catch (e) {}
  // Valeurs par défaut si pas encore inscrit
  return {
    nom:           'YADDADEN Imene',
    email:         'imene@example.com',
    sexe:          'feminin',
    niveau:        'Bac',
    dateNaissance: '14/03/2007',
    dateCreation:  '18/03/2026',
  }
}

// ========== ICONES ==========
const IconUser = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
  </svg>
)
const IconMail = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#34D399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="2,4 12,13 22,4"/>
  </svg>
)
const IconBook = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#C084FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
  </svg>
)
const IconGrad = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
)
const IconCal = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#F87171" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polyline points="12 6 12 12 16 14"/>
  </svg>
)
const IconEdit = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13}}>
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
)
const IconLock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13}}>
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
  </svg>
)
const IconTrend = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{width:15,height:15}}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
    <polyline points="16 7 22 7 22 13"/>
  </svg>
)

// ========== STYLES ==========
const inputStyle = {
  width:'100%', padding:'9px 12px', fontSize:'0.83rem', color:'#1a1a2e',
  background:'#f8faff', border:'1px solid #c7d8f8', borderRadius:8,
  outline:'none', fontFamily:'Poppins, sans-serif',
}
const labelStyle = {
  fontSize:'0.75rem', color:'#6b7280', fontWeight:600,
  marginBottom:4, display:'block',
}

// ========== RESULTAT ==========
function Resultat({ note }) {
  const cls = note >= 10 ? 'resultat-haut' : note >= 7 ? 'resultat-moyen' : 'resultat-bas'
  return <span className={cls}>{note} <span style={{fontWeight:400,fontSize:'0.76rem'}}>/20</span></span>
}

function StatutBadge({ statut }) {
  if (statut === 'reussite') return <span className="statut-reussite">✓ Admis</span>
  return <span className="statut-risque">✕ Ajourné</span>
}

// ========== ACTIVITE ==========
const activiteRecente = [
  { date:'15 avril 2024', examen:'BAC', resultat:15.2, statut:'reussite' },
  { date:'6 avril 2024',  examen:'BAC', resultat:13.8, statut:'reussite' },
  { date:'28 mars 2024',  examen:'BAC', resultat:1.8,  statut:'risque'   },
]

// ========== PAGE PROFIL ==========
function EleveProfil({ setActivePage }) {
  const navigate = useNavigate()
  const [eleve, setEleve] = useState(getEleveData())
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ ...getEleveData() })
  const [success, setSuccess] = useState(false)

  const handleChange = (field, value) => setForm(prev => ({ ...prev, [field]: value }))

  const handleSave = () => {
    const updated = { ...form }
    localStorage.setItem('eleveData', JSON.stringify(updated))
    setEleve(updated)
    setEditing(false)
    setSuccess(true)
    setTimeout(() => setSuccess(false), 3000)
  }

  const handleCancel = () => {
    setForm({ ...eleve })
    setEditing(false)
  }

  return (
    <div className="eleve-content">
      <h1 className="epage-title">Profil</h1>
      <p className="epage-welcome">Bienvenue sur ton espace personnel</p>

      {success && (
        <div style={{ background:'#dcfce7', border:'1px solid #bbf7d0', borderRadius:10, padding:'11px 16px', marginBottom:16, fontSize:'0.84rem', color:'#15803d', fontWeight:600 }}>
          ✓ Profil mis à jour avec succès !
        </div>
      )}

      {/* HEADER CARD */}
      <div className="profil-header-card">
        <img
          src={eleve.sexe === 'feminin' ? '/avatar-fille.png' : '/avatar-garcon.png'}
          alt="avatar" className="profil-avatar-img"
          onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex' }}
        />
        <div style={{ display:'none', width:86, height:86, borderRadius:'50%', background:'#dde8f8', alignItems:'center', justifyContent:'center', fontSize:'2rem', flexShrink:0, border:'3px solid #e5e9f5' }}>
          {eleve.sexe === 'feminin' ? '👩' : '👨'}
        </div>
        <div className="profil-header-info">
          <h2>{eleve.nom}</h2>
          <p>{eleve.email}</p>
        </div>
        <button className="btn-nouvelle-prediction" onClick={() => setActivePage('prediction')}>
          <IconTrend /> Nouvelle prédiction
        </button>
      </div>

      {/* GRID BAS */}
      <div className="profil-bottom-grid">

        {/* DETAILS */}
        <div className="details-card">
          <h3>Détails personnels</h3>

          {!editing ? (
            <>
              <div className="detail-row">
                <span className="detail-label"><IconUser /> Full name</span>
                <span className="detail-value">{eleve.nom}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label"><IconMail /> Adresse E-mail</span>
                <span className="detail-value">{eleve.email}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label"><IconBook /> Sexe</span>
                <span className="detail-value">{eleve.sexe === 'feminin' ? 'Féminin' : 'Masculin'}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label"><IconGrad /> Niveau</span>
                <span className="detail-value">{eleve.niveau}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label"><IconCal /> Date de naissance</span>
                <span className="detail-value">{eleve.dateNaissance}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label"><IconCal /> Date de création de compte</span>
                <span className="detail-value">{eleve.dateCreation}</span>
              </div>

              <div className="details-actions" style={{ justifyContent:'space-between' }}>
                {/* Modifier → ouvre le formulaire */}
                <button className="btn-modifier" onClick={() => { setForm({...eleve}); setEditing(true) }}>
                  <IconEdit /> Modifier
                </button>
                {/* Changer mot de passe → page ModifierMDP */}
                <button className="btn-mdp" onClick={() => navigate('/modifier-mdp')}>
                  <IconLock /> Changer mot de passe
                </button>
              </div>
            </>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>

              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
                <div>
                  <label style={labelStyle}>Nom complet</label>
                  <input style={inputStyle} value={form.nom}
                    onChange={e => handleChange('nom', e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>E-mail</label>
                  <input style={inputStyle} type="email" value={form.email}
                    onChange={e => handleChange('email', e.target.value)} />
                </div>
              </div>

              <div>
                <label style={labelStyle}>Sexe</label>
                <div style={{ position:'relative' }}>
                  <select style={{...inputStyle, appearance:'none', cursor:'pointer'}}
                    value={form.sexe} onChange={e => handleChange('sexe', e.target.value)}>
                    <option value="feminin">Féminin</option>
                    <option value="masculin">Masculin</option>
                  </select>
                  <span style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', fontSize:'0.65rem', color:'#6b7280', pointerEvents:'none' }}>▼</span>
                </div>
              </div>

              <div>
                <label style={labelStyle}>Niveau</label>
                <div style={{ position:'relative' }}>
                  <select style={{...inputStyle, appearance:'none', cursor:'pointer'}}
                    value={form.niveau} onChange={e => handleChange('niveau', e.target.value)}>
                    <option value="Bac">Bac</option>
                    <option value="BEM">BEM</option>
                  </select>
                  <span style={{ position:'absolute', right:10, top:'50%', transform:'translateY(-50%)', fontSize:'0.65rem', color:'#6b7280', pointerEvents:'none' }}>▼</span>
                </div>
              </div>

              <div>
                <label style={labelStyle}>Date de naissance</label>
                <input style={inputStyle} value={form.dateNaissance} placeholder="JJ/MM/AAAA"
                  onChange={e => handleChange('dateNaissance', e.target.value)} />
              </div>

              <div style={{ display:'flex', gap:10, marginTop:4 }}>
                <button onClick={handleSave} style={{ flex:1, padding:'10px', borderRadius:8, border:'none', background:'#2347c5', color:'#fff', fontWeight:600, fontSize:'0.85rem', cursor:'pointer', fontFamily:'Poppins, sans-serif' }}>
                  ✓ Enregistrer
                </button>
                <button onClick={handleCancel} style={{ flex:1, padding:'10px', borderRadius:8, border:'1.5px solid #e5e9f5', background:'#fff', color:'#1a1a2e', fontWeight:600, fontSize:'0.85rem', cursor:'pointer', fontFamily:'Poppins, sans-serif' }}>
                  ✕ Annuler
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ACTIVITE RECENTE */}
        <div className="activite-card">
          <h3>Activité récente</h3>
          <table className="activite-table">
            <thead>
              <tr>
                <th>Date de prédiction</th>
                <th>Examen</th>
                <th className="bold-col">Résultat prédit</th>
                <th>Statut</th>
              </tr>
            </thead>
            <tbody>
              {activiteRecente.map((a, i) => (
                <tr key={i}>
                  <td>{a.date}</td>
                  <td>{a.examen}</td>
                  <td><Resultat note={a.resultat} /></td>
                  <td><StatutBadge statut={a.statut} /></td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="voir-historique-btn" onClick={() => setActivePage('historique')}>
            Voir l'historique complet &nbsp;›
          </button>
        </div>
      </div>
    </div>
  )
}

export default EleveProfil