const API_URL = 'http://localhost:3000/api'

export const inscrireEleve = async ({ full_name, email, mot_de_passe, date_naissance, sexe, classe }) => {
  const response = await fetch(`${API_URL}/user/creer-eleve`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ full_name, email, mot_de_passe, date_naissance, sexe, classe })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}