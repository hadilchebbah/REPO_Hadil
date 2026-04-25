import { useState } from 'react'
import { Trash2, Building2, MapPin, Phone, RotateCcw, ChevronUp, ChevronDown } from 'lucide-react'

const etabData = [
  { id:1, nom:'Lycée Mohamed Boudiaf', adresse:'Rue de la Liberté, Alger',   wilaya:'Alger',      tel:'+213 555 123 456', type:'Lycée' },
  { id:2, nom:'CEM Ibn Khaldoun',      adresse:'Avenue des Martyrs, Oran',   wilaya:'Oran',       tel:'+213 555 789 012', type:'CEM'   },
  { id:3, nom:'Lycée El Houria',       adresse:'Boulevard Zirout Youcef, Constantine', wilaya:'Constantine', tel:'+213 555 345 678', type:'Lycée' },
  { id:4, nom:"CEM Larbi Ben M'hidi", adresse:'Cité El Amel, Blida',        wilaya:'Blida',      tel:'+213 555 901 234', type:'CEM'   },
  { id:5, nom:'Lycée Emir Abdelkader', adresse:'Quartier des Fleurs, Sétif', wilaya:'Sétif',      tel:'+213 555 567 890', type:'Lycée' },
  { id:6, nom:'CEM Didouche Mourad',   adresse:'Rue Principale, Annaba',     wilaya:'Annaba',     tel:'+213 555 234 567', type:'CEM'   },
  { id:7, nom:'Lycée Hassiba Ben Bouali', adresse:'Cité des Roses, Batna',   wilaya:'Batna',      tel:'+213 555 678 901', type:'Lycée' },
  { id:8, nom:"CEM El Wiam",           adresse:"Avenue de l'Indépendance, Tizi Ouzou", wilaya:'Tizi Ouzou', tel:'+213 555 345 901', type:'CEM' },
]

const PER_PAGE = 6

export default function EtabGestion() {
  const [etabs, setEtabs]           = useState(etabData)
  const [filtreNom, setFiltreNom]   = useState('')
  const [filtreAdr, setFiltreAdr]   = useState('')
  const [filtreWil, setFiltreWil]   = useState('')
  const [filtreTel, setFiltreTel]   = useState('')
  const [filtreType, setFiltreType] = useState('Tous')
  const [page, setPage]             = useState(1)
  const [confirmSuppr, setConfirmSuppr] = useState(null)
  const [showFiltres, setShowFiltres] = useState(true)

  const filtres = etabs.filter(e => {
    if (filtreNom  && !e.nom.toLowerCase().includes(filtreNom.toLowerCase()))      return false
    if (filtreAdr  && !e.adresse.toLowerCase().includes(filtreAdr.toLowerCase()))  return false
    if (filtreWil  && !e.wilaya.toLowerCase().includes(filtreWil.toLowerCase()))   return false
    if (filtreTel  && !e.tel.includes(filtreTel))                                  return false
    if (filtreType !== 'Tous' && e.type !== filtreType)                            return false
    return true
  })

  const totalPages = Math.ceil(filtres.length / PER_PAGE)
  const affichees  = filtres.slice((page-1)*PER_PAGE, page*PER_PAGE)

  const supprimer = (id) => { setEtabs(prev => prev.filter(e => e.id !== id)); setConfirmSuppr(null) }
  const reset = () => { setFiltreNom(''); setFiltreAdr(''); setFiltreWil(''); setFiltreTel(''); setFiltreType('Tous'); setPage(1) }

  const inputStyle = {
    width:'100%', padding:'8px 12px', fontSize:'0.81rem', color:'#1a1a2e',
    background:'#fff', border:'1px solid #e5e9f5', borderRadius:8,
    fontFamily:'Poppins,sans-serif', outline:'none',
  }

  const labelStyle = {
    fontSize:'0.72rem', color:'#6b7280', fontWeight:600,
    marginBottom:4, display:'flex', alignItems:'center', gap:6,
  }

  return (
    <div style={{padding:'32px 36px', fontFamily:'Poppins, sans-serif'}}>

      {/* Modal suppression */}
      {confirmSuppr && (
        <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.4)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:999}}>
          <div style={{background:'#fff',borderRadius:16,padding:'32px 36px',maxWidth:400,width:'90%',textAlign:'center',boxShadow:'0 8px 32px rgba(0,0,0,0.12)'}}>
            <div style={{width:52,height:52,borderRadius:12,background:'#fef2f2',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px'}}>
              <Trash2 size={22} color="#ef4444"/>
            </div>
            <h3 style={{fontSize:'1rem',fontWeight:700,color:'#1a1a2e',marginBottom:8}}>Supprimer cet établissement ?</h3>
            <p style={{fontSize:'0.83rem',color:'#6b7280',marginBottom:24}}>Cette action est irréversible.</p>
            <div style={{display:'flex',gap:12,justifyContent:'center'}}>
              <button onClick={()=>setConfirmSuppr(null)} style={{padding:'10px 24px',borderRadius:8,border:'1.5px solid #e5e9f5',background:'#fff',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.85rem',fontWeight:600,color:'#1a1a2e'}}>Annuler</button>
              <button onClick={()=>supprimer(confirmSuppr)} style={{padding:'10px 24px',borderRadius:8,border:'none',background:'#ef4444',color:'#fff',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.85rem',fontWeight:600}}>Supprimer</button>
            </div>
          </div>
        </div>
      )}

      {/* Titre */}
      <div style={{marginBottom:24}}>
        <h1 style={{fontSize:'1.5rem',fontWeight:700,color:'#1a1a2e',marginBottom:4}}>Gestion des établissements</h1>
        <p style={{fontSize:'0.88rem',color:'#6b7280'}}>Recherchez et gérez les établissements enregistrés</p>
      </div>

      {/* FILTRES */}
      <div style={{background:'#fff',borderRadius:14,border:'1px solid #e5e9f5',padding:'18px 24px',marginBottom:20,boxShadow:'0 1px 6px rgba(27,42,107,0.05)'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom: showFiltres ? 18 : 0}}>
          <div>
            <div style={{fontWeight:700,fontSize:'0.9rem',color:'#1a1a2e'}}>Filtres de recherche</div>
            <div style={{fontSize:'0.73rem',color:'#6b7280',marginTop:2}}>Affinez votre recherche</div>
          </div>
          <div style={{display:'flex',gap:10}}>
            <button onClick={reset} style={{display:'flex',alignItems:'center',gap:6,padding:'7px 14px',border:'1.5px solid #e5e9f5',borderRadius:8,background:'#fff',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,color:'#1E40AF'}}>
              <RotateCcw size={13}/> Réinitialiser
            </button>
            <button onClick={()=>setShowFiltres(!showFiltres)} style={{display:'flex',alignItems:'center',gap:5,padding:'7px 14px',border:'1.5px solid #e5e9f5',borderRadius:8,background:'#fff',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,color:'#6b7280'}}>
              {showFiltres ? <ChevronUp size={13}/> : <ChevronDown size={13}/>}
              {showFiltres ? 'Masquer' : 'Afficher'}
            </button>
          </div>
        </div>

        {showFiltres && (
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr 1fr auto',gap:14,alignItems:'end'}}>
            <div>
              <label style={labelStyle}>
                <Building2 size={12} color="#6b7280"/> Nom de l'établissement
              </label>
              <input type="text" placeholder="Rechercher par nom..." value={filtreNom}
                onChange={e=>{setFiltreNom(e.target.value);setPage(1)}} style={inputStyle}/>
            </div>
            <div>
              <label style={labelStyle}>
                <MapPin size={12} color="#6b7280"/> Adresse
              </label>
              <input type="text" placeholder="Rechercher par adresse..." value={filtreAdr}
                onChange={e=>{setFiltreAdr(e.target.value);setPage(1)}} style={inputStyle}/>
            </div>
            <div>
              <label style={labelStyle}>
                <MapPin size={12} color="#6b7280"/> Wilaya
              </label>
              <input type="text" placeholder="Ex: Alger" value={filtreWil}
                onChange={e=>{setFiltreWil(e.target.value);setPage(1)}} style={inputStyle}/>
            </div>
            <div>
              <label style={labelStyle}>
                <Phone size={12} color="#6b7280"/> Téléphone
              </label>
              <input type="text" placeholder="Rechercher par téléphone..." value={filtreTel}
                onChange={e=>{setFiltreTel(e.target.value);setPage(1)}} style={inputStyle}/>
            </div>
            <div>
              <label style={{...labelStyle, marginBottom:6}}>Type</label>
              <div style={{display:'flex',gap:6}}>
                {['Tous','Lycée','CEM'].map(t=>(
                  <button key={t} onClick={()=>{setFiltreType(t);setPage(1)}}
                    style={{padding:'8px 13px',borderRadius:8,border: filtreType===t ? 'none' : '1.5px solid #e5e9f5',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.78rem',fontWeight:600,
                      background:filtreType===t?'#1E40AF':'#fff',
                      color:filtreType===t?'#fff':'#6b7280',
                      transition:'all 0.15s',
                    }}>
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* TABLEAU */}
      <div style={{background:'#fff',borderRadius:14,border:'1px solid #e5e9f5',overflow:'hidden',boxShadow:'0 1px 6px rgba(27,42,107,0.05)'}}>
        {/* Header */}
        <div style={{display:'grid',gridTemplateColumns:'1.8fr 1.8fr 1fr 1.2fr 0.8fr 0.4fr',padding:'12px 20px',gap:10,borderBottom:'1px solid #e5e9f5',background:'#f8faff'}}>
          {['NOM','ADRESSE','WILAYA','TÉLÉPHONE','TYPE',''].map(h=>(
            <span key={h} style={{fontSize:'0.71rem',fontWeight:700,color:'#9ca3af',letterSpacing:'0.07em'}}>{h}</span>
          ))}
        </div>

        {affichees.length === 0 ? (
          <div style={{padding:40,textAlign:'center',color:'#6b7280',fontSize:'0.85rem'}}>Aucun établissement trouvé.</div>
        ) : affichees.map(e => (
          <div key={e.id}
            style={{display:'grid',gridTemplateColumns:'1.8fr 1.8fr 1fr 1.2fr 0.8fr 0.4fr',padding:'14px 20px',gap:10,borderBottom:'1px solid #f4f6fb',alignItems:'center'}}
            onMouseEnter={el=>el.currentTarget.style.background='#fafbff'}
            onMouseLeave={el=>el.currentTarget.style.background=''}
          >
            {/* Nom */}
            <div style={{display:'flex',alignItems:'center',gap:10}}>
              <div style={{width:34,height:34,borderRadius:8,background: e.type==='Lycée' ? '#1E40AF' : '#0f766e',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                <Building2 size={15} color="white"/>
              </div>
              <span style={{fontSize:'0.84rem',fontWeight:600,color:'#1a1a2e'}}>{e.nom}</span>
            </div>

            {/* Adresse */}
            <div style={{display:'flex',alignItems:'center',gap:7}}>
              <MapPin size={13} color="#6b7280" style={{flexShrink:0}}/>
              <span style={{fontSize:'0.81rem',color:'#6b7280'}}>{e.adresse}</span>
            </div>

            {/* Wilaya */}
            <span style={{display:'inline-block',padding:'4px 10px',borderRadius:6,background:'#f0f4ff',color:'#1E40AF',fontSize:'0.78rem',fontWeight:600,width:'fit-content'}}>{e.wilaya}</span>

            {/* Tel */}
            <div style={{display:'flex',alignItems:'center',gap:7}}>
              <Phone size={13} color="#6b7280" style={{flexShrink:0}}/>
              <span style={{fontSize:'0.81rem',color:'#6b7280'}}>{e.tel}</span>
            </div>

            {/* Type */}
            <span style={{
              display:'inline-block',padding:'4px 10px',borderRadius:6,fontSize:'0.78rem',fontWeight:600,width:'fit-content',
              background: e.type==='Lycée' ? '#eff6ff' : '#f0fdf9',
              color: e.type==='Lycée' ? '#1E40AF' : '#0f766e',
            }}>
              {e.type}
            </span>

            {/* Action */}
            <button onClick={()=>setConfirmSuppr(e.id)}
              style={{background:'none',border:'none',cursor:'pointer',padding:6,borderRadius:6,display:'flex',alignItems:'center',justifyContent:'center',transition:'background 0.15s'}}
              onMouseEnter={e=>e.currentTarget.style.background='#fef2f2'}
              onMouseLeave={e=>e.currentTarget.style.background='none'}
            >
              <Trash2 size={15} color="#ef4444"/>
            </button>
          </div>
        ))}

        {/* Pagination */}
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 20px',borderTop:'1px solid #f0f4ff'}}>
          <span style={{fontSize:'0.78rem',color:'#6b7280'}}>
            Affichage de <strong>{Math.min((page-1)*PER_PAGE+1, filtres.length)}</strong> à <strong>{Math.min(page*PER_PAGE,filtres.length)}</strong> sur <strong>{filtres.length}</strong> établissements
          </span>
          <div style={{display:'flex',alignItems:'center',gap:6}}>
            <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}
              style={{background:'transparent',border:'none',cursor:page===1?'not-allowed':'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,padding:'4px 8px',color:page===1?'#d1d5db':'#1a1a2e'}}>← Précédent</button>
            {Array.from({length:totalPages},(_,i)=>i+1).map(n=>(
              <button key={n} onClick={()=>setPage(n)}
                style={{background:page===n?'#1E40AF':'transparent',color:page===n?'#fff':'#1a1a2e',border:'none',cursor:'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,borderRadius:8,width:32,height:32,padding:0}}>
                {n}
              </button>
            ))}
            <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}
              style={{background:'transparent',border:'none',cursor:page===totalPages?'not-allowed':'pointer',fontFamily:'Poppins,sans-serif',fontSize:'0.8rem',fontWeight:600,padding:'4px 8px',color:page===totalPages?'#d1d5db':'#1a1a2e'}}>Suivant →</button>
          </div>
        </div>
      </div>
    </div>
  )
}