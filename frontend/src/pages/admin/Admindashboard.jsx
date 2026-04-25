// Données fictives
const utilisateurs = [
  { nom:'Ahmed Benali',  email:'ahmed.benali@example.com',  role:'etudiant',      predictions:24, precision:92, statut:'actif'   },
  { nom:'Fatima Zahra',  email:'fatima.zahra@example.com',  role:'etudiant',      predictions:18, precision:88, statut:'actif'   },
  { nom:'Youssef Alami', email:'youssef.alami@example.com', role:'etablissement', predictions:45, precision:95, statut:'actif'   },
  { nom:'Salma Idrissi', email:'salma.idrissi@example.com', role:'etudiant',      predictions:12, precision:76, statut:'inactif' },
  { nom:'Karim Tazi',    email:'karim.tazi@example.com',    role:'admin',         predictions:31, precision:89, statut:'actif'   },
]

const mois = ['Jan','Fév','Mar','Avr','Mai','Jun','Jul','Aoû','Sep','Oct','Nov','Déc']
const lineData = [12,19,15,28,35,42,38,50,45,60,55,72]

function LineChart() {
  const w=500, h=150, pad=16
  const max = Math.max(...lineData)
  const pts = lineData.map((v,i) => ({
    x: pad + (i/(lineData.length-1))*(w-pad*2),
    y: h - pad - (v/max)*(h-pad*2)
  }))
  const pathD = pts.map((p,i) => `${i===0?'M':'L'} ${p.x},${p.y}`).join(' ')
  const areaD = `${pathD} L ${pts[pts.length-1].x},${h-pad} L ${pts[0].x},${h-pad} Z`
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{width:'100%',height:150}} preserveAspectRatio="none">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3ab5b0" stopOpacity="0.2"/>
          <stop offset="100%" stopColor="#3ab5b0" stopOpacity="0.01"/>
        </linearGradient>
      </defs>
      {[0.25,0.5,0.75].map((v,i)=>(
        <line key={i} x1={pad} y1={pad+(1-v)*(h-pad*2)} x2={w-pad} y2={pad+(1-v)*(h-pad*2)} stroke="#e5e9f5" strokeWidth="1"/>
      ))}
      <path d={areaD} fill="url(#lg)"/>
      <path d={pathD} fill="none" stroke="#3ab5b0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      {pts.map((p,i)=>(
        <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="#3ab5b0" stroke="white" strokeWidth="2"/>
      ))}
    </svg>
  )
}

function DonutChart() {
  const total=1240, bem=480, bac=760
  const r=58, cx=75, cy=75, sw=20
  const circ=2*Math.PI*r
  const bemDash=(bem/total)*circ, bacDash=(bac/total)*circ
  return (
    <div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:28}}>
      <svg width="150" height="150">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1b2f5e" strokeWidth={sw} strokeDasharray={`${bemDash} ${circ-bemDash}`} strokeDashoffset={0} transform={`rotate(-90 ${cx} ${cy})`}/>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#3ab5b0" strokeWidth={sw} strokeDasharray={`${bacDash} ${circ-bacDash}`} strokeDashoffset={-bemDash} transform={`rotate(-90 ${cx} ${cy})`}/>
        <text x={cx} y={cy-7} textAnchor="middle" fontSize="17" fontWeight="800" fill="#1a1a2e">{total}</text>
        <text x={cx} y={cy+12} textAnchor="middle" fontSize="10" fill="#6b7280">Total</text>
      </svg>
      <div style={{display:'flex',flexDirection:'column',gap:12}}>
        {[['#3ab5b0','BAC',bac],['#1b2f5e','BEM',bem]].map(([c,l,v])=>(
          <div key={l} style={{display:'flex',alignItems:'center',gap:8,fontSize:'0.81rem',color:'#1a1a2e'}}>
            <span style={{width:10,height:10,borderRadius:'50%',background:c,flexShrink:0}}/>
            {l}<span style={{fontWeight:700,marginLeft:'auto',paddingLeft:12}}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function BadgeRole({role}) {
  const styles = {
    etudiant:      {background:'#e0f7f5',color:'#0f6e56'},
    etablissement: {background:'#e8f0fe',color:'#1b2a6b'},
    admin:         {background:'#1b2f5e',color:'#fff'},
  }
  const labels = { etudiant:'Étudiant', etablissement:'Établissement', admin:'Admin' }
  const s = styles[role] || styles.etudiant
  return <span style={{display:'inline-block',padding:'4px 12px',borderRadius:20,fontSize:'0.72rem',fontWeight:600,...s}}>{labels[role]}</span>
}

export default function AdminDashboard() {
  const c = { bg:'#fff', border:'1px solid #e5e9f5', shadow:'0 2px 12px rgba(27,42,107,0.07)', radius:16 }

  return (
    <div style={{padding:'32px 36px',fontFamily:'Poppins, sans-serif'}}>
      <h1 style={{fontSize:'1.35rem',fontWeight:700,color:'#1a1a2e',marginBottom:0, textAlign:'left'}}>Tableau de bord</h1>
      <p style={{fontSize:'0.9rem',color:'#6b7280',marginBottom:28}}>Bienvenue, voici un aperçu global de la plateforme</p>

      {/* Stats */}
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:18,marginBottom:28}}>
        {[
          {icon:'🎓',val:'1 284',label:'Élèves inscrits',chg:'↑ +48 ce mois',bg:'rgba(27,42,107,0.08)'},
          {icon:'🔮',val:'1 240',label:'Prédictions effectuées',chg:'↑ +120 ce mois',bg:'rgba(58,181,176,0.12)'},
          {icon:'📘',val:'480', label:'Prédictions BEM',chg:'↑ +32 ce mois',bg:'rgba(244,129,63,0.12)'},
          {icon:'📗',val:'760', label:'Prédictions BAC',chg:'↑ +88 ce mois',bg:'rgba(34,197,94,0.12)'},
        ].map((s,i)=>(
          <div key={i} style={{...c,padding:'22px 24px',display:'flex',alignItems:'center',gap:14}}>
            <div style={{width:48,height:48,borderRadius:12,background:s.bg,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1.4rem',flexShrink:0}}>{s.icon}</div>
            <div>
              <div style={{fontSize:'1.6rem',fontWeight:800,color:'#1a1a2e',lineHeight:1,marginBottom:4}}>{s.val}</div>
              <div style={{fontSize:'0.78rem',color:'#6b7280',marginBottom:3}}>{s.label}</div>
              <div style={{fontSize:'0.72rem',color:'#22c55e',fontWeight:600}}>{s.chg}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div style={{display:'grid',gridTemplateColumns:'1fr 1.7fr',gap:18,marginBottom:28}}>
        <div style={{...c,padding:24}}>
          <div style={{fontSize:'0.93rem',fontWeight:700,color:'#1a1a2e',marginBottom:4}}>Répartition des prédictions</div>
          <div style={{fontSize:'0.74rem',color:'#6b7280',marginBottom:20}}>BEM vs BAC — Total 2025</div>
          <DonutChart/>
        </div>
        <div style={{...c,padding:24}}>
          <div style={{fontSize:'0.93rem',fontWeight:700,color:'#1a1a2e',marginBottom:4}}>Évolution des prédictions</div>
          <div style={{fontSize:'0.74rem',color:'#6b7280',marginBottom:20}}>Par mois — Année 2025</div>
          <LineChart/>
          <div style={{display:'flex',justifyContent:'space-between',marginTop:6}}>
            {mois.map(m=><span key={m} style={{fontSize:'0.65rem',color:'#6b7280'}}>{m}</span>)}
          </div>
        </div>
      </div>

      {/* Table */}
      <div style={{...c,padding:26}}>
        <div style={{marginBottom:18}}>
          <h3 style={{fontSize:'1rem',fontWeight:700,color:'#1a1a2e',marginBottom:3}}>Utilisateurs récents</h3>
          <p style={{fontSize:'0.77rem',color:'#6b7280'}}>Gérer les utilisateurs et leurs activités</p>
        </div>
        <table style={{width:'100%',borderCollapse:'collapse'}}>
          <thead>
            <tr>
              {['Nom','Email','Rôle','Prédictions','Précision','Statut',''].map(h=>(
                <th key={h} style={{textAlign:'left',fontSize:'0.74rem',fontWeight:600,color:'#6b7280',padding:'10px 14px',borderBottom:'1px solid #e5e9f5'}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {utilisateurs.map((u,i)=>(
              <tr key={i} onMouseEnter={e=>e.currentTarget.style.background='#fafbff'} onMouseLeave={e=>e.currentTarget.style.background=''}>
                <td style={{padding:'14px',fontSize:'0.84rem',color:'#1a1a2e',borderBottom:'1px solid #f0f4ff'}}><strong>{u.nom}</strong></td>
                <td style={{padding:'14px',fontSize:'0.84rem',color:'#6b7280',borderBottom:'1px solid #f0f4ff'}}>{u.email}</td>
                <td style={{padding:'14px',borderBottom:'1px solid #f0f4ff'}}><BadgeRole role={u.role}/></td>
                <td style={{padding:'14px',fontSize:'0.84rem',color:'#1a1a2e',borderBottom:'1px solid #f0f4ff'}}>{u.predictions}</td>
                <td style={{padding:'14px',fontSize:'0.84rem',fontWeight:600,color:u.precision>=80?'#3ab5b0':'#6b7280',borderBottom:'1px solid #f0f4ff'}}>{u.precision}%</td>
                <td style={{padding:'14px',borderBottom:'1px solid #f0f4ff'}}>
                  <span style={{background:u.statut==='actif'?'#dcfce7':'#f1f5f9',color:u.statut==='actif'?'#15803d':'#64748b',padding:'4px 12px',borderRadius:20,fontSize:'0.72rem',fontWeight:600}}>{u.statut==='actif'?'Actif':'Inactif'}</span>
                </td>
                <td style={{padding:'14px',borderBottom:'1px solid #f0f4ff',color:'#6b7280',fontSize:'1.1rem',cursor:'pointer'}}>⋮</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}