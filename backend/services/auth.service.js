const { findByEmail, findById, updateMotDePasse } = require('../models/user.model')
const { comparePassword, hashPassword } = require('../utils/password.utils')
const { generateToken } = require('../utils/token.utils')

const login = async ({ email, mot_de_passe }) => {
  const user = await findByEmail(email)
  if (!user) {
    throw { status: 404, message: '❌ Email ou mot de passe incorrect.' }
  }

  const isMatch = await comparePassword(mot_de_passe, user.mot_de_passe)
  if (!isMatch) {
    throw { status: 401, message: '❌ Email ou mot de passe incorrect.' }
  }

  const token = generateToken({
    utilisateur_id: user.utilisateur_id,
    email: user.email
  })

  return {
    token,
    user: {
      utilisateur_id: user.utilisateur_id,
      full_name: user.full_name,
      email: user.email
    }
  }
}

const modifierMotDePasse = async ({ utilisateur_id, ancien_mot_de_passe, nouveau_mot_de_passe }) => {

  // Récupérer l'utilisateur
  const user = await findById(utilisateur_id)
  if (!user) {
    throw { status: 404, message: '❌ Utilisateur introuvable.' }
  }

  // Vérifier l'ancien mot de passe
  const isMatch = await comparePassword(ancien_mot_de_passe, user.mot_de_passe)
  if (!isMatch) {
    throw { status: 401, message: '❌ Ancien mot de passe incorrect.' }
  }

  // Vérifier que le nouveau mot de passe est différent
  const isSame = await comparePassword(nouveau_mot_de_passe, user.mot_de_passe)
  if (isSame) {
    throw { status: 400, message: '❌ Le nouveau mot de passe doit être différent.' }
  }

  // Hasher et sauvegarder
  const hashedPassword = await hashPassword(nouveau_mot_de_passe)
  await updateMotDePasse(utilisateur_id, hashedPassword)
}

module.exports = { login, modifierMotDePasse }