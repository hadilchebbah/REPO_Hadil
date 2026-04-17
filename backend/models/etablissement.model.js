const { pool } = require('../db')

const createEtablissement = async (utilisateur_id, nom, adresse, wilaya, telephone, type) => {
  const [result] = await pool.query(
    `INSERT INTO Etablissement (utilisateur_id, nom, adresse, wilaya, telephone, type)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [utilisateur_id, nom, adresse, wilaya, telephone, type]
  )
  return result.insertId
}

const findEtabByUtilisateurId = async (utilisateur_id) => {
  const [rows] = await pool.query(
    `SELECT * FROM Etablissement WHERE utilisateur_id = ?`, [utilisateur_id]
  )
  return rows[0]
}

const getAllEtablissements = async () => {
  const [rows] = await pool.query(`SELECT * FROM Etablissement`)
  return rows
}

const updateEtablissement = async (id_etab, nom, adresse, wilaya, telephone, type) => {
  await pool.query(
    `UPDATE Etablissement SET nom=?, adresse=?, wilaya=?, telephone=?, type=? WHERE id_etab=?`,
    [nom, adresse, wilaya, telephone, type, id_etab]
  )
}

const deleteEtablissement = async (id_etab) => {
  await pool.query(`DELETE FROM Etablissement WHERE id_etab = ?`, [id_etab])
}

module.exports = { createEtablissement, findEtabByUtilisateurId, getAllEtablissements, updateEtablissement, deleteEtablissement }