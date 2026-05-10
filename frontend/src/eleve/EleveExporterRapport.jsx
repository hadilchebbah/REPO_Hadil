import { useState, useEffect } from 'react'
import { getHistorique, exporterHistoriquePDF } from '../services/prediction.service'
import { useLanguage } from '../i18n/LanguageContext'

// ─── Hook mobile ─────────────────────────────────────────────────────────────
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768)
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return isMobile
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
const mentionColor = (m) => {
  if (m === 'Très Bien')  return '#16a34a'
  if (m === 'Bien')       return '#2563eb'
  if (m === 'Assez Bien') return '#d97706'
  return '#ea580c'
}

const statutBadge = (s) => ({
  background:   s === 'Admis' ? '#dcfce7' : '#fff7ed',
  color:        s === 'Admis' ? '#16a34a' : '#ea580c',
  borderRadius: 6,
  padding:      '2px 10px',
  fontSize:     12,
  fontWeight:   600,
  display:      'inline-block',
})

const getMention = (note) => {
  if (note >= 16) return 'Très Bien'
  if (note >= 14) return 'Bien'
  if (note >= 12) return 'Assez Bien'
  if (note >= 10) return 'Passable'
  return 'Insuffisant'
}

const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('fr-FR')
}

const todayStr = new Date().toLocaleDateString('fr-FR')

// ─── Component ────────────────────────────────────────────────────────────────
function EleveExporterRapport() {
  const isMobile  = useIsMobile()
  const { language } = useLanguage()
  const [predictions, setPredictions] = useState([])
  const [loading,     setLoading]     = useState(true)
  const [generating,  setGenerating]  = useState(false)
  const [done,        setDone]        = useState(false)

  useEffect(() => {
    const charger = async () => {
      try {
        const result = await getHistorique({ page: 1 })
        setPredictions(result.data.predictions || [])
      } catch (err) {
        console.error(language === 'en' ? 'History load error:' : 'Erreur chargement historique:', err.message)
      } finally {
        setLoading(false)
      }
    }
    charger()
  }, [])

  const handleGenerate = async () => {
    setGenerating(true)
    setDone(false)
    try {
      await exporterHistoriquePDF()
      setDone(true)
    } catch (err) {
      console.error(language === 'en' ? 'PDF export error:' : 'Erreur export PDF:', err.message)
      alert((language === 'en' ? '❌ ' : '❌ ') + err.message)
    } finally {
      setGenerating(false)
    }
  }

  const rows = predictions.map(p => ({
    date:    formatDate(p.date_prediction),
    examen:  p.type_examen,
    moyenne: p.moyenne_finale_predite,
    mention: getMention(p.moyenne_finale_predite),
    statut:  p.statut,
  }))

  return (
    <div className="eleve-content" style={{overflowX:'hidden'}}>
      {/* ── En-tête ── */}
      <h1 className="epage-title" style={{fontSize: isMobile ? '1.4rem' : undefined}}>
        {language === 'en' ? 'Export prediction history' : "Exporter l'historique des prédictions"}
      </h1>
      <p className="epage-welcome">
        {language === 'en'
          ? 'Generate a PDF report containing all your saved predictions'
          : 'Générez un rapport PDF contenant toutes vos prédictions enregistrées'}
      </p>

      {/* ── Carte principale ── */}
      <div style={{
        background:    'white',
        borderRadius:  16,
        display:       'flex',
        flexDirection: isMobile ? 'column' : 'row',
        boxShadow:     '0 2px 16px 0 rgba(30,60,120,.07)',
        overflow:      'hidden',
        marginBottom:  20,
      }}>

        {/* ── Panneau gauche (action) ── */}
        <div style={{
          flex:          isMobile ? undefined : '0 0 320px',
          padding:       isMobile ? '28px 20px 24px' : '48px 36px',
          display:       'flex',
          flexDirection: 'column',
          alignItems:    'center',
          textAlign:     'center',
          borderBottom:  isMobile ? '1px solid #e2e8f0' : 'none',
        }}>
          <div style={{marginBottom:18}}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <rect width="48" height="48" rx="12" fill="#EEF2FF"/>
              <path d="M14 12h14l8 8v22a2 2 0 01-2 2H14a2 2 0 01-2-2V14a2 2 0 012-2z"
                stroke="#2563EB" strokeWidth="2" fill="white"/>
              <path d="M28 12v8h8" stroke="#2563EB" strokeWidth="2"/>
              <path d="M18 26h12M18 30h8" stroke="#2563EB" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="33" cy="34" r="5" fill="#2563EB"/>
              <path d="M33 31v3l2 1" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>

          <h2 style={{fontSize:18,fontWeight:700,color:'#0f172a',margin:'0 0 10px'}}>
            {language === 'en' ? 'Report content' : 'Contenu du rapport'}
          </h2>
          <p style={{fontSize:14,color:'#64748b',lineHeight:1.6,margin:'0 0 28px'}}>
            {language === 'en'
              ? 'The PDF report will contain all\nyour saved predictions'
              : 'Le rapport PDF contiendra toutes<br/>vos prédictions enregistrées'}
          </p>

          <button
            onClick={handleGenerate}
            disabled={generating || loading}
            style={{
              width:'100%', padding:'13px 0',
              background:'#2563EB', color:'white',
              border:'none', borderRadius:10,
              fontSize:14, fontWeight:600,
              display:'flex', alignItems:'center', justifyContent:'center',
              marginBottom:16, fontFamily:'Poppins, sans-serif',
              cursor:(generating || loading) ? 'wait' : 'pointer',
              opacity:(generating || loading) ? 0.75 : 1,
            }}
          >
            {generating ? (
              <><span style={{width:15,height:15,border:'2px solid rgba(255,255,255,.4)',borderTop:'2px solid white',borderRadius:'50%',display:'inline-block',animation:'spin 0.7s linear infinite',marginRight:8}}/>{language === 'en' ? 'Generating…' : 'Génération en cours…'}</>
            ) : done ? (
              <>{language === 'en' ? '✓ PDF generated successfully' : '✓ PDF généré avec succès'}</>
            ) : (
              <>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" style={{marginRight:6}}>
                  <path d="M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9l-7-7z" stroke="white" strokeWidth="2"/>
                  <path d="M13 2v7h7M12 18v-6M9 15l3 3 3-3" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
                {language === 'en' ? 'Generate PDF' : 'Générer le PDF'}
              </>
            )}
          </button>

          <div style={{display:'flex',alignItems:'flex-start',fontSize:12,color:'#64748b',textAlign:'left',lineHeight:1.5}}>
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" style={{marginRight:6,flexShrink:0,marginTop:1}}>
              <rect x="3" y="11" width="18" height="11" rx="2" stroke="#64748b" strokeWidth="2"/>
              <path d="M7 11V7a5 5 0 0110 0v4" stroke="#64748b" strokeWidth="2"/>
            </svg>
            {language === 'en'
              ? 'The file will be generated with the information currently available'
              : 'le fichier sera généré avec les informations actuellement disponibles'}
          </div>
        </div>

        {/* Séparateur vertical (desktop only) */}
        {!isMobile && <div style={{width:1,background:'#e2e8f0',margin:'24px 0'}}/>}

        {/* ── Panneau droit (aperçu) ── */}
        <div style={{flex:1, padding: isMobile ? '20px 16px 24px' : '32px 32px'}}>
          <div style={{display:'flex',alignItems:'center',marginBottom:4}}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" style={{marginRight:6}}>
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" stroke="#2563EB" strokeWidth="2"/>
              <circle cx="12" cy="12" r="3" stroke="#2563EB" strokeWidth="2"/>
            </svg>
            <span style={{fontSize:15,fontWeight:700,color:'#0f172a'}}>{language === 'en' ? 'Report preview' : 'Aperçu du rapport'}</span>
          </div>
          <p style={{fontSize:13,color:'#64748b',marginBottom:16}}>{language === 'en' ? 'Here is a preview of the content to be exported.' : 'Voici un aperçu du contenu qui sera exporté.'}</p>

          {/* Mockup PDF */}
          <div style={{border:'1.5px solid #e2e8f0',borderRadius:10,padding: isMobile ? '14px 12px' : '18px 20px',background:'#fafbff',marginBottom:12,overflowX:'auto'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12,flexWrap:'wrap',gap:6}}>
              <img src="/logo.png" alt="PrediNajah" style={{height:24,objectFit:'contain'}}/>
              <span style={{fontSize:11,color:'#94a3b8'}}>{language === 'en' ? 'Generated on:' : 'Généré le :'} {todayStr}</span>
            </div>

            <h3 style={{fontSize: isMobile ? 14 : 16,fontWeight:700,color:'#0f172a',margin:'0 0 10px'}}>
              {language === 'en' ? 'Prediction history' : 'Historique des prédictions'}
            </h3>

            <div style={{display:'flex',alignItems:'center',marginBottom:10}}>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" style={{marginRight:5}}>
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" stroke="#64748b" strokeWidth="2"/>
                <circle cx="9" cy="7" r="4" stroke="#64748b" strokeWidth="2"/>
              </svg>
              <span style={{color:'#475569',fontSize:13}}>
                {language === 'en' ? 'Total predictions:' : 'Nombre total de prédictions :'}&nbsp;
                <span style={{color:'#2563EB',fontWeight:700}}>{loading ? '…' : rows.length}</span>
              </span>
            </div>

            {loading ? (
              <p style={{textAlign:'center',color:'#94a3b8',fontSize:13,padding:'16px 0'}}>{language === 'en' ? 'Loading…' : 'Chargement…'}</p>
            ) : (
              <div style={{overflowX:'auto'}}>
                <table style={{width:'100%',borderCollapse:'collapse',fontSize: isMobile ? 11 : 12,minWidth: isMobile ? 320 : undefined}}>
                  <thead>
                    <tr>
                      {(language === 'en' ? ['Date','Exam','Average','Mention','Status'] : ['Date','Examen','Moyenne','Mention','Statut']).map(h => (
                        <th key={h} style={{background:'#f1f5f9',color:'#334155',fontWeight:600,padding: isMobile ? '6px 6px' : '7px 8px',textAlign:'left',borderBottom:'1px solid #e2e8f0',whiteSpace:'nowrap'}}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.slice(0, 3).map((r, i) => (
                      <tr key={i} style={{background: i % 2 === 0 ? 'white' : '#fafbff'}}>
                        <td style={{padding: isMobile ? '5px 6px' : '6px 8px',color:'#334155',borderBottom:'1px solid #f1f5f9',whiteSpace:'nowrap'}}>{r.date}</td>
                        <td style={{padding: isMobile ? '5px 6px' : '6px 8px',color:'#334155',borderBottom:'1px solid #f1f5f9'}}>{r.examen}</td>
                        <td style={{padding: isMobile ? '5px 6px' : '6px 8px',color:'#2563EB',fontWeight:600,borderBottom:'1px solid #f1f5f9'}}>{r.moyenne}/20</td>
                        <td style={{padding: isMobile ? '5px 6px' : '6px 8px',color:mentionColor(r.mention),fontWeight:600,borderBottom:'1px solid #f1f5f9',whiteSpace:'nowrap'}}>{r.mention}</td>
                        <td style={{padding: isMobile ? '5px 6px' : '6px 8px',borderBottom:'1px solid #f1f5f9'}}><span style={statutBadge(r.statut)}>{r.statut}</span></td>
                      </tr>
                    ))}
                    {rows.length === 0 && (
                      <tr><td colSpan={5} style={{textAlign:'center',color:'#9ca3af',padding:'16px',fontSize:13}}>{language === 'en' ? 'No saved predictions' : 'Aucune prédiction enregistrée'}</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            <div style={{display:'flex',justifyContent:'space-between',marginTop:12,paddingTop:10,borderTop:'1px solid #e2e8f0',flexWrap:'wrap',gap:4}}>
              <span style={{color:'#94a3b8',fontSize:11}}>📄 {language === 'en' ? 'Report generated by' : 'Rapport généré par'} <span style={{color:'#2563EB',fontWeight:600}}>PrediNajah</span></span>
              <span style={{color:'#94a3b8',fontSize:11}}>{language === 'en' ? 'Page 1 / 1' : 'Page 1 / 1'}</span>
            </div>
          </div>

          {/* Note aperçu */}
          <div style={{background:'#EFF6FF',border:'1px solid #BFDBFE',borderRadius:8,padding:'10px 14px',fontSize:12,color:'#475569',display:'flex',alignItems:'flex-start',lineHeight:1.6}}>
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" style={{marginRight:6,flexShrink:0,marginTop:1}}>
              <circle cx="12" cy="12" r="10" stroke="#2563EB" strokeWidth="2"/>
              <path d="M12 16v-4M12 8h.01" stroke="#2563EB" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span>
              {language === 'en' ? (
                <>
                  The preview shows the first 3 predictions.<br />
                  The PDF report will contain all predictions ({loading ? '…' : rows.length} total).
                </>
              ) : (
                <>
                  L'aperçu affiche les 3 premières prédictions.<br />
                  Le rapport PDF contiendra toutes les prédictions ({loading ? '…' : rows.length} au total).
                </>
              )}
            </span>
          </div>
        </div>
      </div>

      {/* ── Bannière sécurité ── */}
      <div style={{
        background:'white', borderRadius:14,
        padding: isMobile ? '16px 16px' : '18px 24px',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        boxShadow:'0 2px 10px 0 rgba(30,60,120,.06)',
      }}>
        <div style={{display:'flex',alignItems:'center',gap:14}}>
          <div style={{width:42,height:42,borderRadius:'50%',background:'#EEF2FF',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path d="M12 2L3 7v5c0 5.25 3.75 10.15 9 11.25C17.25 22.15 21 17.25 21 12V7l-9-5z" stroke="#2563EB" strokeWidth="2"/>
              <path d="M9 12l2 2 4-4" stroke="#2563EB" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          <div>
            <p style={{fontSize:14,fontWeight:700,color:'#2563EB',margin:'0 0 3px'}}>{language === 'en' ? 'Your data is secure' : 'Vos données sont sécurisées'}</p>
            <p style={{fontSize:12,color:'#475569',margin:0}}>{language === 'en' ? 'No data is shared. The report is generated only for you.' : 'Aucune donnée n\'est partagée. Le rapport est généré uniquement pour vous.'}</p>
          </div>
        </div>
        {/* Hide decorative SVG on mobile to save space */}
        {!isMobile && (
          <svg width="80" height="70" fill="none" viewBox="0 0 80 70" style={{opacity:0.85,flexShrink:0}}>
            <rect x="5" y="10" width="50" height="55" rx="4" fill="#EEF2FF" stroke="#CBD5E1" strokeWidth="1.5"/>
            <rect x="12" y="20" width="35" height="4" rx="2" fill="#BFDBFE"/>
            <rect x="12" y="30" width="28" height="4" rx="2" fill="#BFDBFE"/>
            <rect x="12" y="40" width="22" height="4" rx="2" fill="#BFDBFE"/>
            <circle cx="62" cy="52" r="16" fill="#2563EB"/>
            <path d="M54 52l5 5 9-10" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </div>
    </div>
  )
}

export default EleveExporterRapport