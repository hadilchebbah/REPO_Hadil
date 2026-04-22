const express = require('express')
const router  = express.Router()
const {
  loginHandler,
  modifierMotDePasseHandler,
  demanderReinitialisationHandler,
  reinitialiserMotDePasseHandler,
  verifierCompteHandler           // ✅ doit être ici
} = require('../controllers/auth.controller')

router.post('/login',                      loginHandler)
router.put('/modifier-mot-de-passe/:id',   modifierMotDePasseHandler)
router.post('/demander-reinitialisation',  demanderReinitialisationHandler)
router.post('/reinitialiser-mot-de-passe', reinitialiserMotDePasseHandler)
router.post('/verifier-compte',            verifierCompteHandler)  // ✅

module.exports = router