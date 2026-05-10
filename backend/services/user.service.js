const { createUtilisateur, findByEmail, findById, updateProfil, deleteUtilisateur } = require('../models/user.model')
const { createEleve, findEleveById, findEleveByUtilisateurId, deleteEleve, updateEleve } = require('../models/eleve.model')
const { createEtablissement } = require('../models/etablissement.model')
const { isAdministrateur } = require('../models/administrateur.model')
const { hashPassword } = require('../utils/password.utils')
const { saveCode } = require('../models/reinitialisation.model')
const { envoyerCodeReinitialisation } = require('../utils/email.utils')
const { pool } = require('../db')

const creerCompteEleve = async ({ full_name, email, mot_de_passe, date_naissance, sexe, classe }) => {
  const existing = await findByEmail(email)
  if (existing) throw { status: 409, message: '❌ Cet email est déjà utilisé.' }

  const hashedPassword = await hashPassword(mot_de_passe)
  const conn = await pool.getConnection()
  let utilisateur_id, id_eleve

  try {
    await conn.beginTransaction()
    utilisateur_id = await createUtilisateur(full_name, email, hashedPassword)
    id_eleve = await createEleve(utilisateur_id, full_name, date_naissance, sexe, classe)
    await conn.commit()
  } catch (err) {
    await conn.rollback()
    throw err
  } finally {
    conn.release()
  }

  const code = Math.floor(100000 + Math.random() * 900000).toString()
  await saveCode(utilisateur_id, code)
  await envoyerCodeReinitialisation(email, code)

  return { utilisateur_id, id_eleve }
}

const creerCompteEtablissement = async ({ full_name, email, mot_de_passe, nom, adresse, wilaya, telephone, type }) => {
  const existing = await findByEmail(email)
  if (existing) throw { status: 409, message: '❌ Cet email est déjà utilisé.' }

  const hashedPassword = await hashPassword(mot_de_passe)
  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()

    // ✅ FIX : INSERT directement avec est_verifie = 1 via conn (même connexion/transaction)
    const [result] = await conn.query(
      `INSERT INTO Utilisateur (full_name, email, mot_de_passe, est_verifie) VALUES (?, ?, ?, 1)`,
      [full_name, email, hashedPassword]
    )
    const utilisateur_id = result.insertId

    const [etabResult] = await conn.query(
      `INSERT INTO Etablissement (utilisateur_id, nom, adresse, wilaya, telephone, type) VALUES (?, ?, ?, ?, ?, ?)`,
      [utilisateur_id, nom, adresse || '', wilaya, telephone, type || 'LYCEE']
    )
    const id_etab = etabResult.insertId

    await conn.commit()
    return { utilisateur_id, id_etab }
  } catch (err) {
    await conn.rollback()
    throw err
  } finally {
    conn.release()
  }
}

const supprimerCompteEleve = async ({ id_eleve, demandeur_id }) => {
  const eleve = await findEleveById(id_eleve)
  if (!eleve) throw { status: 404, message: '❌ Élève introuvable.' }

  const estAdmin = await isAdministrateur(parseInt(demandeur_id))
  const estProprietaire = eleve.utilisateur_id === parseInt(demandeur_id)
  if (!estAdmin && !estProprietaire)
    throw { status: 403, message: '❌ Vous n\'êtes pas autorisé à supprimer ce compte.' }

  const utilisateur_id = eleve.utilisateur_id
  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()

    // ✅ Tout via conn dans la même transaction
    await conn.query(`DELETE FROM ReinitialisationMDP WHERE utilisateur_id = ?`, [utilisateur_id])
    await conn.query(`DELETE FROM Notes WHERE id_eleve = ?`, [id_eleve])
    await conn.query(`DELETE FROM Prediction WHERE id_eleve = ?`, [id_eleve])
    await conn.query(`DELETE FROM Eleve WHERE id_eleve = ?`, [id_eleve])
    await conn.query(`DELETE FROM Utilisateur WHERE utilisateur_id = ?`, [utilisateur_id])

    await conn.commit()
  } catch (err) {
    await conn.rollback()
    throw err
  } finally {
    conn.release()
  }
}

const miseAJourProfil = async ({ utilisateur_id, full_name, email, date_naissance, sexe, classe }) => {
  const user = await findById(utilisateur_id)
  if (!user) throw { status: 404, message: '❌ Utilisateur introuvable.' }

  if (email && email !== user.email) {
    const existing = await findByEmail(email)
    if (existing) throw { status: 409, message: '❌ Cet email est déjà utilisé.' }
  }

  const conn = await pool.getConnection()
  try {
    await conn.beginTransaction()
    await updateProfil(utilisateur_id, full_name || user.full_name, email || user.email)

    const eleve = await findEleveByUtilisateurId(utilisateur_id)
    if (eleve) {
      await updateEleve(
        eleve.id_eleve,
        full_name || eleve.full_name,
        date_naissance || eleve.date_naissance,
        sexe || eleve.sexe,
        classe || eleve.classe
      )
    }

    await conn.commit()
    return { utilisateur_id, full_name: full_name || user.full_name, email: email || user.email }
  } catch (err) {
    await conn.rollback()
    throw err
  } finally {
    conn.release()
  }
}

module.exports = { creerCompteEleve, creerCompteEtablissement, supprimerCompteEleve, miseAJourProfil }