const { listerEleves, supprimerEleveAdmin } = require('../models/eleve.model')

const listerElevesService = async (full_name, classe, sexe, date_naissance) => {
  const eleves = await listerEleves(full_name, classe, sexe, date_naissance)
  if (eleves.length === 0) {
    throw { status: 404, message: 'Aucun élève trouvé.' }
  }
  return eleves
}

const supprimerEleveAdminService = async (id_eleve) => {
  const affected = await supprimerEleveAdmin(id_eleve)
  if (affected === 0) {
    throw { status: 404, message: 'Élève introuvable.' }
  }
}

module.exports = { listerElevesService, supprimerEleveAdminService }