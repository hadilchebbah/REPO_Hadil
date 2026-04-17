const { creerCompteEleve, creerCompteEtablissement, supprimerCompteEleve, miseAJourProfil } = require('../services/user.service')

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
  if (!full_name || !email || !mot_de_passe || !nom || !adresse || !wilaya || !telephone || !type) {
    return res.status(400).json({ message: '❌ Tous les champs sont obligatoires.' })
  }
  if (!['CEM', 'LYCEE'].includes(type)) {
    return res.status(400).json({ message: '❌ type doit être CEM ou LYCEE.' })
  }
  try {
    const result = await creerCompteEtablissement({ full_name, email, mot_de_passe, nom, adresse, wilaya, telephone, type })
    return res.status(201).json({ message: '✅ Compte établissement créé avec succès !', data: result })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const supprimerCompteEleveHandler = async (req, res) => {
  const id_eleve = req.params.id
  const demandeur_id = req.user.utilisateur_id
  try {
    await supprimerCompteEleve({ id_eleve, demandeur_id })
    return res.status(200).json({ message: '✅ Compte élève supprimé avec succès !' })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const miseAJourProfilHandler = async (req, res) => {
  const utilisateur_id = req.user.utilisateur_id  // vient du token JWT
  const { full_name, email, date_naissance, sexe, classe } = req.body

  if (!full_name && !email && !date_naissance && !sexe && !classe) {
    return res.status(400).json({ message: '❌ Au moins un champ est obligatoire.' })
  }

  try {
    const result = await miseAJourProfil({ utilisateur_id, full_name, email, date_naissance, sexe, classe })
    return res.status(200).json({
      message: '✅ Profil mis à jour avec succès !',
      data: result
    })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

module.exports = { creerCompteEleveHandler, creerCompteEtablissementHandler, supprimerCompteEleveHandler, miseAJourProfilHandler }