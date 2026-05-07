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

      {/* ── Desktop table ── */}
      <div className="rut-desktop">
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
              Array(5).fill(0).map((_, i) => (
                <tr key={i} style={{ borderTop: "1px solid #f0f4ff", animation: "pulse 1.5s ease-in-out infinite" }}>
                  <td style={{ padding: "14px 28px" }}><div style={{ height: 14, borderRadius: 4, background: "#e5e7eb", width: "60%" }} /></td>
                  <td style={{ padding: "14px 28px" }}><div style={{ height: 14, borderRadius: 4, background: "#e5e7eb", width: "75%" }} /></td>
                  <td style={{ padding: "14px 28px" }}><div style={{ height: 24, borderRadius: 20, background: "#e5e7eb", width: 90 }} /></td>
                </tr>
              ))
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={3} style={{ padding: "32px 28px", textAlign: "center", fontSize: 14, color: "#9ca3af" }}>
                  Aucun utilisateur trouvé.
                </td>
              </tr>
            ) : (
              users.map((u, i) => (
                <tr key={i} style={{ borderTop: "1px solid #f0f4ff" }}
                  onMouseEnter={e => e.currentTarget.style.background = "#f8faff"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  <td style={{ padding: "14px 28px", fontSize: 14, fontWeight: 600, color: "#111827" }}>{u.nom}</td>
                  <td style={{ padding: "14px 28px", fontSize: 14, color: "#6b7280" }}>{u.email}</td>
                  <td style={{ padding: "14px 28px" }}>
                    <span style={{ display: "inline-block", padding: "4px 14px", borderRadius: 20, fontSize: 13, fontWeight: 500, background: roleColors[u.role]?.bg || "#f3f4f6", color: roleColors[u.role]?.color || "#374151" }}>
                      {u.role}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ── Mobile cards ── */}
      <div className="rut-mobile" style={{ display: "none", padding: "0 16px 16px" }}>
        {loading ? (
          Array(5).fill(0).map((_, i) => (
            <div key={i} style={{ background: "#f8faff", borderRadius: 10, padding: "12px 14px", marginBottom: 8, animation: "pulse 1.5s ease-in-out infinite" }}>
              <div style={{ height: 13, borderRadius: 4, background: "#e5e7eb", width: "50%", marginBottom: 8 }} />
              <div style={{ height: 12, borderRadius: 4, background: "#e5e7eb", width: "70%", marginBottom: 8 }} />
              <div style={{ height: 22, borderRadius: 20, background: "#e5e7eb", width: 80 }} />
            </div>
          ))
        ) : users.length === 0 ? (
          <p style={{ textAlign: "center", fontSize: 14, color: "#9ca3af", padding: "24px 0" }}>Aucun utilisateur trouvé.</p>
        ) : (
          users.map((u, i) => (
            <div key={i} style={{ background: "#f8faff", borderRadius: 10, border: "1px solid #e5e9f5", padding: "12px 14px", marginBottom: 8 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#111827", marginBottom: 3 }}>{u.nom}</div>
              <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 8 }}>{u.email}</div>
              <span style={{ display: "inline-block", padding: "4px 14px", borderRadius: 20, fontSize: 12, fontWeight: 500, background: roleColors[u.role]?.bg || "#f3f4f6", color: roleColors[u.role]?.color || "#374151" }}>
                {u.role}
              </span>
            </div>
          ))
        )}
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
        @media (max-width: 600px) {
          .rut-desktop { display: none !important; }
          .rut-mobile  { display: block !important; }
        }
      `}</style>
    </div>
  )
}