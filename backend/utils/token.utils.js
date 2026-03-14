const jwt = require('jsonwebtoken')

const SECRET = process.env.JWT_SECRET || 'secret_key_2cp'

const generateToken = (payload) => {
  return jwt.sign(payload, SECRET, { expiresIn: '24h' })
}

const verifyToken = (token) => {
  return jwt.verify(token, SECRET)
}

module.exports = { generateToken, verifyToken }