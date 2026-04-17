const { pool } = require('../db')

const findEtabByUtilisateurId = async (utilisateur_id) => {
  const [rows] = await pool.query(
    'SELECT * FROM Etablissement WHERE utilisateur_id = ?',
    [utilisateur_id]
  )
  return rows[0]
}

const creerEtablissement = async (utilisateur_id, nom, adresse, wilaya, telephone, type) => {
  const [result] = await pool.query(
    'INSERT INTO Etablissement (utilisateur_id, nom, adresse, wilaya, telephone, type) VALUES (?, ?, ?, ?, ?, ?)',
    [utilisateur_id, nom, adresse, wilaya, telephone, type]
  )
  return result
}

const listerEtablissements = async (wilaya, nom, adresse, telephone, type, page, limite) => {
  const offset = (page - 1) * limite
  let query = 'SELECT * FROM Etablissement WHERE 1=1'
  const params = []

  if (wilaya) {
    query += ' AND wilaya = ?'
    params.push(wilaya)
  }
  if (nom) {
    query += ' AND nom LIKE ?'
    params.push(`%${nom}%`)
  }
  if (adresse) {
    query += ' AND adresse LIKE ?'
    params.push(`%${adresse}%`)
  }
  if (telephone) {
    query += ' AND telephone = ?'
    params.push(telephone)
  }
  if (type) {
    query += ' AND type = ?'
    params.push(type)
  }

  query += ' LIMIT ? OFFSET ?'
  params.push(parseInt(limite), parseInt(offset))

  const [rows] = await pool.query(query, params)
  return rows
}

const modifierEtablissement = async (id_etab, nom, adresse, wilaya, telephone, type) => {
  const [result] = await pool.query(
    'UPDATE Etablissement SET nom=?, adresse=?, wilaya=?, telephone=?, type=? WHERE id_etab=?',
    [nom, adresse, wilaya, telephone, type, id_etab]
  )
  return result
}

const supprimerEtablissement = async (id_etab) => {
  const [result] = await pool.query(
    'DELETE FROM Etablissement WHERE id_etab=?',
    [id_etab]
  )
  return result
}

module.exports = { findEtabByUtilisateurId, creerEtablissement, listerEtablissements, modifierEtablissement, supprimerEtablissement }