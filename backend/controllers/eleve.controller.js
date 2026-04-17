const { listerElevesService, supprimerEleveAdminService } = require('../services/eleve.service')

const listerElevesHandler = async (req, res) => {
  const { full_name, classe, sexe, date_naissance, page, limite } = req.query
  const { utilisateur_id } = req.user

  try {
    const eleves = await listerElevesService(utilisateur_id, full_name, classe, sexe, date_naissance, page, limite)
    return res.status(200).json({
      message: '✅ Liste des élèves récupérée avec succès.',
      page: parseInt(page) || 1,
      limite: parseInt(limite) || 20,
      data: eleves
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      message: err.message || '❌ Erreur serveur.'
    })
  }
}

const supprimerEleveAdminHandler = async (req, res) => {
  const { id_eleve } = req.params
  const { utilisateur_id } = req.user

  try {
    await supprimerEleveAdminService(utilisateur_id, id_eleve)
    return res.status(200).json({
      message: '✅ Élève supprimé avec succès.'
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      message: err.message || '❌ Erreur serveur.'
    })
  }
}

module.exports = { listerElevesHandler, supprimerEleveAdminHandler }