const { listerModeles, choisirModele, ajouterModele } = require('../services/admin.service')

const listerModelesHandler = async (req, res) => {
  const demandeur_id = req.user.utilisateur_id
  try {
    const modeles = await listerModeles({ demandeur_id })
    return res.status(200).json({ message: '✅ Modèles récupérés !', data: modeles })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const choisirModeleHandler = async (req, res) => {
  const demandeur_id = req.user.utilisateur_id
  const modele_id    = parseInt(req.params.id)

  if (!modele_id) {
    return res.status(400).json({ message: '❌ ID modèle invalide.' })
  }

  try {
    const result = await choisirModele({ demandeur_id, modele_id })
    return res.status(200).json({
      message: `✅ Modèle "${result.version_id}" activé avec succès !`,
      data: result
    })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const ajouterModeleHandler = async (req, res) => {
  const demandeur_id             = req.user.utilisateur_id
  const { version_id, hyperparametres } = req.body

  if (!version_id) {
    return res.status(400).json({ message: '❌ version_id est obligatoire.' })
  }

  try {
    const result = await ajouterModele({ demandeur_id, version_id, hyperparametres })
    return res.status(201).json({
      message: `✅ Modèle "${result.version_id}" ajouté avec succès !`,
      data: result
    })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

module.exports = { listerModelesHandler, choisirModeleHandler, ajouterModeleHandler }