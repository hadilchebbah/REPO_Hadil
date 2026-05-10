const axios = require('axios')
const { pool } = require('../db')

const ML_API_URL = 'http://127.0.0.1:5000'  // ← change localhost par 127.0.0.1

const getModeleActif = async () => {
  const [rows] = await pool.query(
    `SELECT * FROM ModeleML WHERE statut = 'actif' LIMIT 1`
  )
  if (!rows[0]) {
    throw { status: 404, message: '❌ Aucun modèle ML actif trouvé.' }
  }
  return rows[0]
}

const appellerML = async (T1, T2, T3, model_name, type_examen, language = 'fr') => {
  try {
    // Normalize model name: strip suffixes like _v1 so Flask recognizes the model key
    const model_name_clean = String(model_name || '').replace(/_v\d+$/i, '')
    console.log('Appel ML payload:', { T1, T2, T3, model_name, model_name_clean, type_examen, language })
    const response = await axios.post(`${ML_API_URL}/predict`, {
      T1, T2, T3, model_name: model_name_clean, type_examen, language
    })
    return response.data
  } catch (err) {
    console.error('Flask error:', err.message)  // ← ajoute ce log
    throw { status: 500, message: '❌ Erreur lors de l\'appel au modèle ML. Vérifiez que Flask est lancé.' }
  }
}

module.exports = { getModeleActif, appellerML }