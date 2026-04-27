const API_URL = 'http://localhost:3000/api'

const getToken = () => localStorage.getItem('token')

// ─── Dashboard ────────────────────────────────────────────────────────────────

export const getStatsGlobales = async () => {
  const response = await fetch(`${API_URL}/admin/stats`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.data
}

export const getUtilisateursRecents = async () => {
  const response = await fetch(`${API_URL}/admin/users/recents?limit=5`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.data
}

// ─── Modèles AI ───────────────────────────────────────────────────────────────

export const getModeles = async () => {
  const response = await fetch(`${API_URL}/admin/modeles`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.data
}

export const activerModele = async (modele_id) => {
  const response = await fetch(`${API_URL}/admin/modeles/${modele_id}/activer`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.data
}

export const ajouterModele = async ({ version_id, hyperparametres }) => {
  const response = await fetch(`${API_URL}/admin/modeles`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    },
    body: JSON.stringify({ version_id, hyperparametres })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.data
}

// ─── Élèves ───────────────────────────────────────────────────────────────────

// GET /api/eleves/lister?full_name=&classe=&sexe=&date_naissance=&page=&limite=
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
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

// DELETE /api/eleves/supprimer/:id_eleve
export const supprimerEleve = async (id_eleve) => {
  const response = await fetch(`${API_URL}/eleves/supprimer/${id_eleve}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

// ─── Établissements ───────────────────────────────────────────────────────────

export const getEtablissements = async () => {
  const response = await fetch(`${API_URL}/admin/etablissements`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.data
}

export const supprimerEtablissement = async (utilisateur_id) => {
  const response = await fetch(`${API_URL}/admin/etablissements/${utilisateur_id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    }
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

export const creerEtablissement = async ({ nom, email, mot_de_passe, telephone, adresse, wilaya }) => {
  const response = await fetch(`${API_URL}/admin/etablissements`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${getToken()}`
    },
    body: JSON.stringify({ nom, email, mot_de_passe, telephone, adresse, wilaya })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data.data
}