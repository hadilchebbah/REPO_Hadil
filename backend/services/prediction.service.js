const { createNotes, findNotesByEleve, updateNotes }      = require('../models/notes.model')
const { findEleveByUtilisateurId }                        = require('../models/eleve.model')
const { findPredictionsByEleve, deletePrediction,
        findPredictionById, createPrediction, getAllPredictionsByEleve } = require('../models/prediction.model')
const { getModeleActif, appellerML }                      = require('./ml.service')
const { exporterPDFFromHtml }                              = require('../utils/exportFile.utils')

// ─── saisirNotes ─────────────────────────────────────────────────────────────
const saisirNotes = async ({ utilisateur_id, type_examen, moyenne_t1, moyenne_t2, moyenne_t3 }) => {
  const eleve = await findEleveByUtilisateurId(utilisateur_id)
  if (!eleve) throw { status: 404, message: '❌ Élève introuvable.' }

  for (const m of [moyenne_t1, moyenne_t2, moyenne_t3]) {
    if (m < 0 || m > 20) throw { status: 400, message: '❌ Les moyennes doivent être entre 0 et 20.' }
  }

  const existingNotes = await findNotesByEleve(eleve.id_eleve)
  const alreadyExists = existingNotes.find(n => n.type_examen === type_examen)
  if (alreadyExists) throw { status: 409, message: `❌ Notes pour ${type_examen} déjà existantes.` }

  const result = await createNotes(eleve.id_eleve, type_examen, moyenne_t1, moyenne_t2, moyenne_t3)
  return { id_eleve: eleve.id_eleve, type_examen, moyenne_t1, moyenne_t2, moyenne_t3, moyenne_calculee: result.moyenne_calculee }
}

// ─── consulterNotes ───────────────────────────────────────────────────────────
const consulterNotes = async ({ utilisateur_id }) => {
  const eleve = await findEleveByUtilisateurId(utilisateur_id)
  if (!eleve) throw { status: 404, message: '❌ Élève introuvable.' }
  return await findNotesByEleve(eleve.id_eleve)
}

// ─── modifierNotes ────────────────────────────────────────────────────────────
const modifierNotes = async ({ utilisateur_id, type_examen, moyenne_t1, moyenne_t2, moyenne_t3 }) => {
  const eleve = await findEleveByUtilisateurId(utilisateur_id)
  if (!eleve) throw { status: 404, message: '❌ Élève introuvable.' }

  for (const m of [moyenne_t1, moyenne_t2, moyenne_t3]) {
    if (m < 0 || m > 20) throw { status: 400, message: '❌ Les moyennes doivent être entre 0 et 20.' }
  }

  const existingNotes = await findNotesByEleve(eleve.id_eleve)
  const notesAModifier = existingNotes.find(n => n.type_examen === type_examen)
  if (!notesAModifier) throw { status: 404, message: `❌ Aucune note pour ${type_examen}.` }

  const { moyenne_calculee } = await updateNotes(notesAModifier.notes_id, moyenne_t1, moyenne_t2, moyenne_t3)
  return { notes_id: notesAModifier.notes_id, id_eleve: eleve.id_eleve, type_examen, moyenne_t1, moyenne_t2, moyenne_t3, moyenne_calculee }
}

// ─── genererPrediction (NOUVEAU) ──────────────────────────────────────────────
const genererPrediction = async ({ utilisateur_id, type_examen, language = 'fr' }) => {

  // 1. Récupérer l'élève
  const eleve = await findEleveByUtilisateurId(utilisateur_id)
  if (!eleve) throw { status: 404, message: '❌ Élève introuvable.' }

  // 2. Récupérer ses notes pour ce type d'examen
  const notes = await findNotesByEleve(eleve.id_eleve)
  const noteExamen = notes.find(n => n.type_examen === type_examen)
  if (!noteExamen) throw { status: 404, message: '❌ Notes introuvables. Veuillez d\'abord saisir vos notes.' }

  // 3. Récupérer le modèle actif depuis la base
  const modele = await getModeleActif()

  // 4. Appeler Flask ML API
  const mlResult = await appellerML(
    noteExamen.moyenne_t1,
    noteExamen.moyenne_t2,
    noteExamen.moyenne_t3,
    modele.version_id,
    type_examen,
    language
  )

  // 5. Sauvegarder la prédiction en base
  const prediction_id = await createPrediction(
    eleve.id_eleve,
    modele.modele_id,
    type_examen,
    mlResult.moyenne_finale_predite,
    mlResult.mention,
    mlResult.statut,
    mlResult.message
  )

  return {
    prediction_id,
    type_examen,
    moyenne_finale_predite: mlResult.moyenne_finale_predite,
    mention:                mlResult.mention,
    statut:                 mlResult.statut,
    message:                mlResult.message,
    model_used:             mlResult.model_used
  }
}

// ─── historiqueEleve ──────────────────────────────────────────────────────────
const historiqueEleve = async ({ utilisateur_id, type_examen, statut, date, page, limit }) => {
  const eleve = await findEleveByUtilisateurId(utilisateur_id)
  if (!eleve) throw { status: 404, message: '❌ Élève introuvable.' }

  if (type_examen && !['BEM', 'BAC'].includes(type_examen))
    throw { status: 400, message: '❌ type_examen doit être BEM ou BAC.' }

  if (statut && !['Admis', 'Ajourné'].includes(statut))
    throw { status: 400, message: '❌ statut doit être Admis ou Ajourné.' }

  const currentPage  = parseInt(page)  || 1
  const itemsPerPage = parseInt(limit) || 5

  const result = await findPredictionsByEleve({
    id_eleve:    eleve.id_eleve,
    type_examen: type_examen || null,
    statut:      statut      || null,
    date:        date        || null,
    page:        currentPage,
    limit:       itemsPerPage
  })

  return {
    predictions: result.predictions,
    pagination: {
      total:           result.total,
      page:            currentPage,
      limit:           itemsPerPage,
      total_pages:     result.total_pages,
      affichage_debut: (currentPage - 1) * itemsPerPage + 1,
      affichage_fin:   Math.min(currentPage * itemsPerPage, result.total)
    }
  }
}

// ─── supprimerPrediction ──────────────────────────────────────────────────────
const supprimerPrediction = async ({ utilisateur_id, prediction_id }) => {
  const eleve = await findEleveByUtilisateurId(utilisateur_id)
  if (!eleve) throw { status: 404, message: '❌ Élève introuvable.' }

  const prediction = await findPredictionById(prediction_id)
  if (!prediction) throw { status: 404, message: '❌ Prédiction introuvable.' }

  if (prediction.id_eleve !== eleve.id_eleve)
    throw { status: 403, message: '❌ Vous ne pouvez pas supprimer cette prédiction.' }

  await deletePrediction(prediction_id)
}
const exporterHistoriquePredictionsPDF = async ({ utilisateur_id, language = 'fr' }) => {
  const eleve = await findEleveByUtilisateurId(utilisateur_id)
  if (!eleve) throw { status: 404, message: '❌ Élève introuvable.' }

  const predictions = await getAllPredictionsByEleve(eleve.id_eleve)
  if (!predictions || predictions.length === 0) {
    throw { status: 404, message: '❌ Aucune prédiction à exporter.' }
  }

  const donneesRapport = predictions.map((p, index) => ({
    numero: index + 1,
    date_prediction: p.date_prediction,
    type_examen: p.type_examen,
    moyenne_finale_predite: p.moyenne_finale_predite,
    mention: p.mention,
    statut: p.statut,
    message_motivant: p.message_motivant
  }))

  const nomFichier = `historique_predictions_eleve_${eleve.id_eleve}_${Date.now()}`
  const cheminFichier = await exporterPDFFromHtml(donneesRapport, nomFichier, { language })

  return cheminFichier
}

module.exports = { saisirNotes, consulterNotes, modifierNotes, genererPrediction, historiqueEleve, supprimerPrediction, exporterHistoriquePredictionsPDF }