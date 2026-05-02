const { findByEmail, findById, updateMotDePasse } = require('../models/user.model')
const { comparePassword, hashPassword } = require('../utils/password.utils')
const { generateToken } = require('../utils/token.utils')
const { saveCode, findCode, marquerUtilise } = require('../models/reinitialisation.model')
const { envoyerCodeReinitialisation } = require('../utils/email.utils')
const { pool } = require('../db')  // ✅ importé en haut

const login = async ({ email, mot_de_passe }) => {
  const user = await findByEmail(email)
  if (!user) throw { status: 404, message: '❌ Email ou mot de passe incorrect.' }

  // ✅ Bloquer si compte non vérifié
  if (!user.est_verifie) {
    throw { status: 403, message: '❌ Veuillez vérifier votre email avant de vous connecter.' }
  }

  const isMatch = await comparePassword(mot_de_passe, user.mot_de_passe)
  if (!isMatch) throw { status: 401, message: '❌ Email ou mot de passe incorrect.' }

  // ─── Détecter le rôle ─────────────────────────────────────────────────────
  let role = 'eleve'

  const [admin] = await pool.query(
    `SELECT id_adm FROM Administrateur WHERE utilisateur_id = ?`,
    [user.utilisateur_id]
  )
  if (admin.length > 0) role = 'admin'

  const [etab] = await pool.query(
    `SELECT id_etab FROM Etablissement WHERE utilisateur_id = ?`,
    [user.utilisateur_id]
  )
  if (etab.length > 0) role = 'etablissement'

  const token = generateToken({
    utilisateur_id: user.utilisateur_id,
    email: user.email,
    role
  })

  return {
    token,
    user: {
      utilisateur_id: user.utilisateur_id,
      full_name:      user.full_name,
      email:          user.email,
      role
    }
  }
}

const modifierMotDePasse = async ({ utilisateur_id, ancien_mot_de_passe, nouveau_mot_de_passe }) => {
  const user = await findById(utilisateur_id)
  if (!user) {
    throw { status: 404, message: '❌ Utilisateur introuvable.' }
  }

  const isMatch = await comparePassword(ancien_mot_de_passe, user.mot_de_passe)
  if (!isMatch) {
    throw { status: 401, message: '❌ Ancien mot de passe incorrect.' }
  }

  const isSame = await comparePassword(nouveau_mot_de_passe, user.mot_de_passe)
  if (isSame) {
    throw { status: 400, message: '❌ Le nouveau mot de passe doit être différent.' }
  }

  const hashedPassword = await hashPassword(nouveau_mot_de_passe)
  await updateMotDePasse(utilisateur_id, hashedPassword)
}

// Étape 1 — Envoyer le code par email
const demanderReinitialisation = async ({ email }) => {
  const user = await findByEmail(email)
  if (!user) {
    throw { status: 404, message: '❌ Aucun compte trouvé avec cet email.' }
  }

  const code = Math.floor(100000 + Math.random() * 900000).toString()
  await saveCode(user.utilisateur_id, code)
  await envoyerCodeReinitialisation(email, code)
}

// Étape 2 — Vérifier le code et changer le mot de passe
const reinitialiserMotDePasse = async ({ email, code, nouveau_mot_de_passe }) => {
  const record = await findCode(email, code)
  if (!record) {
    throw { status: 400, message: '❌ Code invalide ou expiré.' }
  }

  const hashedPassword = await hashPassword(nouveau_mot_de_passe)
  await updateMotDePasse(record.utilisateur_id, hashedPassword)
  await marquerUtilise(record.id)
}

// ✅ Vérification compte après inscription
const verifierCompte = async ({ email, code }) => {
  const record = await findCode(email, code)
  if (!record) {
    throw { status: 400, message: '❌ Code invalide ou expiré.' }
  }

  // ✅ Marquer le code utilisé
  await marquerUtilise(record.id)

  // ✅ Marquer le compte comme vérifié
  await pool.query(
    `UPDATE Utilisateur SET est_verifie = TRUE WHERE utilisateur_id = ?`,
    [record.utilisateur_id]
  )

  // ✅ Retourner token + user pour auto-login
  const user = await findByEmail(email)

  const token = generateToken({
    utilisateur_id: user.utilisateur_id,
    email:          user.email,
    role:           'eleve'
  })

  return {
    token,
    user: {
      utilisateur_id: user.utilisateur_id,
      full_name:      user.full_name,
      email:          user.email,
      role:           'eleve'
    }
  }
}

module.exports = { 
  login, 
  modifierMotDePasse, 
  demanderReinitialisation, 
  reinitialiserMotDePasse, 
  verifierCompte 
}