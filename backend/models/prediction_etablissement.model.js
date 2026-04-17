const { pool } = require('../db')

const createPredictionEtab = async (id_etab, modele_id, id_dataset, full_name, moyenne_t1, moyenne_t2, moyenne_t3, moyenne_finale_predite, mention, statut, message_motivant) => {
  const [result] = await pool.query(
    `INSERT INTO PredictionEtablissement 
      (id_etab, modele_id, id_dataset, full_name, moyenne_t1, moyenne_t2, moyenne_t3, moyenne_finale_predite, mention, statut, message_motivant)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [id_etab, modele_id, id_dataset, full_name, moyenne_t1, moyenne_t2, moyenne_t3, moyenne_finale_predite, mention, statut, message_motivant]
  )
  return result.insertId
}

const findPredictionsByEtab = async (id_etab) => {
  const [rows] = await pool.query(
    `SELECT * FROM PredictionEtablissement WHERE id_etab = ? ORDER BY date_prediction DESC`, [id_etab]
  )
  return rows
}

const findPredictionsByDatasetFiltres = async ({ id_dataset, full_name, moyenne_min, moyenne_max, statut, page, limit }) => {
  let query  = `SELECT * FROM PredictionEtablissement WHERE id_dataset = ?`
  let params = [id_dataset]

  if (full_name) {
    query += ` AND full_name LIKE ?`
    params.push(`%${full_name}%`)
  }

  if (moyenne_min !== undefined && moyenne_min !== '') {
    query += ` AND moyenne_finale_predite >= ?`
    params.push(parseFloat(moyenne_min))
  }

  if (moyenne_max !== undefined && moyenne_max !== '') {
    query += ` AND moyenne_finale_predite <= ?`
    params.push(parseFloat(moyenne_max))
  }

  if (statut) {
    query += ` AND statut = ?`
    params.push(statut)
  }

  // Count total
  const [countRows] = await pool.query(
    query.replace('SELECT *', 'SELECT COUNT(*) as total'), params
  )
  const total = countRows[0].total

  // Pagination
  const currentPage  = parseInt(page)  || 1
  const itemsPerPage = parseInt(limit) || 5
  const offset       = (currentPage - 1) * itemsPerPage

  query += ` ORDER BY full_name ASC LIMIT ? OFFSET ?`
  params.push(itemsPerPage, offset)

  const [rows] = await pool.query(query, params)

  return {
    predictions: rows,
    total,
    page:        currentPage,
    limit:       itemsPerPage,
    total_pages: Math.ceil(total / itemsPerPage),
    affichage_debut: (currentPage - 1) * itemsPerPage + 1,
    affichage_fin:   Math.min(currentPage * itemsPerPage, total)
  }
}

const findPredictionEtabById = async (prediction_etab_id) => {
  const [rows] = await pool.query(
    `SELECT p.*, d.nom_fichier, d.format_fichier, d.date_importation
     FROM PredictionEtablissement p
     JOIN Dataset d ON p.id_dataset = d.dataset_id
     WHERE p.prediction_etab_id = ?`,
    [prediction_etab_id]
  )
  return rows[0]
}

const deletePredictionsByDataset = async (id_dataset) => {
  await pool.query(
    `DELETE FROM PredictionEtablissement WHERE id_dataset = ?`, [id_dataset]
  )
}

module.exports = {
  createPredictionEtab,
  findPredictionsByEtab,
  findPredictionsByDatasetFiltres,
  findPredictionEtabById,
  deletePredictionsByDataset
}