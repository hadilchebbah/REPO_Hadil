const { pool } = require('../db')

const findPredictionsByEleve = async ({ id_eleve, type_examen, statut, date, page, limit }) => {

  let query  = `SELECT * FROM Prediction WHERE id_eleve = ?`
  let params = [id_eleve]

  // Filtre type d'examen
  if (type_examen) {
    query += ` AND type_examen = ?`
    params.push(type_examen)
  }

  // Filtre statut
  if (statut) {
    query += ` AND statut = ?`
    params.push(statut)
  }

  // Filtre date — on filtre par mois/année ex: '2025-04'
  if (date) {
    query += ` AND DATE_FORMAT(date_prediction, '%Y-%m') = ?`
    params.push(date)
  }

  // Total avant pagination (pour le "Affichage de 1 à 5 sur 12")
  const [countRows] = await pool.query(
    query.replace('SELECT *', 'SELECT COUNT(*) as total'), params
  )
  const total = countRows[0].total

  // Pagination
  const offset = (page - 1) * limit
  query += ` ORDER BY date_prediction DESC LIMIT ? OFFSET ?`
  params.push(limit, offset)

  const [rows] = await pool.query(query, params)

  return {
    predictions: rows,
    total,
    page,
    total_pages: Math.ceil(total / limit)
  }
}

const createPrediction = async (id_eleve, modele_id, type_examen, moyenne_finale_predite, mention, statut, message_motivant) => {
  const [result] = await pool.query(
    `INSERT INTO Prediction 
      (id_eleve, modele_id, type_examen, moyenne_finale_predite, mention, statut, message_motivant, est_sauvegardee)
     VALUES (?, ?, ?, ?, ?, ?, ?, TRUE)`,
    [id_eleve, modele_id, type_examen, moyenne_finale_predite, mention, statut, message_motivant]
  )
  return result.insertId
}

const deletePrediction = async (prediction_id) => {
  await pool.query(`DELETE FROM Prediction WHERE prediction_id = ?`, [prediction_id])
}

const findPredictionById = async (prediction_id) => {
  const [rows] = await pool.query(
    `SELECT * FROM Prediction WHERE prediction_id = ?`, [prediction_id]
  )
  return rows[0]
}

module.exports = { findPredictionsByEleve, createPrediction, deletePrediction, findPredictionById }