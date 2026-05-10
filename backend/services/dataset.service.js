const { createDataset, findDatasetById, getAllDatasets,
        getDatasetsFiltres, deleteDataset }              = require('../models/dataset.model')
const { findEtabByUtilisateurId }                        = require('../models/etablissement.model')
const { createPredictionEtab, findPredictionsByDatasetFiltres,
        findPredictionEtabById,
        deletePredictionsByDataset }                     = require('../models/prediction_etablissement.model')
const { getModeleActif, appellerML }                     = require('./ml.service')
const { parseFile }                                      = require('../utils/csvParser.utils')
const fs                                                 = require('fs')

// ─── Importer fichier et générer prédictions ──────────────────────────────────
const importerEtPredire = async ({ utilisateur_id, filePath, originalName }) => {
  const etab = await findEtabByUtilisateurId(utilisateur_id)
  if (!etab) throw { status: 404, message: '❌ Établissement introuvable.' }

  const eleves = parseFile(filePath, originalName)
  if (eleves.length === 0) throw { status: 400, message: '❌ Aucun élève valide trouvé.' }

  const modele     = await getModeleActif()
  const format_fichier = originalName.split('.').pop().toUpperCase()
  const dataset_id = await createDataset(etab.id_etab, originalName, format_fichier, eleves.length)

  const predictions = []
  const erreurs     = []

  for (const eleve of eleves) {
    try {
      const mlResult = await appellerML(
        eleve.moyenne_t1, eleve.moyenne_t2, eleve.moyenne_t3,
        modele.version_id, 'BEM'
      )
      await createPredictionEtab(
        etab.id_etab, modele.modele_id, dataset_id,
        eleve.full_name, eleve.moyenne_t1, eleve.moyenne_t2, eleve.moyenne_t3,
        mlResult.moyenne_finale_predite, mlResult.mention, mlResult.statut, mlResult.message
      )
      predictions.push({
        full_name:              eleve.full_name,
        moyenne_t1:             eleve.moyenne_t1,
        moyenne_t2:             eleve.moyenne_t2,
        moyenne_t3:             eleve.moyenne_t3,
        moyenne_finale_predite: mlResult.moyenne_finale_predite,
        mention:                mlResult.mention,
        statut:                 mlResult.statut
      })
    } catch (err) {
      erreurs.push({ full_name: eleve.full_name, erreur: err.message })
    }
  }

  if (fs.existsSync(filePath)) fs.unlinkSync(filePath)

  return {
    dataset_id,
    nom_fichier:          originalName,
    nombre_eleves:        eleves.length,
    predictions_reussies: predictions.length,
    erreurs:              erreurs.length,
    predictions,
    erreurs_details:      erreurs
  }
}

// ─── Historique datasets avec filtres ────────────────────────────────────────
const historiqueDatasets = async ({ utilisateur_id, nom_fichier, format_fichier, date, page, limit }) => {
  const etab = await findEtabByUtilisateurId(utilisateur_id)
  if (!etab) throw { status: 404, message: '❌ Établissement introuvable.' }

  return await getDatasetsFiltres({
    id_etab: etab.id_etab,
    nom_fichier, format_fichier, date, page, limit
  })
}

// ─── Prédictions d'un dataset avec filtres ────────────────────────────────────
const predictionsDatasetFiltres = async ({ utilisateur_id, dataset_id, full_name, moyenne_min, moyenne_max, statut, page, limit }) => {
  const etab = await findEtabByUtilisateurId(utilisateur_id)
  if (!etab) throw { status: 404, message: '❌ Établissement introuvable.' }

  const dataset = await findDatasetById(dataset_id)
  if (!dataset) throw { status: 404, message: '❌ Dataset introuvable.' }
  if (dataset.id_etab !== etab.id_etab) throw { status: 403, message: '❌ Accès refusé.' }

  // Info dataset + prédictions filtrées
  const result = await findPredictionsByDatasetFiltres({
    id_dataset: dataset_id,
    full_name, moyenne_min, moyenne_max, statut, page, limit
  })

  return {
    dataset: {
      dataset_id:       dataset.dataset_id,
      nom_fichier:      dataset.nom_fichier,
      format_fichier:   dataset.format_fichier,
      date_importation: dataset.date_importation,
      nombre_eleves:    dataset.nombre_eleves,
      statut:           dataset.statut
    },
    ...result
  }
}

// ─── Détail d'une prédiction d'un élève ──────────────────────────────────────
const detailPredictionEleve = async ({ utilisateur_id, prediction_etab_id }) => {
  const etab = await findEtabByUtilisateurId(utilisateur_id)
  if (!etab) throw { status: 404, message: '❌ Établissement introuvable.' }

  const prediction = await findPredictionEtabById(prediction_etab_id)
  if (!prediction) throw { status: 404, message: '❌ Prédiction introuvable.' }
  if (prediction.id_etab !== etab.id_etab) throw { status: 403, message: '❌ Accès refusé.' }

  return prediction
}

// ─── Supprimer un dataset et ses prédictions ─────────────────────────────────
const supprimerDataset = async ({ utilisateur_id, dataset_id }) => {
  const etab = await findEtabByUtilisateurId(utilisateur_id)
  if (!etab) throw { status: 404, message: '❌ Établissement introuvable.' }

  const dataset = await findDatasetById(dataset_id)
  if (!dataset) throw { status: 404, message: '❌ Dataset introuvable.' }
  if (dataset.id_etab !== etab.id_etab) throw { status: 403, message: '❌ Accès refusé.' }

  await deletePredictionsByDataset(dataset_id)
  await deleteDataset(dataset_id)
}

module.exports = {
  importerEtPredire,
  historiqueDatasets,
  predictionsDatasetFiltres,
  detailPredictionEleve,
  supprimerDataset
}