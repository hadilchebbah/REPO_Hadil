const BASE_URL = 'http://localhost:3000/api'

const getSelectedLanguage = () => localStorage.getItem('predinajah_language') || 'fr'

const parseResponsePayload = async (res) => {
  const raw = await res.text()
  if (!raw) return null
  try { return JSON.parse(raw) } catch { return null }
}

const getToken = () => localStorage.getItem('token')

const authHeaders = () => ({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${getToken()}`
})

export const login = async (email, password) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, mot_de_passe: password })
  })
  const data = await parseResponsePayload(res)
  if (!res.ok) throw new Error(data?.message || 'Erreur connexion')

  const payload = data?.data || {}
  localStorage.setItem('token', payload.token || '')
  localStorage.setItem('user', JSON.stringify(payload.user || {}))
  localStorage.setItem('loginTime', new Date().toISOString())
  return payload
}

export const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
  localStorage.removeItem('loginTime')
}

export const changerMotDePasse = async (ancienMdp, nouveauMdp) => {
  const user = JSON.parse(localStorage.getItem('user') || '{}')
  const id = user.utilisateur_id || user.id_user || user.id
  const res = await fetch(`${BASE_URL}/auth/modifier-mot-de-passe/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify({ ancien_mot_de_passe: ancienMdp, nouveau_mot_de_passe: nouveauMdp })
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Erreur changement mot de passe')
  return data
}

export const getMonEtablissement = async () => {
  const res = await fetch(`${BASE_URL}/etablissement/me`, {
    headers: authHeaders()
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Erreur récupération établissement')
  return data.data
}

export const getProfilUtilisateur = async () => {
  const res = await fetch(`${BASE_URL}/user/profil`, {
    headers: authHeaders()
  })
  const data = await parseResponsePayload(res)
  if (!res.ok) throw new Error(data?.message || 'Erreur récupération profil')
  return data?.data || null
}

export const modifierMonEtablissement = async (formData) => {
  const etab = await getMonEtablissement()
  const id = etab.id_etab
  const res = await fetch(`${BASE_URL}/etablissement/${id}`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify({
      nom: formData.nom, adresse: formData.adresse,
      wilaya: formData.wilaya, telephone: formData.telephone, type: formData.type
    })
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Erreur modification établissement')
  return data
}

export const importerDataset = async (file) => {
  const formData = new FormData()
  formData.append('fichier', file)
  const res = await fetch(`${BASE_URL}/dataset/importer`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${getToken()}` },
    body: formData
  })
  const data = await parseResponsePayload(res)
  if (!res.ok) throw new Error(data?.message || 'Erreur import dataset')
  if (!data) throw new Error('Réponse serveur invalide')
  return data
}

export const getHistoriqueDatasets = async ({
  nom_fichier,
  format_fichier,
  date,
  page = 1,
  limit = 5
} = {}) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit)
  })
  if (nom_fichier)    params.set('nom_fichier',    nom_fichier)
  if (format_fichier) params.set('format_fichier', format_fichier)
  if (date)           params.set('date',           date)

  const res = await fetch(`${BASE_URL}/dataset/historique?${params.toString()}`, {
    headers: authHeaders()
  })
  const data = await parseResponsePayload(res)
  if (!res.ok) throw new Error(data?.message || 'Erreur historique')
  return { data }
}

export const getPredictionsDataset = async (datasetId, {
  full_name,
  moyenne_min,
  moyenne_max,
  statut,
  page = 1,
  limit = 10
} = {}) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit)
  })
  if (full_name)   params.set('full_name',   full_name)
  if (moyenne_min !== undefined && moyenne_min !== null && moyenne_min !== '') params.set('moyenne_min', String(moyenne_min))
  if (moyenne_max !== undefined && moyenne_max !== null && moyenne_max !== '') params.set('moyenne_max', String(moyenne_max))
  if (statut)      params.set('statut',      statut)

  const res = await fetch(`${BASE_URL}/dataset/${datasetId}/predictions?${params.toString()}`, {
    headers: authHeaders()
  })
  const data = await parseResponsePayload(res)
  if (!res.ok) throw new Error(data?.message || 'Erreur prédictions dataset')
  return { data }
}

export const supprimerDataset = async (datasetId) => {
  const res = await fetch(`${BASE_URL}/dataset/${datasetId}`, {
    method: 'DELETE',
    headers: authHeaders()
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Erreur suppression dataset')
  return data
}

export const getStatistiquesEtablissement = async () => {
  const res = await fetch(`${BASE_URL}/rapport/taux`, { headers: authHeaders() })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Erreur statistiques')
  return data
}

export const getVisualisationsEtablissement = async () => {
  const res = await fetch(`${BASE_URL}/rapport/visualisations`, { headers: authHeaders() })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Erreur visualisations')
  return data
}

const downloadRapport = async (endpoint, fallbackName) => {
  const separator = endpoint.includes('?') ? '&' : '?'
  const requestUrl = `${BASE_URL}${endpoint}${separator}language=${encodeURIComponent(getSelectedLanguage())}`
  const res = await fetch(requestUrl, {
    headers: { 'Authorization': `Bearer ${getToken()}` }
  })
  if (!res.ok) {
    const payload = await parseResponsePayload(res)
    throw new Error(payload?.message || 'Erreur export rapport')
  }
  const blob = await res.blob()
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  const lastDot = fallbackName.lastIndexOf('.')
  const baseName = lastDot >= 0 ? fallbackName.slice(0, lastDot) : fallbackName
  const extension = lastDot >= 0 ? fallbackName.slice(lastDot) : ''
  a.download = `${baseName}_${Date.now()}${extension}`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export const exporterRapportPdf   = async () => downloadRapport('/rapport/exporter-pdf',   'rapport_etablissement.pdf')
export const exporterRapportExcel = async () => downloadRapport('/rapport/exporter-excel', 'rapport_etablissement.xlsx')

// ✅ FIX : adresse || '' pour éviter null qui bloque le backend
export const creerEtablissementCompte = async ({ nom, email, motDePasse, telephone, adresse, wilaya, type }) => {
  const res = await fetch(`${BASE_URL}/user/creer-etablissement`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      full_name:    nom,
      email,
      mot_de_passe: motDePasse,
      nom,
      telephone,
      adresse:      adresse || '',   // ✅ jamais null
      wilaya,
      type:         type || 'LYCEE'  // ✅ jamais null
    })
  })
  const data = await parseResponsePayload(res)
  if (!res.ok) throw new Error(data?.message || 'Erreur création compte établissement')
  return data
}