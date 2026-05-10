import { useState, useEffect } from 'react'
import { getHistorique, supprimerPrediction } from '../services/prediction.service'
import { useLanguage } from '../i18n/LanguageContext'

// ===== ICONES (inchangées) =====
const IconOeil = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#2347c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:15,height:15}}>
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
    <circle cx="12" cy="12" r="3"/>
  </svg>
)
const IconSuppr = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:15,height:15}}>
    <polyline points="3 6 5 6 21 6"/>
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
    <path d="M10 11v6M14 11v6"/>
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
  </svg>
)
const IconRefresh = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:15,height:15}}>
    <polyline points="23 4 23 10 17 10"/>
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
  </svg>
)
const IconBac = () => (
  <div style={{width:32,height:32,borderRadius:8,background:'#2347c5',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:16,height:16}}>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  </div>
)
const IconBem = () => (
  <div style={{width:32,height:32,borderRadius:8,background:'#0d9488',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:16,height:16}}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  </div>
)

function getMention(note) {
  if (note >= 18) return { label:'Excellent',   color:'#16a34a' }
  if (note >= 16) return { label:'Très Bien',   color:'#16a34a' }
  if (note >= 14) return { label:'Bien',         color:'#16a34a' }
  if (note >= 12) return { label:'Assez Bien',   color:'#f97316' }
  if (note >= 10) return { label:'Passable',     color:'#f97316' }
  return           { label:'/',                  color:'#ef4444' }
}

function isAdmisStatus(value) {
  const status = String(value || '').trim().toLowerCase()
  return ['admis', 'admis(e)', 'admitted', 'passed', 'pass'].includes(status)
}

function localizeMention(value, language) {
  const raw = String(value || '').trim()
  if (!raw || language !== 'en') return raw

  const map = {
    'Excellent': 'Excellent',
    'Très Bien': 'Very Good',
    'Tres Bien': 'Very Good',
    'Bien': 'Good',
    'Assez Bien': 'Fairly Good',
    'Passable': 'Passable',
    '/': '/',
  }
  return map[raw] || raw
}

// ===== HOOK: detect mobile =====
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768)
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return isMobile
}

// ===== PAGE DETAIL =====
function DetailPrediction({ pred, onBack }) {
  const isMobile  = useIsMobile()
  const { language } = useLanguage()
  const mention   = getMention(pred.moyenne_finale_predite)
  const admis     = isAdmisStatus(pred.statut)
  const confiance = admis ? 82 : 35
  const mentionAffichee = localizeMention(mention.label, language)
  const statutAffiche = admis
    ? (language === 'en' ? 'Passed' : 'Admis')
    : (language === 'en' ? 'Failed' : 'Ajourné')

  const formatDate = (dateStr) => {
    if (!dateStr) return '—'
    return new Date(dateStr).toLocaleDateString(language === 'en' ? 'en-US' : 'fr-FR')
  }

  return (
    <div className="eleve-content" style={{overflowX:'hidden'}}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:6}}>
        <button onClick={onBack} style={{background:'none',border:'none',cursor:'pointer',color:'#2347c5',fontSize:'0.85rem',fontWeight:600,display:'flex',alignItems:'center',gap:5,fontFamily:'Poppins,sans-serif'}}>
          ← {language === 'en' ? 'Back to history' : "Retour à l'historique"}
        </button>
      </div>
      <h1 className="epage-title" style={{fontSize: isMobile ? '1.5rem' : '1.8rem', marginBottom:4}}>{language === 'en' ? 'Prediction details' : 'Détail de la prédiction'}</h1>
      <p style={{fontSize:'0.9rem',color:'#6b7280',marginBottom:22}}>
        {formatDate(pred.date_prediction)} — {pred.type_examen}
      </p>

      {/* Cards: 2 columns on desktop, stacked on mobile */}
      <div style={{
        display:'grid',
        gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
        gap:18,
        marginBottom:18,
      }}>
        {/* Résultat */}
        <div style={{background:'#fff',borderRadius:14,border:'1px solid #e5e9f5',padding: isMobile ? '18px 16px' : '22px 24px',boxShadow:'0 2px 10px rgba(27,42,107,0.06)'}}>
          <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:18}}>
            <span style={{fontWeight:700,fontSize:'0.95rem',color:'#1a1a2e'}}>{language === 'en' ? 'Predicted result' : 'Résultat prédit'}</span>
          </div>
          <div style={{display:'flex',alignItems:'center',gap:20,marginBottom:18}}>
            <svg width="90" height="90" viewBox="0 0 100 100" style={{flexShrink:0}}>
              <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e9f5" strokeWidth="7"/>
              <circle cx="50" cy="50" r="40" fill="none" stroke={admis?'#22c55e':'#ef4444'} strokeWidth="7"
                strokeDasharray={`${(pred.moyenne_finale_predite/20)*251} 251`} strokeLinecap="round"
                transform="rotate(-90 50 50)" opacity="0.5"/>
              <text x="50" y="45" textAnchor="middle" fontSize="20" fontWeight="800" fill={admis?'#16a34a':'#ef4444'} fontFamily="Poppins,sans-serif">{pred.moyenne_finale_predite}</text>
              <text x="50" y="60" textAnchor="middle" fontSize="10" fill="#6b7280" fontFamily="Poppins,sans-serif">/20</text>
            </svg>
            <div style={{minWidth:0}}>
              <div style={{marginBottom:10}}>
                <div style={{fontSize:'0.78rem',color:'#6b7280',marginBottom:1}}>{language === 'en' ? 'Mention:' : 'Mention:'}</div>
                <div style={{fontSize:'1.2rem',fontWeight:800,color:mention.color}}>{mentionAffichee}</div>
              </div>
              <div>
                <span style={{fontSize:'0.82rem',color:'#1a1a2e',fontWeight:600}}>{language === 'en' ? 'Status: ' : 'Statut: '}</span>
                <span style={{fontSize:'0.88rem',fontWeight:800,color:'#1a1a2e'}}>{statutAffiche}</span>
              </div>
            </div>
          </div>
          <div style={{marginBottom:14}}>
            <div style={{display:'flex',justifyContent:'space-between',marginBottom:5}}>
              <span style={{fontSize:'0.78rem',color:'#1a1a2e',fontWeight:500}}>{language === 'en' ? 'Confidence level' : 'Niveau de confiance'}</span>
              <span style={{fontSize:'0.78rem',fontWeight:700}}>{confiance}%</span>
            </div>
            <div style={{background:'#e5e9f5',borderRadius:10,height:7}}>
              <div style={{width:`${confiance}%`,height:'100%',background:admis?'#22c55e':'#ef4444',borderRadius:10}}/>
            </div>
          </div>
          <div style={{background:admis?'#f0fdf4':'#fff7ed',border:`1px solid ${admis?'#bbf7d0':'#fed7aa'}`,borderRadius:8,padding:'10px 12px'}}>
            <div style={{fontSize:'0.78rem',fontWeight:700,color:admis?'#15803d':'#c2410c'}}>
              {pred.message_motivant}
            </div>
          </div>
        </div>

        {/* Infos */}
        <div style={{background:'#fff',borderRadius:14,border:'1px solid #e5e9f5',padding: isMobile ? '18px 16px' : '22px 24px',boxShadow:'0 2px 10px rgba(27,42,107,0.06)'}}>
          <span style={{fontWeight:700,fontSize:'0.95rem',color:'#1a1a2e'}}>{language === 'en' ? 'Information' : 'Informations'}</span>
          <div style={{marginTop:16,display:'flex',flexDirection:'column',gap:14}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:'1px solid #f0f4ff',paddingBottom:12}}>
              <span style={{fontSize:'0.83rem',color:'#6b7280'}}>{language === 'en' ? 'Exam type' : "Type d'examen"}</span>
              <span style={{fontSize:'0.83rem',fontWeight:600,color:'#1a1a2e'}}>{pred.type_examen}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',borderBottom:'1px solid #f0f4ff',paddingBottom:12}}>
              <span style={{fontSize:'0.83rem',color:'#6b7280'}}>{language === 'en' ? 'Date' : 'Date'}</span>
              <span style={{fontSize:'0.83rem',fontWeight:500,color:'#1a1a2e'}}>{formatDate(pred.date_prediction)}</span>
            </div>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
              <span style={{fontSize:'0.83rem',color:'#6b7280'}}>{language === 'en' ? 'Predicted average' : 'Moyenne prédite'}</span>
              <span style={{fontSize:'0.88rem',fontWeight:700,color:admis?'#16a34a':'#ef4444'}}>{pred.moyenne_finale_predite}/20</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ===== PAGE HISTORIQUE =====
function EleveHistorique() {
  const isMobile = useIsMobile()
  const { language } = useLanguage()

  const [predictions,  setPredictions]  = useState([])
  const [loading,      setLoading]      = useState(true)
  const [erreur,       setErreur]       = useState('')
  const [pagination,   setPagination]   = useState({ total:0, total_pages:1, affichage_debut:1, affichage_fin:0 })

  const [filtreExam,   setFiltreExam]   = useState('')
  const [filtreStatut, setFiltreStatut] = useState('')
  const [page,         setPage]         = useState(1)
  const [detail,       setDetail]       = useState(null)
  const [confirmSuppr, setConfirmSuppr] = useState(null)

  const charger = async () => {
    setLoading(true)
    setErreur('')
    try {
      const result = await getHistorique({
        type_examen: filtreExam   || undefined,
        statut:      filtreStatut || undefined,
        page
      })
      setPredictions(result.data.predictions)
      setPagination(result.data.pagination)
    } catch (err) {
      setErreur(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { charger() }, [filtreExam, filtreStatut, page])

  const handleSupprimer = async (prediction_id) => {
    try {
      await supprimerPrediction(prediction_id)
      setConfirmSuppr(null)
      charger()
    } catch (err) {
      alert(err.message)
    }
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return '—'
    return new Date(dateStr).toLocaleDateString(language === 'en' ? 'en-US' : 'fr-FR')
  }

  const formatHeure = (dateStr) => {
    if (!dateStr) return ''
    return new Date(dateStr).toLocaleTimeString(language === 'en' ? 'en-US' : 'fr-FR', { hour:'2-digit', minute:'2-digit' })
  }

  if (detail) return <DetailPrediction pred={detail} onBack={() => setDetail(null)} />

  return (
    <div className="eleve-content">

      {/* Modal confirmation suppression */}
      {confirmSuppr && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.45)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:999}}>
          <div style={{background:'#fff',borderRadius:16,padding:'32px 36px',maxWidth:400,width:'90%',textAlign:'center',boxShadow:'0 8px 32px rgba(0,0,0,0.15)'}}>
            <div style={{fontSize:'2.5rem',marginBottom:12}}>🗑️</div>
            <h3 style={{fontSize:'1rem',fontWeight:700,color:'#1a1a2e',marginBottom:8}}>{language === 'en' ? 'Delete this prediction?' : 'Supprimer cette prédiction ?'}</h3>
            <p style={{fontSize:'0.83rem',color:'#6b7280',marginBottom:24}}>{language === 'en' ? 'This action cannot be undone.' : 'Cette action est irréversible.'}</p>
            <div style={{display:'flex',gap:12,justifyContent:'center'}}>
              <button onClick={() => setConfirmSuppr(null)} style={{padding:'10px 24px',borderRadius:8,border:'1.5px solid #e5e9f5',background:'#fff',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.85rem',fontWeight:600}}>
                {language === 'en' ? 'Cancel' : 'Annuler'}
              </button>
              <button onClick={() => handleSupprimer(confirmSuppr)} style={{padding:'10px 24px',borderRadius:8,border:'none',background:'#ef4444',color:'#fff',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.85rem',fontWeight:600}}>
                {language === 'en' ? 'Delete' : 'Supprimer'}
              </button>
            </div>
          </div>
        </div>
      )}

      <h1 className="epage-title" style={{fontSize: isMobile ? '1.6rem' : '2rem', marginBottom:6}}>
        {language === 'en' ? 'Prediction history' : 'Historique des prédictions'}
      </h1>
      <p style={{fontSize: isMobile ? '0.82rem' : '0.93rem', color:'#6b7280', marginBottom:22}}>
        {language === 'en'
          ? 'Review your past predictions and track your progress'
          : 'Consultez vos anciennes prédictions et suivez votre progression'}
      </p>

      {/* ===== FILTRES ===== */}
      <div style={{
        background:'#fff', borderRadius:14, border:'1px solid #e5e9f5',
        padding: isMobile ? '14px 16px' : '18px 24px',
        marginBottom:20, boxShadow:'0 2px 10px rgba(27,42,107,0.06)',
        display:'flex',
        flexDirection: isMobile ? 'column' : 'row',
        alignItems: isMobile ? 'stretch' : 'center',
        gap: isMobile ? 10 : 16,
        flexWrap:'wrap'
      }}>
        <span style={{fontWeight:700,fontSize:'0.9rem',color:'#1a1a2e',flexShrink:0}}>{language === 'en' ? 'Filters' : 'Filtres'}</span>

        {/* Mobile: filters in a row */}
        <div style={{
          display:'flex',
          flexDirection: isMobile ? 'row' : 'row',
          gap: isMobile ? 10 : 16,
          flex:1,
          flexWrap: isMobile ? 'wrap' : 'nowrap',
        }}>
          {/* Type examen */}
          <div style={{display:'flex',flexDirection:'column',gap:4,flex:1,minWidth: isMobile ? '130px' : '140px'}}>
            <label style={{fontSize:'0.72rem',color:'#6b7280',fontWeight:500}}>{language === 'en' ? 'Exam type' : "Type d'examen"}</label>
            <div style={{position:'relative'}}>
              <select value={filtreExam} onChange={e=>{setFiltreExam(e.target.value);setPage(1)}} style={selectStyle}>
                <option value="">{language === 'en' ? 'All exams' : 'Tous les examens'}</option>
                <option value="BAC">BAC</option>
                <option value="BEM">BEM</option>
              </select>
              <span style={chevStyle}>▼</span>
            </div>
          </div>

          {/* Statut */}
          <div style={{display:'flex',flexDirection:'column',gap:4,flex:1,minWidth: isMobile ? '130px' : '140px'}}>
            <label style={{fontSize:'0.72rem',color:'#6b7280',fontWeight:500}}>{language === 'en' ? 'Status' : 'Statut'}</label>
            <div style={{position:'relative'}}>
              <select value={filtreStatut} onChange={e=>{setFiltreStatut(e.target.value);setPage(1)}} style={selectStyle}>
                <option value="">{language === 'en' ? 'All statuses' : 'Tous les statuts'}</option>
                <option value="Admis">{language === 'en' ? 'Passed' : 'Admis(e)'}</option>
                <option value="Ajourné">{language === 'en' ? 'Failed' : 'Ajourné(e)'}</option>
              </select>
              <span style={chevStyle}>▼</span>
            </div>
          </div>
        </div>

        {/* Actualiser */}
        <button
          onClick={() => {setFiltreExam('');setFiltreStatut('');setPage(1)}}
          style={{
            display:'flex', alignItems:'center', justifyContent:'center', gap:7,
            padding:'10px 18px', border:'1.5px solid #e5e9f5', borderRadius:8,
            background:'#fff', cursor:'pointer', fontFamily:'Poppins,sans-serif',
            fontSize:'0.83rem', fontWeight:600, color:'#1a1a2e',
            alignSelf: isMobile ? 'stretch' : 'flex-end',
            width: isMobile ? '100%' : 'auto',
          }}
        >
          <IconRefresh /> {language === 'en' ? 'Reset' : 'Actualiser'}
        </button>
      </div>

      {/* ===== TABLE / CARDS ===== */}
      <div style={{background:'#fff',borderRadius:14,border:'1px solid #e5e9f5',overflow:'hidden',boxShadow:'0 2px 10px rgba(27,42,107,0.06)'}}>

        {/* Desktop: grid header — hidden on mobile */}
        {!isMobile && (
          <div style={{display:'grid',gridTemplateColumns:'1.6fr 1fr 1.2fr 1.1fr 1.2fr',background:'#1E40AF',padding:'14px 20px',gap:10}}>
            {(language === 'en' ? ['Prediction date','Exam','Predicted result','Status','Actions'] : ['Date de prédiction','Examen','Résultat prédit','Statut','Actions']).map(h => (
              <span key={h} style={{fontSize:'0.78rem',fontWeight:600,color:'#fff'}}>{h}</span>
            ))}
          </div>
        )}

        {/* Mobile: mini-table header inspired by reference design */}
        {isMobile && (
          <div style={{
            display:'grid',
            gridTemplateColumns:'1fr 0.65fr 0.75fr 0.85fr 60px',
            background:'#1E40AF',
            padding:'11px 14px',
            gap:6,
            alignItems:'center',
          }}>
            {(language === 'en' ? ['Date','Exam','Prediction','Status',''] : ['Date','Examen','Prédiction','Statut','']).map((h,i) => (
              <span key={i} style={{fontSize:'0.7rem',fontWeight:600,color:'#fff',lineHeight:1.2}}>{h}</span>
            ))}
          </div>
        )}

        {/* Chargement / erreur / vide */}
        {loading ? (
          <div style={{padding:'40px',textAlign:'center',color:'#6b7280',fontSize:'0.85rem'}}>{language === 'en' ? 'Loading...' : 'Chargement...'}</div>
        ) : erreur ? (
          <div style={{padding:'40px',textAlign:'center',color:'#ef4444',fontSize:'0.85rem'}}>{erreur}</div>
        ) : predictions.length === 0 ? (
          <div style={{padding:'40px',textAlign:'center',color:'#6b7280',fontSize:'0.85rem'}}>{language === 'en' ? 'No predictions found.' : 'Aucune prédiction trouvée.'}</div>
        ) : predictions.map(p => {
          const admis = isAdmisStatus(p.statut)

          /* ---- MOBILE ROW: compact table row like reference image ---- */
          if (isMobile) {
            return (
              <div
                key={p.prediction_id}
                style={{
                  display:'grid',
                  gridTemplateColumns:'1fr 0.65fr 0.75fr 0.85fr 60px',
                  padding:'13px 14px',
                  gap:6,
                  borderBottom:'1px solid #f0f4ff',
                  alignItems:'center',
                  background:'#fff',
                }}
                onMouseEnter={e => e.currentTarget.style.background='#fafbff'}
                onMouseLeave={e => e.currentTarget.style.background='#fff'}
              >
                {/* Date */}
                <div>
                  <div style={{fontSize:'0.75rem',color:'#1a1a2e',fontWeight:600,lineHeight:1.3}}>{formatDate(p.date_prediction)}</div>
                  <div style={{fontSize:'0.65rem',color:'#9ca3af',lineHeight:1.3}}>{formatHeure(p.date_prediction)}</div>
                </div>

                {/* Examen */}
                <span style={{fontSize:'0.78rem',fontWeight:700,color:'#1a1a2e'}}>{p.type_examen}</span>

                {/* Prédiction */}
                <div>
                  <span style={{fontSize:'0.82rem',fontWeight:700,color:'#16a34a'}}>{p.moyenne_finale_predite}</span>
                  <span style={{fontSize:'0.65rem',color:'#9ca3af',fontWeight:400}}> /20</span>
                </div>

                {/* Statut badge */}
                <span style={{
                  display:'inline-flex',alignItems:'center',justifyContent:'center',
                  background:admis?'#dcfce7':'#fff7ed',
                  color:admis?'#15803d':'#c2410c',
                  padding:'4px 7px',borderRadius:20,
                  fontSize:'0.62rem',fontWeight:700,
                  whiteSpace:'nowrap',
                }}>
                  {admis ? (language === 'en' ? 'Passed' : 'Admis') : (language === 'en' ? 'Failed' : 'Ajourné')}
                </span>

                {/* Actions: eye + delete */}
                <div style={{display:'flex',alignItems:'center',gap:6,justifyContent:'flex-end'}}>
                  <button
                    onClick={() => setDetail(p)}
                    style={{background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',padding:3}}
                    title={language === 'en' ? 'View details' : 'Voir détails'}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="#2347c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:17,height:17}}>
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                      <circle cx="12" cy="12" r="3"/>
                    </svg>
                  </button>
                  <button
                    onClick={() => setConfirmSuppr(p.prediction_id)}
                    style={{background:'none',border:'none',cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',padding:3}}
                    title={language === 'en' ? 'Delete' : 'Supprimer'}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:15,height:15}}>
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                      <path d="M10 11v6M14 11v6"/>
                      <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
                    </svg>
                  </button>
                </div>
              </div>
            )
          }

          /* ---- DESKTOP ROW: original grid ---- */
          return (
            <div
              key={p.prediction_id}
              style={{display:'grid',gridTemplateColumns:'1.6fr 1fr 1.2fr 1.1fr 1.2fr',padding:'14px 20px',gap:10,borderBottom:'1px solid #f0f4ff',alignItems:'center'}}
              onMouseEnter={e => e.currentTarget.style.background='#fafbff'}
              onMouseLeave={e => e.currentTarget.style.background=''}
            >
              <div>
                <div style={{fontSize:'0.83rem',color:'#1a1a2e',fontWeight:500}}>{formatDate(p.date_prediction)}</div>
                <div style={{fontSize:'0.73rem',color:'#6b7280'}}>{formatHeure(p.date_prediction)}</div>
              </div>
              <div style={{display:'flex',alignItems:'center',gap:8}}>
                {p.type_examen === 'BAC' ? <IconBac /> : <IconBem />}
                <span style={{fontSize:'0.83rem',fontWeight:600,color:'#1a1a2e'}}>{p.type_examen}</span>
              </div>
              <span style={{fontSize:'0.9rem',fontWeight:700,color:'#16a34a'}}>
                {p.moyenne_finale_predite} <span style={{fontWeight:400,fontSize:'0.78rem',color:'#6b7280'}}>/20</span>
              </span>
              <span style={{display:'inline-flex',alignItems:'center',gap:4,background:admis?'#dcfce7':'#fff7ed',color:admis?'#15803d':'#c2410c',padding:'4px 10px',borderRadius:20,fontSize:'0.72rem',fontWeight:600,width:'fit-content'}}>
                {admis ? '✓' : '⚠'} {admis ? (language === 'en' ? 'Passed' : 'Admis(e)') : (language === 'en' ? 'Failed' : 'Ajourné(e)')}
              </span>
              <div style={{display:'flex',alignItems:'center',gap:12}}>
                <button onClick={() => setDetail(p)} style={{display:'flex',alignItems:'center',gap:5,background:'none',border:'none',cursor:'pointer',color:'#2347c5',fontSize:'0.78rem',fontWeight:600,fontFamily:'Poppins,sans-serif'}}>
                  <IconOeil /> {language === 'en' ? 'View details' : 'Voir détails'}
                </button>
                <button onClick={() => setConfirmSuppr(p.prediction_id)} style={{background:'none',border:'none',cursor:'pointer',padding:4}}>
                  <IconSuppr />
                </button>
              </div>
            </div>
          )
        })}

        {/* ===== PAGINATION ===== */}
        <div style={{
          display:'flex',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: isMobile ? 'center' : 'center',
          justifyContent: isMobile ? 'center' : 'space-between',
          gap: isMobile ? 10 : 0,
          padding: isMobile ? '16px 14px' : '14px 20px',
          borderTop:'1px solid #f0f4ff',
        }}>
          <span style={{fontSize:'0.75rem',color:'#6b7280'}}>
            {language === 'en'
              ? `Showing ${pagination.affichage_debut} to ${pagination.affichage_fin} of ${pagination.total} predictions`
              : `Affichage de ${pagination.affichage_debut} à ${pagination.affichage_fin} sur ${pagination.total} prédictions`}
          </span>
          <div style={{display:'flex',alignItems:'center',gap: isMobile ? 4 : 6, flexWrap:'wrap', justifyContent:'center'}}>
            <button
              onClick={() => setPage(p => Math.max(1,p-1))}
              disabled={page===1}
              style={{
                ...pagBtnStyle,
                color:page===1?'#c0c0c0':'#1a1a2e',
                border:'1.5px solid #e5e9f5', borderRadius:8,
                padding: isMobile ? '6px 10px' : '4px 8px',
                background:'#fff',
                fontSize: isMobile ? '0.75rem' : '0.8rem',
              }}
            >
              {language === 'en' ? '← Previous' : '← Précédent'}
            </button>
            {Array.from({length:pagination.total_pages},(_,i)=>i+1).map(n => (
              <button key={n} onClick={() => setPage(n)} style={{
                ...pagBtnStyle,
                background:page===n?'#2347c5':'#fff',
                color:page===n?'#fff':'#1a1a2e',
                border:'1.5px solid',
                borderColor:page===n?'#2347c5':'#e5e9f5',
                borderRadius:8,width:36,height:36,padding:0,
                fontSize: isMobile ? '0.82rem' : '0.8rem',
              }}>
                {n}
              </button>
            ))}
            <button
              onClick={() => setPage(p => Math.min(pagination.total_pages,p+1))}
              disabled={page===pagination.total_pages}
              style={{
                ...pagBtnStyle,
                color:page===pagination.total_pages?'#c0c0c0':'#1a1a2e',
                border:'1.5px solid #e5e9f5', borderRadius:8,
                padding: isMobile ? '6px 10px' : '4px 8px',
                background:'#fff',
                fontSize: isMobile ? '0.75rem' : '0.8rem',
              }}
            >
              {language === 'en' ? 'Next →' : 'Suivant →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const selectStyle = {
  width:'100%', padding:'9px 14px', fontSize:'0.82rem', color:'#1a1a2e',
  background:'#f8faff', border:'1px solid #e5e9f5', borderRadius:8,
  appearance:'none', cursor:'pointer', fontFamily:'Poppins,sans-serif', outline:'none',
}
const chevStyle = {
  position:'absolute', right:10, top:'50%', transform:'translateY(-50%)',
  color:'#6b7280', fontSize:'0.65rem', pointerEvents:'none'
}
const pagBtnStyle = {
  background:'transparent', border:'none', cursor:'pointer',
  fontFamily:'Poppins,sans-serif', fontSize:'0.8rem', fontWeight:600,
  padding:'4px 8px', display:'flex', alignItems:'center',
}

export default EleveHistorique