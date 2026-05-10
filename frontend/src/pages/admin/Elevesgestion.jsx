import { useState, useEffect } from 'react'
import { Trash2, ListRestart } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { getEleves, supprimerEleve } from '../../services/admin.service'

const PER_PAGE = 10

const ELEVES_DEFAUT = []

// ─── Icônes examen ────────────────────────────────────────────────────────────
const IconBac = () => (
  <div style={{width:28,height:28,borderRadius:6,background:'#1E40AF',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:14,height:14}}>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  </div>
)
const IconBem = () => (
  <div style={{width:28,height:28,borderRadius:6,background:'#0d9488',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:14,height:14}}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  </div>
)

export default function ElevesGestion() {
  const { language } = useLanguage()

  // ─── Adapter la réponse backend → format UI ─────────────────────────────────
  function adapterEleve(e) {
    const rawDate = e.date_naissance || e.dateNaissance
    return {
      id:            e.id_eleve ?? e.id,
      nom:           e.full_name      || e.nom || '—',
      examen:        e.classe         || e.examen || '—',
      sexe:          e.sexe === 'M' ? 'Masculin'
                   : e.sexe === 'F' ? 'Feminin'
                   : e.sexe || '—',
      dateNaissance: rawDate
        ? new Date(rawDate).toLocaleDateString(language === 'en' ? 'en-GB' : 'fr-FR')
        : '—',
    }
  }
  const tr = (en, fr) => (language === 'en' ? en : fr)
  const [eleves,       setEleves]       = useState([])
  const [loading,      setLoading]      = useState(true)
  const [erreur,       setErreur]       = useState(null)
  const [modeDefaut,   setModeDefaut]   = useState(false)

  const [filtreNom,  setFiltreNom]  = useState('')
  const [filtreExam, setFiltreExam] = useState('tous')
  const [filtreSexe, setFiltreSexe] = useState('tous')
  const [filtreDate, setFiltreDate] = useState('toutes')
  const [page,       setPage]       = useState(1)

  const [confirmSuppr,       setConfirmSuppr]   = useState(null)
  const [suppressionEnCours, setSuppEnCours]    = useState(false)
  const displaySexe = (sexe) => (language === 'en' ? (sexe === 'Masculin' ? 'Male' : 'Female') : sexe)

  const chargerEleves = async () => {
    setLoading(true)
    setErreur(null)
    try {
      const data = await getEleves({
        full_name: filtreNom,
        classe: filtreExam !== 'tous' ? filtreExam : '',
        sexe: filtreSexe !== 'tous' ? (filtreSexe === 'Masculin' ? 'M' : 'F') : '',
        date_naissance: filtreDate !== 'toutes' ? filtreDate : '',
        page,
        limite: PER_PAGE,
      })
      const liste = (data.data || []).map(adapterEleve)
      setEleves(liste)
      setModeDefaut(false)
    } catch (err) {
      console.error('Erreur lors du chargement des élèves :', err.message)
      setErreur(tr('⚠️ An error occurred while fetching the data. Please try again later.', '⚠️ Une erreur est survenue lors de la récupération des données. Veuillez réessayer plus tard.'))
      setModeDefaut(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { chargerEleves() }, [])

  const reinitialiser = () => {
    setFiltreNom('')
    setFiltreExam('tous')
    setFiltreSexe('tous')
    setFiltreDate('toutes')
    setPage(1)
    chargerEleves()
  }

  const elvesFiltres = eleves.filter(e => {
    if (filtreNom  && !e.nom.toLowerCase().includes(filtreNom.toLowerCase())) return false
    if (filtreExam !== 'tous'   && e.examen !== filtreExam) return false
    if (filtreSexe !== 'tous'   && e.sexe   !== filtreSexe) return false
    if (filtreDate !== 'toutes' && !e.dateNaissance.toLowerCase().includes(filtreDate.toLowerCase())) return false
    return true
  })

  const totalPages = Math.ceil(elvesFiltres.length / PER_PAGE)
  const affichees  = elvesFiltres.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const handleSupprimer = async (id) => {
    setSuppEnCours(true)
    try {
      if (!modeDefaut) {
        await supprimerEleve(id)
      }
      setEleves(prev => prev.filter(e => e.id !== id))
      setConfirmSuppr(null)
    } catch (err) {
      console.error('Erreur suppression :', err.message)
      setErreur('❌ Erreur lors de la suppression : ' + err.message)
      setConfirmSuppr(null)
    } finally {
      setSuppEnCours(false)
    }
  }

  const selectStyle = {
    width:'100%', padding:'9px 14px', fontSize:'0.82rem', color:'#1a1a2e',
    background:'#f8faff', border:'1px solid #e5e9f5', borderRadius:8,
    appearance:'none', cursor:'pointer', fontFamily:'Poppins,sans-serif', outline:'none',
  }

  return (
    <div className="eg-page">

      {/* Modal suppression */}
      {confirmSuppr && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.45)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:999}}>
          <div style={{background:'#fff',borderRadius:16,padding:'32px 36px',maxWidth:400,width:'90%',textAlign:'center',boxShadow:'0 8px 32px rgba(0,0,0,0.15)'}}>
            <div style={{fontSize:'2.5rem',marginBottom:12}}>🗑️</div>
            <h3 style={{fontSize:'1rem',fontWeight:700,color:'#1a1a2e',marginBottom:8}}>{tr('Delete this student?', 'Supprimer cet élève ?')}</h3>
            <p style={{fontSize:'0.83rem',color:'#6b7280',marginBottom:24}}>{tr('This action is irreversible.', 'Cette action est irréversible.')}</p>
            <div style={{display:'flex',gap:12,justifyContent:'center'}}>
              <button onClick={() => setConfirmSuppr(null)} disabled={suppressionEnCours}
                style={{padding:'10px 24px',borderRadius:8,border:'1.5px solid #e5e9f5',background:'#fff',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.85rem',fontWeight:600}}>
                {tr('Cancel', 'Annuler')}
              </button>
              <button onClick={() => handleSupprimer(confirmSuppr)} disabled={suppressionEnCours}
                style={{padding:'10px 24px',borderRadius:8,border:'none',background:'#ef4444',color:'#fff',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.85rem',fontWeight:600,opacity:suppressionEnCours?0.6:1}}>
                {suppressionEnCours ? tr('Deleting…', 'Suppression…') : tr('Delete', 'Supprimer')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Titre */}
      <h1 className="eg-title">{tr('Student Search & Deletion', 'Recherche+Suppression d\'élèves')}</h1>
      <p className="eg-subtitle">{tr('Enter student information to search', 'Saisissez les informations de l\'élève pour lancer la recherche')}</p>

      {/* Bandeau erreur */}
      {erreur && (
        <div style={{background:'#fffbeb',border:'1px solid #fcd34d',borderRadius:10,padding:'10px 16px',marginBottom:16,fontSize:13,color:'#92400e'}}>
          {erreur}
        </div>
      )}

      {/* ── FILTRES ── */}
      <div className="eg-filters">
        <span className="eg-filters-label">{tr('Filters', 'Filtres')}</span>

        <div className="eg-filter-field">
          <label className="eg-filter-lbl">{tr('Full name', 'Nom complet')}</label>
          <input type="text" placeholder={tr('Search by name', 'Toutes les noms')} value={filtreNom}
            onChange={e=>{setFiltreNom(e.target.value);setPage(1)}}
            style={{...selectStyle, appearance:'auto'}}/>
        </div>

        <div className="eg-filter-field">
          <label className="eg-filter-lbl">{tr('Exam type', "Type d'examen")}</label>
          <div style={{position:'relative'}}>
            <select value={filtreExam} onChange={e=>{setFiltreExam(e.target.value);setPage(1)}} style={selectStyle}>
              <option value="tous">{tr('All exams', 'Tous les examen')}</option>
              <option value="BAC">BAC</option>
              <option value="BEM">BEM</option>
            </select>
            <span style={{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',fontSize:'0.65rem',color:'#6b7280',pointerEvents:'none'}}>▼</span>
          </div>
        </div>

        <div className="eg-filter-field">
          <label className="eg-filter-lbl">{tr('Gender', 'Sexe')}</label>
          <div style={{position:'relative'}}>
            <select value={filtreSexe} onChange={e=>{setFiltreSexe(e.target.value);setPage(1)}} style={selectStyle}>
              <option value="tous">{tr('All genders', 'Tous les sexes')}</option>
              <option value="Masculin">{tr('Male', 'Masculin')}</option>
              <option value="Feminin">{tr('Female', 'Feminin')}</option>
            </select>
            <span style={{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',fontSize:'0.65rem',color:'#6b7280',pointerEvents:'none'}}>▼</span>
          </div>
        </div>

        <div className="eg-filter-field">
          <label className="eg-filter-lbl">{tr('Birth date', 'Date de naissance')}</label>
          <div style={{position:'relative'}}>
            <select value={filtreDate} onChange={e=>{setFiltreDate(e.target.value);setPage(1)}} style={selectStyle}>
              <option value="toutes">{tr('All dates', 'Toutes les dates')}</option>
              <option value="2006">2006</option>
              <option value="2007">2007</option>
              <option value="2008">2008</option>
              <option value="2009">2009</option>
            </select>
            <span style={{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',fontSize:'0.65rem',color:'#6b7280',pointerEvents:'none'}}>▼</span>
          </div>
        </div>

        <button onClick={reinitialiser} className="eg-refresh-btn">
          <ListRestart size={15} /> {tr('Refresh', 'Actualiser')}
        </button>
      </div>

      {/* ── TABLEAU desktop ── */}
      <div className="eg-table-wrapper">
        <div className="eg-table-head">
          {[tr('Full name','Nom complet'),tr('Exam','Examen'),tr('Gender','Sexe'),tr('Birth date','Date de naissance'),tr('Action','Action')].map(h=>(
            <span key={h} style={{fontSize:'0.78rem',fontWeight:600,color:'#fff'}}>{h}</span>
          ))}
        </div>

        {loading ? (
          Array(5).fill(0).map((_, i) => (
            <div key={i} className="eg-table-row eg-skeleton">
              <div style={{height:14,borderRadius:4,background:'#e5e7eb'}}/>
              <div style={{height:14,borderRadius:4,background:'#e5e7eb',width:'60%'}}/>
              <div style={{height:24,borderRadius:20,background:'#e5e7eb',width:70}}/>
              <div style={{height:14,borderRadius:4,background:'#e5e7eb',width:'70%'}}/>
              <div style={{height:16,borderRadius:4,background:'#e5e7eb',width:20}}/>
            </div>
          ))
        ) : affichees.length === 0 ? (
          <div style={{padding:40,textAlign:'center',color:'#6b7280',fontSize:'0.85rem'}}>{tr('No student found.', 'Aucun élève trouvé.')}</div>
        ) : affichees.map(e => (
          <div key={e.id} className="eg-table-row"
            onMouseEnter={el=>el.currentTarget.style.background='#fafbff'}
            onMouseLeave={el=>el.currentTarget.style.background=''}
          >
            <span style={{fontSize:'0.85rem',fontWeight:500,color:'#1a1a2e'}}>{e.nom}</span>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              {e.examen==='BAC' ? <IconBac/> : <IconBem/>}
              <span style={{fontSize:'0.85rem',fontWeight:600,color:'#1a1a2e'}}>{tr(e.examen, e.examen)}</span>
            </div>
            <span style={{
              display:'inline-block',padding:'4px 12px',borderRadius:20,fontSize:'0.75rem',fontWeight:600,width:'fit-content',
              background:e.sexe==='Masculin'?'#dcfce7':'#fff7ed',
              color:e.sexe==='Masculin'?'#15803d':'#c2410c'
            }}>{displaySexe(e.sexe)}</span>
            <span style={{fontSize:'0.84rem',color:'#6b7280'}}>{e.dateNaissance}</span>
            <button onClick={()=>setConfirmSuppr(e.id)} style={{background:'none',border:'none',cursor:'pointer',padding:4}}>
              <Trash2 size={16} color="#ef4444"/>
            </button>
          </div>
        ))}

        {!loading && elvesFiltres.length > 0 && (
          <div className="eg-pagination">
            <span style={{fontSize:'0.78rem',color:'#6b7280'}}>
              {tr('Showing', 'Affichage de')} {Math.min((page-1)*PER_PAGE+1, elvesFiltres.length)} {tr('to', 'à')} {Math.min(page*PER_PAGE, elvesFiltres.length)} {tr('of', 'sur')} {elvesFiltres.length} {tr('students', 'élèves')}
            </span>
            <div style={{display:'flex',alignItems:'center',gap:6,flexWrap:'wrap'}}>
              <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}
                style={{background:'transparent',border:'none',cursor:page===1?'not-allowed':'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,padding:'4px 8px',color:page===1?'#c0c0c0':'#1a1a2e'}}>
                {tr('← Previous', '← Précédent')}
              </button>
              {Array.from({length:totalPages},(_,i)=>i+1).map(n=>(
                <button key={n} onClick={()=>setPage(n)}
                  style={{background:page===n?'#1E40AF':'transparent',color:page===n?'#fff':'#1a1a2e',border:'none',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,borderRadius:8,width:32,height:32,padding:0}}>
                  {n}
                </button>
              ))}
              <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}
                style={{background:'transparent',border:'none',cursor:page===totalPages?'not-allowed':'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,padding:'4px 8px',color:page===totalPages?'#c0c0c0':'#1a1a2e'}}>
                {tr('Next →', 'Suivant →')}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ── CARTES mobile ── */}
      <div className="eg-cards">
        {loading ? (
          Array(5).fill(0).map((_,i) => (
            <div key={i} className="eg-card eg-skeleton">
              <div style={{height:14,borderRadius:4,background:'#e5e7eb',width:'55%',marginBottom:8}}/>
              <div style={{height:13,borderRadius:4,background:'#e5e7eb',width:'40%',marginBottom:8}}/>
              <div style={{height:24,borderRadius:20,background:'#e5e7eb',width:70}}/>
            </div>
          ))
        ) : affichees.length === 0 ? (
          <div style={{padding:24,textAlign:'center',color:'#6b7280',fontSize:'0.85rem'}}>{tr('No student found.', 'Aucun élève trouvé.')}</div>
        ) : affichees.map(e => (
          <div key={e.id} className="eg-card">
            <div className="eg-card-row">
              <span className="eg-card-lbl">{tr('Name', 'Nom')}</span>
              <span className="eg-card-val eg-card-nom">{e.nom}</span>
            </div>
            <div className="eg-card-row">
              <span className="eg-card-lbl">{tr('Exam', 'Examen')}</span>
              <div style={{display:'flex',alignItems:'center',gap:6}}>
                {e.examen==='BAC' ? <IconBac/> : <IconBem/>}
                <span style={{fontSize:'0.85rem',fontWeight:600,color:'#1a1a2e'}}>{tr(e.examen, e.examen)}</span>
              </div>
            </div>
            <div className="eg-card-row">
              <span className="eg-card-lbl">{tr('Gender', 'Sexe')}</span>
              <span style={{
                display:'inline-block',padding:'3px 10px',borderRadius:20,fontSize:'0.75rem',fontWeight:600,
                background:e.sexe==='Masculin'?'#dcfce7':'#fff7ed',
                color:e.sexe==='Masculin'?'#15803d':'#c2410c'
              }}>{displaySexe(e.sexe)}</span>
            </div>
            <div className="eg-card-row">
              <span className="eg-card-lbl">{tr('Birth date', 'Date naiss.')}</span>
              <span className="eg-card-val">{e.dateNaissance}</span>
            </div>
            <div className="eg-card-row" style={{justifyContent:'flex-end',borderBottom:'none',paddingTop:8}}>
              <button onClick={()=>setConfirmSuppr(e.id)}
                style={{display:'flex',alignItems:'center',gap:6,background:'#fff1f2',border:'1px solid #fecaca',borderRadius:8,padding:'6px 14px',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,color:'#ef4444'}}>
                <Trash2 size={14}/> {tr('Delete', 'Supprimer')}
              </button>
            </div>
          </div>
        ))}

        {!loading && elvesFiltres.length > 0 && (
          <div className="eg-pagination eg-pagination-mobile">
            <span style={{fontSize:'0.75rem',color:'#6b7280',textAlign:'center'}}>
              {Math.min((page-1)*PER_PAGE+1, elvesFiltres.length)}–{Math.min(page*PER_PAGE, elvesFiltres.length)} / {elvesFiltres.length} {tr('students', 'élèves')}
            </span>
            <div style={{display:'flex',alignItems:'center',gap:6}}>
              <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}
                style={{background:'transparent',border:'none',cursor:page===1?'not-allowed':'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,padding:'4px 8px',color:page===1?'#c0c0c0':'#1a1a2e'}}>
                {tr('← Prev.', '← Préc.')}
              </button>
              {Array.from({length:totalPages},(_,i)=>i+1).map(n=>(
                <button key={n} onClick={()=>setPage(n)}
                  style={{background:page===n?'#1E40AF':'transparent',color:page===n?'#fff':'#1a1a2e',border:'none',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,borderRadius:8,width:32,height:32,padding:0}}>
                  {n}
                </button>
              ))}
              <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}
                style={{background:'transparent',border:'none',cursor:page===totalPages?'not-allowed':'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,padding:'4px 8px',color:page===totalPages?'#c0c0c0':'#1a1a2e'}}>
                {tr('Next →', 'Suiv. →')}
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .eg-page {
          padding: 32px 36px;
          font-family: Poppins, sans-serif;
        }
        .eg-title    { font-size: 1.6rem; font-weight: 700; color: #111827 !important; margin-bottom: 4px; }
        .eg-subtitle { font-size: 0.9rem; color: #6b7280; margin-bottom: 24px; }

        /* ── Filtres ── */
        .eg-filters {
          background: #fff;
          border-radius: 14px;
          border: 1px solid #e5e9f5;
          padding: 18px 24px;
          margin-bottom: 20px;
          box-shadow: 0 2px 10px rgba(27,42,107,0.06);
          display: flex;
          align-items: flex-end;
          gap: 14px;
          flex-wrap: wrap;
        }
        .eg-filters-label {
          font-weight: 700; font-size: 0.9rem; color: #1a1a2e;
          flex-shrink: 0; align-self: center;
        }
        .eg-filter-field {
          display: flex; flex-direction: column; gap: 4px;
          flex: 1; min-width: 130px;
        }
        .eg-filter-lbl { font-size: 0.72rem; color: #6b7280; font-weight: 500; }
        .eg-refresh-btn {
          display: flex; align-items: center; gap: 7px;
          padding: 10px 18px;
          border: 1.5px solid #e5e9f5; border-radius: 8px;
          background: #fff; cursor: pointer;
          font-family: Poppins, sans-serif; font-size: 0.83rem; font-weight: 600; color: #1a1a2e;
          white-space: nowrap;
        }

        /* ── Tableau desktop ── */
        .eg-table-wrapper {
          background: #fff;
          border-radius: 14px;
          border: 1px solid #e5e9f5;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(27,42,107,0.06);
        }
        .eg-table-head {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr 0.5fr;
          background: #1E40AF;
          padding: 14px 20px;
          gap: 10px;
        }
        .eg-table-row {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.2fr 0.5fr;
          padding: 14px 20px;
          gap: 10px;
          border-bottom: 1px solid #f0f4ff;
          align-items: center;
        }
        .eg-skeleton { animation: pulse 1.5s ease-in-out infinite; }
        .eg-pagination {
          display: flex; align-items: center;
          justify-content: space-between;
          padding: 14px 20px;
          border-top: 1px solid #f0f4ff;
          flex-wrap: wrap; gap: 8px;
        }

        /* ── Cartes mobile (cachées par défaut) ── */
        .eg-cards { display: none; }

        /* ══════════════════════════════
           Tablette (≤ 900px)
        ══════════════════════════════ */
        @media (max-width: 900px) {
          .eg-page { padding: 24px 20px; }
          .eg-filter-field { min-width: 110px; }
        }

        /* ══════════════════════════════
           Mobile (≤ 640px)
        ══════════════════════════════ */
        @media (max-width: 640px) {
          .eg-page     { padding: 16px 12px; }
          .eg-title    { font-size: 1.2rem; }
          .eg-subtitle { font-size: 0.8rem; margin-bottom: 16px; }

          /* Filtres : 2 colonnes */
          .eg-filters {
            padding: 14px 14px;
            gap: 10px;
          }
          .eg-filters-label { width: 100%; }
          .eg-filter-field  { min-width: calc(50% - 10px); flex: none; width: calc(50% - 10px); }
          .eg-refresh-btn   { width: 100%; justify-content: center; }

          /* Tableau → cartes */
          .eg-table-wrapper { display: none; }
          .eg-cards         { display: block; }

          .eg-card {
            background: #fff;
            border-radius: 12px;
            border: 1px solid #e5e9f5;
            padding: 14px 16px;
            margin-bottom: 10px;
            box-shadow: 0 1px 4px rgba(27,42,107,0.06);
          }
          .eg-card-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 8px;
            padding: 6px 0;
            border-bottom: 1px solid #f3f4f6;
          }
          .eg-card-lbl {
            font-size: 11px; font-weight: 600; color: #9ca3af;
            min-width: 70px; flex-shrink: 0;
          }
          .eg-card-val  { font-size: 0.84rem; color: #6b7280; text-align: right; }
          .eg-card-nom  { font-weight: 600; color: #1a1a2e; }

          .eg-pagination-mobile {
            flex-direction: column;
            align-items: center;
            padding: 12px 0 0;
          }
        }

        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>
    </div>
  )
}