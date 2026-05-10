const express = require('express')
const router  = express.Router()
const { orientationBac, orientationBem, listerFilieres } = require('../controllers/orientation.controller')

router.post('/orientation',     orientationBac)   // BAC
router.post('/orientation-bem', orientationBem)   // BEM 👈 nouveau
router.get('/filieres',         listerFilieres)

module.exports = router