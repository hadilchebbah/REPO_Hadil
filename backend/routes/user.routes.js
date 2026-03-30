const express = require('express')
const router = express.Router()
const { creerCompteEleveHandler } = require('../controllers/user.controller')

router.post('/creer-eleve', creerCompteEleveHandler)

module.exports = router