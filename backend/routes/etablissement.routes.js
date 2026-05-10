const express = require('express')
const router  = express.Router()
const {
  creerEtablissement,
  listerEtablissements,
  modifierEtablissement,
  supprimerEtablissement,
  getMonEtablissement       // 👈 ajouté
} = require('../controllers/etablissement.controller')
const { authMiddleware } = require('../middlewares/auth.middleware')

router.get('/me', authMiddleware, getMonEtablissement)   // 👈 ajouté EN PREMIER
router.post('/',           authMiddleware, creerEtablissement)
router.get('/',            authMiddleware, listerEtablissements)
router.put('/:id_etab',   authMiddleware, modifierEtablissement)
router.delete('/:id_etab',authMiddleware, supprimerEtablissement)

module.exports = router