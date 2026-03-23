const { creerEtablissement, listerEtablissements, modifierEtablissement, supprimerEtablissement } = require('../models/etablissement.model')

const creerEtablissementService = async (utilisateur_id, nom, adresse, wilaya, telephone) => {
  return await creerEtablissement(utilisateur_id, nom, adresse, wilaya, telephone)
}

const listerEtablissementsService = async (wilaya = null, nom = null, adresse = null, telephone = null) => {
  return await listerEtablissements(wilaya, nom, adresse, telephone)
}

const modifierEtablissementService = async (id_etab, nom, adresse, wilaya, telephone) => {
  return await modifierEtablissement(id_etab, nom, adresse, wilaya, telephone)
}

const supprimerEtablissementService = async (id_etab) => {
  return await supprimerEtablissement(id_etab)
}

module.exports = { creerEtablissementService, listerEtablissementsService, modifierEtablissementService, supprimerEtablissementService }