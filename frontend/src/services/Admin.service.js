const API_URL = 'http://localhost:3000/api'

const getToken = () => localStorage.getItem('token')

// ─── Dashboard ────────────────────────────────────────────────────────────────

export const getStatsGlobales = async () => {
  const token = getToken()
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  }

  const resOverview = await fetch(`${API_URL}/rapport/overview`, { headers })
  const dataOverview = await resOverview.json()
  if (!resOverview.ok) throw new Error(dataOverview.message)

  const resTaux = await fetch(`${API_URL}/rapport/taux`, { headers })
  const dataTaux = await resTaux.json()
  if (!resTaux.ok) throw new Error(dataTaux.message)

  return {
    total_eleves:         dataOverview.data?.total_eleves        ?? 0,
    total_etablissements: dataOverview.data?.total_etablissements ?? 0,
    admis:                dataTaux.data?.admis                   ?? 0,
    ajournes:             dataTaux.data?.ajournes                ?? 0,
    taux_reussite:        dataTaux.data?.taux_reussite           ?? 0,
    taux_echec:           dataTaux.data?.taux_echec              ?? 0,
    nombre_total_eleves:  dataTaux.data?.nombre_total_eleves     ?? 0,
  }
}

// ─── Modèles AI ───────────────────────────────────────────────────────────────

export const getModeles = async () => {
  const response = await fetch(`${API_URL}/admin/modeles`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.data
}

export const activerModele = async (modele_id) => {
  const response = await fetch(`${API_URL}/admin/modeles/${modele_id}/activer`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.data
}

export const ajouterModele = async ({ version_id, hyperparametres }) => {
  const response = await fetch(`${API_URL}/admin/modeles`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` },
    body: JSON.stringify({ version_id, hyperparametres })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.data
}

// ─── Élèves ───────────────────────────────────────────────────────────────────

export const getEleves = async ({ full_name = '', classe = '', sexe = '', date_naissance = '', page = 1, limite = 20 } = {}) => {
  const params = new URLSearchParams()
  if (full_name)      params.append('full_name',      full_name)
  if (classe)         params.append('classe',         classe)
  if (sexe)           params.append('sexe',           sexe)
  if (date_naissance) params.append('date_naissance', date_naissance)
  params.append('page',   page)
  params.append('limite', limite)

  const response = await fetch(`${API_URL}/eleves/lister?${params.toString()}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

export const supprimerEleve = async (id_eleve) => {
  const response = await fetch(`${API_URL}/eleves/supprimer/${id_eleve}`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

// ─── Établissements ───────────────────────────────────────────────────────────

export const getEtablissements = async () => {
  const response = await fetch(`${API_URL}/etablissement`, {        // 👈 corrigé
    method: 'GET',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.data
}

export const supprimerEtablissement = async (id_etab) => {
  const response = await fetch(`${API_URL}/etablissement/${id_etab}`, {   // 👈 corrigé
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

export const creerEtablissement = async ({ nom, email, mot_de_passe, telephone, adresse, wilaya }) => {
  const response = await fetch(`${API_URL}/admin/etablissements`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` },
    body: JSON.stringify({ nom, email, mot_de_passe, telephone, adresse, wilaya })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.data
}
export const getUtilisateursRecents = async () => {
  const response = await fetch(`${API_URL}/admin/utilisateurs-recents`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${getToken()}` }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.data
}