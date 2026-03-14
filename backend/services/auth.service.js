const { findByEmail } = require('../models/user.model')
const { comparePassword } = require('../utils/password.utils')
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

module.exports = { login }