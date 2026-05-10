import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import StatCard from '../../components/admin/StatCard'
import RecentUsersTable from '../../components/admin/RecentUsersTable'
import { getStatsGlobales, getUtilisateursRecents } from '../../services/admin.service'

const STATS_DEFAUT_FR = [
  { label: 'Élèves inscrits',        value: 1284 },
  { label: 'Établissements',         value: 42   },
  { label: 'Prédictions admis',      value: 480  },
  { label: 'Prédictions ajournés',   value: 760  },
]

const STATS_DEFAUT_EN = [
  { label: 'Students enrolled',      value: 1284 },
  { label: 'Institutions',           value: 42   },
  { label: 'Passed predictions',     value: 480  },
  { label: 'Failed predictions',     value: 760  },
]

const USERS_DEFAUT = [
  { nom: 'Ahmed Benali',  email: 'ahmed.benali@example.com',  role: 'Etudiant'      },
  { nom: 'Fatima Zahra',  email: 'fatima.zahra@example.com',  role: 'Etudiant'      },
  { nom: 'Youssef Alami', email: 'youssef.alami@example.com', role: 'Etablissement' },
  { nom: 'Salma Idrissi', email: 'salma.idrissi@example.com', role: 'Etudiant'      },
  { nom: 'Karim Tazi',    email: 'karim.tazi@example.com',    role: 'Admin'         },
]

export default function DashboardPage() {
  const { language } = useLanguage()
  const STATS_DEFAUT = language === 'en' ? STATS_DEFAUT_EN : STATS_DEFAUT_FR
  
  const [stats,         setStats]         = useState(STATS_DEFAUT)
  const [users,         setUsers]         = useState(USERS_DEFAUT)
  const [loadingStats,  setLoadingStats]  = useState(true)
  const [loadingUsers,  setLoadingUsers]  = useState(true)
  const [erreur,        setErreur]        = useState(null)
  const [derniereMaj,   setDerniereMaj]   = useState(new Date())

  const chargerStats = async () => {
    setLoadingStats(true)
    try {
      const data = await getStatsGlobales()
      const statsBase = language === 'en' 
        ? [
            { label: 'Students enrolled',      value: data.total_eleves        ?? 0 },
            { label: 'Institutions',           value: data.total_etablissements ?? 0 },
            { label: 'Passed predictions',     value: data.admis               ?? 0 },
            { label: 'Failed predictions',     value: data.ajournes            ?? 0 },
          ]
        : [
            { label: 'Élèves inscrits',      value: data.total_eleves        ?? 0 },
            { label: 'Établissements',       value: data.total_etablissements ?? 0 },
            { label: 'Prédictions admis',    value: data.admis               ?? 0 },
            { label: 'Prédictions ajournés', value: data.ajournes            ?? 0 },
          ]
      setStats(statsBase)
      setErreur(null)
    } catch (err) {
      console.warn(language === 'en' ? 'Stats not available:' : 'Stats non disponibles :', err.message)
      setErreur(language === 'en' 
        ? '⚠️ API not available — demonstration data displayed.' 
        : '⚠️ API non disponible — données de démonstration affichées.')
      setStats(STATS_DEFAUT)
    } finally {
      setLoadingStats(false)
    }
  }

  const chargerUsers = async () => {
    setLoadingUsers(true)
    try {
      const data = await getUtilisateursRecents()
      setUsers(data)
    } catch (err) {
      console.warn(language === 'en' ? 'Recent users not available:' : 'Utilisateurs récents non disponibles :', err.message)
      setUsers(USERS_DEFAUT)
    } finally {
      setLoadingUsers(false)
    }
  }

  const actualiser = () => {
    setErreur(null)
    setDerniereMaj(new Date())
    chargerStats()
    chargerUsers()
  }

  useEffect(() => {
    chargerStats()
    chargerUsers()
  }, [])

  return (
    <div className="dashboard-page">

      {/* En-tête */}
      <div className="dashboard-header">
        <div>
          <h1 className="dashboard-title">
            {language === 'en' ? 'Dashboard' : 'Tableau de bord'}
          </h1>
          <p className="dashboard-subtitle">
            {language === 'en' ? 'Welcome, here\'s a global overview of the platform' : 'Bienvenue, voici un aperçu global de la plateforme'}
          </p>
        </div>
        <button
          onClick={actualiser}
          disabled={loadingStats}
          className="dashboard-refresh-btn"
          style={{
            opacity: loadingStats ? 0.6 : 1,
            cursor: loadingStats ? 'not-allowed' : 'pointer',
          }}
        >
          <RefreshCw size={14} style={{ animation: loadingStats ? 'spin 1s linear infinite' : 'none' }} />
          {language === 'en' ? 'Refresh' : 'Actualiser'}
        </button>
      </div>

      {/* Bandeau erreur */}
      {erreur && (
        <div className="dashboard-erreur">
          {erreur}
        </div>
      )}

      {/* Cartes statistiques */}
      <div className="dashboard-stats-grid">
        {loadingStats
          ? Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
          : stats.map((s, i) => <StatCard key={i} label={s.label} value={s.value} />)
        }
      </div>

      {/* Tableau utilisateurs récents */}
      <RecentUsersTable users={users} loading={loadingUsers} />

      {/* Dernière mise à jour */}
      <p className="dashboard-last-update">
        {language === 'en' ? 'Last update: ' : 'Dernière mise à jour : '}{derniereMaj.toLocaleTimeString(language === 'en' ? 'en-US' : 'fr-FR')}
      </p>

      <style>{`
        /* ── Base ── */
        .dashboard-page {
          padding: 28px;
          background: #E0ECFD;
          min-height: 100%;
          box-sizing: border-box;
        }

        /* ── En-tête ── */
        .dashboard-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          margin-bottom: 24px;
          gap: 12px;
          flex-wrap: wrap;
        }
        .dashboard-title {
          font-size: 26px;
          font-weight: 800;
          color: #111827 !important;
          margin: 0 0 4px;
        }
        .dashboard-subtitle {
          font-size: 14px;
          color: #6b7280;
          margin: 0;
        }

        /* ── Bouton Actualiser ── */
        .dashboard-refresh-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border-radius: 8px;
          border: 1.5px solid #dbeafe;
          background: #fff;
          color: #1E40AF;
          font-size: 13px;
          font-weight: 600;
          font-family: Poppins, sans-serif;
          white-space: nowrap;
          flex-shrink: 0;
        }

        /* ── Bandeau erreur ── */
        .dashboard-erreur {
          background: #fffbeb;
          border: 1px solid #fcd34d;
          border-radius: 10px;
          padding: 10px 16px;
          margin-bottom: 20px;
          font-size: 13px;
          color: #92400e;
        }

        /* ── Grille stats ── */
        .dashboard-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }

        /* ── Dernière MAJ ── */
        .dashboard-last-update {
          font-size: 11px;
          color: #9ca3af;
          margin-top: 12px;
          text-align: right;
        }

        /* ── Animations ── */
        @keyframes spin  { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }

        /* ══════════════════════════════
           Tablette  (≤ 1024px)
        ══════════════════════════════ */
        @media (max-width: 1024px) {
          .dashboard-stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        /* ══════════════════════════════
           Mobile  (≤ 640px)
        ══════════════════════════════ */
        @media (max-width: 640px) {
          .dashboard-page {
            padding: 16px;
          }
          .dashboard-title {
            font-size: 20px;
          }
          .dashboard-subtitle {
            font-size: 12px;
          }
          .dashboard-stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 10px;
          }
          .dashboard-header {
            flex-direction: row;
            align-items: center;
          }
          .dashboard-refresh-btn {
            padding: 7px 12px;
            font-size: 12px;
          }
        }

        /* ══════════════════════════════
           Très petit mobile  (≤ 380px)
        ══════════════════════════════ */
        @media (max-width: 380px) {
          .dashboard-stats-grid {
            grid-template-columns: 1fr 1fr;
            gap: 8px;
          }
        }
      `}</style>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div style={{
      background: '#fff',
      borderRadius: 14,
      padding: '22px 26px',
      border: '1px solid #dbeafe',
      animation: 'pulse 1.5s ease-in-out infinite',
    }}>
      <div style={{ width: '60%', height: 32, borderRadius: 6, background: '#e5e7eb', marginBottom: 8 }} />
      <div style={{ width: '80%', height: 14, borderRadius: 4, background: '#f3f4f6', marginBottom: 10 }} />
      <div style={{ width: '40%', height: 13, borderRadius: 4, background: '#f3f4f6' }} />
    </div>
  )
}