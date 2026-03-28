const { createNotes, findNotesByEleve, updateNotes }      = require('../models/notes.model')
const { findEleveByUtilisateurId }                        = require('../models/eleve.model')
const { findPredictionsByEleve, deletePrediction,
        findPredictionById }                              = require('../models/prediction.model')

// ─── saisirNotes (déjà existant) ─────────────────────────────────────────────
const saisirNotes = async ({ utilisateur_id, type_examen, moyenne_t1, moyenne_t2, moyenne_t3 }) => {
  const eleve = await findEleveByUtilisateurId(utilisateur_id)
  if (!eleve) throw { status: 404, message: '❌ Élève introuvable.' }

  const moyennes = [moyenne_t1, moyenne_t2, moyenne_t3]
  for (const m of moyennes) {
    if (m < 0 || m > 20) throw { status: 400, message: '❌ Les moyennes doivent être entre 0 et 20.' }
  }

  const existingNotes = await findNotesByEleve(eleve.id_eleve)
  const alreadyExists = existingNotes.find(n => n.type_examen === type_examen)
  if (alreadyExists) throw { status: 409, message: `❌ Notes pour ${type_examen} déjà existantes.` }

  const result = await createNotes(eleve.id_eleve, type_examen, moyenne_t1, moyenne_t2, moyenne_t3)
  return { id_eleve: eleve.id_eleve, type_examen, moyenne_t1, moyenne_t2, moyenne_t3, moyenne_calculee: result.moyenne_calculee }
}

// ─── consulterNotes (déjà existant) ──────────────────────────────────────────
const consulterNotes = async ({ utilisateur_id }) => {
  const eleve = await findEleveByUtilisateurId(utilisateur_id)
  if (!eleve) throw { status: 404, message: '❌ Élève introuvable.' }
  return await findNotesByEleve(eleve.id_eleve)
}

// ─── modifierNotes (déjà existant) ───────────────────────────────────────────
const modifierNotes = async ({ utilisateur_id, type_examen, moyenne_t1, moyenne_t2, moyenne_t3 }) => {
  const eleve = await findEleveByUtilisateurId(utilisateur_id)
  if (!eleve) throw { status: 404, message: '❌ Élève introuvable.' }

  const moyennes = [moyenne_t1, moyenne_t2, moyenne_t3]
  for (const m of moyennes) {
    if (m < 0 || m > 20) throw { status: 400, message: '❌ Les moyennes doivent être entre 0 et 20.' }
  }

  const existingNotes = await findNotesByEleve(eleve.id_eleve)
  const notesAModifier = existingNotes.find(n => n.type_examen === type_examen)
  if (!notesAModifier) throw { status: 404, message: `❌ Aucune note pour ${type_examen}.` }

  const { moyenne_calculee } = await updateNotes(notesAModifier.notes_id, moyenne_t1, moyenne_t2, moyenne_t3)
  return { notes_id: notesAModifier.notes_id, id_eleve: eleve.id_eleve, type_examen, moyenne_t1, moyenne_t2, moyenne_t3, moyenne_calculee }
}

// ─── historiqueEleve (NOUVEAU) ────────────────────────────────────────────────
const historiqueEleve = async ({ utilisateur_id, type_examen, statut, date, page, limit }) => {

  // 1. Récupérer l'élève
  const eleve = await findEleveByUtilisateurId(utilisateur_id)
  if (!eleve) throw { status: 404, message: '❌ Élève introuvable.' }

  // 2. Valider les filtres
  if (type_examen && !['BEM', 'BAC'].includes(type_examen)) {
    throw { status: 400, message: '❌ type_examen doit être BEM ou BAC.' }
  }

  if (statut && !['Admis', 'Ajourné'].includes(statut)) {
    throw { status: 400, message: '❌ statut doit être Admis ou Ajourné.' }
  }

  // 3. Pagination par défaut : page 1, 5 par page (comme dans votre UI)
  const currentPage  = parseInt(page)  || 1
  const itemsPerPage = parseInt(limit) || 5

  // 4. Récupérer les prédictions avec filtres
  const result = await findPredictionsByEleve({
    id_eleve:   eleve.id_eleve,
    type_examen: type_examen || null,
    statut:      statut      || null,
    date:        date        || null,   // format attendu: '2025-04'
    page:        currentPage,
    limit:       itemsPerPage
  })

  return {
    predictions:  result.predictions,
    pagination: {
      total:       result.total,
      page:        currentPage,
      limit:       itemsPerPage,
      total_pages: result.total_pages,
      // Comme votre UI : "Affichage de 1 à 5 sur 12"
      affichage_debut: (currentPage - 1) * itemsPerPage + 1,
      affichage_fin:   Math.min(currentPage * itemsPerPage, result.total)
    }
  }
}

// ─── supprimerPrediction (NOUVEAU) ────────────────────────────────────────────
const supprimerPrediction = async ({ utilisateur_id, prediction_id }) => {

  // 1. Récupérer l'élève
  const eleve = await findEleveByUtilisateurId(utilisateur_id)
  if (!eleve) throw { status: 404, message: '❌ Élève introuvable.' }

  // 2. Vérifier que la prédiction existe et appartient bien à cet élève
  const prediction = await findPredictionById(prediction_id)
  if (!prediction) throw { status: 404, message: '❌ Prédiction introuvable.' }

  if (prediction.id_eleve !== eleve.id_eleve) {
    throw { status: 403, message: '❌ Vous ne pouvez pas supprimer cette prédiction.' }
  }

  await deletePrediction(prediction_id)
}

module.exports = { saisirNotes, consulterNotes, modifierNotes, historiqueEleve, supprimerPrediction }