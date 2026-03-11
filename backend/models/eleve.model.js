const { pool } = require('../db')

const createEleve = async (utilisateur_id, nom, prenom, date_naissance, classe) => {
  const [result] = await pool.query(
    `INSERT INTO Eleve (utilisateur_id, nom, prenom, date_naissance, classe)
     VALUES (?, ?, ?, ?, ?)`,
    [utilisateur_id, nom, prenom, date_naissance, classe]
  )
  return result.insertId
}

module.exports = { createEleve }