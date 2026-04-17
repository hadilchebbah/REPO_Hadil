const { pool } = require('../db')

const saveCode = async (utilisateur_id, code) => {
  // Supprimer les anciens codes de cet utilisateur
  await pool.query(
    `DELETE FROM ReinitialisationMDP WHERE utilisateur_id = ?`,
    [utilisateur_id]
  )

  // Expire dans 15 minutes
  await pool.query(
    `INSERT INTO ReinitialisationMDP (utilisateur_id, code, expire_at)
     VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 15 MINUTE))`,
    [utilisateur_id, code]
  )
}

const findCode = async (email, code) => {
  const [rows] = await pool.query(
    `SELECT r.* FROM ReinitialisationMDP r
     JOIN Utilisateur u ON r.utilisateur_id = u.utilisateur_id
     WHERE u.email = ? AND r.code = ? AND r.utilise = FALSE AND r.expire_at > NOW()`,
    [email, code]
  )
  return rows[0]
}

const marquerUtilise = async (id) => {
  await pool.query(
    `UPDATE ReinitialisationMDP SET utilise = TRUE WHERE id = ?`, [id]
  )
}

module.exports = { saveCode, findCode, marquerUtilise }