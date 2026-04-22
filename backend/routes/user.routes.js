const express = require('express')
const router  = express.Router()
const {
  creerCompteEleveHandler,
  creerCompteEtablissementHandler,
  supprimerCompteEleveHandler,
  miseAJourProfilHandler,
  getProfilHandler              // 👈 ajouté
} = require('../controllers/user.controller')
const { authMiddleware } = require('../middlewares/auth.middleware')

router.post('/creer-eleve',           creerCompteEleveHandler)
router.post('/creer-etablissement',   creerCompteEtablissementHandler)
router.delete('/supprimer-eleve/:id', authMiddleware, supprimerCompteEleveHandler)
router.put('/mise-a-jour-profil',     authMiddleware, miseAJourProfilHandler)
router.get('/profil',                 authMiddleware, getProfilHandler)   // 👈 ajouté

module.exports = router