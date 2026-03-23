const { pool } = require('../db')

const creerEtablissement = async (utilisateur_id, nom, adresse, wilaya, telephone) => {
  const [result] = await pool.query(
     `INSERT INTO Etablissement (utilisateur_id, nom, adresse, wilaya, telephone)
     VALUES (?, ?, ?, ?, ?)`,
    [utilisateur_id, nom, adresse, wilaya, telephone]
  )
  return result
}


const listerEtablissements = async (wilaya = null, nom = null, adresse = null, telephone = null) => {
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

  const [rows] = await pool.query(query, params)
  return rows
}

const modifierEtablissement = async (id_etab, nom, adresse, wilaya, telephone) => {
  const [result] = await pool.query(
    'UPDATE Etablissement SET nom=?, adresse=?, wilaya=?, telephone=? WHERE id_etab=?',
    [nom, adresse, wilaya, telephone, id_etab]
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

module.exports = { creerEtablissement, listerEtablissements, modifierEtablissement, supprimerEtablissement }