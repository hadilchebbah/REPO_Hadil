const express = require('express')
const router  = express.Router()
const {
  saisirNotesHandler,
  consulterNotesHandler,
  modifierNotesHandler,
  historiqueEleveHandler,
  supprimerPredictionHandler
} = require('../controllers/prediction.controller')
const { authMiddleware } = require('../middlewares/auth.middleware')

router.post('/saisir-notes',            authMiddleware, saisirNotesHandler)
router.get('/consulter-notes',          authMiddleware, consulterNotesHandler)
router.put('/modifier-notes',           authMiddleware, modifierNotesHandler)
router.get('/historique',               authMiddleware, historiqueEleveHandler)       // 👈 nouveau
router.delete('/supprimer/:id',         authMiddleware, supprimerPredictionHandler)   // 👈 nouveau

module.exports = router
