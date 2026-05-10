const { pool } = require('../db')

const systemOverview = async () => {
  const [totalEleves] = await pool.query('SELECT COUNT(*) as total FROM Eleve')
  const [totalEtablissements] = await pool.query('SELECT COUNT(*) as total FROM Etablissement')

  return {
    total_eleves: totalEleves[0].total,
    total_etablissements: totalEtablissements[0].total
  }
}

const calculerTauxAdmin = async () => {
  const [rowsPrediction] = await pool.query(
    `SELECT statut, COUNT(*) as total
     FROM Prediction
     GROUP BY statut`
  )

  const [rowsPredictionEtab] = await pool.query(
    `SELECT statut, COUNT(*) as total
     FROM PredictionEtablissement
     GROUP BY statut`
  )

  let admis = 0
  let ajournes = 0

  const additionner = (rows) => {
    rows.forEach(row => {
      if (row.statut === 'Admis') admis += row.total
      if (row.statut === 'Ajourné') ajournes += row.total
    })
  }

  additionner(rowsPrediction)
  additionner(rowsPredictionEtab)

  const total = admis + ajournes

  return {
    admis,
    ajournes,
    taux_reussite: total > 0 ? Number(((admis / total) * 100).toFixed(2)) : 0,
    taux_echec: total > 0 ? Number(((ajournes / total) * 100).toFixed(2)) : 0,
    nombre_total_eleves: total
  }
}

const calculerTauxEtablissement = async (id_etab) => {
  const [rows] = await pool.query(
    `SELECT statut, COUNT(*) as total
     FROM PredictionEtablissement
     WHERE id_etab = ?
     GROUP BY statut`,
    [id_etab]
  )

  let admis = 0
  let ajournes = 0

  rows.forEach(row => {
    if (row.statut === 'Admis') admis = row.total
    if (row.statut === 'Ajourné') ajournes = row.total
  })

  const total = admis + ajournes

  return {
    admis,
    ajournes,
    taux_reussite: total > 0 ? Number(((admis / total) * 100).toFixed(2)) : 0,
    taux_echec: total > 0 ? Number(((ajournes / total) * 100).toFixed(2)) : 0,
    nombre_total_eleves: total
  }
}

const sauvegarderStatistique = async (id_etab, taux_reussite, taux_echec, nombre_total_eleves, moyenne_generale) => {
  const [result] = await pool.query(
    'INSERT INTO Statistique (id_etab, taux_reussite, taux_echec, nombre_total_eleves, moyenne_generale) VALUES (?, ?, ?, ?, ?)',
    [id_etab, taux_reussite, taux_echec, nombre_total_eleves, moyenne_generale]
  )
  return result.insertId
}

const sauvegarderRapport = async (id_etab, stats_id, format, type) => {
  const [result] = await pool.query(
    'INSERT INTO Rapport (id_etab, stats_id, format, type) VALUES (?, ?, ?, ?)',
    [id_etab, stats_id, format, type]
  )
  return result.insertId
}

const getStatistiquesParAnnee = async (annee) => {
  const [rows] = await pool.query(
    `SELECT Statistique.*, Etablissement.nom
     FROM Statistique
     LEFT JOIN Etablissement ON Statistique.id_etab = Etablissement.id_etab
     WHERE YEAR(Statistique.date_creation) = ?`,
    [annee]
  )
  return rows
}

module.exports = { systemOverview, calculerTauxAdmin, calculerTauxEtablissement, sauvegarderStatistique, sauvegarderRapport, getStatistiquesParAnnee }