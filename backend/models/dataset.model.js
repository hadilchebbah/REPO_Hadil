const { pool } = require('../db')

const createDataset = async (id_etab, nom_fichier, format_fichier, nombre_eleves) => {
  const [result] = await pool.query(
    `INSERT INTO Dataset (id_etab, nom_fichier, format_fichier, statut, nombre_eleves)
     VALUES (?, ?, ?, 'Valide', ?)`,
    [id_etab, nom_fichier, format_fichier, nombre_eleves]
  )
  return result.insertId
}

const findDatasetById = async (dataset_id) => {
  const [rows] = await pool.query(
    `SELECT * FROM Dataset WHERE dataset_id = ?`, [dataset_id]
  )
  return rows[0]
}

const getAllDatasets = async (id_etab) => {
  const [rows] = await pool.query(
    `SELECT * FROM Dataset WHERE id_etab = ? ORDER BY date_importation DESC`, [id_etab]
  )
  return rows
}

const getDatasetsFiltres = async ({ id_etab, nom_fichier, format_fichier, date, page, limit }) => {
  let query  = `SELECT * FROM Dataset WHERE id_etab = ?`
  let params = [id_etab]

  if (nom_fichier) {
    query += ` AND nom_fichier LIKE ?`
    params.push(`%${nom_fichier}%`)
  }

  if (format_fichier) {
    query += ` AND format_fichier = ?`
    params.push(format_fichier.toUpperCase())
  }

  if (date) {
    query += ` AND DATE_FORMAT(date_importation, '%Y-%m') = ?`
    params.push(date)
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

  query += ` ORDER BY date_importation DESC LIMIT ? OFFSET ?`
  params.push(itemsPerPage, offset)

  const [rows] = await pool.query(query, params)

  return {
    datasets:   rows,
    total,
    page:       currentPage,
    limit:      itemsPerPage,
    total_pages: Math.ceil(total / itemsPerPage),
    affichage_debut: (currentPage - 1) * itemsPerPage + 1,
    affichage_fin:   Math.min(currentPage * itemsPerPage, total)
  }
}

const deleteDataset = async (dataset_id) => {
  await pool.query(`DELETE FROM Dataset WHERE dataset_id = ?`, [dataset_id])
}

module.exports = { createDataset, findDatasetById, getAllDatasets, getDatasetsFiltres, deleteDataset }