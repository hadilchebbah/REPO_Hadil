const { listerModeles, choisirModele, ajouterModele } = require('../services/admin.service')
const { pool } = require('../db')   // ✅ import manquant

const listerModelesHandler = async (req, res) => {
  const demandeur_id = req.user.utilisateur_id
  try {
    const modeles = await listerModeles({ demandeur_id })
    return res.status(200).json({ message: '✅ Modèles récupérés !', data: modeles })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const choisirModeleHandler = async (req, res) => {
  const demandeur_id = req.user.utilisateur_id
  const modele_id    = parseInt(req.params.id)

  if (!modele_id) {
    return res.status(400).json({ message: '❌ ID modèle invalide.' })
  }

  try {
    const result = await choisirModele({ demandeur_id, modele_id })
    return res.status(200).json({
      message: `✅ Modèle "${result.version_id}" activé avec succès !`,
      data: result
    })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const ajouterModeleHandler = async (req, res) => {
  const demandeur_id                    = req.user.utilisateur_id
  const { version_id, hyperparametres } = req.body

  if (!version_id) {
    return res.status(400).json({ message: '❌ version_id est obligatoire.' })
  }

  try {
    const result = await ajouterModele({ demandeur_id, version_id, hyperparametres })
    return res.status(201).json({
      message: `✅ Modèle "${result.version_id}" ajouté avec succès !`,
      data: result
    })
  } catch (err) {
    return res.status(err.status || 500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}

const getUtilisateursRecentsHandler = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        u.full_name AS nom,
        u.email,
        CASE
          WHEN a.utilisateur_id IS NOT NULL THEN 'Admin'
          WHEN e.utilisateur_id IS NOT NULL THEN 'Etablissement'
          ELSE 'Etudiant'
        END AS role
      FROM Utilisateur u
      LEFT JOIN Administrateur a ON a.utilisateur_id = u.utilisateur_id
      LEFT JOIN Etablissement  e ON e.utilisateur_id = u.utilisateur_id
      ORDER BY u.utilisateur_id DESC
      LIMIT 10
    `)
    return res.status(200).json({ message: '✅ OK', data: rows })
  } catch (err) {
    return res.status(500).json({ message: err.message || '❌ Erreur serveur.' })
  }
}
// ✅ Un seul module.exports avec tout dedans
module.exports = {
  listerModelesHandler,
  choisirModeleHandler,
  ajouterModeleHandler,
  getUtilisateursRecentsHandler,
}