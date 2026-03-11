const { createUtilisateur, findByEmail } = require('../models/user.model')
const { createEleve } = require('../models/eleve.model')
const { hashPassword } = require('../utils/password.utils')
const { pool } = require('../db')

const creerCompteEleve = async ({ nom, prenom, email, mot_de_passe, date_naissance, classe }) => {

  const existing = await findByEmail(email)
  if (existing) {
    throw { status: 409, message: '❌ Cet email est déjà utilisé.' }
  }

  const hashedPassword = await hashPassword(mot_de_passe)

  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()

    const utilisateur_id = await createUtilisateur(nom, prenom, email, hashedPassword, 'Eleve')
    const id_eleve = await createEleve(utilisateur_id, nom, prenom, date_naissance, classe)

    await conn.commit()
    return { utilisateur_id, id_eleve }

  } catch (err) {
    await conn.rollback()
    throw err
  } finally {
    conn.release()
  }
}

module.exports = { creerCompteEleve }