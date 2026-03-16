const express = require('express')
const router = express.Router()
const { creerEtablissement, listerEtablissements, modifierEtablissement, supprimerEtablissement } = require('../controllers/etablissement.controller')

router.post('/', creerEtablissement)
router.get('/', listerEtablissements)
router.put('/:id_etab', modifierEtablissement)
router.delete('/:id_etab', supprimerEtablissement)

module.exports = router