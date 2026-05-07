import { useState, useEffect } from 'react'
import { getOrientationBEM } from '../services/orientation.service'
import { useLanguage } from '../i18n/LanguageContext'

// ===== CLEAN SVG ICONS =====
const IcoEdit = ({ size = 18, color = '#2347c5' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
  </svg>
)
const IcoBook = ({ size = 18, color = '#2347c5' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
  </svg>
)
const IcoCompass = ({ size = 18, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polygon points="16.24,7.76 14.12,14.12 7.76,16.24 9.88,9.88"/>
  </svg>
)
const IcoCheckCircle = ({ size = 16, color = '#22c55e' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
)
const IcoInfo = ({ size = 16, color = '#2347c5' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
)
const IcoLightbulb = ({ size = 16, color = '#92400e' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <line x1="9" y1="18" x2="15" y2="18"/>
    <line x1="10" y1="22" x2="14" y2="22"/>
    <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>
  </svg>
)
const IcoMapPin = ({ size = 14, color = '#1a1a2e' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)

// Subject icons
const IcoAleph   = ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#ef4444"  strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 19L17 5"/><path d="M7 5l10 14"/><path d="M4 12h16"/></svg>
const IcoLetterF = ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#3b82f6"  strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h14"/><path d="M5 12h10"/><path d="M5 4v16"/></svg>
const IcoLetterE = ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#dc2626"  strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h14"/><path d="M5 12h10"/><path d="M5 20h14"/><path d="M5 4v16"/></svg>
const IcoSigma   = ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#8b5cf6"  strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M18 4H6l6 8-6 8h12"/></svg>
const IcoGlobe   = ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#f97316"  strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
const IcoAtom    = ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#6366f1"  strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5z"/><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5z"/></svg>
const IcoLeaf    = ({ size = 18 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#22c55e"  strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8C8 10 5.9 16.17 3.82 19.34A4 4 0 0 0 6 22a4 4 0 0 0 3.34-1.82C12.83 18.1 19 16 21 7c-2 1-4 1.5-4 1.5z"/><path d="M3.5 19.5L20 3"/></svg>

// Orientation-specific icons
const IcoFlask  = ({ size = 32, color = '#2347c5' }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6v10l4 7H5l4-7V3z"/><line x1="9" y1="9" x2="15" y2="9"/></svg>
const IcoScroll = ({ size = 32, color = '#2347c5' }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
const IcoTarget = ({ size = 32, color = '#2347c5' }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
const IcoWrench = ({ size = 32, color = '#2347c5' }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>

const IcoDot = ({ color = '#22c55e' }) => (
  <svg width="7" height="7" viewBox="0 0 7 7" style={{ flexShrink: 0 }}>
    <circle cx="3.5" cy="3.5" r="3" fill={color}/>
  </svg>
)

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

const ICON_MAP = {
  scientifique: IcoFlask,
  lettres:      IcoScroll,
  technique:    IcoWrench,
  default:      IcoTarget,
}

const MATIERES = [
  { key:'arabe',          label:'Arabe',                 Icon: IcoAleph   },
  { key:'francais',       label:'Français',              Icon: IcoLetterF },
  { key:'anglais',        label:'Anglais',               Icon: IcoLetterE },
  { key:'mathematiques',  label:'Mathématiques',         Icon: IcoSigma   },
  { key:'histoire_geo',   label:'Histoire-Géo',          Icon: IcoGlobe   },
  { key:'physique',       label:'Physique',              Icon: IcoAtom    },
  { key:'sciences',       label:'Sciences de la nature', Icon: IcoLeaf    },
]

function ProfileBar({ label, pct, color }) {
  return (
    <div style={{ marginBottom:12 }}>
      <div style={{ display:'flex', justifyContent:'space-between', fontSize:'0.8rem', color:'#374151', fontWeight:500, marginBottom:5 }}>
        <span>{label}</span>
        <span style={{ fontWeight:700, color }}>{pct}%</span>
      </div>
      <div style={{ height:8, background:'#e5e9f5', borderRadius:9 }}>
        <div style={{ height:'100%', background:color, borderRadius:9, width:`${pct}%`, transition:'width 0.8s ease' }}/>
      </div>
    </div>
  )
}

const Spinner = () => (
  <div style={{ display:'flex', alignItems:'center', justifyContent:'center', padding:'40px 0' }}>
    <div style={{ width:36, height:36, border:'4px solid #e5e9f5', borderTop:'4px solid #2347c5', borderRadius:'50%', animation:'spin 0.8s linear infinite' }}/>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
)

function EleveOrientationBEM() {
  const { language } = useLanguage()
  const isMobile = useIsMobile()
  const [notes,    setNotes]    = useState({})
  const [resultat, setResultat] = useState(null)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)

  const handleChange = (key, val) => setNotes(prev => ({ ...prev, [key]: val }))

  const handleOrienter = async () => {
    for (const m of MATIERES) {
      const v = parseFloat(notes[m.key])
      if (notes[m.key] === undefined || notes[m.key] === '') {
        setError(language === 'en' ? `Please fill in the grade for "${m.label}".` : `Veuillez remplir la note de "${m.label}".`)
        return
      }
      if (isNaN(v) || v < 0 || v > 20) {
        setError(language === 'en' ? `The grade for "${m.label}" must be between 0 and 20.` : `La note de "${m.label}" doit être entre 0 et 20.`)
        return
      }
    }
    setError(null)
    setLoading(true)
    try {
      const data = await getOrientationBEM(notes, language)
      setResultat(data)
    } catch (err) {
      setError(err.message || (language === 'en' ? 'An error occurred.' : 'Une erreur est survenue.'))
    } finally {
      setLoading(false)
    }
  }

  const getIcon = (filiere) => {
    if (!filiere) return ICON_MAP.default
    if (filiere.includes('scientifique')) return ICON_MAP.scientifique
    if (filiere.includes('lettres'))      return ICON_MAP.lettres
    if (filiere.includes('technique'))    return ICON_MAP.technique
    return ICON_MAP.default
  }

  return (
    <div className="eleve-content">

      {/* HEADER */}
      <div style={{ marginBottom: isMobile ? 20 : 28 }}>
        <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:6 }}>
          <IcoCompass size={isMobile ? 22 : 28} color="#2347c5"/>
          <h1 style={{ fontSize: isMobile ? '1.25rem' : '1.9rem', fontWeight:700, color:'#1a1a2e', margin:0 }}>{language === 'en' ? 'Orientation after BEM' : 'Orientation après BEM'}</h1>
        </div>
        <p style={{ color:'#6b7280', fontSize: isMobile ? '0.78rem' : '0.88rem', margin:0 }}>
          {language === 'en' ? 'Enter your grades and discover the stream that best matches your profile' : 'Entrez vos notes et découvrez la filière qui correspond le mieux à votre profil'}
        </p>
      </div>

      <div style={{ display:'grid', gridTemplateColumns: (!isMobile && resultat) ? '1fr 1fr' : '1fr', gap: isMobile ? 14 : 24, maxWidth: (!resultat && !isMobile) ? 700 : '100%' }}>

        {/* ===== FORMULAIRE ===== */}
        <div style={{ background:'#fff', borderRadius:16, padding: isMobile ? '20px' : '28px', border:'1px solid #e5e9f5', boxShadow:'0 2px 12px rgba(35,71,197,0.06)' }}>

          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom: isMobile ? 12 : 18 }}>
            <IcoEdit size={isMobile ? 16 : 18} color="#2347c5"/>
            <h3 style={{ margin:0, fontSize: isMobile ? '0.98rem' : '1rem', fontWeight:700, color:'#1a1a2e' }}>{language === 'en' ? 'Your grades by subject' : 'Vos notes par matière'}</h3>
          </div>

          <div style={{ display:'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)', gap: isMobile ? 10 : 14, marginBottom:22 }}>
            {MATIERES.map(({ key, label, Icon }) => (
              <div key={key}>
                <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:6 }}>
                  <Icon size={15}/>
                  <span style={{ fontSize:'0.77rem', color:'#374151', fontWeight:500 }}>{label}</span>
                </div>
                <input
                  type="number" min="0" max="20" step="0.01" placeholder="Ex: 14.00"
                  value={notes[key] || ''}
                  onChange={e => handleChange(key, e.target.value)}
                  style={{ width:'100%', padding: isMobile ? '8px 10px' : '9px 10px', borderRadius:8, border:'1px solid #e5e9f5', background:'#f8faff', fontSize:isMobile ? '0.78rem' : '0.82rem', color:'#1a1a2e', outline:'none', fontFamily:'Poppins, sans-serif', boxSizing:'border-box' }}
                />
              </div>
            ))}
          </div>

          {/* Info */}
          <div style={{ background:'#eff6ff', border:'1px solid #bfdbfe', borderRadius:10, padding: isMobile ? '8px 12px' : '10px 14px', display:'flex', gap:8, alignItems:'center', marginBottom:20 }}>
            <div style={{ width:22, height:22, borderRadius:'50%', background:'#2347c5', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              <IcoInfo size={12} color="#fff"/>
            </div>
            <p style={{ margin:0, fontSize:'0.78rem', color:'#3b82f6', lineHeight:1.4 }}>
              {language === 'en'
                ? 'This information will be used to suggest the orientation that best fits your profile'
                : 'Ces informations seront utilisées pour vous proposer l\'orientation la plus adaptée à votre profil'}
            </p>
          </div>

          {/* Error */}
          {error && (
            <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:10, padding:'10px 14px', fontSize:'0.82rem', color:'#ef4444', marginBottom:16 }}>
              {error}
            </div>
          )}

          <button
            onClick={handleOrienter}
            disabled={loading}
            style={{ width:'100%', padding: isMobile ? '12px' : '14px', borderRadius:10, border:'none', background:'linear-gradient(135deg, #2347c5, #3b5fe0)', color:'#fff', fontWeight:700, fontSize: isMobile ? '0.88rem' : '0.95rem', cursor: loading ? 'not-allowed' : 'pointer', fontFamily:'Poppins, sans-serif', display:'flex', alignItems:'center', justifyContent:'center', gap:8, boxShadow:'0 4px 14px rgba(35,71,197,0.3)', opacity: loading ? 0.8 : 1, transition:'transform 0.15s' }}
            onMouseEnter={e => { if (!loading) e.currentTarget.style.transform='translateY(-1px)' }}
            onMouseLeave={e => e.currentTarget.style.transform=''}
          >
            <IcoCompass size={isMobile ? 16 : 18} color="#fff"/>
            {loading ? (language === 'en' ? 'Calculating...' : 'Calcul en cours...') : (language === 'en' ? 'Get orientation' : "S'orienter")}
          </button>
        </div>

        {/* ===== LOADING ===== */}
        {loading && !resultat && (
          <div style={{ background:'#fff', borderRadius:16, padding: isMobile ? '18px' : '28px', border:'1px solid #e5e9f5', boxShadow:'0 2px 12px rgba(35,71,197,0.06)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Spinner />
          </div>
        )}

        {/* ===== RÉSULTATS ===== */}
        {resultat && !loading && (() => {
          const { moyennes, filiere_recommandee, conseil, details, specialites } = resultat
          const IconComp = getIcon(filiere_recommandee)
          const pctSci = Math.round((moyennes.scientifique / 20) * 100)
          const pctLit = Math.round((moyennes.lettres / 20) * 100)
          const label  = filiere_recommandee === 'scientifique'
            ? (language === 'en' ? 'Science stream' : 'Filière Scientifique')
            : (language === 'en' ? 'Literature stream' : 'Filière Lettres')

          return (
            <div style={{ background:'#fff', borderRadius:16, padding: isMobile ? '18px' : '28px', border:'1px solid #e5e9f5', boxShadow:'0 2px 12px rgba(35,71,197,0.06)', animation:'fadeInUp 0.4s ease' }}>

              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6 }}>
                <IcoCompass size={isMobile ? 16 : 18} color="#2347c5"/>
                <h3 style={{ margin:0, fontSize: isMobile ? '0.98rem' : '1rem', fontWeight:700, color:'#1a1a2e' }}>{language === 'en' ? 'Orientation result' : 'Résultat de l\'orientation'}</h3>
              </div>
              <p style={{ fontSize: isMobile ? '0.76rem' : '0.77rem', color:'#9ca3af', marginBottom:16 }}>{language === 'en' ? 'Recommended orientation' : 'Orientation recommandée'}</p>

              {/* Filière recommandée */}
              <div style={{ display:'flex', alignItems:'center', gap: isMobile ? 12 : 16, marginBottom:16 }}>
                <div style={{ width: isMobile ? 52 : 62, height: isMobile ? 52 : 62, borderRadius:12, background:'#eff6ff', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, border:'2px solid #dbeafe' }}>
                  <IconComp size={isMobile ? 26 : 30} color="#2347c5"/>
                </div>
                <div>
                  <h2 style={{ margin:0, fontSize: isMobile ? '1.05rem' : '1.3rem', fontWeight:800, color:'#2347c5' }}>{label}</h2>
                  <span style={{ fontSize: isMobile ? '0.78rem' : '0.79rem', color:'#22c55e', fontWeight:600 }}>{language === 'en' ? 'Recommended stream' : 'Filière conseillée'}</span>
                </div>
              </div>

              {/* Conseil */}
              <div style={{ background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:12, padding:'12px 15px', marginBottom:16 }}>
                <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:5 }}>
                  <IcoCheckCircle size={15} color="#22c55e"/>
                  <span style={{ fontSize:'0.81rem', fontWeight:700, color:'#15803d' }}>{language === 'en' ? 'Why this orientation?' : 'Pourquoi cette orientation ?'}</span>
                </div>
                <p style={{ margin:0, fontSize:'0.79rem', color:'#166534', lineHeight:1.5 }}>{conseil}</p>
              </div>

              {/* Details */}
              {details && (
                <div style={{ background:'#eff6ff', border:'1px solid #bfdbfe', borderRadius:10, padding:'10px 14px', marginBottom:16, fontSize:'0.8rem', color:'#1e40af' }}>
                  {details}
                </div>
              )}

              {/* ── Spécialités recommandées (données par le backend) ── */}
              {specialites && specialites.length > 0 && (
                <div style={{ marginBottom:16 }}>
                  <h4 style={{ fontSize:'0.86rem', fontWeight:700, color:'#1a1a2e', marginBottom:10, display:'flex', alignItems:'center', gap:6 }}>
                    <IcoMapPin size={14} color="#1a1a2e"/>
                    {language === 'en' ? 'Recommended streams in high school' : 'Filières recommandées au lycée'}
                  </h4>
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap:'6px 8px' }}>
                    {specialites.map((s, i) => (
                      <div key={i} style={{ display:'flex', alignItems:'center', gap:6, fontSize:'0.79rem', color:'#374151' }}>
                        <IcoDot color="#22c55e"/> {s}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Profile bars */}
              <h4 style={{ fontSize:'0.88rem', fontWeight:700, color:'#1a1a2e', marginBottom:14 }}>{language === 'en' ? 'Profile overview' : 'Aperçu de votre profil'}</h4>
              <ProfileBar label={language === 'en' ? `Science profile (avg. ${moyennes.scientifique}/20)` : `Profil scientifique (moy. ${moyennes.scientifique}/20)`} pct={pctSci} color="#22c55e"/>
              <ProfileBar label={language === 'en' ? `Literature profile (avg. ${moyennes.lettres}/20)` : `Profil littéraire (moy. ${moyennes.lettres}/20)`}        pct={pctLit} color="#2347c5"/>

              {/* Conseil final */}
              <div style={{ background:'#fffbeb', border:'1px solid #fde68a', borderRadius:12, padding:'13px 15px', display:'flex', gap:10, alignItems:'flex-start', marginTop:4 }}>
                <IcoLightbulb size={16} color="#92400e"/>
                <div>
                  <span style={{ fontWeight:700, color:'#92400e', fontSize:'0.84rem' }}>{language === 'en' ? 'Advice' : 'Conseil'}</span>
                  <p style={{ margin:'4px 0 0', fontSize:'0.79rem', color:'#78350f', lineHeight:1.5 }}>
                    {filiere_recommandee === 'scientifique'
                      ? (language === 'en'
                        ? 'Keep strengthening your science subjects to access the best high school streams.'
                        : 'Continuez à renforcer vos matières scientifiques pour accéder aux meilleures filières du lycée.')
                      : (language === 'en'
                        ? 'Develop your passion for literature and languages. Regular reading will boost your performance.'
                        : 'Cultivez votre passion pour les lettres et les langues. La lecture régulière boostera vos performances.')}
                  </p>
                </div>
              </div>
            </div>
          )
        })()}
      </div>

      <style>{`
        @keyframes fadeInUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
      `}</style>
    </div>
  )
}

export default EleveOrientationBEM