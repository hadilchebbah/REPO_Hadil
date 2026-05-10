const API_URL = 'http://localhost:3000/api'

const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${localStorage.getItem('token')}`
})

const getSelectedLanguage = () => localStorage.getItem('predinajah_language') || 'fr'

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
    body: JSON.stringify({ type_examen, language: getSelectedLanguage() })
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
    body: JSON.stringify({
      type_examen,
      moyenne_t1,
      moyenne_t2,
      moyenne_t3,
      language: getSelectedLanguage()
    })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}
export const exporterHistoriquePDF = async () => {
  const response = await fetch(`${API_URL}/prediction/exporter-historique-pdf?language=${encodeURIComponent(getSelectedLanguage())}`, {
    method: 'GET',
    headers: authHeaders()
  })
  if (!response.ok) {
    const data = await response.json()
    throw new Error(data.message)
  }
  // Télécharger le fichier PDF
  const blob = await response.blob()
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `historique_predictions_${Date.now()}.pdf`
  a.click()
  window.URL.revokeObjectURL(url)
}
export const getOrientation = async ({ note, filiere }) => {
  const response = await fetch(`${API_URL}/orientation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ note, filiere })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

export const getFilieres = async () => {
  const response = await fetch(`${API_URL}/filieres`)
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}
export const getOrientationBem = async ({
  physique, mathematiques, sciences,
  arabe, francais, anglais, histoire_geo
}) => {
  const response = await fetch(`${API_URL}/orientation-bem`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      physique, mathematiques, sciences,
      arabe, francais, anglais, histoire_geo
    })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

export const exporterHistoriquePredictionsPDF = exporterHistoriquePDF