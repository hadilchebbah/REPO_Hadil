const { pool } = require('../db')

const getOrientation = async (filiere, note) => {
  const [rows] = await pool.query(
    `SELECT specialites FROM OrientationBac
     WHERE filiere = ? AND ? BETWEEN note_min AND note_max
     LIMIT 1`,
    [filiere, note]
  )
  return rows[0] || null
}

const getFilieres = async () => {
  const [rows] = await pool.query(
    `SELECT DISTINCT filiere FROM OrientationBac`
  )
  return rows.map(r => r.filiere)
}

module.exports = { getOrientation, getFilieres }