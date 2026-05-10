const path = require('path')
const fs = require('fs')
const { systemOverviewService, calculerTauxReussiteEchecService, genererVisualisationsService, exporterRapportPDFService, exporterRapportExcelService, genererRapportAnnuelService } = require('../services/rapport.service')

const systemOverviewHandler = async (req, res) => {
  const { utilisateur_id } = req.user

  try {
    const overview = await systemOverviewService(utilisateur_id)
    return res.status(200).json({
      message: '✅ Vue globale récupérée avec succès.',
      data: overview
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      message: err.message || '❌ Erreur serveur.'
    })
  }
}

const calculerTauxReussiteEchecHandler = async (req, res) => {
  const { utilisateur_id } = req.user

  try {
    const stats = await calculerTauxReussiteEchecService(utilisateur_id)
    return res.status(200).json({
      message: '✅ Statistiques calculées avec succès.',
      data: stats
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      message: err.message || '❌ Erreur serveur.'
    })
  }
}

const genererVisualisationsHandler = async (req, res) => {
  const { utilisateur_id } = req.user

  try {
    const visualisations = await genererVisualisationsService(utilisateur_id)
    return res.status(200).json({
      message: '✅ Visualisations générées avec succès.',
      data: visualisations
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      message: err.message || '❌ Erreur serveur.'
    })
  }
}

const exporterRapportPDFHandler = async (req, res) => {
  const { utilisateur_id } = req.user
  const { language } = req.query

  try {
    const cheminFichier = await exporterRapportPDFService(utilisateur_id, language)

    return res.download(cheminFichier, (err) => {
      if (err) {
        console.error('Erreur lors du téléchargement du PDF :', err)
      }

      fs.unlink(cheminFichier, (unlinkErr) => {
        if (unlinkErr) {
          console.error('Erreur lors de la suppression du PDF :', unlinkErr)
        }
      })
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      message: err.message || '❌ Erreur serveur.'
    })
  }
}

const exporterRapportExcelHandler = async (req, res) => {
  const { utilisateur_id } = req.user
  const { language } = req.query

  try {
    const cheminFichier = await exporterRapportExcelService(utilisateur_id, language)

    return res.download(cheminFichier, (err) => {
      if (err) {
        console.error('Erreur lors du téléchargement du fichier Excel :', err)
      }

      fs.unlink(cheminFichier, (unlinkErr) => {
        if (unlinkErr) {
          console.error('Erreur lors de la suppression du fichier Excel :', unlinkErr)
        }
      })
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      message: err.message || '❌ Erreur serveur.'
    })
  }
}

const genererRapportAnnuelHandler = async (req, res) => {
  const { utilisateur_id } = req.user
  const { annee } = req.query

  if (!annee) {
    return res.status(400).json({ message: '❌ L\'année est obligatoire.' })
  }

  try {
    const rapport = await genererRapportAnnuelService(utilisateur_id, annee)
    return res.status(200).json({
      message: '✅ Rapport annuel généré avec succès.',
      data: rapport
    })
  } catch (err) {
    return res.status(err.status || 500).json({
      message: err.message || '❌ Erreur serveur.'
    })
  }
}

module.exports = { systemOverviewHandler, calculerTauxReussiteEchecHandler, genererVisualisationsHandler, exporterRapportPDFHandler, exporterRapportExcelHandler, genererRapportAnnuelHandler }