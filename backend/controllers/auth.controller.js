const { login, modifierMotDePasse, demanderReinitialisation, reinitialiserMotDePasse, verifierCompte } = require('../services/auth.service')

const loginHandler = async (req, res) => {
  const { email, mot_de_passe } = req.body
  if (!email || !mot_de_passe)
    return res.status(400).json({ message: '❌ Email et mot de passe sont obligatoires.' })
  try {
    const result = await login({ email, mot_de_passe })
    return res.status(200).json({ message: '✅ Connexion réussie !', data: result })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const modifierMotDePasseHandler = async (req, res) => {
  const { ancien_mot_de_passe, nouveau_mot_de_passe } = req.body
  const utilisateur_id = req.params.id
  if (!ancien_mot_de_passe || !nouveau_mot_de_passe)
    return res.status(400).json({ message: '❌ Tous les champs sont obligatoires.' })
  if (nouveau_mot_de_passe.length < 6)
    return res.status(400).json({ message: '❌ Le nouveau mot de passe doit contenir au moins 6 caractères.' })
  try {
    await modifierMotDePasse({ utilisateur_id, ancien_mot_de_passe, nouveau_mot_de_passe })
    return res.status(200).json({ message: '✅ Mot de passe modifié avec succès !' })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const demanderReinitialisationHandler = async (req, res) => {
  const { email } = req.body
  if (!email) return res.status(400).json({ message: '❌ Email obligatoire.' })
  try {
    await demanderReinitialisation({ email })
    return res.status(200).json({ message: '✅ Code envoyé sur votre email !' })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const reinitialiserMotDePasseHandler = async (req, res) => {
  const { email, code, nouveau_mot_de_passe } = req.body
  if (!email || !code || !nouveau_mot_de_passe)
    return res.status(400).json({ message: '❌ Tous les champs sont obligatoires.' })
  if (nouveau_mot_de_passe.length < 6)
    return res.status(400).json({ message: '❌ Le mot de passe doit contenir au moins 6 caractères.' })
  try {
    await reinitialiserMotDePasse({ email, code, nouveau_mot_de_passe })
    return res.status(200).json({ message: '✅ Mot de passe réinitialisé avec succès !' })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const verifierCompteHandler = async (req, res) => {
  const { email, code } = req.body
  if (!email || !code)
    return res.status(400).json({ message: '❌ Email et code obligatoires.' })
  try {
    const result = await verifierCompte({ email, code })
    return res.status(200).json({ 
      message: '✅ Compte vérifié avec succès !',
      data: result  // ✅ token + user retournés
    })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

module.exports = {
  loginHandler,
  modifierMotDePasseHandler,
  demanderReinitialisationHandler,
  reinitialiserMotDePasseHandler,
  verifierCompteHandler
}