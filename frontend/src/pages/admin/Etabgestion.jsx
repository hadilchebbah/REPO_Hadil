import { useState, useEffect, useCallback } from 'react'
import { Trash2, Building2, MapPin, Phone, RotateCcw, ChevronUp, ChevronDown } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { getEtablissements, supprimerEtablissement } from '../../services/Admin.service'

const PER_PAGE = 6

export default function EtabGestion() {
  const { language } = useLanguage()
  const tr = (en, fr) => (language === 'en' ? en : fr)
  // ─── État données ──────────────────────────────────────────────────────────
  const [etabs, setEtabs]     = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  // ─── Filtres (côté client, sur les données déjà chargées) ─────────────────
  const [filtreNom,  setFiltreNom]  = useState('')
  const [filtreAdr,  setFiltreAdr]  = useState('')
  const [filtreWil,  setFiltreWil]  = useState('')
  const [filtreTel,  setFiltreTel]  = useState('')
  const [filtreType, setFiltreType] = useState('Tous')
  const [page, setPage]             = useState(1)
  const [confirmSuppr, setConfirmSuppr] = useState(null)
  const [showFiltres, setShowFiltres]   = useState(true)
  const [suppLoading, setSuppLoading]   = useState(false)

  // ─── Chargement initial ────────────────────────────────────────────────────
  const chargerEtablissements = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await getEtablissements()
      setEtabs(data || [])
    } catch (err) {
      setError(err.message || tr('Error loading institutions.', 'Erreur lors du chargement des établissements.'))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { chargerEtablissements() }, [chargerEtablissements])

  // ─── Filtres côté client ───────────────────────────────────────────────────
  const filtres = etabs.filter(e => {
    const nom     = e.nom     || e.full_name || ''
    const adresse = e.adresse || ''
    const wilaya  = e.wilaya  || ''
    const tel     = e.telephone || e.tel || ''

    if (filtreNom  && !nom.toLowerCase().includes(filtreNom.toLowerCase()))       return false
    if (filtreAdr  && !adresse.toLowerCase().includes(filtreAdr.toLowerCase()))   return false
    if (filtreWil  && !wilaya.toLowerCase().includes(filtreWil.toLowerCase()))    return false
    if (filtreTel  && !tel.includes(filtreTel))                                   return false
    const rawType = (e.type || '').toUpperCase(); const normType = (rawType === 'LYCEE' || rawType === 'LYCÉE') ? 'Lycée' : rawType === 'CEM' ? 'CEM' : e.type || ''; if (filtreType !== 'Tous' && normType !== filtreType) return false
    return true
  })

  const totalPages = Math.max(1, Math.ceil(filtres.length / PER_PAGE))
  const affichees  = filtres.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  // ─── Suppression ──────────────────────────────────────────────────────────
  // L'API attend utilisateur_id (voir Admin.service.js : supprimerEtablissement(utilisateur_id))
  const supprimer = async (utilisateur_id) => {
    setSuppLoading(true)
    try {
      await supprimerEtablissement(utilisateur_id)
      setEtabs(prev => prev.filter(e => e.utilisateur_id !== utilisateur_id))
      setConfirmSuppr(null)
    } catch (err) {
      alert(err.message || tr('Error deleting the institution.', 'Erreur lors de la suppression.'))
    } finally {
      setSuppLoading(false)
    }
  }

  const reset = () => {
    setFiltreNom('')
    setFiltreAdr('')
    setFiltreWil('')
    setFiltreTel('')
    setFiltreType('Tous')
    setPage(1)
  }

  // ─── Styles partagés ──────────────────────────────────────────────────────
  const inputStyle = {
    width: '100%', padding: '8px 12px', fontSize: '0.81rem', color: '#1a1a2e',
    background: '#fff', border: '1px solid #e5e9f5', borderRadius: 8,
    fontFamily: 'Poppins,sans-serif', outline: 'none',
  }

  const labelStyle = {
    fontSize: '0.72rem', color: '#6b7280', fontWeight: 600,
    marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6,
  }

  // ─── Helpers d'affichage ──────────────────────────────────────────────────
  const getNom     = e => e.nom     || e.full_name  || '—'
  const getAdresse = e => e.adresse || '—'
  const getWilaya  = e => e.wilaya  || '—'
  const getTel     = e => e.telephone || e.tel || '—'
  const getType    = e => {
    const t = (e.type || '').toUpperCase()
    if (t === 'LYCEE' || t === 'LYCÉE') return 'Lycée'
    if (t === 'CEM')                    return 'CEM'
    return e.type || '—'
  }

  return (
    <div className="etab-page" style={{ padding: '32px 36px', fontFamily: 'Poppins, sans-serif' }}>

      {/* ── Modal suppression ─────────────────────────────────────────────── */}
      {confirmSuppr && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 }}>
          <div style={{ background: '#fff', borderRadius: 16, padding: '32px 36px', maxWidth: 400, width: '90%', textAlign: 'center', boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}>
            <div style={{ width: 52, height: 52, borderRadius: 12, background: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Trash2 size={22} color="#ef4444" />
            </div>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1a1a2e', marginBottom: 8 }}>{tr('Delete this institution?', 'Supprimer cet établissement ?')}</h3>
            <p style={{ fontSize: '0.83rem', color: '#6b7280', marginBottom: 24 }}>{tr("This action is irreversible.", "Cette action est irréversible.")}</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
              <button
                onClick={() => setConfirmSuppr(null)}
                disabled={suppLoading}
                style={{ padding: '10px 24px', borderRadius: 8, border: '1.5px solid #e5e9f5', background: '#fff', cursor: 'pointer', fontFamily: 'Poppins,sans-serif', fontSize: '0.85rem', fontWeight: 600, color: '#1a1a2e' }}
              >
                {tr('Cancel','Annuler')}
              </button>
              <button
                onClick={() => supprimer(confirmSuppr)}
                disabled={suppLoading}
                style={{ padding: '10px 24px', borderRadius: 8, border: 'none', background: '#ef4444', color: '#fff', cursor: suppLoading ? 'not-allowed' : 'pointer', fontFamily: 'Poppins,sans-serif', fontSize: '0.85rem', fontWeight: 600, opacity: suppLoading ? 0.7 : 1 }}
              >
                {suppLoading ? tr('Deleting...', 'Suppression...') : tr('Delete','Supprimer')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Titre ─────────────────────────────────────────────────────────── */}
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1a1a2e', marginBottom: 4 }}>{tr('Manage institutions','Gestion des établissements')}</h1>
        <p style={{ fontSize: '0.88rem', color: '#6b7280' }}>{tr('Search and manage registered institutions','Recherchez et gérez les établissements enregistrés')}</p>
      </div>

      {/* ── FILTRES ───────────────────────────────────────────────────────── */}
      <div style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e9f5', padding: '18px 24px', marginBottom: 20, boxShadow: '0 1px 6px rgba(27,42,107,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: showFiltres ? 18 : 0 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', color: '#1a1a2e' }}>{tr('Search filters','Filtres de recherche')}</div>
            <div style={{ fontSize: '0.73rem', color: '#6b7280', marginTop: 2 }}>{tr('Refine your search','Affinez votre recherche')}</div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={reset} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', border: '1.5px solid #e5e9f5', borderRadius: 8, background: '#fff', cursor: 'pointer', fontFamily: 'Poppins,sans-serif', fontSize: '0.8rem', fontWeight: 600, color: '#1E40AF' }}>
              <RotateCcw size={13} /> {tr('Reset','Réinitialiser')}
            </button>
            <button onClick={() => setShowFiltres(!showFiltres)} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '7px 14px', border: '1.5px solid #e5e9f5', borderRadius: 8, background: '#fff', cursor: 'pointer', fontFamily: 'Poppins,sans-serif', fontSize: '0.8rem', fontWeight: 600, color: '#6b7280' }}>
              {showFiltres ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              {showFiltres ? tr('Hide','Masquer') : tr('Show','Afficher')}
            </button>
          </div>
        </div>

        {showFiltres && (
          <div className="etab-filters-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr auto', gap: 14, alignItems: 'end' }}>
            <div>
              <label style={labelStyle}><Building2 size={12} color="#6b7280" /> {tr('Institution name','Nom de l\'établissement')}</label>
              <input type="text" placeholder={tr('Search by name...','Rechercher par nom...')} value={filtreNom}
                onChange={e => { setFiltreNom(e.target.value); setPage(1) }} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}><MapPin size={12} color="#6b7280" /> {tr('Address','Adresse')}</label>
              <input type="text" placeholder={tr('Search by address...','Rechercher par adresse...')} value={filtreAdr}
                onChange={e => { setFiltreAdr(e.target.value); setPage(1) }} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}><MapPin size={12} color="#6b7280" /> {tr('Wilaya','Wilaya')}</label>
              <input type="text" placeholder={tr('Ex: Algiers','Ex: Alger')} value={filtreWil}
                onChange={e => { setFiltreWil(e.target.value); setPage(1) }} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}><Phone size={12} color="#6b7280" /> {tr('Phone','Téléphone')}</label>
              <input type="text" placeholder={tr('Search by phone...','Rechercher par téléphone...')} value={filtreTel}
                onChange={e => { setFiltreTel(e.target.value); setPage(1) }} style={inputStyle} />
            </div>
            <div>
              <label style={{ ...labelStyle, marginBottom: 6 }}>{tr('Type','Type')}</label>
              <div style={{ display: 'flex', gap: 6 }}>
                {['Tous', 'Lycée', 'CEM'].map(t => (
                  <button key={t} onClick={() => { setFiltreType(t); setPage(1) }}
                    style={{
                      padding: '8px 13px', borderRadius: 8,
                      border: filtreType === t ? 'none' : '1.5px solid #e5e9f5',
                      cursor: 'pointer', fontFamily: 'Poppins,sans-serif', fontSize: '0.78rem', fontWeight: 600,
                      background: filtreType === t ? '#1E40AF' : '#fff',
                      color: filtreType === t ? '#fff' : '#6b7280',
                      transition: 'all 0.15s',
                    }}>
                    {t === 'Tous' ? tr('All','Tous') : t === 'Lycée' ? tr('High School','Lycée') : t}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── TABLEAU ───────────────────────────────────────────────────────── */}
      <div className="etab-table-container" style={{ background: '#fff', borderRadius: 14, border: '1px solid #e5e9f5', overflow: 'hidden', boxShadow: '0 1px 6px rgba(27,42,107,0.05)' }}>

        {/* Header */}
        <div className="etab-table-head" style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.8fr 1fr 1.2fr 0.8fr 0.4fr', padding: '12px 20px', gap: 10, borderBottom: '1px solid #e5e9f5', background: '#f8faff' }}>
          {[tr('NAME','NOM'), tr('ADDRESS','ADRESSE'), tr('WILAYA','WILAYA'), tr('PHONE','TÉLÉPHONE'), tr('TYPE','TYPE'), ''].map((h, idx) => (
            <span key={idx} style={{ fontSize: '0.71rem', fontWeight: 700, color: '#9ca3af', letterSpacing: '0.07em' }}>{h}</span>
          ))}
        </div>

        {/* États : chargement / erreur / vide / données */}
        {loading ? (
          <div style={{ padding: 40, textAlign: 'center', color: '#6b7280', fontSize: '0.85rem' }}>
            {tr('Loading institutions...','Chargement des établissements...')}
          </div>
        ) : error ? (
          <div style={{ padding: 40, textAlign: 'center' }}>
            <p style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: 12 }}>{error}</p>
            <button onClick={chargerEtablissements}
              style={{ padding: '8px 20px', borderRadius: 8, border: 'none', background: '#1E40AF', color: '#fff', cursor: 'pointer', fontFamily: 'Poppins,sans-serif', fontSize: '0.82rem', fontWeight: 600 }}>
              {tr('Retry','Réessayer')}
            </button>
          </div>
        ) : affichees.length === 0 ? (
          <div style={{ padding: 40, textAlign: 'center', color: '#6b7280', fontSize: '0.85rem' }}>
            {tr('No institutions found.','Aucun établissement trouvé.')}
          </div>
        ) : affichees.map(e => {
          const type = getType(e)
          return (
            <div key={e.utilisateur_id || e.id_etab}
              className="etab-table-row"
              style={{ display: 'grid', gridTemplateColumns: '1.8fr 1.8fr 1fr 1.2fr 0.8fr 0.4fr', padding: '14px 20px', gap: 10, borderBottom: '1px solid #f4f6fb', alignItems: 'center' }}
              onMouseEnter={el => el.currentTarget.style.background = '#fafbff'}
              onMouseLeave={el => el.currentTarget.style.background = ''}
            >
              {/* Nom */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: type === 'Lycée' ? '#1E40AF' : '#0f766e', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Building2 size={15} color="white" />
                </div>
                <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1a1a2e' }}>{getNom(e)}</span>
              </div>

              {/* Adresse */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <MapPin size={13} color="#6b7280" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.81rem', color: '#6b7280' }}>{getAdresse(e)}</span>
              </div>

              {/* Wilaya */}
              <span style={{ display: 'inline-block', padding: '4px 10px', borderRadius: 6, background: '#f0f4ff', color: '#1E40AF', fontSize: '0.78rem', fontWeight: 600, width: 'fit-content' }}>{getWilaya(e)}</span>

              {/* Téléphone */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <Phone size={13} color="#6b7280" style={{ flexShrink: 0 }} />
                <span style={{ fontSize: '0.81rem', color: '#6b7280' }}>{getTel(e)}</span>
              </div>

              {/* Type */}
              <span style={{
                display: 'inline-block', padding: '4px 10px', borderRadius: 6, fontSize: '0.78rem', fontWeight: 600, width: 'fit-content',
                background: type === 'Lycée' ? '#eff6ff' : '#f0fdf9',
                color: type === 'Lycée' ? '#1E40AF' : '#0f766e',
              }}>
                {type}
              </span>

              {/* Suppression — on passe utilisateur_id car c'est ce qu'attend l'API */}
              <button
                onClick={() => setConfirmSuppr(e.utilisateur_id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 6, borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.15s' }}
                onMouseEnter={ev => ev.currentTarget.style.background = '#fef2f2'}
                onMouseLeave={ev => ev.currentTarget.style.background = 'none'}
              >
                <Trash2 size={15} color="#ef4444" />
              </button>
            </div>
          )
        })}

        {/* ── Pagination ──────────────────────────────────────────────────── */}
        {!loading && !error && filtres.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 20px', borderTop: '1px solid #f0f4ff' }}>
            <span style={{ fontSize: '0.78rem', color: '#6b7280' }}>
              Affichage de <strong>{Math.min((page - 1) * PER_PAGE + 1, filtres.length)}</strong> à <strong>{Math.min(page * PER_PAGE, filtres.length)}</strong> sur <strong>{filtres.length}</strong> établissements
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                style={{ background: 'transparent', border: 'none', cursor: page === 1 ? 'not-allowed' : 'pointer', fontFamily: 'Poppins,sans-serif', fontSize: '0.8rem', fontWeight: 600, padding: '4px 8px', color: page === 1 ? '#d1d5db' : '#1a1a2e' }}>{tr('← Previous','← Précédent')}</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                <button key={n} onClick={() => setPage(n)}
                  style={{ background: page === n ? '#1E40AF' : 'transparent', color: page === n ? '#fff' : '#1a1a2e', border: 'none', cursor: 'pointer', fontFamily: 'Poppins,sans-serif', fontSize: '0.8rem', fontWeight: 600, borderRadius: 8, width: 32, height: 32, padding: 0 }}>
                  {n}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                style={{ background: 'transparent', border: 'none', cursor: page === totalPages ? 'not-allowed' : 'pointer', fontFamily: 'Poppins,sans-serif', fontSize: '0.8rem', fontWeight: 600, padding: '4px 8px', color: page === totalPages ? '#d1d5db' : '#1a1a2e' }}>{tr('Next →','Suivant →')}</button>
            </div>
          </div>
        )}
      </div>

      {/* ── VUE MOBILE : Cartes (cachées sur desktop) ─────────────────────────── */}
      <div className="etab-cards">
        {loading ? (
          <div style={{ padding: '24px 0', textAlign: 'center', color: '#6b7280', fontSize: '0.85rem' }}>{tr('Loading...','Chargement...')}</div>
        ) : error ? (
          <div style={{ padding: '24px 0', textAlign: 'center', color: '#ef4444', fontSize: '0.85rem' }}>{error}</div>
        ) : affichees.length === 0 ? (
          <div style={{ padding: '24px 0', textAlign: 'center', color: '#6b7280', fontSize: '0.85rem' }}>{tr('No institutions found.', 'Aucun établissement trouvé.')}</div>
        ) : (
          <>
            {affichees.map(e => {
              const type = getType(e)
              return (
                <div key={e.utilisateur_id || e.id_etab} className="etab-card">
                  <div className="etab-card-header">
                    <div style={{ width: 36, height: 36, borderRadius: 8, background: type === 'Lycée' ? '#1E40AF' : '#0f766e', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Building2 size={16} color="white" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#1a1a2e' }}>{getNom(e)}</div>
                      <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: 6, fontSize: '0.72rem', fontWeight: 600, background: type === 'Lycée' ? '#eff6ff' : '#f0fdf9', color: type === 'Lycée' ? '#1E40AF' : '#0f766e', marginTop: 3 }}>{type}</span>
                    </div>
                    <button onClick={() => setConfirmSuppr(e.utilisateur_id)}
                        style={{ background: '#fff1f2', border: '1px solid #fecaca', borderRadius: 8, padding: '6px 10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.78rem', fontWeight: 600, color: '#ef4444', fontFamily: 'Poppins,sans-serif' }}>
                        <Trash2 size={13} /> {tr('Del.','Suppr.')}
                      </button>
                  </div>
                  <div className="etab-card-row">
                    <span className="etab-card-lbl"><MapPin size={11} style={{ marginRight: 3 }} />{tr('Address','Adresse')}</span>
                    <span className="etab-card-val">{getAdresse(e)}</span>
                  </div>
                  <div className="etab-card-row">
                    <span className="etab-card-lbl"><MapPin size={11} style={{ marginRight: 3 }} />{tr('Wilaya','Wilaya')}</span>
                    <span style={{ display: 'inline-block', padding: '2px 8px', borderRadius: 6, background: '#f0f4ff', color: '#1E40AF', fontSize: '0.75rem', fontWeight: 600 }}>{getWilaya(e)}</span>
                  </div>
                  <div className="etab-card-row" style={{ borderBottom: 'none' }}>
                    <span className="etab-card-lbl"><Phone size={11} style={{ marginRight: 3 }} />{tr('Phone','Téléphone')}</span>
                    <span className="etab-card-val">{getTel(e)}</span>
                  </div>
                </div>
              )
            })}
            {filtres.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '8px 0 4px', flexWrap: 'wrap' }}>
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                  style={{ background: 'transparent', border: 'none', cursor: page === 1 ? 'not-allowed' : 'pointer', fontFamily: 'Poppins,sans-serif', fontSize: '0.8rem', fontWeight: 600, padding: '4px 8px', color: page === 1 ? '#c0c0c0' : '#1a1a2e' }}>{tr('← Prev.','← Préc.')}</button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
                  <button key={n} onClick={() => setPage(n)}
                    style={{ background: page === n ? '#1E40AF' : 'transparent', color: page === n ? '#fff' : '#1a1a2e', border: 'none', cursor: 'pointer', fontFamily: 'Poppins,sans-serif', fontSize: '0.8rem', fontWeight: 600, borderRadius: 8, width: 32, height: 32, padding: 0 }}>
                    {n}
                  </button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                  style={{ background: 'transparent', border: 'none', cursor: page === totalPages ? 'not-allowed' : 'pointer', fontFamily: 'Poppins,sans-serif', fontSize: '0.8rem', fontWeight: 600, padding: '4px 8px', color: page === totalPages ? '#c0c0c0' : '#1a1a2e' }}>{tr('Next','Suiv. →')}</button>
              </div>
            )}
          </>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .etab-page { padding: 24px 20px !important; }
          .etab-filters-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          .etab-page { padding: 16px 12px !important; }
          .etab-filters-grid { grid-template-columns: 1fr !important; }
          .etab-table-container { display: none !important; }
          .etab-cards { display: block !important; }
        }
        .etab-cards { display: none; }
        .etab-card {
          background: #fff;
          border-radius: 12px;
          border: 1px solid #e5e9f5;
          padding: 14px 16px;
          margin-bottom: 12px;
          box-shadow: 0 1px 4px rgba(27,42,107,0.06);
        }
        .etab-card-header {
          display: flex; align-items: center; gap: 10;
          margin-bottom: 10px;
        }
        .etab-card-row {
          display: flex; justify-content: space-between; align-items: center;
          gap: 8px; padding: 7px 0; border-bottom: 1px solid #f3f4f6;
          font-family: Poppins, sans-serif;
        }
        .etab-card-lbl {
          display: flex; align-items: center;
          font-size: 11px; font-weight: 600; color: #9ca3af;
          min-width: 70px; flex-shrink: 0;
        }
        .etab-card-val { font-size: 0.82rem; color: #6b7280; text-align: right; }
      `}</style>
    </div>
  )
}