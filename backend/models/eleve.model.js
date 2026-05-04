const { pool } = require('../db')

const createEleve = async (utilisateur_id, full_name, date_naissance, sexe, classe) => {
  const [result] = await pool.query(
    `INSERT INTO Eleve (utilisateur_id, full_name, date_naissance, sexe, classe)
     VALUES (?, ?, ?, ?, ?)`,
    [utilisateur_id, full_name, date_naissance, sexe, classe]
  )
  return result.insertId
}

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

const listerEleves = async (full_name, classe, sexe, date_naissance, page, limite) => {
  const offset = (page - 1) * limite
  let query  = 'SELECT * FROM Eleve WHERE 1=1'
  const params = []

  if (full_name)      { query += ' AND full_name LIKE ?';      params.push(`%${full_name}%`) }
  if (classe)         { query += ' AND classe = ?';            params.push(classe) }
  if (sexe)           { query += ' AND sexe = ?';              params.push(sexe) }
  if (date_naissance) { query += ' AND date_naissance = ?';    params.push(date_naissance) }

  query += ' LIMIT ? OFFSET ?'
  params.push(parseInt(limite), parseInt(offset))

  const [rows] = await pool.query(query, params)
  return rows
}

const supprimerEleveAdmin = async (id_eleve) => {
  // 1. Récupérer l'utilisateur_id lié à cet élève
  const [rows] = await pool.query(          // ✅ pool, pas db
    'SELECT utilisateur_id FROM Eleve WHERE id_eleve = ?',
    [id_eleve]
  )
  if (rows.length === 0) return 0

  const utilisateur_id = rows[0].utilisateur_id
  const conn = await pool.getConnection()

  try {
    await conn.beginTransaction()

    // 2. Supprimer dans l'ordre pour respecter les FK
    await conn.query('DELETE FROM ReinitialisationMDP WHERE utilisateur_id = ?', [utilisateur_id])
    await conn.query('DELETE FROM Notes WHERE id_eleve = ?', [id_eleve])
    await conn.query('DELETE FROM Prediction WHERE id_eleve = ?', [id_eleve])
    await conn.query('DELETE FROM Eleve WHERE id_eleve = ?', [id_eleve])
    await conn.query('DELETE FROM Utilisateur WHERE utilisateur_id = ?', [utilisateur_id])

    await conn.commit()
    return 1
  } catch (err) {
    await conn.rollback()
    throw err
  } finally {
    conn.release()
  }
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

module.exports = {
  createEleve,
  findEleveById,
  findEleveByUtilisateurId,
  listerEleves,
  supprimerEleveAdmin,
  deleteEleve,
  updateEleve
}