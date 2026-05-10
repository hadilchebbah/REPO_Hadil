const {
  importerEtPredire,
  historiqueDatasets,
  predictionsDatasetFiltres,
  detailPredictionEleve,
  supprimerDataset
} = require('../services/dataset.service')

const importerFichierHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  if (!req.file) return res.status(400).json({ message: '❌ Fichier obligatoire.' })
  try {
    const result = await importerEtPredire({
      utilisateur_id,
      filePath:     req.file.path,
      originalName: req.file.originalname
    })
    return res.status(201).json({
      message: `✅ ${result.predictions_reussies} prédictions générées !`,
      data: result
    })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const historiqueHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  const { nom_fichier, format_fichier, date, page, limit } = req.query
  try {
    const result = await historiqueDatasets({ utilisateur_id, nom_fichier, format_fichier, date, page, limit })
    return res.status(200).json({ message: '✅ Historique récupéré !', data: result })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const predictionsDatasetHandler = async (req, res) => {
  const utilisateur_id   = req.user.utilisateur_id
  const dataset_id       = parseInt(req.params.id)
  const { full_name, moyenne_min, moyenne_max, statut, page, limit } = req.query
  try {
    const result = await predictionsDatasetFiltres({
      utilisateur_id, dataset_id,
      full_name, moyenne_min, moyenne_max, statut, page, limit
    })
    return res.status(200).json({ message: '✅ Prédictions récupérées !', data: result })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const detailPredictionHandler = async (req, res) => {
  const utilisateur_id     = req.user.utilisateur_id
  const prediction_etab_id = parseInt(req.params.id)
  try {
    const result = await detailPredictionEleve({ utilisateur_id, prediction_etab_id })
    return res.status(200).json({ message: '✅ Détail récupéré !', data: result })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const supprimerDatasetHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  const dataset_id     = parseInt(req.params.id)
  try {
    await supprimerDataset({ utilisateur_id, dataset_id })
    return res.status(200).json({ message: '✅ Dataset supprimé avec succès !' })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

module.exports = {
  importerFichierHandler,
  historiqueHandler,
  predictionsDatasetHandler,
  detailPredictionHandler,
  supprimerDatasetHandler
}