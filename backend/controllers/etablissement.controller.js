const { creerEtablissementService, listerEtablissementsService, modifierEtablissementService, supprimerEtablissementService } = require('../services/etablissement.service')

const creerEtablissement = async (req, res) => {
  try {
    const { utilisateur_id, nom, adresse, wilaya, telephone } = req.body
    const result = await creerEtablissementService(utilisateur_id, nom, adresse, wilaya, telephone)
    res.status(201).json({ message: 'Etablissement créé avec succès', data: result })
  } catch (err) {
    res.status(500).json({ message: 'Erreur lors de la création', erreur: err.message })
  }
}

const listerEtablissements = async (req, res) => {
  try {
    const { wilaya, nom, adresse, telephone } = req.query
    const etablissements = await listerEtablissementsService(wilaya, nom, adresse, telephone)
    res.status(200).json(etablissements)
  } catch (err) {
    res.status(500).json({ message: ' Erreur lors de la récupération', erreur: err.message })
  }
}
const modifierEtablissement = async (req, res) => {
  try {
    const { id_etab } = req.params
    const { nom, adresse, wilaya, telephone } = req.body
    const result = await modifierEtablissementService(id_etab, nom, adresse, wilaya, telephone)
    res.status(200).json({ message: 'Etablissement modifié avec succès', data: result })
  } catch (err) {
    res.status(500).json({ message: ' Erreur lors de la modification', erreur: err.message })
  }
}

const supprimerEtablissement = async (req, res) => {
  try {
    const { id_etab } = req.params
    const result = await supprimerEtablissementService(id_etab)
    res.status(200).json({ message: ' Etablissement supprimé avec succès', data: result })
  } catch (err) {
    res.status(500).json({ message: ' Erreur lors de la suppression', erreur: err.message })
  }
}

module.exports = { creerEtablissement, listerEtablissements, modifierEtablissement, supprimerEtablissement }