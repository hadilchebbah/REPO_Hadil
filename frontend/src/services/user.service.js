const API_URL = 'http://localhost:3000/api'

const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
})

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

export const inscrireEtablissement = async ({ full_name, email, mot_de_passe, nom, adresse, wilaya, telephone }) => {
  const response = await fetch(`${API_URL}/user/creer-etablissement`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ full_name, email, mot_de_passe, nom, adresse, wilaya, telephone })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

// 👈 NOUVEAU
export const mettreAJourProfil = async ({ full_name, email, date_naissance, sexe, classe }) => {
  const response = await fetch(`${API_URL}/user/mise-a-jour-profil`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify({ full_name, email, date_naissance, sexe, classe })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

export const supprimerCompte = async (id_eleve) => {
  const response = await fetch(`${API_URL}/user/supprimer-eleve/${id_eleve}`, {
    method: 'DELETE',
    headers: authHeaders()
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}
export const getProfil = async () => {
  const response = await fetch(`${API_URL}/user/profil`, {
    method: 'GET',
    headers: authHeaders()
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}