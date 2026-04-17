const { pool } = require('../db')

const createNotes = async (id_eleve, type_examen, moyenne_t1, moyenne_t2, moyenne_t3) => {
  const moyenne_calculee = ((moyenne_t1 + moyenne_t2 + moyenne_t3) / 3).toFixed(2)
  const [result] = await pool.query(
    `INSERT INTO Notes (id_eleve, type_examen, moyenne_t1, moyenne_t2, moyenne_t3, moyenne_calculee)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id_eleve, type_examen, moyenne_t1, moyenne_t2, moyenne_t3, moyenne_calculee]
  )
  return { notes_id: result.insertId, moyenne_calculee }
}

const findNotesByEleve = async (id_eleve) => {
  const [rows] = await pool.query(
    `SELECT * FROM Notes WHERE id_eleve = ?`, [id_eleve]
  )
  return rows
}

const findNotesById = async (notes_id) => {
  const [rows] = await pool.query(
    `SELECT * FROM Notes WHERE notes_id = ?`, [notes_id]
  )
  return rows[0]
}

const updateNotes = async (notes_id, moyenne_t1, moyenne_t2, moyenne_t3) => {
  const moyenne_calculee = ((moyenne_t1 + moyenne_t2 + moyenne_t3) / 3).toFixed(2)
  await pool.query(
    `UPDATE Notes SET moyenne_t1=?, moyenne_t2=?, moyenne_t3=?, moyenne_calculee=?
     WHERE notes_id=?`,
    [moyenne_t1, moyenne_t2, moyenne_t3, moyenne_calculee, notes_id]
  )
  return { moyenne_calculee }
}

const deleteNotes = async (notes_id) => {
  await pool.query(`DELETE FROM Notes WHERE notes_id = ?`, [notes_id])
}

module.exports = { createNotes, findNotesByEleve, findNotesById, updateNotes, deleteNotes }