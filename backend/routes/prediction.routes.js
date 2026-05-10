const express = require('express')
const router  = express.Router()
const {
  saisirNotesHandler,
  consulterNotesHandler,
  modifierNotesHandler,
  genererPredictionHandler,
  historiqueEleveHandler,
  supprimerPredictionHandler,
  predirePublicHandler,
  exporterHistoriquePredictionsPDFHandler
} = require('../controllers/prediction.controller')
const { authMiddleware } = require('../middlewares/auth.middleware')

router.post('/saisir-notes',       authMiddleware, saisirNotesHandler)
router.get('/consulter-notes',     authMiddleware, consulterNotesHandler)
router.put('/modifier-notes',      authMiddleware, modifierNotesHandler)
router.post('/generer-prediction', authMiddleware, genererPredictionHandler)  // 👈 nouveau
router.get('/historique',          authMiddleware, historiqueEleveHandler)
router.delete('/supprimer/:id',    authMiddleware, supprimerPredictionHandler)
router.post('/predire-public', predirePublicHandler)  // 👈 pas de authMiddleware
router.get('/exporter-historique-pdf', authMiddleware, exporterHistoriquePredictionsPDFHandler)

module.exports = router