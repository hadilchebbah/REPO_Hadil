const { pool } = require('../db')

const createEleve = async (utilisateur_id, full_name, date_naissance, sexe, classe) => {
  const [result] = await pool.query(
    `INSERT INTO Eleve (utilisateur_id, full_name, date_naissance, sexe, classe) VALUES (?, ?, ?, ?, ?)`,
    [utilisateur_id, full_name, date_naissance, sexe, classe]
  )
  return result.insertId
}

module.exports = { createEleve }