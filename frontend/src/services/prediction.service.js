const API_URL = 'http://localhost:3000/api'

const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
})

export const saisirNotes = async ({ type_examen, moyenne_t1, moyenne_t2, moyenne_t3 }) => {
  const response = await fetch(`${API_URL}/prediction/saisir-notes`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ type_examen, moyenne_t1, moyenne_t2, moyenne_t3 })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

export const consulterNotes = async () => {
  const response = await fetch(`${API_URL}/prediction/consulter-notes`, {
    method: 'GET',
    headers: authHeaders()
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

export const modifierNotes = async ({ type_examen, moyenne_t1, moyenne_t2, moyenne_t3 }) => {
  const response = await fetch(`${API_URL}/prediction/modifier-notes`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify({ type_examen, moyenne_t1, moyenne_t2, moyenne_t3 })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

export const genererPrediction = async ({ type_examen }) => {
  const response = await fetch(`${API_URL}/prediction/generer-prediction`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ type_examen })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

export const getHistorique = async ({ type_examen, statut, date, page = 1 } = {}) => {
  const params = new URLSearchParams({ page })
  if (type_examen) params.append('type_examen', type_examen)
  if (statut)      params.append('statut', statut)
  if (date)        params.append('date', date)

  const response = await fetch(`${API_URL}/prediction/historique?${params}`, {
    method: 'GET',
    headers: authHeaders()
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

export const supprimerPrediction = async (prediction_id) => {
  const response = await fetch(`${API_URL}/prediction/supprimer/${prediction_id}`, {
    method: 'DELETE',
    headers: authHeaders()
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}
export const predirePublic = async ({ type_examen, moyenne_t1, moyenne_t2, moyenne_t3 }) => {
  const response = await fetch(`${API_URL}/prediction/predire-public`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },   // 👈 pas de token
    body: JSON.stringify({ type_examen, moyenne_t1, moyenne_t2, moyenne_t3 })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}