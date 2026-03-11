const { pool } = require('../db')

const createUtilisateur = async (nom, prenom, email, mot_de_passe, role) => {
  const [result] = await pool.query(
    `INSERT INTO Utilisateur (nom, prenom, email, mot_de_passe, role)
     VALUES (?, ?, ?, ?, ?)`,
    [nom, prenom, email, mot_de_passe, role]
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