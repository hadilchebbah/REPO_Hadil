const express = require('express')
const router = express.Router()
const { loginHandler, modifierMotDePasseHandler } = require('../controllers/auth.controller')

// POST /api/auth/login
router.post('/login', loginHandler)

// PUT /api/auth/modifier-mot-de-passe/:id
router.put('/modifier-mot-de-passe/:id', modifierMotDePasseHandler)

module.exports = router