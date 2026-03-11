const express = require('express')
const router = express.Router()
const { creerCompteEleveHandler } = require('../controllers/user.controller')

// POST /api/user/creer-eleve
router.post('/creer-eleve', creerCompteEleveHandler)

module.exports = router