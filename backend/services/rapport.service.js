const path = require('path')
const { findAdminByUtilisateurId } = require('../models/administrateur.model')
const { findEtabByUtilisateurId } = require('../models/etablissement.model')
const { systemOverview, calculerTauxAdmin, calculerTauxEtablissement, sauvegarderStatistique, sauvegarderRapport, getStatistiquesParAnnee } = require('../models/rapport.model')
const { exporterPDF, exporterExcel, exporterPDFFromHtmlStats } = require('../utils/exportFile.utils')

const systemOverviewService = async (utilisateur_id) => {
  const admin = await findAdminByUtilisateurId(utilisateur_id)
  if (!admin) throw { status: 403, message: '❌ Accès refusé.' }
  return await systemOverview()
}

const calculerTauxReussiteEchecService = async (utilisateur_id) => {
  const admin = await findAdminByUtilisateurId(utilisateur_id)

  if (admin) {
    const stats = await calculerTauxAdmin()
    await sauvegarderStatistique(null, stats.taux_reussite, stats.taux_echec, stats.nombre_total_eleves, 0)
    return stats
  }

  const etab = await findEtabByUtilisateurId(utilisateur_id)
  if (!etab) throw { status: 403, message: '❌ Accès refusé.' }

  const stats = await calculerTauxEtablissement(etab.id_etab)
  await sauvegarderStatistique(etab.id_etab, stats.taux_reussite, stats.taux_echec, stats.nombre_total_eleves, 0)
  return stats
}

const genererVisualisationsAdmin = async () => {
  const stats = await calculerTauxAdmin()

  return {
    labels: ['Admis', 'Ajournés'],
    valeurs: [stats.admis, stats.ajournes],
    pourcentages: [stats.taux_reussite, stats.taux_echec]
  }
}

const genererVisualisationsEtablissement = async (id_etab) => {
  const stats = await calculerTauxEtablissement(id_etab)

  return {
    labels: ['Admis', 'Ajournés'],
    valeurs: [stats.admis, stats.ajournes],
    pourcentages: [stats.taux_reussite, stats.taux_echec]
  }
}

const genererVisualisationsService = async (utilisateur_id) => {
  const admin = await findAdminByUtilisateurId(utilisateur_id)

  if (admin) {
    return await genererVisualisationsAdmin()
  }

  const etab = await findEtabByUtilisateurId(utilisateur_id)
  if (!etab) throw { status: 403, message: '❌ Accès refusé.' }

  return await genererVisualisationsEtablissement(etab.id_etab)
}

const exporterRapportPDFService = async (utilisateur_id, language = 'fr') => {
  const admin = await findAdminByUtilisateurId(utilisateur_id)
  let stats
  let id_etab = null

  if (admin) {
    const overview = await systemOverview()
    stats = {
      ...await calculerTauxAdmin(),
      total_eleves: overview.total_eleves,
      total_etablissements: overview.total_etablissements,
    }
  } else {
    const etab = await findEtabByUtilisateurId(utilisateur_id)
    if (!etab) throw { status: 403, message: '❌ Accès refusé.' }
    id_etab = etab.id_etab
    stats = await calculerTauxEtablissement(id_etab)
  }

  const nomFichier = 'rapport_' + Date.now()
  const cheminFichier = await exporterPDFFromHtmlStats([stats], nomFichier, { language })
  const stats_id = await sauvegarderStatistique(id_etab, stats.taux_reussite, stats.taux_echec, stats.nombre_total_eleves, 0)
  await sauvegarderRapport(id_etab, stats_id, 'PDF', 'rapport_general')
  return cheminFichier
}

const exporterRapportExcelService = async (utilisateur_id, language = 'fr') => {
  const admin = await findAdminByUtilisateurId(utilisateur_id)
  let stats
  let id_etab = null

  if (admin) {
    const overview = await systemOverview()
    stats = {
      ...await calculerTauxAdmin(),
      total_eleves: overview.total_eleves,
      total_etablissements: overview.total_etablissements,
    }
  } else {
    const etab = await findEtabByUtilisateurId(utilisateur_id)
    if (!etab) throw { status: 403, message: '❌ Accès refusé.' }
    id_etab = etab.id_etab
    stats = await calculerTauxEtablissement(id_etab)
  }

  const nomFichier = 'rapport_' + Date.now()
  const cheminFichier = exporterExcel([stats], nomFichier, { language })
  const stats_id = await sauvegarderStatistique(id_etab, stats.taux_reussite, stats.taux_echec, stats.nombre_total_eleves, 0)
  await sauvegarderRapport(id_etab, stats_id, 'Excel', 'rapport_general')
  return cheminFichier
}

const genererRapportAnnuelService = async (utilisateur_id, annee) => {
  const admin = await findAdminByUtilisateurId(utilisateur_id)
  if (!admin) throw { status: 403, message: '❌ Accès refusé.' }

  const stats = await getStatistiquesParAnnee(annee)
  if (stats.length === 0) throw { status: 404, message: '❌ Aucune statistique trouvée pour cette année.' }
  return stats
}

module.exports = {
  systemOverviewService,
  calculerTauxReussiteEchecService,
  genererVisualisationsService,
  genererVisualisationsAdmin,
  genererVisualisationsEtablissement,
  exporterRapportPDFService,
  exporterRapportExcelService,
  genererRapportAnnuelService
}