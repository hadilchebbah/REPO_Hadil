const { pool } = require('../db')

const getAllModeles = async () => {
  const [rows] = await pool.query(`SELECT * FROM ModeleML`)
  return rows
}

const findModeleById = async (modele_id) => {
  const [rows] = await pool.query(
    `SELECT * FROM ModeleML WHERE modele_id = ?`, [modele_id]
  )
  return rows[0]
}

const activerModele = async (modele_id) => {
  // 1. Archiver tous les modèles actifs
  await pool.query(
    `UPDATE ModeleML SET statut = 'archivé' WHERE statut = 'actif'`
  )
  // 2. Activer le modèle choisi
  await pool.query(
    `UPDATE ModeleML SET statut = 'actif' WHERE modele_id = ?`, [modele_id]
  )
}

const createModele = async (version_id, hyperparametres) => {
  const [result] = await pool.query(
    `INSERT INTO ModeleML (version_id, date_entrainement, hyperparametres, statut)
     VALUES (?, NOW(), ?, 'archivé')`,
    [version_id, JSON.stringify(hyperparametres || {})]
  )
  return result.insertId
}

module.exports = { getAllModeles, findModeleById, activerModele, createModele }