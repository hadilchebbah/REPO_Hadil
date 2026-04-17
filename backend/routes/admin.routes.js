const express = require('express')
const router  = express.Router()
const {
  listerModelesHandler,
  choisirModeleHandler,
  ajouterModeleHandler
} = require('../controllers/admin.controller')
const { authMiddleware } = require('../middlewares/auth.middleware')

// GET  /api/admin/modeles          → lister tous les modèles
// POST /api/admin/modeles          → ajouter un nouveau modèle
// PUT  /api/admin/modeles/:id/activer → activer un modèle

router.get('/modeles',              authMiddleware, listerModelesHandler)
router.post('/modeles',             authMiddleware, ajouterModeleHandler)
router.put('/modeles/:id/activer',  authMiddleware, choisirModeleHandler)

module.exports = router