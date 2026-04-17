const { findAdminByUtilisateurId } = require('../models/administrateur.model')
const { listerEleves, supprimerEleveAdmin } = require('../models/eleve.model')

const listerElevesService = async (utilisateur_id, full_name, classe, sexe, date_naissance, page = 1, limite = 20) => {
  const admin = await findAdminByUtilisateurId(utilisateur_id)
  if (!admin) throw { status: 403, message: '❌ Accès refusé.' }

  const eleves = await listerEleves(full_name, classe, sexe, date_naissance, page, limite)
  if (eleves.length === 0) throw { status: 404, message: '❌ Aucun élève trouvé.' }
  return eleves
}

const supprimerEleveAdminService = async (utilisateur_id, id_eleve) => {
  const admin = await findAdminByUtilisateurId(utilisateur_id)
  if (!admin) throw { status: 403, message: '❌ Accès refusé.' }

  const affected = await supprimerEleveAdmin(id_eleve)
  if (affected === 0) throw { status: 404, message: '❌ Élève introuvable.' }
}

module.exports = { listerElevesService, supprimerEleveAdminService }