const { getAllModeles, findModeleById, activerModele, createModele } = require('../models/modele.model')
const { isAdministrateur } = require('../models/administrateur.model')

const listerModeles = async ({ demandeur_id }) => {
  // Vérifier que c'est un admin
  const estAdmin = await isAdministrateur(parseInt(demandeur_id))
  if (!estAdmin) throw { status: 403, message: '❌ Accès refusé. Admin uniquement.' }

  return await getAllModeles()
}

const choisirModele = async ({ demandeur_id, modele_id }) => {
  // Vérifier que c'est un admin
  const estAdmin = await isAdministrateur(parseInt(demandeur_id))
  if (!estAdmin) throw { status: 403, message: '❌ Accès refusé. Admin uniquement.' }

  // Vérifier que le modèle existe
  const modele = await findModeleById(modele_id)
  if (!modele) throw { status: 404, message: '❌ Modèle introuvable.' }

  // Vérifier que le modèle est disponible dans Flask
  const MODELS_DISPONIBLES = ['linear_regression', 'random_forest', 'xgboost', 'lightgbm', 'catboost']
  if (!MODELS_DISPONIBLES.includes(modele.version_id)) {
    throw { status: 400, message: `❌ Modèle ${modele.version_id} non disponible.` }
  }

  // Activer le modèle
  await activerModele(modele_id)

  return {
    modele_id,
    version_id: modele.version_id,
    statut:     'actif'
  }
}

const ajouterModele = async ({ demandeur_id, version_id, hyperparametres }) => {
  // Vérifier que c'est un admin
  const estAdmin = await isAdministrateur(parseInt(demandeur_id))
  if (!estAdmin) throw { status: 403, message: '❌ Accès refusé. Admin uniquement.' }

  // Vérifier que version_id est valide
  const MODELS_DISPONIBLES = ['linear_regression', 'random_forest', 'xgboost', 'lightgbm', 'catboost']
  if (!MODELS_DISPONIBLES.includes(version_id)) {
    throw { status: 400, message: `❌ version_id doit être: ${MODELS_DISPONIBLES.join(', ')}` }
  }

  const modele_id = await createModele(version_id, hyperparametres)
  return { modele_id, version_id, statut: 'archivé' }
}

module.exports = { listerModeles, choisirModele, ajouterModele }