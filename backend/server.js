const express      = require('express')
const cors         = require('cors')        // 👈 nouveau
const createTables = require('./config')
const { initDB }   = require('./db')
const userRoutes       = require('./routes/user.routes')
const authRoutes       = require('./routes/auth.routes')
const predictionRoutes = require('./routes/prediction.routes')
const datasetRoutes    = require('./routes/dataset.routes')
const adminRoutes      = require('./routes/admin.routes')
const etablissementRoutes = require('./routes/etablissement.routes')
const rapportRoutes = require('./routes/rapport.routes')
const orientationRoutes = require('./routes/orientation.routes')
const eleveRoutes = require('./routes/eleve.routes')  // ← ajouter avec les autres requires

const app = express()

app.use(cors({                              // 👈 nouveau
  origin: 'http://localhost:5173'
}))

app.use(express.json())
app.use('/api/user',       userRoutes)
app.use('/api/auth',       authRoutes)
app.use('/api/prediction', predictionRoutes)
app.use('/api/dataset',    datasetRoutes)
app.use('/api/admin',      adminRoutes)
app.use('/api/etablissement', etablissementRoutes)
app.use('/api/rapport', rapportRoutes)
app.use('/api', orientationRoutes)
app.use('/api/eleves', eleveRoutes)                    // ← ajouter avec les autres app.use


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