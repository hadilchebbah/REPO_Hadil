const { findEtabByUtilisateurId } = require('../models/etablissement.model')
const {
  creerEtablissementService,
  listerEtablissementsService,
  modifierEtablissementService,
  supprimerEtablissementService
} = require('../services/etablissement.service')

const creerEtablissement = async (req, res) => {
  try {
    const { utilisateur_id } = req.user
    const { nom, adresse, wilaya, telephone, type } = req.body
    const result = await creerEtablissementService(utilisateur_id, nom, adresse, wilaya, telephone, type)
    res.status(201).json({ message: '✅ Etablissement créé avec succès', data: result })
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const listerEtablissements = async (req, res) => {
  try {
    const { utilisateur_id } = req.user
    const { wilaya, nom, adresse, telephone, type, page, limite } = req.query
    const etablissements = await listerEtablissementsService(utilisateur_id, wilaya, nom, adresse, telephone, type, page, limite)
    res.status(200).json({
      message: '✅ Liste des établissements récupérée avec succès.',
      page: parseInt(page) || 1,
      limite: parseInt(limite) || 20,
      data: etablissements
    })
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const modifierEtablissement = async (req, res) => {
  try {
    const { utilisateur_id } = req.user
    const { id_etab } = req.params
    const { nom, adresse, wilaya, telephone, type } = req.body
    const result = await modifierEtablissementService(utilisateur_id, id_etab, nom, adresse, wilaya, telephone, type)
    res.status(200).json({ message: '✅ Etablissement modifié avec succès', data: result })
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const supprimerEtablissement = async (req, res) => {
  try {
    const { utilisateur_id } = req.user
    const { id_etab } = req.params
    const result = await supprimerEtablissementService(utilisateur_id, id_etab)
    res.status(200).json({ message: '✅ Etablissement supprimé avec succès', data: result })
  } catch (err) {
    res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const getMonEtablissement = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  try {
    const etab = await findEtabByUtilisateurId(utilisateur_id)
    if (!etab) return res.status(404).json({ message: '❌ Établissement introuvable.' })
    return res.status(200).json({ message: '✅ Établissement récupéré !', data: etab })
  } catch (err) {
    return res.status(500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

module.exports = {
  creerEtablissement,
  listerEtablissements,
  modifierEtablissement,
  supprimerEtablissement,
  getMonEtablissement
}