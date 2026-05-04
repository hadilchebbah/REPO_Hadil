import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import StatCard from '../../components/admin/StatCard'
import RecentUsersTable from '../../components/admin/RecentUsersTable'
import { getStatsGlobales, getUtilisateursRecents } from '../../services/admin.service'

const STATS_DEFAUT = [
  { label: 'Élèves inscrits',        value: 1284, trend: '48' },
  { label: 'Établissements',         value: 42,   trend: '3'  },
  { label: 'Prédictions admis',      value: 480,  trend: '32' },
  { label: 'Prédictions ajournés',   value: 760,  trend: '88' },
]

const USERS_DEFAUT = [
  { nom: 'Ahmed Benali',  email: 'ahmed.benali@example.com',  role: 'Etudiant'      },
  { nom: 'Fatima Zahra',  email: 'fatima.zahra@example.com',  role: 'Etudiant'      },
  { nom: 'Youssef Alami', email: 'youssef.alami@example.com', role: 'Etablissement' },
  { nom: 'Salma Idrissi', email: 'salma.idrissi@example.com', role: 'Etudiant'      },
  { nom: 'Karim Tazi',    email: 'karim.tazi@example.com',    role: 'Admin'         },
]

export default function DashboardPage() {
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
      setStats([
        { label: 'Élèves inscrits',      value: data.total_eleves        ?? 0, trend: String(data.delta_eleves   ?? 0) },
        { label: 'Établissements',       value: data.total_etablissements ?? 0, trend: String(data.delta_etab     ?? 0) },
        { label: 'Prédictions admis',    value: data.admis               ?? 0, trend: String(data.delta_admis    ?? 0) },
        { label: 'Prédictions ajournés', value: data.ajournes            ?? 0, trend: String(data.delta_ajournes ?? 0) },
      ])
      setErreur(null)
    } catch (err) {
      console.warn('Stats non disponibles :', err.message)
      setErreur('⚠️ API non disponible — données de démonstration affichées.')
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
      console.warn('Utilisateurs récents non disponibles :', err.message)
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
    <div style={{ padding: 28, background: '#E0ECFD', minHeight: '100%' }}>

      {/* En-tête */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#111827', margin: '0 0 4px' }}>
            Tableau de bord
          </h1>
          <p style={{ fontSize: 14, color: '#6b7280', margin: 0 }}>
            Bienvenue, voici un aperçu global de la plateforme
          </p>
        </div>
        <button
          onClick={actualiser}
          disabled={loadingStats}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '8px 16px', borderRadius: 8,
            border: '1.5px solid #dbeafe', background: '#fff',
            color: '#1E40AF', fontSize: 13, fontWeight: 600,
            cursor: loadingStats ? 'not-allowed' : 'pointer',
            opacity: loadingStats ? 0.6 : 1,
            fontFamily: 'Poppins, sans-serif',
          }}
        >
          <RefreshCw size={14} style={{ animation: loadingStats ? 'spin 1s linear infinite' : 'none' }} />
          Actualiser
        </button>
      </div>

      {/* Bandeau erreur */}
      {erreur && (
        <div style={{
          background: '#fffbeb', border: '1px solid #fcd34d', borderRadius: 10,
          padding: '10px 16px', marginBottom: 20, fontSize: 13, color: '#92400e',
        }}>
          {erreur}
        </div>
      )}

      {/* Cartes statistiques */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
        {loadingStats
          ? Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
          : stats.map((s, i) => <StatCard key={i} label={s.label} value={s.value} trend={s.trend} />)
        }
      </div>

      {/* Tableau utilisateurs récents */}
      <RecentUsersTable users={users} loading={loadingUsers} />

      {/* Dernière mise à jour */}
      <p style={{ fontSize: 11, color: '#9ca3af', marginTop: 12, textAlign: 'right' }}>
        Dernière mise à jour : {derniereMaj.toLocaleTimeString('fr-FR')}
      </p>

      <style>{`
        @keyframes spin  { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
      `}</style>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div style={{
      background: '#fff', borderRadius: 14, padding: '22px 26px',
      border: '1px solid #dbeafe', flex: 1, minWidth: 0,
      animation: 'pulse 1.5s ease-in-out infinite',
    }}>
      <div style={{ width: '60%', height: 32, borderRadius: 6, background: '#e5e7eb', marginBottom: 8 }} />
      <div style={{ width: '80%', height: 14, borderRadius: 4, background: '#f3f4f6', marginBottom: 10 }} />
      <div style={{ width: '40%', height: 13, borderRadius: 4, background: '#f3f4f6' }} />
    </div>
  )
}