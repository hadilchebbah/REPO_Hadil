const { listerElevesService, supprimerEleveAdminService } = require('../services/eleve.service')

const listerElevesHandler = async (req, res) => {
  const { full_name, classe, sexe, date_naissance } = req.query

  try {
    const eleves = await listerElevesService(full_name, classe, sexe, date_naissance)
    return res.status(200).json({
      message: 'Liste des élèves récupérée avec succès.',
      data: eleves
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      message: err.message || 'Erreur serveur.'
    })
  }
}

const supprimerEleveAdminHandler = async (req, res) => {
  const { id_eleve } = req.params

  try {
    await supprimerEleveAdminService(id_eleve)
    return res.status(200).json({
      message: 'Élève supprimé avec succès.'
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      message: err.message || ' Erreur serveur.'
    })
  }
}

module.exports = { listerElevesHandler, supprimerEleveAdminHandler }