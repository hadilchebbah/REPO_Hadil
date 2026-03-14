const { login } = require('../services/auth.service')

const loginHandler = async (req, res) => {
  const { email, mot_de_passe } = req.body

  if (!email || !mot_de_passe) {
    return res.status(400).json({ message: '❌ Email et mot de passe sont obligatoires.' })
  }

  try {
    const result = await login({ email, mot_de_passe })
    return res.status(200).json({
      message: '✅ Connexion réussie !',
      data: result
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      message: err.message || '❌ Erreur serveur.'
    })
  }
}

module.exports = { loginHandler }