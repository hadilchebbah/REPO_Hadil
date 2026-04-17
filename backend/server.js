const express = require('express')
const createTables = require('./config')
const { initDB } = require('./db')
const userRoutes = require('./routes/user.routes')
const authRoutes = require('./routes/auth.routes')
const etablissementRoutes = require('./routes/etablissement.routes')
const eleveRoutes = require('./routes/eleve.routes')
const rapportRoutes = require('./routes/rapport.routes')

const app = express()
app.use(express.json())
app.use('/api/user', userRoutes)
app.use('/api/auth', authRoutes)
app.use('/api/etablissements', etablissementRoutes)
app.use('/api/eleves', eleveRoutes)
app.use('/api/rapports', rapportRoutes)
const userRoutes       = require('./routes/user.routes')
const authRoutes       = require('./routes/auth.routes')
const predictionRoutes = require('./routes/prediction.routes')

const app = express()
app.use(express.json())
app.use('/api/user',       userRoutes)
app.use('/api/auth',       authRoutes)
app.use('/api/prediction', predictionRoutes)

const PORT = process.env.PORT || 3000

const start = async () => {
  try {
    await initDB()
    await createTables()
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`)
    })
  } catch (err) {
    console.error('❌ Failed to initialize database:', err)
    process.exit(1)
  }
}

start()
