import { useLanguage } from "../../i18n/LanguageContext";

const roleColors = {
  Etudiant:      { bg: "#dbeafe", color: "#1e40af" },
  Etablissement: { bg: "#d1fae5", color: "#065f46" },
  Admin:         { bg: "#1E40AF", color: "#ffffff" },
}

const USERS_DEFAUT = [
  { nom: "Ahmed Benali",  email: "ahmed.benali@example.com",  role: "Etudiant"      },
  { nom: "Fatima Zahra",  email: "fatima.zahra@example.com",  role: "Etudiant"      },
  { nom: "Youssef Alami", email: "youssef.alami@example.com", role: "Etablissement" },
  { nom: "Salma Idrissi", email: "salma.idrissi@example.com", role: "Etudiant"      },
  { nom: "Karim Tazi",    email: "karim.tazi@example.com",    role: "Admin"         },
]

export default function RecentUsersTable({ users = USERS_DEFAUT, loading = false }) {
  const { language } = useLanguage()
  
  return (
    <div className="rut-wrapper">
      <div className="rut-header">
        <h3 className="rut-title">{language === 'en' ? 'Recent Users' : 'Utilisateurs récents'}</h3>
      </div>

      {/* ── Vue tableau (desktop / tablette) ── */}
      <div className="rut-table-container">
        <table className="rut-table">
          <thead>
            <tr className="rut-thead-row">
              {(language === 'en' ? ["Name", "Email", "Role"] : ["Nom", "Email", "Rôle"]).map(h => (
                <th key={h} className="rut-th">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array(5).fill(0).map((_, i) => (
                <tr key={i} className="rut-row rut-skeleton">
                  <td className="rut-td"><div className="rut-skel" style={{ width: "60%" }} /></td>
                  <td className="rut-td"><div className="rut-skel" style={{ width: "75%" }} /></td>
                  <td className="rut-td"><div className="rut-skel rut-skel-badge" /></td>
                </tr>
              ))
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={3} className="rut-empty">{language === 'en' ? 'No users found.' : 'Aucun utilisateur trouvé.'}</td>
              </tr>
            ) : (
              users.map((u, i) => (
                <tr key={i} className="rut-row"
                  onMouseEnter={e => e.currentTarget.style.background = "#f8faff"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <td className="rut-td rut-td-nom">{u.nom}</td>
                  <td className="rut-td rut-td-email">{u.email}</td>
                  <td className="rut-td">
                    <span className="rut-badge" style={{
                      background: roleColors[u.role]?.bg || "#f3f4f6",
                      color:      roleColors[u.role]?.color || "#374151",
                    }}>
                      {u.role}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── Vue cartes (mobile uniquement) ── */}
      <div className="rut-cards">
        {loading ? (
          Array(5).fill(0).map((_, i) => (
            <div key={i} className="rut-card rut-skeleton">
              <div className="rut-skel" style={{ width: "50%", marginBottom: 8 }} />
              <div className="rut-skel" style={{ width: "80%", marginBottom: 8 }} />
              <div className="rut-skel rut-skel-badge" />
            </div>
          ))
        ) : users.length === 0 ? (
          <p className="rut-empty">{language === 'en' ? 'No users found.' : 'Aucun utilisateur trouvé.'}</p>
        ) : (
          users.map((u, i) => (
            <div key={i} className="rut-card">
              <div className="rut-card-row">
                <span className="rut-card-label">{language === 'en' ? 'Name' : 'Nom'}</span>
                <span className="rut-card-nom">{u.nom}</span>
              </div>
              <div className="rut-card-row">
                <span className="rut-card-label">Email</span>
                <span className="rut-card-email">{u.email}</span>
              </div>
              <div className="rut-card-row">
                <span className="rut-card-label">{language === 'en' ? 'Role' : 'Rôle'}</span>
                <span className="rut-badge" style={{
                  background: roleColors[u.role]?.bg || "#f3f4f6",
                  color:      roleColors[u.role]?.color || "#374151",
                }}>
                  {u.role}
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <style>{`
        /* ── Conteneur principal ── */
        .rut-wrapper {
          background: #ffffff;
          border-radius: 14px;
          border: 1px solid #dbeafe;
          overflow: hidden;
          box-shadow: 0 1px 4px rgba(30,64,175,0.06);
        }
        .rut-header { padding: 20px 28px 16px; }
        .rut-title  { font-size: 18px; font-weight: 700; color: #111827; margin: 0; }

        /* ── Tableau desktop ── */
        .rut-table-container { overflow-x: auto; }
        .rut-table           { width: 100%; border-collapse: collapse; }
        .rut-thead-row       { border-top: 1px solid #f0f4ff; }
        .rut-th {
          padding: 10px 28px;
          text-align: left;
          font-size: 13px; font-weight: 600; color: #6b7280;
          background: #f8faff;
          white-space: nowrap;
        }
        .rut-row   { border-top: 1px solid #f0f4ff; }
        .rut-td    { padding: 14px 28px; font-size: 14px; color: #6b7280; }
        .rut-td-nom   { font-weight: 600; color: #111827; white-space: nowrap; }
        .rut-td-email {
          max-width: 220px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .rut-empty {
          padding: 32px 28px;
          text-align: center;
          font-size: 14px; color: #9ca3af;
        }

        /* ── Badge rôle ── */
        .rut-badge {
          display: inline-block;
          padding: 4px 14px;
          border-radius: 20px;
          font-size: 13px; font-weight: 500;
          white-space: nowrap;
        }

        /* ── Skeleton ── */
        .rut-skeleton   { animation: pulse 1.5s ease-in-out infinite; }
        .rut-skel       { height: 14px; border-radius: 4px; background: #e5e7eb; }
        .rut-skel-badge { height: 24px; border-radius: 20px; background: #e5e7eb; width: 90px; }

        /* ── Vue cartes cachée par défaut ── */
        .rut-cards { display: none; }

        /* ══════════════════════
           Mobile  (≤ 640px)
        ══════════════════════ */
        @media (max-width: 640px) {
          .rut-table-container { display: none; }
          .rut-cards           { display: block; padding: 0 12px 16px; }

          .rut-header { padding: 16px 16px 12px; }
          .rut-title  { font-size: 16px; }

          .rut-card {
            border: 1px solid #e5e7eb;
            border-radius: 10px;
            padding: 12px 14px;
            margin-bottom: 10px;
            background: #fff;
          }
          .rut-card-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 8px;
            padding: 6px 0;
            border-bottom: 1px solid #f3f4f6;
          }
          .rut-card-row:last-child { border-bottom: none; }

          .rut-card-label {
            font-size: 12px;
            font-weight: 600;
            color: #9ca3af;
            min-width: 44px;
            flex-shrink: 0;
          }
          .rut-card-nom {
            font-size: 14px;
            font-weight: 600;
            color: #111827;
            text-align: right;
          }
          .rut-card-email {
            font-size: 12px;
            color: #6b7280;
            text-align: right;
            word-break: break-all;
          }
        }

        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>
    </div>
  )
}