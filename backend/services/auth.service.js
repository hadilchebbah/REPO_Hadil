const { findByEmail, findById, updateMotDePasse } = require('../models/user.model')
const { comparePassword, hashPassword } = require('../utils/password.utils')
const { generateToken } = require('../utils/token.utils')
const { saveCode, findCode, marquerUtilise } = require('../models/reinitialisation.model')
const { envoyerCodeReinitialisation } = require('../utils/email.utils')

const login = async ({ email, mot_de_passe }) => {
  const user = await findByEmail(email)
  if (!user) throw { status: 404, message: '❌ Email ou mot de passe incorrect.' }

  const isMatch = await comparePassword(mot_de_passe, user.mot_de_passe)
  if (!isMatch) throw { status: 401, message: '❌ Email ou mot de passe incorrect.' }

  // ─── Détecter le rôle ─────────────────────────────────────────────────────
  const { pool } = require('../db')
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
      role                            // 👈 rôle retourné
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

  // Générer un code à 6 chiffres
  const code = Math.floor(100000 + Math.random() * 900000).toString()

  // Sauvegarder le code en base
  await saveCode(user.utilisateur_id, code)

  // Envoyer le code par email
  await envoyerCodeReinitialisation(email, code)
}

// Étape 2 — Vérifier le code et changer le mot de passe
const reinitialiserMotDePasse = async ({ email, code, nouveau_mot_de_passe }) => {
  // Vérifier le code
  const record = await findCode(email, code)
  if (!record) {
    throw { status: 400, message: '❌ Code invalide ou expiré.' }
  }

  // Hasher le nouveau mot de passe
  const hashedPassword = await hashPassword(nouveau_mot_de_passe)

  // Mettre à jour le mot de passe
  await updateMotDePasse(record.utilisateur_id, hashedPassword)

  // Marquer le code comme utilisé
  await marquerUtilise(record.id)
}
const verifierCompte = async ({ email, code }) => {
  const record = await findCode(email, code)
  if (!record) {
    throw { status: 400, message: '❌ Code invalide ou expiré.' }
  }
  await marquerUtilise(record.id)
}

module.exports = { login, modifierMotDePasse, demanderReinitialisation, reinitialiserMotDePasse, verifierCompte }