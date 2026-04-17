const { pool } = require('../db')

const findAdminByUtilisateurId = async (utilisateur_id) => {
  const [rows] = await pool.query(
    'SELECT * FROM Administrateur WHERE utilisateur_id = ?',
    [utilisateur_id]
  )
  return rows[0]
}

module.exports = { findAdminByUtilisateurId }
const isAdministrateur = async (utilisateur_id) => {
  const [rows] = await pool.query(
    `SELECT * FROM Administrateur WHERE utilisateur_id = ?`, [utilisateur_id]
  )
  return rows.length > 0
}

module.exports = { isAdministrateur }
