const { pool } = require('../db')

const createEtablissement = async (utilisateur_id, nom, adresse, wilaya, telephone) => {
  const [result] = await pool.query(
    `INSERT INTO Etablissement (utilisateur_id, nom, adresse, wilaya, telephone)
     VALUES (?, ?, ?, ?, ?)`,
    [utilisateur_id, nom, adresse, wilaya, telephone]
  )
  return result.insertId
}

const getAllEtablissements = async () => {
  const [rows] = await pool.query(`SELECT * FROM Etablissement`)
  return rows
}

const updateEtablissement = async (id_etab, nom, adresse, wilaya, telephone) => {
  await pool.query(
    `UPDATE Etablissement SET nom=?, adresse=?, wilaya=?, telephone=? WHERE id_etab=?`,
    [nom, adresse, wilaya, telephone, id_etab]
  )
}

const deleteEtablissement = async (id_etab) => {
  await pool.query(`DELETE FROM Etablissement WHERE id_etab = ?`, [id_etab])
}

module.exports = { createEtablissement, getAllEtablissements, updateEtablissement, deleteEtablissement }