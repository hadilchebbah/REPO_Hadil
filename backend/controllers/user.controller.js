const { creerCompteEleve, creerCompteEtablissement, supprimerCompteEleve, miseAJourProfil } = require('../services/user.service')
const { findById }                 = require('../models/user.model')
const { findEleveByUtilisateurId } = require('../models/eleve.model')

const creerCompteEleveHandler = async (req, res) => {
  const { full_name, email, mot_de_passe, date_naissance, sexe, classe } = req.body
  if (!full_name || !email || !mot_de_passe || !date_naissance || !sexe || !classe) {
    return res.status(400).json({ message: '❌ Tous les champs sont obligatoires.' })
  }
  try {
    const result = await creerCompteEleve({ full_name, email, mot_de_passe, date_naissance, sexe, classe })
    return res.status(201).json({ message: '✅ Compte élève créé avec succès !', data: result })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const creerCompteEtablissementHandler = async (req, res) => {
  const { full_name, email, mot_de_passe, nom, adresse, wilaya, telephone, type } = req.body

  // ✅ adresse optionnel, type avec valeur par défaut LYCEE
  if (!full_name || !email || !mot_de_passe || !nom || !wilaya || !telephone) {
    return res.status(400).json({ message: '❌ Tous les champs obligatoires sont manquants.' })
  }

  const typeFinal = type && ['CEM', 'LYCEE'].includes(type) ? type : 'LYCEE'

  try {
    const result = await creerCompteEtablissement({
      full_name,
      email,
      mot_de_passe,
      nom,
      adresse: adresse || '',
      wilaya,
      telephone,
      type: typeFinal
    })
    return res.status(201).json({ message: '✅ Compte établissement créé avec succès !', data: result })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const supprimerCompteEleveHandler = async (req, res) => {
  const id_eleve     = req.params.id
  const demandeur_id = req.user.utilisateur_id
  try {
    await supprimerCompteEleve({ id_eleve, demandeur_id })
    return res.status(200).json({ message: '✅ Compte élève supprimé avec succès !' })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const miseAJourProfilHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  const { full_name, email, date_naissance, sexe, classe } = req.body
  if (!full_name && !email && !date_naissance && !sexe && !classe) {
    return res.status(400).json({ message: '❌ Au moins un champ est obligatoire.' })
  }
  try {
    const result = await miseAJourProfil({ utilisateur_id, full_name, email, date_naissance, sexe, classe })
    return res.status(200).json({ message: '✅ Profil mis à jour avec succès !', data: result })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const getProfilHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id
  try {
    const user  = await findById(utilisateur_id)
    const eleve = await findEleveByUtilisateurId(utilisateur_id)
    return res.status(200).json({
      message: '✅ Profil récupéré !',
      data: {
        utilisateur_id:  user.utilisateur_id,
        full_name:       user.full_name,
        email:           user.email,
        date_creation:   user.date_creation,
        date_naissance:  eleve?.date_naissance || null,
        sexe:            eleve?.sexe           || null,
        classe:          eleve?.classe         || null,
        id_eleve:        eleve?.id_eleve       || null  // ✅ ajouté
      }
    })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

module.exports = {
  creerCompteEleveHandler,
  creerCompteEtablissementHandler,
  supprimerCompteEleveHandler,
  miseAJourProfilHandler,
  getProfilHandler
}