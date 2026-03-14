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

module.exports = { createUtilisateur, findByEmail }