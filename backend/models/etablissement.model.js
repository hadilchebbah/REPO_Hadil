const { pool } = require('../db')

const createEtablissement = async (utilisateur_id, nom, adresse, wilaya, telephone, type) => {
  const [result] = await pool.query(
    `INSERT INTO Etablissement (utilisateur_id, nom, adresse, wilaya, telephone, type)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [utilisateur_id, nom, adresse, wilaya, telephone, type]
  )
  return result.insertId
}

const getAllEtablissements = async () => {
  const [rows] = await pool.query(`SELECT * FROM Etablissement`)
  return rows
}

const findEtabByUtilisateurId = async (utilisateur_id) => {
  const [rows] = await pool.query(
    `SELECT * FROM Etablissement WHERE utilisateur_id = ?`, [utilisateur_id]
  )
  return rows[0]
}

const listerEtablissements = async (wilaya, nom, adresse, telephone, type, page, limite) => {
  const offset = (page - 1) * limite
  let query = 'SELECT * FROM Etablissement WHERE 1=1'
  const params = []
  if (wilaya)    { query += ' AND wilaya = ?';        params.push(wilaya) }
  if (nom)       { query += ' AND nom LIKE ?';        params.push(`%${nom}%`) }
  if (adresse)   { query += ' AND adresse LIKE ?';    params.push(`%${adresse}%`) }
  if (telephone) { query += ' AND telephone = ?';     params.push(telephone) }
  if (type)      { query += ' AND type = ?';          params.push(type) }
  query += ' LIMIT ? OFFSET ?'
  params.push(parseInt(limite), parseInt(offset))
  const [rows] = await pool.query(query, params)
  return rows
}

const updateEtablissement = async (id_etab, nom, adresse, wilaya, telephone, type) => {
  await pool.query(
    `UPDATE Etablissement SET nom=?, adresse=?, wilaya=?, telephone=?, type=? WHERE id_etab=?`,
    [nom, adresse, wilaya, telephone, type, id_etab]
  )
}

// ✅ FIX : supprime via utilisateur_id (ce que le frontend envoie)
// et supprime aussi de Utilisateur après
const deleteEtablissement = async (utilisateur_id) => {
  // 1. Récupérer id_etab pour supprimer les dépendances (FK)
  const [rows] = await pool.query(
    `SELECT id_etab FROM Etablissement WHERE utilisateur_id = ?`, [utilisateur_id]
  )
  if (rows.length === 0) return 0

  const id_etab = rows[0].id_etab

  // 2. Supprimer les dépendances liées à id_etab (FK constraints)
  await pool.query(`DELETE FROM Statistique          WHERE id_etab = ?`, [id_etab])
  await pool.query(`DELETE FROM Rapport              WHERE id_etab = ?`, [id_etab])

  // Pour Dataset : supprimer d'abord PredictionEtablissement qui référence Dataset
  const [datasets] = await pool.query(`SELECT dataset_id FROM Dataset WHERE id_etab = ?`, [id_etab])
  for (const ds of datasets) {
    await pool.query(`DELETE FROM PredictionEtablissement WHERE id_dataset = ?`, [ds.dataset_id])
  }
  await pool.query(`DELETE FROM Dataset WHERE id_etab = ?`, [id_etab])

  // 3. Supprimer de Etablissement
  await pool.query(`DELETE FROM Etablissement WHERE id_etab = ?`, [id_etab])

  // 4. Supprimer de Utilisateur
  await pool.query(`DELETE FROM Utilisateur WHERE utilisateur_id = ?`, [utilisateur_id])

  return 1
}

module.exports = {
  createEtablissement,
  getAllEtablissements,
  findEtabByUtilisateurId,
  listerEtablissements,
  updateEtablissement,
  deleteEtablissement,
  // Backwards-compatible aliases expected by services
  creerEtablissement:    createEtablissement,
  modifierEtablissement: updateEtablissement,
  supprimerEtablissement: deleteEtablissement,
}