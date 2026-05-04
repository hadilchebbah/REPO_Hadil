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
  return (
    <div style={{ background: "#ffffff", borderRadius: 14, border: "1px solid #dbeafe", overflow: "hidden", boxShadow: "0 1px 4px rgba(30,64,175,0.06)" }}>
      <div style={{ padding: "20px 28px 16px" }}>
        <h3 style={{ fontSize: 18, fontWeight: 700, color: "#111827", margin: 0 }}>
          Utilisateurs récents
        </h3>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ borderTop: "1px solid #f0f4ff" }}>
            {["Nom", "Email", "Rôle"].map(h => (
              <th key={h} style={{ padding: "10px 28px", textAlign: "left", fontSize: 13, fontWeight: 600, color: "#6b7280", background: "#f8faff" }}>
                {h}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {loading ? (
            // ── Skeleton ──────────────────────────────────────────────
            Array(5).fill(0).map((_, i) => (
              <tr key={i} style={{ borderTop: "1px solid #f0f4ff", animation: "pulse 1.5s ease-in-out infinite" }}>
                <td style={{ padding: "14px 28px" }}>
                  <div style={{ height: 14, borderRadius: 4, background: "#e5e7eb", width: "60%" }} />
                </td>
                <td style={{ padding: "14px 28px" }}>
                  <div style={{ height: 14, borderRadius: 4, background: "#e5e7eb", width: "75%" }} />
                </td>
                <td style={{ padding: "14px 28px" }}>
                  <div style={{ height: 24, borderRadius: 20, background: "#e5e7eb", width: 90 }} />
                </td>
              </tr>
            ))
          ) : users.length === 0 ? (
            // ── Vide ──────────────────────────────────────────────────
            <tr>
              <td colSpan={3} style={{ padding: "32px 28px", textAlign: "center", fontSize: 14, color: "#9ca3af" }}>
                Aucun utilisateur trouvé.
              </td>
            </tr>
          ) : (
            // ── Données réelles ───────────────────────────────────────
            users.map((u, i) => (
              <tr key={i} style={{ borderTop: "1px solid #f0f4ff" }}
                onMouseEnter={e => e.currentTarget.style.background = "#f8faff"}
                onMouseLeave={e => e.currentTarget.style.background = "transparent"}
              >
                <td style={{ padding: "14px 28px", fontSize: 14, fontWeight: 600, color: "#111827" }}>{u.nom}</td>
                <td style={{ padding: "14px 28px", fontSize: 14, color: "#6b7280" }}>{u.email}</td>
                <td style={{ padding: "14px 28px" }}>
                  <span style={{
                    display: "inline-block", padding: "4px 14px", borderRadius: 20,
                    fontSize: 13, fontWeight: 500,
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

      <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
    </div>
  )
}