const express = require('express')
const router = express.Router()
const { listerElevesHandler, supprimerEleveAdminHandler } = require('../controllers/eleve.controller')

router.get('/lister', listerElevesHandler)
router.delete('/supprimer/:id_eleve', supprimerEleveAdminHandler)

module.exports = router