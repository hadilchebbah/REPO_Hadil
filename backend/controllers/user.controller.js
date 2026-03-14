const { creerCompteEleve } = require('../services/user.service')

const creerCompteEleveHandler = async (req, res) => {
  const { full_name, email, mot_de_passe, date_naissance, sexe, classe } = req.body

  if (!full_name || !email || !mot_de_passe || !date_naissance || !sexe || !classe) {
    return res.status(400).json({ message: '❌ Tous les champs sont obligatoires.' })
  }

  try {
    const result = await creerCompteEleve({ full_name, email, mot_de_passe, date_naissance, sexe, classe })
    return res.status(201).json({
      message: '✅ Compte élève créé avec succès !',
      data: result
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      message: err.message || '❌ Erreur serveur.'
    })
  }
}

module.exports = { creerCompteEleveHandler }