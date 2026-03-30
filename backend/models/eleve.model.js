const { pool } = require('../db')

const createEleve = async (utilisateur_id, full_name, date_naissance, sexe, classe) => {
  const [result] = await pool.query(
    `INSERT INTO Eleve (utilisateur_id, full_name, date_naissance, sexe, classe)
     VALUES (?, ?, ?, ?, ?)`,
    [utilisateur_id, full_name, date_naissance, sexe, classe]
  )
  return result.insertId
}

const findEleveById = async (id_eleve) => {
  const [rows] = await pool.query(
    `SELECT * FROM Eleve WHERE id_eleve = ?`, [id_eleve]
  )
  return rows[0]
}

const findEleveByUtilisateurId = async (utilisateur_id) => {
  const [rows] = await pool.query(
    `SELECT * FROM Eleve WHERE utilisateur_id = ?`, [utilisateur_id]
  )
  return rows[0]
}

const deleteEleve = async (id_eleve) => {
  await pool.query(`DELETE FROM Eleve WHERE id_eleve = ?`, [id_eleve])
}

const updateEleve = async (id_eleve, full_name, date_naissance, sexe, classe) => {
  await pool.query(
    `UPDATE Eleve SET full_name=?, date_naissance=?, sexe=?, classe=?
     WHERE id_eleve=?`,
    [full_name, date_naissance, sexe, classe, id_eleve]
  )
}

module.exports = { createEleve, findEleveById, findEleveByUtilisateurId, deleteEleve, updateEleve }