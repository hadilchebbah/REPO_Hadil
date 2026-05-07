// src/services/orientation.service.js
// Intégration frontend ↔ backend pour les routes d'orientation

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// ─── Helper : récupère le token JWT depuis le localStorage ────────────────────
const getAuthHeader = () => {
  const token = localStorage.getItem('token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

// ─── Orientation BAC ──────────────────────────────────────────────────────────
/**
 * @param {number} note    - Note obtenue au BAC (0–20)
 * @param {string} filiere - Filière : 'scientifique' | 'mathematiques' | 'lettres' | 'gestion' | 'technique_math' | 'langues'
 * @param {string} language - Language: 'fr' | 'en'
 * @returns {Promise<{ admis: boolean, specialites: string[], conseil: string }>}
 */
export const getOrientationBAC = async (note, filiere, language = 'fr') => {
  const response = await fetch(`${API_URL}/orientation`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
    body: JSON.stringify({ note, filiere, language }),
  })

  const json = await response.json()

  if (!response.ok) {
    throw new Error(json.message || "Erreur lors du calcul de l'orientation BAC.")
  }

  return json.data  // { note, filiere, admis, specialites, conseil }
}

// ─── Orientation BEM ──────────────────────────────────────────────────────────
/**
 * @param {Object} notes - Objet contenant les 7 notes (valeurs string ou number) :
 *   { physique, mathematiques, sciences, arabe, francais, anglais, histoire_geo }
 * @param {string} language - Language: 'fr' | 'en'
 * @returns {Promise<{ moyennes, filiere_recommandee, conseil, details }>}
 */
export const getOrientationBEM = async (notes, language = 'fr') => {
  // Les inputs HTML renvoient des strings — on convertit en float
  // pour correspondre exactement à ce qu'attend le backend (parseFloat côté serveur)
  const payload = {
    physique:       parseFloat(notes.physique),
    mathematiques:  parseFloat(notes.mathematiques),
    sciences:       parseFloat(notes.sciences),
    arabe:          parseFloat(notes.arabe),
    francais:       parseFloat(notes.francais),
    anglais:        parseFloat(notes.anglais),
    histoire_geo:   parseFloat(notes.histoire_geo),
    language
  }

  const response = await fetch(`${API_URL}/orientation-bem`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
    body: JSON.stringify(payload),
  })

  const json = await response.json()

  if (!response.ok) {
    throw new Error(json.message || "Erreur lors du calcul de l'orientation BEM.")
  }

  return json.data  // { notes, moyennes, filiere_recommandee, conseil, details }
}

// ─── Lister les filières BAC disponibles ─────────────────────────────────────
/**
 * @returns {Promise<Array>} - Liste des filières disponibles dans la BDD
 */
export const getFilieres = async () => {
  const response = await fetch(`${API_URL}/filieres`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeader(),
    },
  })

  const json = await response.json()

  if (!response.ok) {
    throw new Error(json.message || 'Erreur lors de la récupération des filières.')
  }

  return json.data
}