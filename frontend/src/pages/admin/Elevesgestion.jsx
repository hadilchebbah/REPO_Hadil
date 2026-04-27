import { useState, useEffect } from 'react'
import { Trash2, ListRestart } from 'lucide-react'
import { getEleves, supprimerEleve } from '../../services/admin.service'

// ─── Données fictives si backend pas prêt ────────────────────────────────────
const ELEVES_DEFAUT = [
  { id:1,  nom:'Ahmed Benali',    examen:'BAC', sexe:'Masculin', dateNaissance:'15 mai 2006'      },
  { id:2,  nom:'Fatima Zahra',    examen:'BAC', sexe:'Feminin',  dateNaissance:'20 mars 2008'     },
  { id:3,  nom:'Youssef Alami',   examen:'BEM', sexe:'Masculin', dateNaissance:'8 novembre 2006'  },
  { id:4,  nom:'Fatima Zahra',    examen:'BAC', sexe:'Feminin',  dateNaissance:'25 janvier 2009'  },
  { id:5,  nom:'Amina Belkadi',   examen:'BAC', sexe:'Feminin',  dateNaissance:'12 juillet 2006'  },
  { id:6,  nom:'Karim Messaoudi', examen:'BEM', sexe:'Masculin', dateNaissance:'3 février 2007'   },
  { id:7,  nom:'Sara Hamdi',      examen:'BAC', sexe:'Feminin',  dateNaissance:'18 octobre 2007'  },
  { id:8,  nom:'Mohamed Ouali',   examen:'BAC', sexe:'Masculin', dateNaissance:'7 avril 2008'     },
  { id:9,  nom:'Nadia Benkhelil', examen:'BEM', sexe:'Feminin',  dateNaissance:'22 juin 2006'     },
  { id:10, nom:'Bilal Cherif',    examen:'BAC', sexe:'Masculin', dateNaissance:'1 septembre 2008' },
  { id:11, nom:'Houda Meftah',    examen:'BAC', sexe:'Feminin',  dateNaissance:'14 mars 2007'     },
  { id:12, nom:'Amine Saadane',   examen:'BEM', sexe:'Masculin', dateNaissance:'29 août 2006'     },
]

const PER_PAGE = 5

// ─── Icônes examen (identiques à l'original) ─────────────────────────────────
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

// ─── Adapter la réponse backend → format UI ───────────────────────────────────
// Backend retourne : { full_name, classe, sexe, date_naissance, utilisateur_id }
// UI attend        : { id, nom, examen, sexe, dateNaissance }
function adapterEleve(e) {
  return {
    id:            e.utilisateur_id || e.id,
    nom:           e.full_name      || e.nom || '—',
    examen:        e.classe         || e.examen || '—',   // "BAC" ou "BEM" dans le champ classe
    sexe:          e.sexe           === 'M' ? 'Masculin'
                 : e.sexe           === 'F' ? 'Feminin'
                 : e.sexe           || '—',
    dateNaissance: e.date_naissance || e.dateNaissance || '—',
  }
}

export default function ElevesGestion() {
  // ── États ──────────────────────────────────────────────────────────────────
  const [eleves,       setEleves]       = useState(ELEVES_DEFAUT)
  const [loading,      setLoading]      = useState(true)
  const [erreur,       setErreur]       = useState(null)
  const [modeDefaut,   setModeDefaut]   = useState(false)   // true = données fictives

  // Filtres locaux (UI)
  const [filtreNom,  setFiltreNom]  = useState('')
  const [filtreExam, setFiltreExam] = useState('tous')
  const [filtreSexe, setFiltreSexe] = useState('tous')
  const [filtreDate, setFiltreDate] = useState('toutes')
  const [page,       setPage]       = useState(1)

  // Modal suppression
  const [confirmSuppr,   setConfirmSuppr]   = useState(null)   // id de l'élève à supprimer
  const [suppressionEnCours, setSuppEnCours] = useState(false)

  // ── Charger les élèves depuis le backend ──────────────────────────────────
  const chargerEleves = async () => {
    setLoading(true)
    setErreur(null)
    try {
      const data = await getEleves({ page: 1, limite: 100 })  // on charge tout, filtre côté UI
      const liste = (data.data || []).map(adapterEleve)
      setEleves(liste)
      setModeDefaut(false)
    } catch (err) {
      console.warn('Élèves non disponibles :', err.message)
      setErreur('⚠️ API non disponible — données de démonstration affichées.')
      setEleves(ELEVES_DEFAUT)
      setModeDefaut(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { chargerEleves() }, [])

  // ── Réinitialiser les filtres ──────────────────────────────────────────────
  const reinitialiser = () => {
    setFiltreNom('')
    setFiltreExam('tous')
    setFiltreSexe('tous')
    setFiltreDate('toutes')
    setPage(1)
    chargerEleves()
  }

  // ── Filtrage local ─────────────────────────────────────────────────────────
  const elvesFiltres = eleves.filter(e => {
    if (filtreNom  && !e.nom.toLowerCase().includes(filtreNom.toLowerCase())) return false
    if (filtreExam !== 'tous'   && e.examen !== filtreExam) return false
    if (filtreSexe !== 'tous'   && e.sexe   !== filtreSexe) return false
    if (filtreDate !== 'toutes' && !e.dateNaissance.toLowerCase().includes(filtreDate.toLowerCase())) return false
    return true
  })

  const totalPages = Math.ceil(elvesFiltres.length / PER_PAGE)
  const affichees  = elvesFiltres.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  // ── Supprimer un élève ────────────────────────────────────────────────────
  const handleSupprimer = async (id) => {
    setSuppEnCours(true)
    try {
      if (!modeDefaut) {
        await supprimerEleve(id)
      }
      // Retirer de la liste locale dans les deux cas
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

  // ── Styles réutilisables ──────────────────────────────────────────────────
  const selectStyle = {
    width:'100%', padding:'9px 14px', fontSize:'0.82rem', color:'#1a1a2e',
    background:'#f8faff', border:'1px solid #e5e9f5', borderRadius:8,
    appearance:'none', cursor:'pointer', fontFamily:'Poppins,sans-serif', outline:'none',
  }

  // ── Rendu ─────────────────────────────────────────────────────────────────
  return (
    <div style={{padding:'32px 36px', fontFamily:'Poppins, sans-serif'}}>

      {/* Modal suppression */}
      {confirmSuppr && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.45)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:999}}>
          <div style={{background:'#fff',borderRadius:16,padding:'32px 36px',maxWidth:400,width:'90%',textAlign:'center',boxShadow:'0 8px 32px rgba(0,0,0,0.15)'}}>
            <div style={{fontSize:'2.5rem',marginBottom:12}}>🗑️</div>
            <h3 style={{fontSize:'1rem',fontWeight:700,color:'#1a1a2e',marginBottom:8}}>Supprimer cet élève ?</h3>
            <p style={{fontSize:'0.83rem',color:'#6b7280',marginBottom:24}}>Cette action est irréversible.</p>
            <div style={{display:'flex',gap:12,justifyContent:'center'}}>
              <button
                onClick={() => setConfirmSuppr(null)}
                disabled={suppressionEnCours}
                style={{padding:'10px 24px',borderRadius:8,border:'1.5px solid #e5e9f5',background:'#fff',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.85rem',fontWeight:600}}
              >
                Annuler
              </button>
              <button
                onClick={() => handleSupprimer(confirmSuppr)}
                disabled={suppressionEnCours}
                style={{padding:'10px 24px',borderRadius:8,border:'none',background:'#ef4444',color:'#fff',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.85rem',fontWeight:600,opacity:suppressionEnCours?0.6:1}}
              >
                {suppressionEnCours ? 'Suppression…' : 'Supprimer'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Titre */}
      <h1 style={{fontSize:'1.6rem',fontWeight:700,color:'#1a1a2e',marginBottom:4}}>Recherche+Suppression d'élèves</h1>
      <p style={{fontSize:'0.9rem',color:'#6b7280',marginBottom:24}}>Saisissez les informations de l'élève pour lancer la recherche</p>

      {/* Bandeau erreur */}
      {erreur && (
        <div style={{background:'#fffbeb',border:'1px solid #fcd34d',borderRadius:10,padding:'10px 16px',marginBottom:16,fontSize:13,color:'#92400e'}}>
          {erreur}
        </div>
      )}

      {/* FILTRES */}
      <div style={{background:'#fff',borderRadius:14,border:'1px solid #e5e9f5',padding:'18px 24px',marginBottom:20,boxShadow:'0 2px 10px rgba(27,42,107,0.06)',display:'flex',alignItems:'flex-end',gap:14,flexWrap:'wrap'}}>
        <span style={{fontWeight:700,fontSize:'0.9rem',color:'#1a1a2e',flexShrink:0,alignSelf:'center'}}>Filtres</span>

        {/* Nom */}
        <div style={{display:'flex',flexDirection:'column',gap:4,flex:1,minWidth:140}}>
          <label style={{fontSize:'0.72rem',color:'#6b7280',fontWeight:500}}>Nom complet</label>
          <input type="text" placeholder="Toutes les noms" value={filtreNom}
            onChange={e=>{setFiltreNom(e.target.value);setPage(1)}}
            style={{...selectStyle, appearance:'auto'}}/>
        </div>

        {/* Examen */}
        <div style={{display:'flex',flexDirection:'column',gap:4,flex:1,minWidth:130}}>
          <label style={{fontSize:'0.72rem',color:'#6b7280',fontWeight:500}}>Type d'examen</label>
          <div style={{position:'relative'}}>
            <select value={filtreExam} onChange={e=>{setFiltreExam(e.target.value);setPage(1)}} style={selectStyle}>
              <option value="tous">Tous les examer</option>
              <option value="BAC">BAC</option>
              <option value="BEM">BEM</option>
            </select>
            <span style={{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',fontSize:'0.65rem',color:'#6b7280',pointerEvents:'none'}}>▼</span>
          </div>
        </div>

        {/* Sexe */}
        <div style={{display:'flex',flexDirection:'column',gap:4,flex:1,minWidth:130}}>
          <label style={{fontSize:'0.72rem',color:'#6b7280',fontWeight:500}}>Sexe</label>
          <div style={{position:'relative'}}>
            <select value={filtreSexe} onChange={e=>{setFiltreSexe(e.target.value);setPage(1)}} style={selectStyle}>
              <option value="tous">Tous les sexs</option>
              <option value="Masculin">Masculin</option>
              <option value="Feminin">Feminin</option>
            </select>
            <span style={{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',fontSize:'0.65rem',color:'#6b7280',pointerEvents:'none'}}>▼</span>
          </div>
        </div>

        {/* Date naissance */}
        <div style={{display:'flex',flexDirection:'column',gap:4,flex:1,minWidth:130}}>
          <label style={{fontSize:'0.72rem',color:'#6b7280',fontWeight:500}}>Date de naissance</label>
          <div style={{position:'relative'}}>
            <select value={filtreDate} onChange={e=>{setFiltreDate(e.target.value);setPage(1)}} style={selectStyle}>
              <option value="toutes">Toutes les dates</option>
              <option value="2006">2006</option>
              <option value="2007">2007</option>
              <option value="2008">2008</option>
              <option value="2009">2009</option>
            </select>
            <span style={{position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',fontSize:'0.65rem',color:'#6b7280',pointerEvents:'none'}}>▼</span>
          </div>
        </div>

        {/* Bouton Actualiser */}
        <button
          onClick={reinitialiser}
          style={{display:'flex',alignItems:'center',gap:7,padding:'10px 18px',border:'1.5px solid #e5e9f5',borderRadius:8,background:'#fff',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.83rem',fontWeight:600,color:'#1a1a2e'}}
        >
          <ListRestart size={15} /> Actualiser
        </button>
      </div>

      {/* TABLEAU */}
      <div style={{background:'#fff',borderRadius:14,border:'1px solid #e5e9f5',overflow:'hidden',boxShadow:'0 2px 10px rgba(27,42,107,0.06)'}}>

        {/* Header */}
        <div style={{display:'grid',gridTemplateColumns:'1.5fr 1fr 1fr 1.2fr 0.5fr',background:'#1E40AF',padding:'14px 20px',gap:10}}>
          {['Nom complet','Examen','Sexe','Date de naissance','Action'].map(h=>(
            <span key={h} style={{fontSize:'0.78rem',fontWeight:600,color:'#fff'}}>{h}</span>
          ))}
        </div>

        {/* Skeleton chargement */}
        {loading ? (
          Array(5).fill(0).map((_, i) => (
            <div key={i} style={{display:'grid',gridTemplateColumns:'1.5fr 1fr 1fr 1.2fr 0.5fr',padding:'14px 20px',gap:10,borderBottom:'1px solid #f0f4ff',alignItems:'center',animation:'pulse 1.5s ease-in-out infinite'}}>
              <div style={{height:14,borderRadius:4,background:'#e5e7eb'}}/>
              <div style={{height:14,borderRadius:4,background:'#e5e7eb',width:'60%'}}/>
              <div style={{height:24,borderRadius:20,background:'#e5e7eb',width:70}}/>
              <div style={{height:14,borderRadius:4,background:'#e5e7eb',width:'70%'}}/>
              <div style={{height:16,borderRadius:4,background:'#e5e7eb',width:20}}/>
            </div>
          ))
        ) : affichees.length === 0 ? (
          <div style={{padding:40,textAlign:'center',color:'#6b7280',fontSize:'0.85rem'}}>Aucun élève trouvé.</div>
        ) : affichees.map(e => (
          <div key={e.id}
            style={{display:'grid',gridTemplateColumns:'1.5fr 1fr 1fr 1.2fr 0.5fr',padding:'14px 20px',gap:10,borderBottom:'1px solid #f0f4ff',alignItems:'center'}}
            onMouseEnter={el=>el.currentTarget.style.background='#fafbff'}
            onMouseLeave={el=>el.currentTarget.style.background=''}
          >
            <span style={{fontSize:'0.85rem',fontWeight:500,color:'#1a1a2e'}}>{e.nom}</span>
            <div style={{display:'flex',alignItems:'center',gap:8}}>
              {e.examen==='BAC' ? <IconBac/> : <IconBem/>}
              <span style={{fontSize:'0.85rem',fontWeight:600,color:'#1a1a2e'}}>{e.examen}</span>
            </div>
            <span style={{
              display:'inline-block',padding:'4px 12px',borderRadius:20,fontSize:'0.75rem',fontWeight:600,width:'fit-content',
              background:e.sexe==='Masculin'?'#dcfce7':'#fff7ed',
              color:e.sexe==='Masculin'?'#15803d':'#c2410c'
            }}>{e.sexe}</span>
            <span style={{fontSize:'0.84rem',color:'#6b7280'}}>{e.dateNaissance}</span>
            <button onClick={()=>setConfirmSuppr(e.id)} style={{background:'none',border:'none',cursor:'pointer',padding:4}}>
              <Trash2 size={16} color="#ef4444"/>
            </button>
          </div>
        ))}

        {/* Pagination */}
        {!loading && elvesFiltres.length > 0 && (
          <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 20px',borderTop:'1px solid #f0f4ff'}}>
            <span style={{fontSize:'0.78rem',color:'#6b7280'}}>
              Affichage de {Math.min((page-1)*PER_PAGE+1, elvesFiltres.length)} à {Math.min(page*PER_PAGE, elvesFiltres.length)} sur {elvesFiltres.length} élèves
            </span>
            <div style={{display:'flex',alignItems:'center',gap:6}}>
              <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}
                style={{background:'transparent',border:'none',cursor:page===1?'not-allowed':'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,padding:'4px 8px',color:page===1?'#c0c0c0':'#1a1a2e'}}>
                ← Précédent
              </button>
              {Array.from({length:totalPages},(_,i)=>i+1).map(n=>(
                <button key={n} onClick={()=>setPage(n)}
                  style={{background:page===n?'#1E40AF':'transparent',color:page===n?'#fff':'#1a1a2e',border:'none',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,borderRadius:8,width:32,height:32,padding:0}}>
                  {n}
                </button>
              ))}
              <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}
                style={{background:'transparent',border:'none',cursor:page===totalPages?'not-allowed':'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,padding:'4px 8px',color:page===totalPages?'#c0c0c0':'#1a1a2e'}}>
                Suivant →
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </div>
  )
}