const { findAdminByUtilisateurId } = require('../models/administrateur.model')
const { findEtabByUtilisateurId, creerEtablissement, listerEtablissements, modifierEtablissement, supprimerEtablissement } = require('../models/etablissement.model')

const creerEtablissementService = async (utilisateur_id, nom, adresse, wilaya, telephone, type) => {
  const admin = await findAdminByUtilisateurId(utilisateur_id)
  if (!admin) throw { status: 403, message: '❌ Accès refusé.' }
  return await creerEtablissement(utilisateur_id, nom, adresse, wilaya, telephone, type)
}

const listerEtablissementsService = async (utilisateur_id, wilaya, nom, adresse, telephone, type, page = 1, limite = 20) => {
  const admin = await findAdminByUtilisateurId(utilisateur_id)
  if (!admin) throw { status: 403, message: '❌ Accès refusé.' }
  return await listerEtablissements(wilaya, nom, adresse, telephone, type, page, limite)
}

const modifierEtablissementService = async (utilisateur_id, id_etab, nom, adresse, wilaya, telephone, type) => {
  const etab = await findEtabByUtilisateurId(utilisateur_id)

  if (!etab) {
    throw { status: 403, message: '❌ Accès refusé.' }
  }

  if (Number(etab.id_etab) !== Number(id_etab)) {
    throw { status: 403, message: '❌ Vous ne pouvez modifier que votre propre établissement.' }
  }

  return await modifierEtablissement(id_etab, nom, adresse, wilaya, telephone, type)
}

const supprimerEtablissementService = async (utilisateur_id, id_etab) => {
  const admin = await findAdminByUtilisateurId(utilisateur_id)
  if (!admin) throw { status: 403, message: '❌ Accès refusé.' }
  return await supprimerEtablissement(id_etab)
}

module.exports = { creerEtablissementService, listerEtablissementsService, modifierEtablissementService, supprimerEtablissementService }