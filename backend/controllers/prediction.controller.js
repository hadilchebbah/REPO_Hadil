const fs = require('fs')
const { saisirNotes, consulterNotes, modifierNotes,
        genererPrediction, historiqueEleve,
        supprimerPrediction, exporterHistoriquePredictionsPDF }  = require('../services/prediction.service')

const saisirNotesHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  const { type_examen, moyenne_t1, moyenne_t2, moyenne_t3 } = req.body
  if (!type_examen || moyenne_t1 === undefined || moyenne_t2 === undefined || moyenne_t3 === undefined)
    return res.status(400).json({ message: '❌ Tous les champs sont obligatoires.' })
  if (!['BEM', 'BAC'].includes(type_examen))
    return res.status(400).json({ message: '❌ type_examen doit être BEM ou BAC.' })
  try {
    const result = await saisirNotes({ utilisateur_id, type_examen, moyenne_t1, moyenne_t2, moyenne_t3 })
    return res.status(201).json({ message: '✅ Notes saisies avec succès !', data: result })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const consulterNotesHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  try {
    const notes = await consulterNotes({ utilisateur_id })
    return res.status(200).json({ message: '✅ Notes récupérées !', data: notes })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const modifierNotesHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  const { type_examen, moyenne_t1, moyenne_t2, moyenne_t3 } = req.body
  if (!type_examen || moyenne_t1 === undefined || moyenne_t2 === undefined || moyenne_t3 === undefined)
    return res.status(400).json({ message: '❌ Tous les champs sont obligatoires.' })
  if (!['BEM', 'BAC'].includes(type_examen))
    return res.status(400).json({ message: '❌ type_examen doit être BEM ou BAC.' })
  if (isNaN(moyenne_t1) || isNaN(moyenne_t2) || isNaN(moyenne_t3))
    return res.status(400).json({ message: '❌ Les moyennes doivent être des nombres.' })
  try {
    const result = await modifierNotes({ utilisateur_id, type_examen, moyenne_t1: parseFloat(moyenne_t1), moyenne_t2: parseFloat(moyenne_t2), moyenne_t3: parseFloat(moyenne_t3) })
    return res.status(200).json({ message: '✅ Notes modifiées avec succès !', data: result })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

// ─── genererPredictionHandler (NOUVEAU) ──────────────────────────────────────
const genererPredictionHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  const { type_examen, language } = req.body

  if (!type_examen || !['BEM', 'BAC'].includes(type_examen))
    return res.status(400).json({ message: '❌ type_examen doit être BEM ou BAC.' })

  try {
    const result = await genererPrediction({ utilisateur_id, type_examen, language })
    return res.status(200).json({ message: '✅ Prédiction générée avec succès !', data: result })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const historiqueEleveHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  const { type_examen, statut, date, page, limit } = req.query
  try {
    const result = await historiqueEleve({ utilisateur_id, type_examen, statut, date, page, limit })
    return res.status(200).json({ message: '✅ Historique récupéré avec succès !', data: result })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const supprimerPredictionHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  const prediction_id  = parseInt(req.params.id)
  if (!prediction_id)
    return res.status(400).json({ message: '❌ ID prédiction invalide.' })
  try {
    await supprimerPrediction({ utilisateur_id, prediction_id })
    return res.status(200).json({ message: '✅ Prédiction supprimée avec succès !' })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}
const predirePublicHandler = async (req, res) => {
  const { type_examen, moyenne_t1, moyenne_t2, moyenne_t3, language } = req.body

  if (!type_examen || moyenne_t1 === undefined || moyenne_t2 === undefined || moyenne_t3 === undefined)
    return res.status(400).json({ message: '❌ Tous les champs sont obligatoires.' })

  if (!['BEM', 'BAC'].includes(type_examen))
    return res.status(400).json({ message: '❌ type_examen doit être BEM ou BAC.' })

  try {
    const { getModeleActif, appellerML } = require('../services/ml.service')

    const modele = await getModeleActif()
    console.log('🔍 Modèle actif:', modele)

    const prediction = await appellerML(
      parseFloat(moyenne_t1),
      parseFloat(moyenne_t2),
      parseFloat(moyenne_t3),
      modele.version_id,   // ✅ colonne correcte
      type_examen,
      language || 'fr'
    )

    return res.status(200).json({ message: '✅ Prédiction générée !', data: prediction })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}
const exporterHistoriquePredictionsPDFHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  const { language } = req.query

  try {
    const cheminFichier = await exporterHistoriquePredictionsPDF({ utilisateur_id, language })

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


module.exports = {
  saisirNotesHandler,
  consulterNotesHandler,
  modifierNotesHandler,
  genererPredictionHandler,
  historiqueEleveHandler,
  supprimerPredictionHandler,
  predirePublicHandler,
  exporterHistoriquePredictionsPDFHandler
}