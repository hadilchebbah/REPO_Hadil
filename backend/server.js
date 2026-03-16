const express = require('express')
const createTables = require('./config')
const { initDB } = require('./db')
const userRoutes = require('./routes/user.routes')
<<<<<<< Updated upstream
const authRoutes = require('./routes/auth.routes')
=======
const etablissementRoutes = require('./routes/etablissement.routes')
>>>>>>> Stashed changes

const app = express()
app.use(express.json())
app.use('/api/user', userRoutes)
<<<<<<< Updated upstream
app.use('/api/auth', authRoutes)
=======
app.use('/api/etablissements', etablissementRoutes)
>>>>>>> Stashed changes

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