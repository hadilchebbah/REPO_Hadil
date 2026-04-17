const express = require('express')
const router = express.Router()
const {
  loginHandler,
  modifierMotDePasseHandler,
  demanderReinitialisationHandler,
  reinitialiserMotDePasseHandler
} = require('../controllers/auth.controller')

// POST /api/auth/login
router.post('/login', loginHandler)

// PUT /api/auth/modifier-mot-de-passe/:id
router.put('/modifier-mot-de-passe/:id', modifierMotDePasseHandler)

// POST /api/auth/demander-reinitialisation
router.post('/demander-reinitialisation', demanderReinitialisationHandler)

// POST /api/auth/reinitialiser-mot-de-passe
router.post('/reinitialiser-mot-de-passe', reinitialiserMotDePasseHandler)

module.exports = router