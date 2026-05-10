const express = require('express')
const router = express.Router()
const { listerElevesHandler, supprimerEleveAdminHandler } = require('../controllers/eleve.controller')
const { authMiddleware } = require('../middlewares/auth.middleware')

router.get('/lister', authMiddleware, listerElevesHandler)
router.delete('/supprimer/:id_eleve', authMiddleware, supprimerEleveAdminHandler)

module.exports = router