import { useEffect, useState } from 'react'
import { RefreshCw } from 'lucide-react'
import StatCard from '../../components/admin/StatCard'
import RecentUsersTable from '../../components/admin/RecentUsersTable'
import { getStatsGlobales, getUtilisateursRecents } from '../../services/admin.service'

// ─── Données affichées si le backend n'est pas encore prêt ───────────────────
const STATS_DEFAUT = [
  { label: 'Élèves inscrits',        value: 1284, trend: '48'  },
  { label: 'Prédictions effectuées', value: 1240, trend: '120' },
  { label: 'Prédictions BEM',        value: 480,  trend: '32'  },
  { label: 'Prédictions BAC',        value: 760,  trend: '88'  },
]

const USERS_DEFAUT = [
  { nom: 'Ahmed Benali',  email: 'ahmed.benali@example.com',  role: 'Etudiant'      },
  { nom: 'Fatima Zahra',  email: 'fatima.zahra@example.com',  role: 'Etudiant'      },
  { nom: 'Youssef Alami', email: 'youssef.alami@example.com', role: 'Etablissement' },
  { nom: 'Salma Idrissi', email: 'salma.idrissi@example.com', role: 'Etudiant'      },
  { nom: 'Karim Tazi',    email: 'karim.tazi@example.com',    role: 'Admin'         },
]

export default function DashboardPage() {
  const [stats,        setStats]        = useState(STATS_DEFAUT)
  const [users,        setUsers]        = useState(USERS_DEFAUT)
  const [loadingStats, setLoadingStats] = useState(true)
  const [loadingUsers, setLoadingUsers] = useState(true)
  const [erreur,       setErreur]       = useState(null)
  const [derniereMaj,  setDerniereMaj]  = useState(new Date())

  // ── Charger les stats ──────────────────────────────────────────────────────
  const chargerStats = async () => {
    setLoadingStats(true)
    try {
      const data = await getStatsGlobales()
      setStats([
        { label: 'Élèves inscrits',        value: data.elevesInscrits   ?? 1284, trend: String(data.deltaEleves      ?? 48)  },
        { label: 'Prédictions effectuées', value: data.predictionsTotal ?? 1240, trend: String(data.deltaPredictions ?? 120) },
        { label: 'Prédictions BEM',        value: data.predictionsBEM   ?? 480,  trend: String(data.deltaBEM         ?? 32)  },
        { label: 'Prédictions BAC',        value: data.predictionsBAC   ?? 760,  trend: String(data.deltaBAC         ?? 88)  },
      ])
    } catch (err) {
      console.warn('Stats non disponibles :', err.message)
      setErreur('⚠️ API non disponible — données de démonstration affichées.')
      setStats(STATS_DEFAUT)
    } finally {
      setLoadingStats(false)
    }
  }

  // ── Charger les utilisateurs récents ──────────────────────────────────────
  const chargerUsers = async () => {
    setLoadingUsers(true)
    try {
      const data = await getUtilisateursRecents()
      setUsers(
        data.map(u => ({
          nom:   u.nom   || `${u.prenom ?? ''} ${u.nom_famille ?? ''}`.trim() || '—',
          email: u.email || '—',
          role:  u.role  || 'Etudiant',
        }))
      )
    } catch (err) {
      console.warn('Utilisateurs non disponibles :', err.message)
      setUsers(USERS_DEFAUT)
    } finally {
      setLoadingUsers(false)
    }
  }

  // ── Actualiser ────────────────────────────────────────────────────────────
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
          disabled={loadingStats || loadingUsers}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '8px 16px', borderRadius: 8,
            border: '1.5px solid #dbeafe', background: '#fff',
            color: '#1E40AF', fontSize: 13, fontWeight: 600,
            cursor: loadingStats || loadingUsers ? 'not-allowed' : 'pointer',
            opacity: loadingStats || loadingUsers ? 0.6 : 1,
            fontFamily: 'Poppins, sans-serif',
          }}
        >
          <RefreshCw size={14} style={{ animation: (loadingStats || loadingUsers) ? 'spin 1s linear infinite' : 'none' }} />
          Actualiser
        </button>
      </div>

      {/* Bandeau erreur si API indisponible */}
      {erreur && (
        <div style={{
          background: '#fffbeb', border: '1px solid #fcd34d', borderRadius: 10,
          padding: '10px 16px', marginBottom: 20,
          fontSize: 13, color: '#92400e',
        }}>
          {erreur}
        </div>
      )}

      {/* Cartes statistiques — sans icones, exactement comme l'original */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
        {loadingStats
          ? Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
          : stats.map((s, i) => (
              <StatCard
                key={i}
                label={s.label}
                value={s.value}
                trend={s.trend}
              />
            ))
        }
      </div>

      {/* Tableau utilisateurs récents */}
      {loadingUsers ? <SkeletonTable /> : <RecentUsersTable users={users} />}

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

// ─── Skeletons de chargement ──────────────────────────────────────────────────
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

function SkeletonTable() {
  return (
    <div style={{
      background: '#fff', borderRadius: 14, border: '1px solid #dbeafe',
      overflow: 'hidden', animation: 'pulse 1.5s ease-in-out infinite',
    }}>
      <div style={{ padding: '20px 28px 16px' }}>
        <div style={{ width: 200, height: 20, borderRadius: 6, background: '#e5e7eb' }} />
      </div>
      {[1,2,3,4,5].map(i => (
        <div key={i} style={{ display: 'flex', gap: 16, padding: '14px 28px', borderTop: '1px solid #f0f4ff' }}>
          <div style={{ flex: 1, height: 14, borderRadius: 4, background: '#f3f4f6' }} />
          <div style={{ flex: 2, height: 14, borderRadius: 4, background: '#f3f4f6' }} />
          <div style={{ width: 80, height: 24, borderRadius: 20, background: '#e5e7eb' }} />
        </div>
      ))}
    </div>
  )
}