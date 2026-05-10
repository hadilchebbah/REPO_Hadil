import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { predirePublic } from '../services/prediction.service'
import { useLanguage } from '../i18n/LanguageContext'
import { useTheme } from '../i18n/ThemeContext'

const IconExamen = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#2347c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:20,height:20}}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
  </svg>
)
const IconChart = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#2347c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:20,height:20}}>
    <line x1="18" y1="20" x2="18" y2="10"/>
    <line x1="12" y1="20" x2="12" y2="4"/>
    <line x1="6"  y1="20" x2="6"  y2="14"/>
  </svg>
)
const IconInfo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#2347c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:15,height:15,flexShrink:0}}>
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="8" strokeWidth="3" strokeLinecap="round"/>
    <line x1="12" y1="12" x2="12" y2="16"/>
  </svg>
)
const IconFlash = () => (
  <svg viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="1" style={{width:16,height:16}}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
)
const IconTrend = ({ color }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:17,height:17}}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
    <polyline points="16 7 22 7 22 13"/>
  </svg>
)
const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{width:15,height:15,flexShrink:0}}>
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)

function getMention(note) {
  if (note >= 18) return { label: 'Excellent',  color: '#16a34a' }
  if (note >= 16) return { label: 'Très Bien',  color: '#16a34a' }
  if (note >= 14) return { label: 'Bien',        color: '#16a34a' }
  if (note >= 12) return { label: 'Assez Bien',  color: '#f97316' }
  if (note >= 10) return { label: 'Passable',    color: '#f97316' }
  return           { label: '/',                 color: '#ef4444' }
}
function getConfiance(note) {
  if (note >= 14) return 82
  if (note >= 12) return 65
  if (note >= 10) return 50
  return 25
}
function MobileMenu({ navigate, t }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="navbar-mobile-menu">
      {/* Bouton hamburger */}
      <button
        onClick={() => setOpen(prev => !prev)}
        style={{
          background:'none', border:'none', cursor:'pointer',
          padding:8, display:'flex', flexDirection:'column',
          gap:5, alignItems:'center', justifyContent:'center'
        }}
      >
        {open ? (
          // ✕ Fermer
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        ) : (
          // ☰ Hamburger
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round">
            <line x1="3" y1="6"  x2="21" y2="6"/>
            <line x1="3" y1="12" x2="21" y2="12"/>
            <line x1="3" y1="18" x2="21" y2="18"/>
          </svg>
        )}
      </button>

      {/* Menu déroulant */}
      {open && (
        <div style={{
          position:'fixed', top:70, right:0, left:0,
          background:'#fff', borderBottom:'1px solid #e5e9f5',
          boxShadow:'0 8px 24px rgba(0,0,0,0.1)',
          zIndex:200, padding:'8px 0'
        }}>
          {[
            { label: t('predictionPublic.back'),   action: () => { navigate('/');           setOpen(false) } },
            { label: t('predictionPublic.login'),  action: () => { navigate('/login');      setOpen(false) } },
            { label: t('predictionPublic.signup'), action: () => { navigate('/inscription');setOpen(false) } },
          ].map((item, i) => (
            <button key={i} onClick={item.action} style={{
              display:'block', width:'100%', padding:'16px 28px',
              background:'none', border:'none', textAlign:'left',
              fontSize:'0.95rem', fontWeight:600, color:'#1a1a2e',
              cursor:'pointer', fontFamily:'Poppins, sans-serif',
              borderBottom: i < 2 ? '1px solid #f0f4ff' : 'none',
            }}>
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
function PredictionPublique() {
  const navigate  = useNavigate()
  const { t, language } = useLanguage()
  const { dark, toggleTheme } = useTheme()
  const [typeExamen, setTypeExamen] = useState('BAC')
  const [t1, setT1] = useState('')
  const [t2, setT2] = useState('')
  const [t3, setT3] = useState('')
  const [resultat, setResultat] = useState(null)
  const [mention, setMention] = useState(null)
  const [statut, setStatut] = useState(null)
  const [message, setMessage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [erreur, setErreur] = useState('')

  // ── Palette dark/light ──────────────────────────────────────────
  const bg          = dark ? '#0f172a'  : '#E0ECFD'
  const navBg       = dark ? '#1a1a2e'  : '#ffffff'
  const navBorder   = dark ? '#2d3748'  : '#e5e9f5'
  const cardBg      = dark ? '#1e293b'  : '#ffffff'
  const cardBorder  = dark ? '#2d3748'  : '#e5e9f5'
  const inputBg     = dark ? '#0f172a'  : '#f8faff'
  const inputBorder = dark ? '#334155'  : '#e5e9f5'
  const textMain    = dark ? '#f1f5f9'  : '#1a1a2e'
  const textMuted   = dark ? '#94a3b8'  : '#6b7280'
  const btnGhostBg  = dark ? '#1e293b'  : '#fff'
  const infoBg      = dark ? '#172554'  : '#eff6ff'
  const infoBorder  = dark ? '#1e3a8a'  : '#bfdbfe'
  const similarBg   = dark ? '#0f172a'  : '#f8faff'
  const trackBg     = dark ? '#334155'  : '#e5e9f5'
  // ────────────────────────────────────────────────────────────────

  const handleSubmit = async () => {
    const n1 = parseFloat(t1), n2 = parseFloat(t2), n3 = parseFloat(t3)
    if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
      setErreur('Veuillez remplir les 3 trimestres avec des valeurs valides.')
      return
    }
    if ([n1, n2, n3].some(n => n < 0 || n > 20)) {
      setErreur('Les notes doivent être entre 0 et 20.')
      return
    }
    setErreur('')
    setLoading(true)
    try {
      const result = await predirePublic({
        type_examen:  typeExamen,
        moyenne_t1:   n1,
        moyenne_t2:   n2,
        moyenne_t3:   n3
      })
      setResultat(result.data.moyenne_finale_predite)
      setMention(result.data.mention)
      setStatut(result.data.statut)
      setMessage(result.data.message_motivant)
    } catch (err) {
      setErreur(err.message || '❌ Erreur serveur. Vérifiez que le serveur ML est lancé.')
    } finally {
      setLoading(false)
    }
  }

  const mentionData          = resultat !== null ? getMention(resultat) : null
  const confiance            = resultat !== null ? getConfiance(resultat) : null
  const admis                = resultat !== null && resultat >= 10
  const admittedLabel        = language === 'fr' ? '✓ Réussite probable'  : '✓ Likely success'
  const riskLabel            = language === 'fr' ? '✕ Risque probable'    : '✕ Likely risk'
  const confidenceLow        = language === 'fr' ? 'Faible'               : 'Low'
  const confidenceHigh       = language === 'fr' ? 'Élevé'                : 'High'
  const genericSuccess       = language === 'fr' ? 'Excellentes chances de réussite !'             : 'Excellent chance of success!'
  const genericEffort        = language === 'fr' ? 'Des efforts supplémentaires sont nécessaires !' : 'Additional effort is needed!'
  const genericAdviceSuccess = language === 'fr' ? 'Continuez sur cette voie pour atteindre votre objectif.' : 'Keep going on this path to reach your goal.'
  const genericAdviceEffort  = language === 'fr' ? 'Travaillez vos points faibles pour améliorer vos chances.' : 'Work on your weak points to improve your chances.'
  const similarProfile       = language === 'fr' ? 'Prédiction basée sur 12400+ élèves ayant eu un profil similaire' : 'Prediction based on 12,400+ students with a similar profile'

  return (
    <div style={{ minHeight:'100vh', background: bg, fontFamily:'Poppins, sans-serif', transition:'background 0.3s' }}>

     {/* NAVBAR */}
<header style={{
  height:70, background:'#ffffff',
  borderBottom:'1px solid #e5e9f5',
  display:'flex', alignItems:'center', justifyContent:'space-between',
  padding:'0 48px', position:'sticky', top:0, zIndex:100,
  boxShadow:'0 2px 12px rgba(27,42,107,0.07)',
}}>
  <a href="/" style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none' }}>
    <img src="/logo.png" alt="PrediNajah" style={{ height:38, objectFit:'contain' }} />
  </a>

  {/* ── Desktop : boutons normaux ── */}
  <div style={{ display:'flex', alignItems:'center', gap:12 }}
    className="navbar-desktop-btns">
    <button onClick={() => navigate('/')} style={{
      padding:'9px 20px', borderRadius:8,
      border:'1.5px solid #e5e9f5', background:'#fff',
      cursor:'pointer', fontFamily:'Poppins, sans-serif',
      fontSize:'0.85rem', fontWeight:600, color:'#1a1a2e',
    }}>{t('predictionPublic.back')}</button>
    <button onClick={() => navigate('/login')} style={{
      padding:'9px 20px', borderRadius:8,
      border:'1.5px solid #c5d4ef', background:'#fff',
      color:'#2347c5', cursor:'pointer',
      fontFamily:'Poppins, sans-serif',
      fontSize:'0.85rem', fontWeight:600,
    }}>{t('predictionPublic.login')}</button>
    <button onClick={() => navigate('/inscription')} style={{
      padding:'9px 20px', borderRadius:8,
      border:'none', background:'linear-gradient(90deg, #1E48AF, #2356D4)',
      color:'#fff', cursor:'pointer',
      fontFamily:'Poppins, sans-serif',
      fontSize:'0.85rem', fontWeight:600,
    }}>{t('predictionPublic.signup')}</button>
  </div>

  {/* ── Mobile : hamburger ── */}
  <MobileMenu navigate={navigate} t={t} />
</header>
      {/* CONTENU */}
      <div style={{ maxWidth:1000, margin:'0 auto', padding:'36px 24px' }}>
        <h1 style={{ fontSize:'2rem', fontWeight:800, color: textMain, marginBottom:6, transition:'color 0.3s' }}>
          {t('predictionPublic.title')}
        </h1>
        <p style={{ fontSize:'0.95rem', color: textMuted, marginBottom:28, transition:'color 0.3s' }}>
          {t('predictionPublic.subtitle')}
        </p>

        <div style={{ display:'grid', gridTemplateColumns: resultat !== null ? '1fr 1fr' : '1fr', gap:20 }}>

          {/* FORMULAIRE */}
          <div style={{
            background: cardBg, borderRadius:16, border:`1px solid ${cardBorder}`,
            padding:'30px 34px', boxShadow:'0 2px 12px rgba(27,42,107,0.07)',
            transition:'background 0.3s, border-color 0.3s',
          }}>
            {/* Type examen */}
            <div style={{ marginBottom:28 }}>
              <div style={{ display:'flex', alignItems:'center', gap:9, marginBottom:12 }}>
                <IconExamen />
                <span style={{ fontSize:'0.97rem', fontWeight:700, color: textMain }}>{t('predictionPublic.examType')}</span>
              </div>
              <div style={{ position:'relative' }}>
                <select value={typeExamen} onChange={e => setTypeExamen(e.target.value)} style={{
                  width:'100%', padding:'12px 18px', fontSize:'0.88rem', color: textMain,
                  background: inputBg, border:`1px solid ${inputBorder}`, borderRadius:10,
                  appearance:'none', cursor:'pointer', fontFamily:'Poppins, sans-serif', outline:'none',
                  transition:'background 0.3s, color 0.3s',
                }}>
                  <option value="BAC">BAC</option>
                  <option value="BEM">BEM</option>
                </select>
                <span style={{ position:'absolute', right:14, top:'50%', transform:'translateY(-50%)', color: textMuted, fontSize:'0.72rem', pointerEvents:'none' }}>▼</span>
              </div>
            </div>

            {/* Moyennes */}
            <div style={{ marginBottom:24 }}>
              <div style={{ display:'flex', alignItems:'center', gap:9, marginBottom:18 }}>
                <IconChart />
                <span style={{ fontSize:'0.97rem', fontWeight:700, color: textMain }}>{t('predictionPublic.averages')}</span>
              </div>
              <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14, marginBottom:14 }}>
                {[[t('predictionPublic.trimester1'),'14.00 / 20',t1,setT1],[t('predictionPublic.trimester2'),'13.56 / 20',t2,setT2]].map(([label,ph,val,set]) => (
                  <div key={label}>
                    <label style={{ fontSize:'0.82rem', color: textMuted, marginBottom:6, display:'block' }}>{label}</label>
                    <input type="number" min="0" max="20" step="0.01" placeholder={`Ex: ${ph}`}
                      value={val} onChange={e => set(e.target.value)} style={{
                        width:'100%', padding:'11px 14px', fontSize:'0.86rem', color: textMain,
                        background: inputBg, border:`1px solid ${inputBorder}`,
                        borderRadius:10, outline:'none', fontFamily:'Poppins, sans-serif',
                        transition:'background 0.3s, color 0.3s',
                      }} />
                  </div>
                ))}
              </div>
              <div style={{ display:'flex', justifyContent:'center' }}>
                <div style={{ width:'48%' }}>
                  <label style={{ fontSize:'0.82rem', color: textMuted, marginBottom:6, display:'block' }}>{t('predictionPublic.trimester3')}</label>
                  <input type="number" min="0" max="20" step="0.01" placeholder="Ex: 15.08 / 20"
                    value={t3} onChange={e => setT3(e.target.value)} style={{
                      width:'100%', padding:'11px 14px', fontSize:'0.86rem', color: textMain,
                      background: inputBg, border:`1px solid ${inputBorder}`,
                      borderRadius:10, outline:'none', fontFamily:'Poppins, sans-serif',
                      transition:'background 0.3s, color 0.3s',
                    }} />
                </div>
              </div>
            </div>

            {erreur && (
              <div style={{ background:'#fff7ed', border:'1px solid #fed7aa', borderRadius:8, padding:'10px 14px', marginBottom:14, fontSize:'0.8rem', color:'#c2410c', fontWeight:500 }}>
                ⚠️ {erreur}
              </div>
            )}

            <div style={{ display:'flex', alignItems:'center', gap:8, background: infoBg, border:`1px solid ${infoBorder}`, borderRadius:10, padding:'11px 14px', marginBottom:20, transition:'background 0.3s' }}>
              <IconInfo />
              <span style={{ fontSize:'0.8rem', color:'#2347c5' }}>
                {t('predictionPublic.info')}
              </span>
            </div>

            <button onClick={handleSubmit} disabled={loading} style={{
              width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:10,
              background: loading ? '#9ca3af' : '#2347c5', color:'#fff', border:'none', borderRadius:12, padding:'15px 0',
              fontSize:'0.95rem', fontWeight:700, cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily:'Poppins, sans-serif', transition:'background 0.2s',
            }}
              onMouseEnter={e => !loading && (e.currentTarget.style.background='#1a3aaa')}
              onMouseLeave={e => !loading && (e.currentTarget.style.background='#2347c5')}
            >
              {loading ? t('predictionPublic.loading') : <><IconFlash /> {t('predictionPublic.launch')} <IconFlash /></>}
            </button>

            <div style={{ marginTop:18, textAlign:'center', fontSize:'0.8rem', color: textMuted }}>
              {t('predictionPublic.signupHint')}{' '}
              <span onClick={() => navigate('/inscription')}
                style={{ color:'#2347c5', fontWeight:600, cursor:'pointer', textDecoration:'underline' }}>
                {t('predictionPublic.signupNow')}
              </span>
            </div>
          </div>

          {/* CARTE RESULTAT */}
          {resultat !== null && (
            <div style={{ background: cardBg, borderRadius:16, border:`1px solid ${cardBorder}`, padding:'28px 30px', boxShadow:'0 2px 12px rgba(27,42,107,0.07)', transition:'background 0.3s' }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:22 }}>
                <IconTrend color={textMain} />
                <span style={{ fontSize:'0.97rem', fontWeight:700, color: textMain }}>{t('predictionPublic.resultTitle')}</span>
              </div>

              <div style={{ display:'flex', alignItems:'center', gap:24, marginBottom:22 }}>
                <div style={{ position:'relative', flexShrink:0 }}>
                  <svg width="110" height="110" viewBox="0 0 110 110">
                    <circle cx="55" cy="55" r="46" fill="none" stroke={trackBg} strokeWidth="8"/>
                    <circle cx="55" cy="55" r="46" fill="none"
                      stroke={admis ? '#22c55e' : '#ef4444'} strokeWidth="8"
                      strokeDasharray={`${(resultat/20)*289} 289`} strokeLinecap="round"
                      transform="rotate(-90 55 55)" opacity="0.5"/>
                    <text x="55" y="50" textAnchor="middle" fontSize="22" fontWeight="800"
                      fill={admis ? '#16a34a' : '#ef4444'} fontFamily="Poppins,sans-serif">{resultat}</text>
                    <text x="55" y="66" textAnchor="middle" fontSize="11" fill={textMuted} fontFamily="Poppins,sans-serif">/20</text>
                  </svg>
                  <div style={{
                    position:'absolute', bottom:-8, left:'50%', transform:'translateX(-50%)',
                    background: admis ? '#dcfce7' : '#fee2e2', color: admis ? '#15803d' : '#b91c1c',
                    fontSize:'0.62rem', fontWeight:600, padding:'2px 8px', borderRadius:20, whiteSpace:'nowrap',
                  }}>
                    {admis ? admittedLabel : riskLabel}
                  </div>
                </div>
                <div>
                  <div style={{ marginBottom:10 }}>
                    <div style={{ fontSize:'0.78rem', color: textMuted, marginBottom:2 }}>{t('predictionPublic.mention')}:</div>
                    <div style={{ fontSize:'1.35rem', fontWeight:800, color: mentionData ? '#16a34a' : textMuted }}>{mentionData ? mentionData.label : '-'}</div>
                  </div>
                  <div>
                    <span style={{ fontSize:'0.84rem', fontWeight:600, color: textMain }}>{t('predictionPublic.status')}: </span>
                    <span style={{ fontSize:'0.9rem', fontWeight:800, color: textMain }}>
                      {statut || (admis ? t('predictionPublic.admission') : t('predictionPublic.failure'))}
                    </span>
                  </div>
                </div>
              </div>

              <div style={{ marginBottom:18 }}>
                <div style={{ display:'flex', justifyContent:'space-between', marginBottom:6 }}>
                  <span style={{ fontSize:'0.81rem', color: textMain, fontWeight:500 }}>{t('predictionPublic.confidence')}</span>
                  <span style={{ fontSize:'0.81rem', fontWeight:700, color: textMain }}>{confiance}%</span>
                </div>
                <div style={{ background: trackBg, borderRadius:10, height:8, overflow:'hidden' }}>
                  <div style={{ width:`${confiance}%`, height:'100%', background: admis ? '#22c55e' : '#ef4444', borderRadius:10, transition:'width 0.6s ease' }}/>
                </div>
                <div style={{ display:'flex', justifyContent:'space-between', marginTop:4 }}>
                  <span style={{ fontSize:'0.67rem', color: textMuted }}>{confidenceLow}</span>
                  <span style={{ fontSize:'0.67rem', color: textMuted }}>{confidenceHigh}</span>
                </div>
              </div>

              <div style={{
                background: admis ? '#f0fdf4' : '#fff7ed',
                border: `1px solid ${admis ? '#bbf7d0' : '#fed7aa'}`,
                borderRadius:10, padding:'12px 14px', marginBottom:12,
                display:'flex', alignItems:'flex-start', gap:8,
              }}>
                <IconCheck />
                <div>
                  <div style={{ fontSize:'0.82rem', fontWeight:700, color: admis ? '#15803d' : '#c2410c', marginBottom:3 }}>
                    {message || (admis ? genericSuccess : genericEffort)}
                  </div>
                  <div style={{ fontSize:'0.75rem', color: admis ? '#16a34a' : '#ea580c' }}>
                    {admis ? genericAdviceSuccess : genericAdviceEffort}
                  </div>
                </div>
              </div>

              <div style={{ background: similarBg, border:`1px solid ${cardBorder}`, borderRadius:10, padding:'10px 14px', marginBottom:18, display:'flex', alignItems:'center', gap:8, transition:'background 0.3s' }}>
                <IconInfo />
                <span style={{ fontSize:'0.75rem', color:'#2347c5' }}>
                  {similarProfile}
                </span>
              </div>

              {/* CTA */}
              <div style={{ background:'linear-gradient(135deg, #2347c5 0%, #1E40AF 100%)', borderRadius:12, padding:'18px 20px', textAlign:'center' }}>
                <p style={{ fontSize:'0.82rem', color:'rgba(255,255,255,0.85)', marginBottom:10 }}>
                  {t('predictionPublic.signupHint')}
                </p>
                <button onClick={() => navigate('/inscription')} style={{
                  background:'#fff', color:'#2347c5', border:'none', borderRadius:8,
                  padding:'9px 22px', fontSize:'0.85rem', fontWeight:700,
                  cursor:'pointer', fontFamily:'Poppins, sans-serif',
                }}>
                  {t('predictionPublic.signupNow')} →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PredictionPublique