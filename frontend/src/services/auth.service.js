const API_URL = 'http://localhost:3000/api'

export const login = async ({ email, mot_de_passe }) => {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, mot_de_passe })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)

  // Sauvegarder token + user avec le rôle
  localStorage.setItem('token', data.data.token)
  localStorage.setItem('user',  JSON.stringify(data.data.user))

  return data.data
}

export const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}

export const getToken = () => localStorage.getItem('token')

export const getUser = () => {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}
export const modifierMotDePasse = async ({ utilisateur_id, ancien_mot_de_passe, nouveau_mot_de_passe }) => {
  const response = await fetch(`${API_URL}/auth/modifier-mot-de-passe/${utilisateur_id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ancien_mot_de_passe, nouveau_mot_de_passe })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}
export const demanderReinitialisation = async ({ email }) => {
  const response = await fetch(`${API_URL}/auth/demander-reinitialisation`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}

export const reinitialiserMotDePasse = async ({ email, code, nouveau_mot_de_passe }) => {
  const response = await fetch(`${API_URL}/auth/reinitialiser-mot-de-passe`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, code, nouveau_mot_de_passe })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}
export const verifierCompte = async ({ email, code }) => {
  const response = await fetch(`${API_URL}/auth/verifier-compte`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, code })
  })
  const data = await response.json()
  if (!response.ok) throw new Error(data.message)
  return data
}