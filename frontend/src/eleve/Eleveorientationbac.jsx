import { useState, useEffect } from 'react'
import { getOrientationBAC } from '../services/orientation.service'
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

// ===== CLEAN SVG ICONS =====
const IcoGrad = ({ size = 20, color = '#2347c5' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
)
const IcoCompass = ({ size = 18, color = '#fff' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <polygon points="16.24,7.76 14.12,14.12 7.76,16.24 9.88,9.88"/>
  </svg>
)
const IcoAward = ({ size = 18, color = '#22c55e' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="6"/>
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
  </svg>
)
const IcoMapPin = ({ size = 16, color = '#1a1a2e' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
    <circle cx="12" cy="10" r="3"/>
  </svg>
)
const IcoInfo = ({ size = 16, color = '#2347c5' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="16" x2="12" y2="12"/>
    <line x1="12" y1="8" x2="12.01" y2="8"/>
  </svg>
)
const IcoDot = ({ color = '#22c55e' }) => (
  <svg width="7" height="7" viewBox="0 0 7 7" style={{ flexShrink: 0 }}>
    <circle cx="3.5" cy="3.5" r="3" fill={color}/>
  </svg>
)

// ===== FILIÈRES OPTIONS =====
const FILIERES_OPTIONS = [
  { value: 'scientifique',   label: 'Scientifique'      },
  { value: 'mathematiques',  label: 'Mathématiques'     },
  { value: 'lettres',        label: 'Lettres'           },
  { value: 'gestion',        label: 'Gestion'           },
  { value: 'technique_math', label: 'Technique & Math'  },
  { value: 'langues',        label: 'Langues'           },
]

function CircleScore({ note, color, size = 140 }) {
  const r = size === 140 ? 54 : 42
  const circ = 2 * Math.PI * r
  const dash = (note / 20) * circ
  const sw = size === 140 ? 10 : 8
  return (
    <div style={{ position:'relative', width:size, height:size, flexShrink:0 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#e5e9f5" strokeWidth={sw}/>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={sw}
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`}
          style={{ transition:'stroke-dasharray 0.8s ease' }}/>
      </svg>
      <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
        <IcoGrad size={size === 140 ? 20 : 16} color={color}/>
        <span style={{ fontSize: size === 140 ? '1.4rem' : '1.1rem', fontWeight:700, color, lineHeight:1, marginTop:3 }}>{note.toFixed(2)}</span>
        <span style={{ fontSize:'0.68rem', color:'#6b7280' }}>/ 20</span>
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

function EleveOrientationBAC() {
  const { language } = useLanguage()
  const isMobile = useIsMobile()
  const [note,     setNote]     = useState('')
  const [filiere,  setFiliere]  = useState('scientifique')
  const [resultat, setResultat] = useState(null)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState(null)

  const handleOrienter = async () => {
    const n = parseFloat(note)
    if (isNaN(n) || n < 0 || n > 20) {
      setError(language === 'en' ? 'Please enter a valid grade between 0 and 20.' : 'Veuillez entrer une note valide entre 0 et 20.')
      return
    }
    setError(null)
    setLoading(true)
    try {
      const data = await getOrientationBAC(n, filiere, language)
      setResultat(data)
    } catch (err) {
      setError(err.message || (language === 'en' ? 'An error occurred.' : 'Une erreur est survenue.'))
    } finally {
      setLoading(false)
    }
  }

  const getNoteColor = (n) => {
    if (n < 10) return '#ef4444'
    if (n < 12) return '#f97316'
    if (n < 14) return '#eab308'
    if (n < 16) return '#22c55e'
    return '#2347c5'
  }

  return (
    <div className="eleve-content" style={{overflowX:'hidden'}}>

      {/* HEADER */}
      <div style={{ marginBottom: isMobile ? 20 : 28 }}>
        <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:6 }}>
          <IcoGrad size={isMobile ? 22 : 28} color="#2347c5"/>
          <h1 style={{ fontSize: isMobile ? '1.35rem' : '1.8rem', fontWeight:700, color:'#1a1a2e', margin:0 }}>
            {language === 'en' ? 'Orientation after BAC' : 'Orientation après BAC'}
          </h1>
        </div>
        <p style={{ color:'#6b7280', fontSize: isMobile ? '0.8rem' : '0.88rem', margin:0 }}>
          {language === 'en'
            ? 'Enter your BAC score and stream to discover the recommended orientations.'
            : 'Entrez votre note obtenue au baccalauréat et votre filière pour découvrir les orientations recommandées.'}
        </p>
      </div>

      {/* LAYOUT — 2 cols desktop, 1 col mobile */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: (!isMobile && resultat) ? '1fr 1fr' : '1fr',
        gap: isMobile ? 14 : 24,
        maxWidth: (!resultat && !isMobile) ? 520 : '100%',
      }}>

        {/* ===== FORMULAIRE ===== */}
        <div style={{
          background:'#fff', borderRadius:16,
          padding: isMobile ? '20px 18px' : '32px 36px',
          border:'1px solid #e5e9f5',
          boxShadow:'0 2px 12px rgba(35,71,197,0.06)',
        }}>
          {/* Étape 1 */}
          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
            <span style={{ width:28, height:28, borderRadius:8, background:'#2347c5', color:'#fff', fontSize:'0.85rem', fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>1</span>
            <span style={{ fontSize: isMobile ? '0.92rem' : '1rem', fontWeight:700, color:'#1a1a2e' }}>{language === 'en' ? 'Your information' : 'Vos informations'}</span>
          </div>

          {/* Note */}
          <div style={{ marginBottom:16 }}>
            <label style={{ fontSize:'0.84rem', color:'#4b5563', fontWeight:600, display:'block', marginBottom:7 }}>
              {language === 'en' ? 'BAC score' : 'Note obtenue au BAC'} <span style={{ color:'#ef4444' }}>*</span>
            </label>
            <input
              type="number" min="0" max="20" step="0.01"
              placeholder={language === 'en' ? 'Ex: 14.50' : 'Ex: 14.50'}
              value={note}
              onChange={e => setNote(e.target.value)}
              style={{ width:'100%', padding:'11px 14px', borderRadius:10, border:'1.5px solid #c7d8f8', background:'#f8faff', fontSize:'0.9rem', color:'#1a1a2e', outline:'none', fontFamily:'Poppins, sans-serif', boxSizing:'border-box' }}
            />
          </div>

          {/* Filière */}
          <div style={{ marginBottom:20 }}>
            <label style={{ fontSize:'0.84rem', color:'#4b5563', fontWeight:600, display:'block', marginBottom:7 }}>
              {language === 'en' ? 'BAC stream' : 'Filière du BAC'} <span style={{ color:'#ef4444' }}>*</span>
            </label>
            <select
              value={filiere}
              onChange={e => setFiliere(e.target.value)}
              style={{ width:'100%', padding:'11px 14px', borderRadius:10, border:'1.5px solid #c7d8f8', background:'#f8faff', fontSize:'0.88rem', color:'#1a1a2e', outline:'none', fontFamily:'Poppins, sans-serif', cursor:'pointer' }}
            >
              {FILIERES_OPTIONS.map(f => (
                <option key={f.value} value={f.value}>
                  {language === 'en'
                    ? (
                      f.value === 'scientifique' ? 'Science' :
                      f.value === 'mathematiques' ? 'Mathematics' :
                      f.value === 'lettres' ? 'Literature' :
                      f.value === 'gestion' ? 'Management' :
                      f.value === 'technique_math' ? 'Technical & Math' :
                      f.value === 'langues' ? 'Languages' :
                      f.label
                    )
                    : f.label}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:10, padding:'10px 14px', fontSize:'0.82rem', color:'#ef4444', marginBottom:14 }}>
              {error}
            </div>
          )}

          <button
            onClick={handleOrienter}
            disabled={loading}
            style={{ width:'100%', padding:'13px', borderRadius:10, border:'none', background:'linear-gradient(135deg, #2347c5, #3b5fe0)', color:'#fff', fontWeight:700, fontSize: isMobile ? '0.9rem' : '0.95rem', cursor: loading ? 'not-allowed' : 'pointer', fontFamily:'Poppins, sans-serif', display:'flex', alignItems:'center', justifyContent:'center', gap:8, boxShadow:'0 4px 14px rgba(35,71,197,0.3)', opacity: loading ? 0.8 : 1 }}
          >
            <IcoCompass size={18} color="#fff"/>
            {loading ? (language === 'en' ? 'Calculating...' : 'Calcul en cours...') : (language === 'en' ? 'Get orientation' : "S'orienter")}
          </button>
        </div>

        {/* ===== RÉSULTATS ===== */}
        {loading && !resultat && (
          <div style={{ background:'#fff', borderRadius:16, padding:'28px', border:'1px solid #e5e9f5', boxShadow:'0 2px 12px rgba(35,71,197,0.06)', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <Spinner />
          </div>
        )}

        {resultat && !loading && (
          <div style={{
            background:'#fff', borderRadius:16,
            padding: isMobile ? '20px 18px' : '28px',
            border:'1px solid #e5e9f5',
            boxShadow:'0 2px 12px rgba(35,71,197,0.06)',
            animation:'fadeInUp 0.4s ease',
          }}>
            {/* Header étape 2 */}
            <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:18 }}>
              <span style={{ width:28, height:28, borderRadius:8, background:'#22c55e', color:'#fff', fontSize:'0.85rem', fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>2</span>
              <span style={{ fontSize: isMobile ? '0.92rem' : '1rem', fontWeight:600, color:'#1a1a2e' }}>{language === 'en' ? 'Your orientation result' : 'Résultat de votre orientation'}</span>
            </div>

            {/* Non admis */}
            {!resultat.admis ? (
              <div style={{ background:'#fef2f2', border:'1px solid #fecaca', borderRadius:12, padding:'20px', textAlign:'center' }}>
                <p style={{ color:'#ef4444', fontWeight:700, marginBottom:8 }}>{language === 'en' ? 'Insufficient score' : 'Note insuffisante'}</p>
                <p style={{ color:'#7f1d1d', fontSize:'0.85rem' }}>{resultat.conseil}</p>
              </div>
            ) : (
              <>
                {/* Circle + admis badge */}
                <div style={{
                  display:'flex',
                  flexDirection: isMobile ? 'row' : 'row',
                  gap: isMobile ? 14 : 16,
                  alignItems:'center',
                  marginBottom:18,
                }}>
                  <CircleScore
                    note={resultat.note}
                    color={getNoteColor(resultat.note)}
                    size={isMobile ? 108 : 140}
                  />
                  <div style={{ flex:1, background:'#f0fdf4', border:'1px solid #bbf7d0', borderRadius:12, padding: isMobile ? '12px 13px' : '15px 16px' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:7, marginBottom:5 }}>
                      <IcoAward size={16} color="#22c55e"/>
                      <span style={{ fontWeight:700, color:'#15803d', fontSize: isMobile ? '0.85rem' : '0.9rem' }}>{language === 'en' ? 'Passed ✓' : 'Admis ✓'}</span>
                    </div>
                    <p style={{ margin:0, fontSize: isMobile ? '0.75rem' : '0.8rem', color:'#166534', lineHeight:1.5 }}>
                      {resultat.conseil}
                    </p>
                  </div>
                </div>

                {/* Spécialités */}
                {resultat.specialites && resultat.specialites.length > 0 && (
                  <div>
                    <h4 style={{ fontSize: isMobile ? '0.82rem' : '0.86rem', fontWeight:700, color:'#1a1a2e', marginBottom:12, display:'flex', alignItems:'center', gap:6 }}>
                      <IcoMapPin size={14} color="#1a1a2e"/>
                      {language === 'en' ? 'Recommended orientations for your profile' : 'Orientations recommandées pour votre profil'}
                    </h4>
                    {/* 2 cols on desktop, 1 col on mobile */}
                    <div style={{
                      display:'grid',
                      gridTemplateColumns: isMobile ? '1fr 1fr' : 'repeat(2, 1fr)',
                      gap: isMobile ? '8px 10px' : '6px 8px',
                    }}>
                      {resultat.specialites.map((s, i) => (
                        <div key={i} style={{ display:'flex', alignItems:'center', gap:6, fontSize: isMobile ? '0.76rem' : '0.79rem', color:'#374151' }}>
                          <IcoDot color="#22c55e"/> {s}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {/* FOOTER INFO */}
      <div style={{ marginTop: isMobile ? 16 : 24, background:'#eff6ff', borderRadius:12, padding: isMobile ? '12px 14px' : '13px 18px', display:'flex', alignItems:'flex-start', gap:10, border:'1px solid #dbeafe' }}>
        <IcoInfo size={15} color="#2347c5"/>
        <div>
          <p style={{ margin:0, fontWeight:600, color:'#1e40af', fontSize: isMobile ? '0.78rem' : '0.83rem' }}>{language === 'en' ? 'About orientations' : 'À propos des orientations'}</p>
          <p style={{ margin:'3px 0 0', fontSize: isMobile ? '0.72rem' : '0.76rem', color:'#3b82f6' }}>
            {language === 'en'
              ? 'Suggestions are based on official orientation rules. They do not replace your personal choice.'
              : 'Les suggestions sont basées sur les règles d\'orientation officielles. Elles ne remplacent pas votre choix personnel.'}
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
      `}</style>
    </div>
  )
}

export default EleveOrientationBAC