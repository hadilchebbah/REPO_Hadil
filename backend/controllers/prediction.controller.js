const { saisirNotes, consulterNotes, modifierNotes,
        historiqueEleve, supprimerPrediction }  = require('../services/prediction.service')

// ─── saisirNotesHandler (déjà existant) ──────────────────────────────────────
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

// ─── consulterNotesHandler (déjà existant) ───────────────────────────────────
const consulterNotesHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  try {
    const notes = await consulterNotes({ utilisateur_id })
    return res.status(200).json({ message: '✅ Notes récupérées !', data: notes })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

// ─── modifierNotesHandler (déjà existant) ────────────────────────────────────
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

// ─── historiqueEleveHandler (NOUVEAU) ────────────────────────────────────────
const historiqueEleveHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id

  // Filtres depuis query params : /historique?type_examen=BAC&statut=Admis&date=2025-04&page=1
  const { type_examen, statut, date, page, limit } = req.query

  try {
    const result = await historiqueEleve({ utilisateur_id, type_examen, statut, date, page, limit })
    return res.status(200).json({
      message: '✅ Historique récupéré avec succès !',
      data: result
    })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

// ─── supprimerPredictionHandler (NOUVEAU) ─────────────────────────────────────
const supprimerPredictionHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  const prediction_id  = parseInt(req.params.id)

  if (!prediction_id) {
    return res.status(400).json({ message: '❌ ID prédiction invalide.' })
  }

  try {
    await supprimerPrediction({ utilisateur_id, prediction_id })
    return res.status(200).json({ message: '✅ Prédiction supprimée avec succès !' })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

module.exports = {
  saisirNotesHandler,
  consulterNotesHandler,
  modifierNotesHandler,
  historiqueEleveHandler,
  supprimerPredictionHandler
}