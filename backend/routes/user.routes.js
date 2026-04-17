const express = require('express')
const router = express.Router()
const {
  creerCompteEleveHandler,
  creerCompteEtablissementHandler,
  supprimerCompteEleveHandler,
  miseAJourProfilHandler
} = require('../controllers/user.controller')
const { authMiddleware } = require('../middlewares/auth.middleware')

// Routes publiques
router.post('/creer-eleve', creerCompteEleveHandler)
router.post('/creer-etablissement', creerCompteEtablissementHandler)

// Routes protégées
router.delete('/supprimer-eleve/:id', authMiddleware, supprimerCompteEleveHandler)
router.put('/mise-a-jour-profil', authMiddleware, miseAJourProfilHandler)

module.exports = router