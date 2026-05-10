import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { mettreAJourProfil, getProfil, supprimerCompte } from '../services/user.service'
import { getHistorique } from '../services/prediction.service'
import { useLanguage } from '../i18n/LanguageContext'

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
const IconTrash = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:14,height:14}}>
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6M14 11v6"/>
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
)

const inputStyle = {
  width:'100%', padding:'9px 12px', fontSize:'0.83rem', color:'#1a1a2e',
  background:'#f8faff', border:'1px solid #c7d8f8', borderRadius:8,
  outline:'none', fontFamily:'Poppins, sans-serif',
}
const labelStyle = {
  fontSize:'0.75rem', color:'#6b7280', fontWeight:600,
  marginBottom:4, display:'block',
}

function Resultat({ note }) {
  const cls = note >= 10 ? 'resultat-haut' : note >= 7 ? 'resultat-moyen' : 'resultat-bas'
  return <span className={cls}>{note} <span style={{fontWeight:400,fontSize:'0.76rem'}}>/20</span></span>
}

function StatutBadge({ statut, language }) {
  const value = String(statut || '').trim().toLowerCase()
  const admis = ['admis', 'admis(e)', 'admitted', 'passed', 'pass'].includes(value)
  if (admis) return <span className="statut-reussite">✓ {language === 'en' ? 'Passed' : 'Admis'}</span>
  return <span className="statut-risque">✕ {language === 'en' ? 'Failed' : 'Ajourné'}</span>
}

function EleveProfil({ setActivePage }) {
  const isMobile  = useIsMobile()
  const navigate  = useNavigate()
  const { t, language } = useLanguage()
  const userLocal = JSON.parse(localStorage.getItem('user') || '{}')

  const [eleve,   setEleve]   = useState({
    nom: userLocal.full_name || '', email: userLocal.email || '',
    sexe: 'feminin', niveau: 'BAC', dateNaissance: '', dateCreation: ''
  })
  const [editing,  setEditing]  = useState(false)
  const [form,     setForm]     = useState({ ...eleve })
  const [success,  setSuccess]  = useState(false)
  const [erreur,   setErreur]   = useState('')
  const [loading,  setLoading]  = useState(false)
  const [activite, setActivite] = useState([])
  const [showDeleteModal,   setShowDeleteModal]   = useState(false)
  const [deleteConfirmText, setDeleteConfirmText] = useState('')
  const [deleteLoading,     setDeleteLoading]     = useState(false) // ✅ ajouté

  useEffect(() => {
    const chargerProfil = async () => {
      try {
        const result = await getProfil()
        const p = result.data
        const profilMaj = {
          nom:           p.full_name,
          email:         p.email,
          sexe:          p.sexe === 'F' ? 'feminin' : 'masculin',
          niveau:        p.classe        || 'BAC',
          dateNaissance: p.date_naissance ? p.date_naissance.split('T')[0] : '',
          dateCreation:  p.date_creation  || ''
        }
        setEleve(profilMaj)
        setForm(profilMaj)
      } catch (err) {
        console.error('Erreur profil:', err.message)
      }
    }

    const chargerHistorique = async () => {
      try {
        const result = await getHistorique({ page: 1 })
        setActivite(result.data.predictions.slice(0, 3))
      } catch (err) {
        console.error('Erreur historique:', err.message)
      }
    }

    chargerProfil()
    chargerHistorique()
  }, [])

  const handleChange = (field, value) => setForm(prev => ({ ...prev, [field]: value }))

  const handleSave = async () => {
    setErreur('')
    setLoading(true)
    try {
      await mettreAJourProfil({
        full_name:      form.nom,
        email:          form.email,
        date_naissance: form.dateNaissance,
        sexe:           form.sexe === 'feminin' ? 'F' : 'M',
        classe:         form.niveau
      })
      const userMaj = { ...userLocal, full_name: form.nom, email: form.email, classe: form.niveau }
      localStorage.setItem('user', JSON.stringify(userMaj))
      setEleve({ ...form })
      setEditing(false)
      setSuccess(true)
      setTimeout(() => setSuccess(false), 3000)
    } catch (err) {
      setErreur(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => { setForm({ ...eleve }); setEditing(false); setErreur('') }

  const handleCloseDeleteModal = () => {
    setShowDeleteModal(false)
    setDeleteConfirmText('')
  }

  // ✅ CORRIGÉ — gestion langue + loading
  const motConfirmation = language === 'en' ? 'DELETE' : 'SUPPRIMER'

  const handleDeleteAccount = async () => {
  if (deleteConfirmText !== motConfirmation) return

  setDeleteLoading(true)
  try {
    const profil = await getProfil()
    console.log('🔍 profil.data:', profil.data)
    console.log('🔍 id_eleve:', profil.data.id_eleve)

    const id_eleve = profil.data.id_eleve
    if (!id_eleve) {
      setErreur('❌ id_eleve introuvable')
      setShowDeleteModal(false)
      setDeleteLoading(false)
      return
    }

    console.log('🗑️ Suppression compte id_eleve:', id_eleve)
    await supprimerCompte(id_eleve)

    localStorage.removeItem('user')
    localStorage.removeItem('token')
    navigate('/')
  } catch (err) {
    console.error('❌ Erreur:', err.message)
    setErreur(err.message)
    setShowDeleteModal(false)
  } finally {
    setDeleteLoading(false)
  }
}

  const formatDate = (dateStr) => {
    if (!dateStr) return '—'
    return new Date(dateStr).toLocaleDateString(language === 'en' ? 'en-GB' : 'fr-FR')
  }

  return (
    <div className="eleve-content">
      <h1 className="epage-title">{t('eleve.profileTitle')}</h1>
      <p className="epage-welcome">{t('eleve.welcome')}</p>

      {success && (
        <div style={{ background:'#dcfce7', border:'1px solid #bbf7d0', borderRadius:10, padding:'11px 16px', marginBottom:16, fontSize:'0.84rem', color:'#15803d', fontWeight:600 }}>
          ✓ {t('eleve.saved')}
        </div>
      )}

      {/* ── Modale suppression ── */}
      {showDeleteModal && (
        <div style={{
          position:'fixed', inset:0, background:'rgba(0,0,0,0.5)',
          display:'flex', alignItems:'center', justifyContent:'center', zIndex:999
        }}>
          <div style={{
            background:'#fff', borderRadius:18, padding:'36px 38px',
            maxWidth:420, width:'90%', textAlign:'center',
            boxShadow:'0 12px 40px rgba(0,0,0,0.18)'
          }}>
            <div style={{
              width:62, height:62, borderRadius:'50%', background:'#fff7ed',
              display:'flex', alignItems:'center', justifyContent:'center',
              margin:'0 auto 16px'
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6"/>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                <path d="M10 11v6M14 11v6"/>
                <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
              </svg>
            </div>
            <h3 style={{fontSize:'1.08rem', fontWeight:700, color:'#1a1a2e', marginBottom:10}}>
              {t('eleve.deleteAccount')}
            </h3>
            <p style={{fontSize:'0.84rem', color:'#6b7280', marginBottom:6, lineHeight:1.6}}>
              {t('eleve.deleteWarning')}
            </p>
            <p style={{fontSize:'0.83rem', color:'#6b7280', marginBottom:16}}>
              {t('eleve.deletePrompt')} <strong>{motConfirmation}</strong>
            </p>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={e => setDeleteConfirmText(e.target.value)}
              placeholder={motConfirmation}  // ✅ selon la langue
              style={{
                width:'100%', padding:'10px 14px', fontSize:'0.88rem',
                border:`2px solid ${deleteConfirmText === motConfirmation ? '#f97316' : '#e5e9f5'}`,
                borderRadius:8, outline:'none', fontFamily:'Poppins, sans-serif',
                textAlign:'center', letterSpacing:'0.05em', marginBottom:20,
                color:'#1a1a2e', transition:'border-color 0.2s',
                boxSizing: 'border-box'
              }}
            />
            <div style={{display:'flex', gap:12}}>
              <button
                onClick={handleCloseDeleteModal}
                disabled={deleteLoading}
                style={{
                  flex:1, padding:'11px', borderRadius:9,
                  border:'1.5px solid #e5e9f5', background:'#fff',
                  color:'#1a1a2e', fontWeight:600, fontSize:'0.85rem',
                  cursor:'pointer', fontFamily:'Poppins, sans-serif'
                }}
              >
                {t('eleve.cancel')}
              </button>
              <button
                onClick={handleDeleteAccount}
                disabled={deleteConfirmText !== motConfirmation || deleteLoading}
                style={{
                  flex:1, padding:'11px', borderRadius:9, border:'none',
                  background: deleteConfirmText === motConfirmation ? '#f97316' : '#fed7aa',
                  color:'#fff', fontWeight:600, fontSize:'0.85rem',
                  cursor: deleteConfirmText === motConfirmation ? 'pointer' : 'not-allowed',
                  fontFamily:'Poppins, sans-serif', transition:'background 0.2s'
                }}
              >
                {deleteLoading
                  ? (language === 'en' ? 'Deleting...' : 'Suppression...')
                  : t('eleve.confirmDelete')
                }
              </button>
            </div>
          </div>
        </div>
      )}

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
          <IconTrend /> {language === 'en' ? 'New prediction' : 'Nouvelle prédiction'}
        </button>
      </div>

      <div className="profil-bottom-grid">
        <div className="details-card">
          <h3>{language === 'en' ? 'Personal details' : 'Détails personnels'}</h3>
          {!editing ? (
            <>
              <div className="detail-row"><span className="detail-label"><IconUser /> {language === 'en' ? 'Full name' : 'Nom complet'}</span><span className="detail-value">{eleve.nom}</span></div>
              <div className="detail-row"><span className="detail-label"><IconMail /> {language === 'en' ? 'Email address' : 'Adresse E-mail'}</span><span className="detail-value">{eleve.email}</span></div>
              <div className="detail-row"><span className="detail-label"><IconBook /> {language === 'en' ? 'Gender' : 'Sexe'}</span><span className="detail-value">{eleve.sexe === 'feminin' ? (language === 'en' ? 'Female' : 'Féminin') : (language === 'en' ? 'Male' : 'Masculin')}</span></div>
              <div className="detail-row"><span className="detail-label"><IconGrad /> {language === 'en' ? 'Level' : 'Niveau'}</span><span className="detail-value">{eleve.niveau}</span></div>
              <div className="detail-row"><span className="detail-label"><IconCal /> {language === 'en' ? 'Birth date' : 'Date de naissance'}</span><span className="detail-value">{formatDate(eleve.dateNaissance)}</span></div>
              <div className="detail-row"><span className="detail-label"><IconCal /> {language === 'en' ? 'Account creation date' : 'Date de création de compte'}</span><span className="detail-value">{formatDate(eleve.dateCreation)}</span></div>
              <div className="details-actions" style={{ justifyContent:'space-between' }}>
                <button className="btn-modifier" onClick={() => { setForm({...eleve}); setEditing(true) }}><IconEdit /> {language === 'en' ? 'Edit' : 'Modifier'}</button>
                <button className="btn-mdp" onClick={() => navigate('/modifier-mdp')}><IconLock /> {language === 'en' ? 'Change password' : 'Changer mot de passe'}</button>
              </div>
              <div style={{ marginTop:16, paddingTop:16, borderTop:'1px dashed #fecaca' }}>
                <button className="btn-supprimer-compte" onClick={() => setShowDeleteModal(true)}>
                  <IconTrash /> {t('eleve.deleteAccount')}
                </button>
              </div>
            </>
          ) : (
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10 }}>
                <div>
                  <label style={labelStyle}>{language === 'en' ? 'Full name' : 'Nom complet'}</label>
                  <input style={inputStyle} value={form.nom} onChange={e => handleChange('nom', e.target.value)} />
                </div>
                <div>
                  <label style={labelStyle}>{language === 'en' ? 'Email' : 'E-mail'}</label>
                  <input style={inputStyle} type="email" value={form.email} onChange={e => handleChange('email', e.target.value)} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>{language === 'en' ? 'Gender' : 'Sexe'}</label>
                <select style={{...inputStyle, appearance:'none', cursor:'pointer'}} value={form.sexe} onChange={e => handleChange('sexe', e.target.value)}>
                  <option value="feminin">{language === 'en' ? 'Female' : 'Féminin'}</option>
                  <option value="masculin">{language === 'en' ? 'Male' : 'Masculin'}</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>{language === 'en' ? 'Level' : 'Niveau'}</label>
                <select style={{...inputStyle, appearance:'none', cursor:'pointer'}} value={form.niveau} onChange={e => handleChange('niveau', e.target.value)}>
                  <option value="BAC">BAC</option>
                  <option value="BEM">BEM</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>{language === 'en' ? 'Birth date' : 'Date de naissance'}</label>
                <input style={inputStyle} type="date" value={form.dateNaissance} onChange={e => handleChange('dateNaissance', e.target.value)} />
              </div>
              {erreur && <p style={{ color:'#f97316', fontSize:'0.82rem', textAlign:'center' }}>{erreur}</p>}
              <div style={{ display:'flex', gap:10, marginTop:4 }}>
                <button onClick={handleSave} disabled={loading} style={{ flex:1, padding:'10px', borderRadius:8, border:'none', background:'#2347c5', color:'#fff', fontWeight:600, fontSize:'0.85rem', cursor:'pointer', fontFamily:'Poppins, sans-serif' }}>
                  {loading ? (language === 'en' ? 'Saving...' : 'Enregistrement...') : (language === 'en' ? '✓ Save' : '✓ Enregistrer')}
                </button>
                <button onClick={handleCancel} style={{ flex:1, padding:'10px', borderRadius:8, border:'1.5px solid #e5e9f5', background:'#fff', color:'#1a1a2e', fontWeight:600, fontSize:'0.85rem', cursor:'pointer', fontFamily:'Poppins, sans-serif' }}>
                  ✕ {language === 'en' ? 'Cancel' : 'Annuler'}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="activite-card">
          <h3>{language === 'en' ? 'Recent activity' : 'Activité récente'}</h3>
          {activite.length === 0 ? (
            <p style={{textAlign:'center', color:'#9ca3af', padding:'20px 0', fontSize:'0.82rem'}}>
              {language === 'en' ? 'No predictions yet' : 'Aucune prédiction encore'}
            </p>
          ) : isMobile ? (
            <div style={{borderRadius:10, overflow:'hidden', border:'1px solid #e5e9f5'}}>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 0.6fr 0.8fr 0.85fr', background:'#1E40AF', padding:'10px 12px', gap:6 }}>
                {(language === 'en' ? ['Date','Exam','Result','Status'] : ['Date','Examen','Résultat','Statut']).map((h) => (
                  <span key={h} style={{fontSize:'0.68rem', fontWeight:600, color:'#fff', lineHeight:1.2}}>{h}</span>
                ))}
              </div>
              {activite.map((a, i) => (
                <div key={i} style={{ display:'grid', gridTemplateColumns:'1fr 0.6fr 0.8fr 0.85fr', padding:'12px 12px', gap:6, alignItems:'center', borderBottom: i < activite.length - 1 ? '1px solid #f0f4ff' : 'none', background: i % 2 === 0 ? '#fff' : '#fafbff' }}>
                  <div style={{fontSize:'0.74rem', color:'#1a1a2e', fontWeight:500, lineHeight:1.3}}>{formatDate(a.date_prediction)}</div>
                  <span style={{fontSize:'0.76rem', fontWeight:700, color:'#1a1a2e'}}>{a.type_examen}</span>
                  <Resultat note={a.moyenne_finale_predite} />
                  <StatutBadge statut={a.statut} language={language} />
                </div>
              ))}
            </div>
          ) : (
            <table className="activite-table">
              <thead>
                <tr>
                  <th>{language === 'en' ? 'Prediction date' : 'Date de prédiction'}</th>
                  <th>{language === 'en' ? 'Exam' : 'Examen'}</th>
                  <th className="bold-col">{language === 'en' ? 'Predicted result' : 'Résultat prédit'}</th>
                  <th>{language === 'en' ? 'Status' : 'Statut'}</th>
                </tr>
              </thead>
              <tbody>
                {activite.map((a, i) => (
                  <tr key={i}>
                    <td>{formatDate(a.date_prediction)}</td>
                    <td>{a.type_examen}</td>
                    <td><Resultat note={a.moyenne_finale_predite} /></td>
                    <td><StatutBadge statut={a.statut} language={language} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          <button className="voir-historique-btn" onClick={() => setActivePage('historique')}>
            {language === 'en' ? 'View full history' : "Voir l'historique complet"} &nbsp;›
          </button>
        </div>
      </div>
    </div>
  )
}

export default EleveProfil