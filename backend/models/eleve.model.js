const { pool } = require('../db')

const findEleveByUtilisateurId = async (utilisateur_id) => {
  const [rows] = await pool.query(
    'SELECT * FROM Eleve WHERE utilisateur_id = ?',
    [utilisateur_id]
  )
  return rows[0]
}

const createEleve = async (utilisateur_id, full_name, date_naissance, sexe, classe) => {
  const [result] = await pool.query(
    'INSERT INTO Eleve (utilisateur_id, full_name, date_naissance, sexe, classe) VALUES (?, ?, ?, ?, ?)',
    `INSERT INTO Eleve (utilisateur_id, full_name, date_naissance, sexe, classe)
     VALUES (?, ?, ?, ?, ?)`,
    [utilisateur_id, full_name, date_naissance, sexe, classe]
  )
  return result.insertId
}

const listerEleves = async (full_name, classe, sexe, date_naissance, page, limite) => {
  const offset = (page - 1) * limite
  let query = 'SELECT * FROM Eleve WHERE 1=1'
  const params = []

  if (full_name) {
    query += ' AND full_name LIKE ?'
    params.push(`%${full_name}%`)
  }
  if (classe) {
    query += ' AND classe = ?'
    params.push(classe)
  }
  if (sexe) {
    query += ' AND sexe = ?'
    params.push(sexe)
  }
  if (date_naissance) {
    query += ' AND date_naissance = ?'
    params.push(date_naissance)
  }

  query += ' LIMIT ? OFFSET ?'
  params.push(parseInt(limite), parseInt(offset))

  const [rows] = await pool.query(query, params)
  return rows
}

const supprimerEleveAdmin = async (id_eleve) => {
  const [result] = await pool.query(
    'DELETE FROM Eleve WHERE id_eleve = ?',
    [id_eleve]
  )
  return result.affectedRows
}

module.exports = { findEleveByUtilisateurId, createEleve, listerEleves, supprimerEleveAdmin }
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
