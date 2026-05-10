const { pool } = require('../db')

const createUtilisateur = async (full_name, email, mot_de_passe) => {
  const [result] = await pool.query(
    `INSERT INTO Utilisateur (full_name, email, mot_de_passe) VALUES (?, ?, ?)`,
    [full_name, email, mot_de_passe]
  )
  return result.insertId
}

const findByEmail = async (email) => {
  const [rows] = await pool.query(
    `SELECT * FROM Utilisateur WHERE email = ?`, [email]
  )
  return rows[0]
}

const findById = async (utilisateur_id) => {
  const [rows] = await pool.query(
    `SELECT * FROM Utilisateur WHERE utilisateur_id = ?`, [utilisateur_id]
  )
  return rows[0]
}

const updateMotDePasse = async (utilisateur_id, nouveau_mot_de_passe) => {
  await pool.query(
    `UPDATE Utilisateur SET mot_de_passe = ? WHERE utilisateur_id = ?`,
    [nouveau_mot_de_passe, utilisateur_id]
  )
}

const updateProfil = async (utilisateur_id, full_name, email) => {
  await pool.query(
    `UPDATE Utilisateur SET full_name=?, email=? WHERE utilisateur_id=?`,
    [full_name, email, utilisateur_id]
  )
}

const deleteUtilisateur = async (utilisateur_id) => {
  await pool.query(
    `DELETE FROM Utilisateur WHERE utilisateur_id = ?`, [utilisateur_id]
  )
}

module.exports = { createUtilisateur, findByEmail, findById, updateMotDePasse, updateProfil, deleteUtilisateur }