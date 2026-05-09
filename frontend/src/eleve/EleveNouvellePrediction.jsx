import { useState } from 'react'
import { saisirNotes, modifierNotes, genererPrediction } from '../services/prediction.service'
import { useLanguage } from '../i18n/LanguageContext'

// ===== ICONES ===== (garder les mêmes)
const IconExamen = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:20,height:20}}>
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
  </svg>
)
const IconChart = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:20,height:20}}>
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
const IconTrend = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#1a1a2e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:18,height:18}}>
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
    <polyline points="16 7 22 7 22 13"/>
  </svg>
)
const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{width:16,height:16,flexShrink:0}}>
    <polyline points="20 6 9 17 4 12"/>
  </svg>
)
const IconInfoBlue = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#2347c5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{width:15,height:15,flexShrink:0}}>
    <circle cx="12" cy="12" r="10"/>
    <line x1="12" y1="8" x2="12" y2="8" strokeWidth="3" strokeLinecap="round"/>
    <line x1="12" y1="12" x2="12" y2="16"/>
  </svg>
)

// ===== CONFIANCE =====
function getConfiance(note) {
  if (note >= 14) return 82
  if (note >= 12) return 65
  if (note >= 10) return 50
  return 25
}

function isAdmisStatus(value) {
  const status = String(value || '').trim().toLowerCase()
  return ['admis', 'admis(e)', 'admitted', 'passed', 'pass'].includes(status)
}

function localizeMention(value, language) {
  const raw = String(value || '').trim()
  if (!raw) return ''

  if (language !== 'en') return raw

  const map = {
    'Excellent': 'Excellent',
    'Très Bien': 'Very Good',
    'Tres Bien': 'Very Good',
    'Bien': 'Good',
    'Assez Bien': 'Fairly Good',
    'Passable': 'Passable',
    'Insuffisant': 'Insufficient',
  }
  return map[raw] || raw
}

// ===== COMPOSANT =====
function EleveNouvellePrediction() {
  const { language, t } = useLanguage()
  const [typeExamen, setTypeExamen] = useState('BAC')
  const [t1,        setT1]         = useState('')
  const [t2,        setT2]         = useState('')
  const [t3,        setT3]         = useState('')
  const [resultat,  setResultat]   = useState(null)
  const [mention,   setMention]    = useState(null)
  const [statut,    setStatut]     = useState(null)
  const [message,   setMessage]    = useState(null)
  const [loading,   setLoading]    = useState(false)
  const [erreur,    setErreur]     = useState('')

const handleSubmit = async () => {
  setErreur('')
  const n1 = parseFloat(t1)
  const n2 = parseFloat(t2)
  const n3 = parseFloat(t3)

  if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
    setErreur(language === 'en' ? 'Please fill in all 3 terms!' : 'Veuillez remplir les 3 trimestres !')
    return
  }
  if (n1 < 0 || n1 > 20 || n2 < 0 || n2 > 20 || n3 < 0 || n3 > 20) {
    setErreur(language === 'en' ? 'Grades must be between 0 and 20!' : 'Les notes doivent être entre 0 et 20 !')
    return
  }

  setLoading(true)
  try {
    // Step 1 - enter or update grades
    try {
      await saisirNotes({
        type_examen: typeExamen,
        moyenne_t1: n1,
        moyenne_t2: n2,
        moyenne_t3: n3
      })
    } catch (err) {
      // If grades already exist, update them
      if (err.message.includes('déjà')) {
        await modifierNotes({
          type_examen: typeExamen,
          moyenne_t1: n1,
          moyenne_t2: n2,
          moyenne_t3: n3
        })
      } else {
        throw err
      }
    }

    // Step 2 - generate the prediction
    const response = await genererPrediction({ type_examen: typeExamen })
    const data = response.data

    setResultat(data.moyenne_finale_predite)
    setMention(data.mention)
    setStatut(data.statut)
    setMessage(data.message)

  } catch (err) {
    setErreur(err.message)
  } finally {
    setLoading(false)
  }
}

  const admis     = isAdmisStatus(statut)
  const confiance = resultat !== null ? getConfiance(resultat) : null
  const mentionAffichee = localizeMention(mention, language)

  const mentionColor = () => {
    if (!mentionAffichee) return '#1a1a2e'
    if (['Excellent', 'Très Bien', 'Tres Bien', 'Very Good', 'Bien', 'Good'].includes(mentionAffichee)) return '#16a34a'
    if (['Assez Bien', 'Fairly Good', 'Passable'].includes(mentionAffichee)) return '#f97316'
    return '#ef4444'
  }

  return (
    <div className="eleve-content">

      {/* Titre */}
      <h1 className="epage-title eleve-pred-title">
        {language === 'en' ? 'New prediction' : 'Nouvelle prédiction'}
      </h1>
      <p className="eleve-pred-subtitle">
        {language === 'en'
          ? 'Enter your school information to get a result prediction'
          : 'Saisissez vos informations scolaires pour obtenir une prédiction de résultat'}
      </p>

      {/* GRILLE 2 COLONNES */}
      <div
        className="eleve-pred-grid"
        style={{ '--pred-cols': resultat !== null ? '1fr 1fr' : '1fr' }}
      >

        {/* CARTE GAUCHE — FORMULAIRE */}
        <div className="eleve-pred-card">

          {/* TYPE D'EXAMEN */}
          <div style={{ marginBottom: 28 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <IconExamen />
              <span style={{ fontSize: '0.97rem', fontWeight: 700, color: '#1a1a2e' }}>{language === 'en' ? 'Exam type' : "Type d'examen"}</span>
            </div>
            <div style={{ position: 'relative' }}>
              <select
                value={typeExamen}
                onChange={e => setTypeExamen(e.target.value)}
                style={{
                  width: '100%', padding: '12px 18px',
                  fontSize: '0.88rem', color: '#1a1a2e',
                  background: '#f8faff', border: '1px solid #e5e9f5',
                  borderRadius: 10, appearance: 'none',
                  cursor: 'pointer', fontFamily: 'Poppins, sans-serif', outline: 'none',
                }}
              >
                <option value="BAC">{language === 'en' ? 'High school diploma (BAC)' : 'Baccalauréat (BAC)'}</option>
                <option value="BEM">{language === 'en' ? 'Middle school exam (BEM)' : 'Brevet (BEM)'}</option>
              </select>
              <span style={{
                position: 'absolute', right: 14, top: '50%',
                transform: 'translateY(-50%)',
                color: '#6b7280', fontSize: '0.72rem', pointerEvents: 'none'
              }}>▼</span>
            </div>
          </div>

          {/* MOYENNES */}
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 18 }}>
              <IconChart />
              <span style={{ fontSize: '0.97rem', fontWeight: 700, color: '#1a1a2e' }}>{language === 'en' ? 'Term averages' : 'Moyennes trimestrielles'}</span>
            </div>

            <div className="eleve-pred-notes-grid" style={{ marginBottom: 14 }}>
              <div>
                <label style={{ fontSize: '0.82rem', color: '#6b7280', marginBottom: 6, display: 'block' }}>{t('eleve.term1')}</label>
                <input
                  type="number" min="0" max="20" step="0.01"
                  placeholder="14.00 / 20"
                  value={t1} onChange={e => setT1(e.target.value)}
                  style={{
                    width: '100%', padding: '11px 14px',
                    fontSize: '0.86rem', color: '#1a1a2e',
                    background: '#f8faff', border: '1px solid #e5e9f5',
                    borderRadius: 10, outline: 'none', fontFamily: 'Poppins, sans-serif',
                  }}
                />
              </div>
              <div>
                <label style={{ fontSize: '0.82rem', color: '#6b7280', marginBottom: 6, display: 'block' }}>{t('eleve.term2')}</label>
                <input
                  type="number" min="0" max="20" step="0.01"
                  placeholder="13.60 / 20"
                  value={t2} onChange={e => setT2(e.target.value)}
                  style={{
                    width: '100%', padding: '11px 14px',
                    fontSize: '0.86rem', color: '#1a1a2e',
                    background: '#f8faff', border: '1px solid #e5e9f5',
                    borderRadius: 10, outline: 'none', fontFamily: 'Poppins, sans-serif',
                  }}
                />
              </div>
            </div>

            <div className="eleve-pred-third-wrap">
              <div className="eleve-pred-third-col">
                <label style={{ fontSize: '0.82rem', color: '#6b7280', marginBottom: 6, display: 'block' }}>{t('eleve.term3')}</label>
                <input
                  type="number" min="0" max="20" step="0.01"
                  placeholder="15.00 / 20"
                  value={t3} onChange={e => setT3(e.target.value)}
                  style={{
                    width: '100%', padding: '11px 14px',
                    fontSize: '0.86rem', color: '#1a1a2e',
                    background: '#f8faff', border: '1px solid #e5e9f5',
                    borderRadius: 10, outline: 'none', fontFamily: 'Poppins, sans-serif',
                  }}
                />
              </div>
            </div>
          </div>

          {/* MESSAGE INFO */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            background: '#eff6ff', border: '1px solid #bfdbfe',
            borderRadius: 10, padding: '11px 14px', marginBottom: 20,
          }}>
            <IconInfo />
            <span className="eleve-pred-info-text" style={{ fontSize: '0.8rem', color: '#2347c5' }}>
              {t('eleve.infoText')}
            </span>
          </div>

          {/* ERREUR */}
          {erreur && (
            <p style={{ color: '#dc2626', fontSize: '0.85rem',
              marginBottom: '0.5rem', textAlign: 'center' }}>
              ❌ {erreur}
            </p>
          )}

          {/* BOUTON */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: '100%',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              background: loading ? '#93aae8' : '#2347c5', color: '#fff',
              border: 'none', borderRadius: 12, padding: '15px 0',
              fontSize: '0.95rem', fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: 'Poppins, sans-serif', transition: 'background 0.2s',
            }}
          >
            {loading ? t('eleve.calculating') : <><IconFlash /> {t('eleve.launchPrediction')} <IconFlash /></>}
          </button>

        </div>

        {/* CARTE DROITE — RESULTAT */}
        {resultat !== null && (
          <div className="eleve-pred-card">

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
              <IconTrend />
              <span style={{ fontSize: '0.97rem', fontWeight: 700, color: '#1a1a2e' }}>{t('eleve.predictedResult')}</span>
            </div>

            <div className="eleve-pred-result-top" style={{ marginBottom: 24 }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <svg className="eleve-pred-score-svg" width="110" height="110" viewBox="0 0 110 110">
                  <circle cx="55" cy="55" r="46" fill="none" stroke="#e5e9f5" strokeWidth="8"/>
                  <circle cx="55" cy="55" r="46" fill="none"
                    stroke={admis ? '#22c55e' : '#ef4444'}
                    strokeWidth="8"
                    strokeDasharray={`${(resultat/20)*289} 289`}
                    strokeLinecap="round"
                    transform="rotate(-90 55 55)"
                    opacity="0.4"
                  />
                  <text x="55" y="50" textAnchor="middle" fontSize="22" fontWeight="800"
                    fill={admis ? '#16a34a' : '#ef4444'} fontFamily="Poppins, sans-serif">
                    {resultat}
                  </text>
                  <text x="55" y="66" textAnchor="middle" fontSize="11" fill="#6b7280" fontFamily="Poppins, sans-serif">
                    /20
                  </text>
                </svg>
                <div style={{
                  position: 'absolute', bottom: -8, left: '50%',
                  transform: 'translateX(-50%)',
                  background: admis ? '#dcfce7' : '#fee2e2',
                  color: admis ? '#15803d' : '#b91c1c',
                  fontSize: '0.68rem', fontWeight: 600,
                  padding: '3px 10px', borderRadius: 20,
                  whiteSpace: 'nowrap',
                  display: 'flex', alignItems: 'center', gap: 4,
                }}>
                  {admis ? `✓ ${t('eleve.successLikely')}` : `✕ ${t('eleve.failureLikely')}`}
                </div>
              </div>

              <div className="eleve-pred-result-meta">
                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: '0.82rem', color: '#6b7280', marginBottom: 2 }}>{t('eleve.mention')}</div>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: mentionColor() }}>
                    {mentionAffichee}
                  </div>
                </div>
                <div>
                  <span style={{ fontSize: '0.85rem', color: '#1a1a2e', fontWeight: 600 }}>{t('eleve.status')} </span>
                  <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#1a1a2e' }}>
                    {admis ? t('eleve.passed') : t('eleve.failed')}
                  </span>
                </div>
              </div>
            </div>

            {/* Niveau de confiance */}
            <div style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: '0.82rem', color: '#1a1a2e', fontWeight: 500 }}>{t('eleve.confidenceLevel')}</span>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1a1a2e' }}>{confiance}%</span>
              </div>
              <div style={{ background: '#e5e9f5', borderRadius: 10, height: 8, overflow: 'hidden' }}>
                <div style={{
                  width: `${confiance}%`, height: '100%',
                  background: admis ? '#22c55e' : '#ef4444',
                  borderRadius: 10, transition: 'width 0.6s ease'
                }}/>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                <span style={{ fontSize: '0.68rem', color: '#6b7280' }}>{t('eleve.low')}</span>
                <span style={{ fontSize: '0.68rem', color: '#6b7280' }}>{t('eleve.high')}</span>
              </div>
            </div>

            {/* Message motivation — vient du backend */}
            <div style={{
              background: admis ? '#f0fdf4' : '#fff7ed',
              border: `1px solid ${admis ? '#bbf7d0' : '#fed7aa'}`,
              borderRadius: 10, padding: '12px 14px', marginBottom: 12,
              display: 'flex', alignItems: 'flex-start', gap: 8,
            }}>
              <IconCheck />
              <div>
                <div style={{ fontSize: '0.82rem', fontWeight: 700, color: admis ? '#15803d' : '#c2410c', marginBottom: 3 }}>
                  {admis 
                    ? t('eleve.excellentChances')
                    : t('eleve.needEffort')}
                </div>
                <div style={{ fontSize: '0.76rem', color: admis ? '#16a34a' : '#ea580c' }}>
                  {message}
                </div>
              </div>
            </div>

            {/* Note de bas */}
            <div style={{
              background: '#f8faff', border: '1px solid #e5e9f5',
              borderRadius: 10, padding: '10px 14px',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              <IconInfoBlue />
              <span className="eleve-pred-info-text" style={{ fontSize: '0.76rem', color: '#2347c5' }}>
                {language === 'en' 
                  ? 'Prediction based on our ML model trained on real data'
                  : 'Prédiction basée sur notre modèle ML entraîné sur des données réelles'}
              </span>
            </div>

          </div>
        )}
      </div>
    </div>
  )
}

export default EleveNouvellePrediction