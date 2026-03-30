import { useState } from 'react'

// ===== ICONES =====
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
  <div style={{
    width:32, height:32, borderRadius:8,
    background:'#2347c5', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0
  }}>
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:16,height:16}}>
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  </div>
)
const IconBem = () => (
  <div style={{
    width:32, height:32, borderRadius:8,
    background:'#0d9488', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0
  }}>
    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:16,height:16}}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  </div>
)

// ===== DONNEES =====
const toutesLesPredictions = [
  { id:1,  date:'5 avril 2025',     heure:'10:15', examen:'BAC', resultat:15.2, statut:'admis'   },
  { id:2,  date:'28 mars 2025',     heure:'14:30', examen:'BAC', resultat:13.8, statut:'ajourne' },
  { id:3,  date:'15 février 2025',  heure:'09:45', examen:'BEM', resultat:10.8, statut:'ajourne' },
  { id:4,  date:'10 janvier 2025',  heure:'16:20', examen:'BAC', resultat:15.5, statut:'admis'   },
  { id:5,  date:'22 décembre 2024', heure:'11:30', examen:'BAC', resultat:13.1, statut:'ajourne' },
  { id:6,  date:'10 novembre 2024', heure:'08:00', examen:'BEM', resultat:17.0, statut:'admis'   },
  { id:7,  date:'3 octobre 2024',   heure:'13:00', examen:'BAC', resultat:9.5,  statut:'ajourne' },
  { id:8,  date:'20 août 2024',     heure:'10:00', examen:'BAC', resultat:11.2, statut:'admis'   },
  { id:9,  date:'5 juillet 2024',   heure:'15:00', examen:'BEM', resultat:14.7, statut:'admis'   },
  { id:10, date:'12 juin 2024',     heure:'09:00', examen:'BAC', resultat:8.3,  statut:'ajourne' },
  { id:11, date:'1 mai 2024',       heure:'11:00', examen:'BEM', resultat:16.1, statut:'admis'   },
  { id:12, date:'15 avril 2024',    heure:'14:00', examen:'BAC', resultat:12.4, statut:'admis'   },
]

function getMention(note) {
  if (note >= 18) return { label: 'Excellent',   color: '#16a34a' }
  if (note >= 16) return { label: 'Très Bien',   color: '#16a34a' }
  if (note >= 14) return { label: 'Bien',         color: '#16a34a' }
  if (note >= 12) return { label: 'Assez Bien',   color: '#f97316' }
  if (note >= 10) return { label: 'Passable',     color: '#f97316' }
  return           { label: '/',                  color: '#ef4444' }
}

const PER_PAGE = 5

// ===== PAGE DETAIL =====
function DetailPrediction({ pred, onBack }) {
  const mention   = getMention(pred.resultat)
  const admis     = pred.statut === 'admis'
  const confiance = admis ? 82 : 35

  return (
    <div className="eleve-content">
      <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:6 }}>
        <button onClick={onBack} style={{
          background:'none', border:'none', cursor:'pointer',
          color:'#2347c5', fontSize:'0.85rem', fontWeight:600,
          display:'flex', alignItems:'center', gap:5, fontFamily:'Poppins,sans-serif'
        }}>← Retour à l'historique</button>
      </div>

      <h1 className="epage-title" style={{fontSize:'1.8rem', marginBottom:4}}>Prédiction récentes</h1>
      <p style={{fontSize:'0.9rem', color:'#6b7280', marginBottom:22}}>
        Saisissez vos informations scolaires pour obtenir une prédiction de résultat
      </p>

      {/* Ligne 1 : infos + résultat */}
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:18, marginBottom:18}}>

        {/* Infos examen */}
        <div style={{background:'#fff', borderRadius:14, border:'1px solid #e5e9f5', padding:'22px 24px', boxShadow:'0 2px 10px rgba(27,42,107,0.06)'}}>
          <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:18}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:18,height:18}}>
              <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
              <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
            </svg>
            <span style={{fontWeight:700, fontSize:'0.95rem', color:'#1a1a2e'}}>Informations d'examen</span>
          </div>
          <div style={{display:'flex', justifyContent:'space-between', padding:'10px 0', borderBottom:'1px solid #f0f4ff'}}>
            <span style={{fontSize:'0.83rem', color:'#6b7280'}}>Type d'examen</span>
            <span style={{fontSize:'0.83rem', fontWeight:500, color:'#1a1a2e'}}>Baccalauréat ({pred.examen})</span>
          </div>
          <div style={{padding:'12px 0 6px'}}>
            <span style={{fontSize:'0.83rem', color:'#6b7280'}}>Moyennes trimestrielles :</span>
            {[['Trimestre 1','14.00'],['Trimestre 2','13.60'],['Trimestre 3','15.00']].map(([t,v])=>(
              <div key={t} style={{display:'flex', justifyContent:'space-between', padding:'8px 16px'}}>
                <span style={{fontSize:'0.81rem', color:'#6b7280'}}>{t}</span>
                <span style={{fontSize:'0.81rem', color:'#1a1a2e', fontWeight:500}}>{v} / 20</span>
              </div>
            ))}
          </div>
          <div style={{background:'#eff6ff', border:'1px solid #bfdbfe', borderRadius:8, padding:'10px 12px', marginTop:10, display:'flex', gap:7, alignItems:'flex-start'}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#2347c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:14,height:14,flexShrink:0,marginTop:1}}>
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="8" strokeWidth="3"/><line x1="12" y1="12" x2="12" y2="16"/>
            </svg>
            <span style={{fontSize:'0.76rem', color:'#2347c5'}}>Ces moyennes seront utilisées par notre modèle d'IA pour prédire votre résultat final</span>
          </div>
        </div>

        {/* Résultat */}
        <div style={{background:'#fff', borderRadius:14, border:'1px solid #e5e9f5', padding:'22px 24px', boxShadow:'0 2px 10px rgba(27,42,107,0.06)'}}>
          <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:18}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:16,height:16}}>
              <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
            </svg>
            <span style={{fontWeight:700, fontSize:'0.95rem', color:'#1a1a2e'}}>Résultat prédit</span>
          </div>
          <div style={{display:'flex', alignItems:'center', gap:20, marginBottom:18}}>
            <div style={{position:'relative', flexShrink:0}}>
              <svg width="100" height="100" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e9f5" strokeWidth="7"/>
                <circle cx="50" cy="50" r="40" fill="none" stroke={admis?'#22c55e':'#ef4444'} strokeWidth="7"
                  strokeDasharray={`${(pred.resultat/20)*251} 251`} strokeLinecap="round"
                  transform="rotate(-90 50 50)" opacity="0.5"/>
                <text x="50" y="45" textAnchor="middle" fontSize="20" fontWeight="800" fill={admis?'#16a34a':'#ef4444'} fontFamily="Poppins,sans-serif">{pred.resultat}</text>
                <text x="50" y="60" textAnchor="middle" fontSize="10" fill="#6b7280" fontFamily="Poppins,sans-serif">/20</text>
              </svg>
              <div style={{position:'absolute', bottom:-6, left:'50%', transform:'translateX(-50%)',
                background:admis?'#dcfce7':'#fee2e2', color:admis?'#15803d':'#b91c1c',
                fontSize:'0.62rem', fontWeight:600, padding:'2px 8px', borderRadius:20, whiteSpace:'nowrap'}}>
                {admis ? '✓ Réussite probable' : '✕ Risque probable'}
              </div>
            </div>
            <div>
              <div style={{marginBottom:10}}>
                <div style={{fontSize:'0.78rem', color:'#6b7280', marginBottom:1}}>Mention:</div>
                <div style={{fontSize:'1.3rem', fontWeight:800, color:mention.color}}>{mention.label}</div>
              </div>
              <div>
                <span style={{fontSize:'0.82rem', color:'#1a1a2e', fontWeight:600}}>Statut: </span>
                <span style={{fontSize:'0.88rem', fontWeight:800, color:'#1a1a2e'}}>{admis?'admis(e)':'ajourné(e)'}</span>
              </div>
            </div>
          </div>
          <div style={{marginBottom:14}}>
            <div style={{display:'flex', justifyContent:'space-between', marginBottom:5}}>
              <span style={{fontSize:'0.78rem', color:'#1a1a2e', fontWeight:500}}>Niveau de confiance</span>
              <span style={{fontSize:'0.78rem', fontWeight:700}}>{confiance}%</span>
            </div>
            <div style={{background:'#e5e9f5', borderRadius:10, height:7}}>
              <div style={{width:`${confiance}%`, height:'100%', background:admis?'#22c55e':'#ef4444', borderRadius:10}}/>
            </div>
            <div style={{display:'flex', justifyContent:'space-between', marginTop:3}}>
              <span style={{fontSize:'0.65rem', color:'#6b7280'}}>Faible</span>
              <span style={{fontSize:'0.65rem', color:'#6b7280'}}>Élevé</span>
            </div>
          </div>
          <div style={{background:admis?'#f0fdf4':'#fff7ed', border:`1px solid ${admis?'#bbf7d0':'#fed7aa'}`, borderRadius:8, padding:'10px 12px', marginBottom:10, display:'flex', gap:7, alignItems:'flex-start'}}>
            <svg viewBox="0 0 24 24" fill="none" stroke={admis?'#16a34a':'#c2410c'} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{width:14,height:14,flexShrink:0,marginTop:1}}>
              <polyline points="20 6 9 17 4 12"/>
            </svg>
            <div>
              <div style={{fontSize:'0.78rem', fontWeight:700, color:admis?'#15803d':'#c2410c', marginBottom:2}}>
                {admis?'Excellentes chances de réussite !':'Des efforts supplémentaires sont nécessaires !'}
              </div>
              <div style={{fontSize:'0.72rem', color:admis?'#16a34a':'#ea580c'}}>
                {admis?'Continuez sur cette voie pour atteindre votre objectif.':'Travaillez vos points faibles pour améliorer vos chances.'}
              </div>
            </div>
          </div>
          <div style={{background:'#f8faff', border:'1px solid #e5e9f5', borderRadius:8, padding:'9px 12px', display:'flex', gap:7, alignItems:'center'}}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#2347c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:13,height:13,flexShrink:0}}>
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="8" strokeWidth="3"/><line x1="12" y1="12" x2="12" y2="16"/>
            </svg>
            <span style={{fontSize:'0.72rem', color:'#2347c5'}}>Prédiction basée sur 12400+ élèves ayant eu un profil similaire</span>
          </div>
        </div>
      </div>

      {/* Prédictions récentes */}
      <div style={{background:'#fff', borderRadius:14, border:'1px solid #e5e9f5', padding:'22px 24px', marginBottom:18, boxShadow:'0 2px 10px rgba(27,42,107,0.06)'}}>
        <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:18}}>
          <svg viewBox="0 0 24 24" fill="none" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:16,height:16}}>
            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>
          </svg>
          <span style={{fontWeight:700, fontSize:'0.95rem', color:'#1a1a2e'}}>Prédictions récentes</span>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:14}}>
          {[{n:18.32,m:'Excellent',s:'admis',d:'14 Novembre 2025'},{n:16.2,m:'Très Bien',s:'admis',d:'14 Novembre 2025'},
            {n:14.2,m:'Bien',s:'admis',d:'14 Novembre 2025'},{n:13.8,m:'Assez Bien',s:'admis',d:'18 Aout 2024'},
            {n:11.8,m:'Passable',s:'admis',d:'18 Aout 2024'},{n:9.87,m:'/',s:'ajourne',d:'18 Aout 2024'}
          ].map((p,i) => {
            const m = getMention(p.n)
            const a = p.s==='admis'
            return (
              <div key={i} style={{border:'1px solid #e5e9f5', borderRadius:10, padding:'14px 16px'}}>
                <div style={{display:'flex', justifyContent:'space-between', marginBottom:10}}>
                  <span style={{fontSize:'0.75rem', color:'#6b7280'}}>{p.d}</span>
                  <span style={{fontSize:'0.75rem', color:'#2347c5', fontWeight:600, cursor:'pointer'}}>Voir détails &gt;</span>
                </div>
                <div style={{display:'flex', alignItems:'center', gap:14}}>
                  <svg width="56" height="56" viewBox="0 0 56 56">
                    <circle cx="28" cy="28" r="22" fill="none" stroke="#e5e9f5" strokeWidth="5"/>
                    <circle cx="28" cy="28" r="22" fill="none" stroke={a?'#22c55e':'#f97316'} strokeWidth="5"
                      strokeDasharray={`${(p.n/20)*138} 138`} strokeLinecap="round" transform="rotate(-90 28 28)" opacity="0.6"/>
                    <text x="28" y="33" textAnchor="middle" fontSize="13" fontWeight="800" fill={a?'#16a34a':'#f97316'} fontFamily="Poppins,sans-serif">{p.n}</text>
                  </svg>
                  <div>
                    <div style={{fontSize:'0.78rem', color:'#6b7280'}}>Mention : <span style={{color:m.color, fontWeight:600}}>{p.m}</span></div>
                    <div style={{fontSize:'0.78rem', color:'#6b7280', marginTop:3}}>Statut : <span style={{color:'#1a1a2e', fontWeight:600}}>{a?'Admis(e)':'Ajourné(e)'}</span></div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Impact & Utilité */}
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:18}}>
        <div style={{background:'#fff', borderRadius:14, border:'1px solid #e5e9f5', padding:'22px 24px', boxShadow:'0 2px 10px rgba(27,42,107,0.06)'}}>
          <div style={{display:'flex', alignItems:'center', gap:8, marginBottom:14}}>
            <span style={{fontSize:'1rem'}}>📎</span>
            <span style={{fontWeight:700, fontSize:'0.95rem', color:'#1a1a2e'}}>Impact & Utilité</span>
          </div>
          <p style={{fontSize:'0.78rem', color:'#6b7280', marginBottom:14}}>Comment cette prediction vous aide</p>
          {[
            {icon:'✅', titre:'Preparation ciblée', desc:'identifier vos forces et axes d\'amelioration'},
            {icon:'🔴', titre:'Reduction de stress', desc:'Aborder vos examens avec plus de serenité'},
            {icon:'❓', titre:'Orientation scolaire', desc:''},
          ].map((item,i) => (
            <div key={i} style={{display:'flex', gap:10, marginBottom:12, alignItems:'flex-start'}}>
              <span style={{fontSize:'0.9rem', marginTop:1}}>{item.icon}</span>
              <div>
                <div style={{fontSize:'0.8rem', fontWeight:600, color:'#1a1a2e'}}>{item.titre}</div>
                {item.desc && <div style={{fontSize:'0.74rem', color:'#6b7280'}}>{item.desc}</div>}
              </div>
            </div>
          ))}
        </div>
        <div style={{display:'flex', flexDirection:'column', gap:14}}>
          {[
            {icon:'ℹ️', txt:"Remarque: Le système s'améliore constamment en se basant sur vos derniers examens"},
            {icon:'ℹ️', txt:'Based on analyzing 128 data points from previous exams and assignments'},
          ].map((n,i) => (
            <div key={i} style={{background:'#fff', borderRadius:14, border:'1px solid #e5e9f5', padding:'16px 18px', boxShadow:'0 2px 10px rgba(27,42,107,0.06)', display:'flex', gap:10, alignItems:'flex-start'}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="#2347c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:15,height:15,flexShrink:0,marginTop:2}}>
                <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="8" strokeWidth="3"/><line x1="12" y1="12" x2="12" y2="16"/>
              </svg>
              <span style={{fontSize:'0.78rem', color:'#6b7280'}}>{n.txt}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ===== PAGE HISTORIQUE =====
function EleveHistorique() {
  const [predictions, setPredictions] = useState(toutesLesPredictions)
  const [filtreDate,  setFiltreDate]  = useState('toutes')
  const [filtreExam,  setFiltreExam]  = useState('tous')
  const [filtreStatut,setFiltreStatut]= useState('tous')
  const [page,        setPage]        = useState(1)
  const [detail,      setDetail]      = useState(null)
  const [confirmSuppr,setConfirmSuppr]= useState(null)

  // Filtres
  const filtrees = predictions.filter(p => {
    if (filtreExam   !== 'tous' && p.examen  !== filtreExam)   return false
    if (filtreStatut !== 'tous' && p.statut  !== filtreStatut) return false
    return true
  })

  const totalPages = Math.ceil(filtrees.length / PER_PAGE)
  const affichees  = filtrees.slice((page-1)*PER_PAGE, page*PER_PAGE)

  const supprimerPrediction = (id) => {
    setPredictions(prev => prev.filter(p => p.id !== id))
    setConfirmSuppr(null)
  }

  if (detail) return <DetailPrediction pred={detail} onBack={() => setDetail(null)} />

  return (
    <div className="eleve-content">

      {/* Modal confirmation suppression */}
      {confirmSuppr && (
        <div style={{
          position:'fixed', inset:0, background:'rgba(0,0,0,0.45)',
          display:'flex', alignItems:'center', justifyContent:'center', zIndex:999
        }}>
          <div style={{background:'#fff', borderRadius:16, padding:'32px 36px', maxWidth:400, width:'90%', textAlign:'center', boxShadow:'0 8px 32px rgba(0,0,0,0.15)'}}>
            <div style={{fontSize:'2.5rem', marginBottom:12}}>🗑️</div>
            <h3 style={{fontSize:'1rem', fontWeight:700, color:'#1a1a2e', marginBottom:8}}>Supprimer cette prédiction ?</h3>
            <p style={{fontSize:'0.83rem', color:'#6b7280', marginBottom:24}}>Cette action est irréversible.</p>
            <div style={{display:'flex', gap:12, justifyContent:'center'}}>
              <button onClick={() => setConfirmSuppr(null)} style={{
                padding:'10px 24px', borderRadius:8, border:'1.5px solid #e5e9f5',
                background:'#fff', cursor:'pointer', fontFamily:'Poppins,sans-serif',
                fontSize:'0.85rem', fontWeight:600
              }}>Annuler</button>
              <button onClick={() => supprimerPrediction(confirmSuppr)} style={{
                padding:'10px 24px', borderRadius:8, border:'none',
                background:'#ef4444', color:'#fff', cursor:'pointer',
                fontFamily:'Poppins,sans-serif', fontSize:'0.85rem', fontWeight:600
              }}>Supprimer</button>
            </div>
          </div>
        </div>
      )}

      {/* Titre */}
      <h1 className="epage-title" style={{fontSize:'2rem', marginBottom:6}}>Historique des prédictions</h1>
      <p style={{fontSize:'0.93rem', color:'#6b7280', marginBottom:22}}>
        Consultez vos anciennes prédictions et suivez votre progression
      </p>

      {/* FILTRES */}
      <div style={{
        background:'#fff', borderRadius:14, border:'1px solid #e5e9f5',
        padding:'18px 24px', marginBottom:20, boxShadow:'0 2px 10px rgba(27,42,107,0.06)',
        display:'flex', alignItems:'center', gap:16, flexWrap:'wrap'
      }}>
        <span style={{fontWeight:700, fontSize:'0.9rem', color:'#1a1a2e', flexShrink:0}}>Filtres</span>

        {/* Date */}
        <div style={{display:'flex', flexDirection:'column', gap:4, flex:1, minWidth:140}}>
          <label style={{fontSize:'0.72rem', color:'#6b7280', fontWeight:500}}>Date de prediction</label>
          <div style={{position:'relative'}}>
            <select value={filtreDate} onChange={e=>setFiltreDate(e.target.value)} style={selectStyle}>
              <option value="toutes">Toutes les dates</option>
              <option value="2025">2025</option>
              <option value="2024">2024</option>
            </select>
            <span style={chevStyle}>▼</span>
          </div>
        </div>

        {/* Type examen */}
        <div style={{display:'flex', flexDirection:'column', gap:4, flex:1, minWidth:140}}>
          <label style={{fontSize:'0.72rem', color:'#6b7280', fontWeight:500}}>Type d'examen</label>
          <div style={{position:'relative'}}>
            <select value={filtreExam} onChange={e=>{setFiltreExam(e.target.value);setPage(1)}} style={selectStyle}>
              <option value="tous">Tous les examer</option>
              <option value="BAC">BAC</option>
              <option value="BEM">BEM</option>
            </select>
            <span style={chevStyle}>▼</span>
          </div>
        </div>

        {/* Statut */}
        <div style={{display:'flex', flexDirection:'column', gap:4, flex:1, minWidth:140}}>
          <label style={{fontSize:'0.72rem', color:'#6b7280', fontWeight:500}}>Statut</label>
          <div style={{position:'relative'}}>
            <select value={filtreStatut} onChange={e=>{setFiltreStatut(e.target.value);setPage(1)}} style={selectStyle}>
              <option value="tous">Tous les statut</option>
              <option value="admis">Admis(e)</option>
              <option value="ajourne">Ajourné(e)</option>
            </select>
            <span style={chevStyle}>▼</span>
          </div>
        </div>

        {/* Actualiser */}
        <button
          onClick={() => {setFiltreDate('toutes');setFiltreExam('tous');setFiltreStatut('tous');setPage(1)}}
          style={{
            display:'flex', alignItems:'center', gap:7,
            padding:'10px 18px', border:'1.5px solid #e5e9f5',
            borderRadius:8, background:'#fff', cursor:'pointer',
            fontFamily:'Poppins,sans-serif', fontSize:'0.83rem', fontWeight:600,
            color:'#1a1a2e', alignSelf:'flex-end',
          }}
        >
          <IconRefresh /> Actualiser
        </button>
      </div>

      {/* TABLEAU */}
      <div style={{background:'#fff', borderRadius:14, border:'1px solid #e5e9f5', overflow:'hidden', boxShadow:'0 2px 10px rgba(27,42,107,0.06)'}}>

        {/* En-tête tableau */}
        <div style={{
          display:'grid', gridTemplateColumns:'1.6fr 1fr 1.2fr 1.1fr 1.2fr',
          background:'#1E40AF', padding:'14px 20px', gap:10
        }}>
          {['Date de prédiction','Examen','Résultat prédit','Statut','Actions'].map(h => (
            <span key={h} style={{fontSize:'0.78rem', fontWeight:600, color:'#fff'}}>{h}</span>
          ))}
        </div>

        {/* Lignes */}
        {affichees.length === 0 ? (
          <div style={{padding:'40px', textAlign:'center', color:'#6b7280', fontSize:'0.85rem'}}>
            Aucune prédiction trouvée.
          </div>
        ) : affichees.map(p => {
          const admis = p.statut === 'admis'
          return (
            <div key={p.id} style={{
              display:'grid', gridTemplateColumns:'1.6fr 1fr 1.2fr 1.1fr 1.2fr',
              padding:'14px 20px', gap:10, borderBottom:'1px solid #f0f4ff',
              alignItems:'center', transition:'background 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background='#fafbff'}
            onMouseLeave={e => e.currentTarget.style.background=''}
            >
              {/* Date */}
              <div>
                <div style={{fontSize:'0.83rem', color:'#1a1a2e', fontWeight:500}}>{p.date}</div>
                <div style={{fontSize:'0.73rem', color:'#6b7280'}}>{p.heure}</div>
              </div>

              {/* Examen */}
              <div style={{display:'flex', alignItems:'center', gap:8}}>
                {p.examen === 'BAC' ? <IconBac /> : <IconBem />}
                <span style={{fontSize:'0.83rem', fontWeight:600, color:'#1a1a2e'}}>{p.examen}</span>
              </div>

              {/* Résultat */}
              <span style={{fontSize:'0.9rem', fontWeight:700, color:'#16a34a'}}>
                {p.resultat} <span style={{fontWeight:400, fontSize:'0.78rem', color:'#6b7280'}}>/20</span>
              </span>

              {/* Statut */}
              <span style={{
                display:'inline-flex', alignItems:'center', gap:4,
                background: admis ? '#dcfce7' : '#fff7ed',
                color: admis ? '#15803d' : '#c2410c',
                padding:'4px 10px', borderRadius:20,
                fontSize:'0.72rem', fontWeight:600, width:'fit-content'
              }}>
                {admis ? '✓' : '⚠'} {admis ? 'Admis(e)' : 'Ajourné(e)'}
              </span>

              {/* Actions */}
              <div style={{display:'flex', alignItems:'center', gap:12}}>
                <button onClick={() => setDetail(p)} style={{
                  display:'flex', alignItems:'center', gap:5,
                  background:'none', border:'none', cursor:'pointer',
                  color:'#2347c5', fontSize:'0.78rem', fontWeight:600,
                  fontFamily:'Poppins,sans-serif',
                }}>
                  <IconOeil /> Voir détails
                </button>
                <button onClick={() => setConfirmSuppr(p.id)} style={{
                  background:'none', border:'none', cursor:'pointer', padding:4
                }}>
                  <IconSuppr />
                </button>
              </div>
            </div>
          )
        })}

        {/* Pagination */}
        <div style={{
          display:'flex', alignItems:'center', justifyContent:'space-between',
          padding:'14px 20px', borderTop:'1px solid #f0f4ff'
        }}>
          <span style={{fontSize:'0.78rem', color:'#6b7280'}}>
            Affichage de {Math.min((page-1)*PER_PAGE+1, filtrees.length)} à {Math.min(page*PER_PAGE, filtrees.length)} sur {filtrees.length} prédictions
          </span>
          <div style={{display:'flex', alignItems:'center', gap:6}}>
            <button onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1}
              style={{...pagBtnStyle, color: page===1 ? '#c0c0c0':'#1a1a2e'}}>
              ← Précédent
            </button>
            {Array.from({length:totalPages},(_,i)=>i+1).map(n => (
              <button key={n} onClick={() => setPage(n)} style={{
                ...pagBtnStyle,
                background: page===n ? '#2347c5' : 'transparent',
                color: page===n ? '#fff' : '#1a1a2e',
                borderRadius: 8, width:32, height:32, padding:0,
              }}>{n}</button>
            ))}
            <button onClick={() => setPage(p => Math.min(totalPages,p+1))} disabled={page===totalPages}
              style={{...pagBtnStyle, color: page===totalPages ? '#c0c0c0':'#1a1a2e'}}>
              Suivant →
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