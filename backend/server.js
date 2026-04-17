const express = require('express')
const createTables = require('./config')
const { initDB } = require('./db')
const userRoutes       = require('./routes/user.routes')
const authRoutes       = require('./routes/auth.routes')
const predictionRoutes = require('./routes/prediction.routes')
const datasetRoutes    = require('./routes/dataset.routes')
const adminRoutes      = require('./routes/admin.routes')  // 👈 nouveau

const app = express()
app.use(express.json())
app.use('/api/user',       userRoutes)
app.use('/api/auth',       authRoutes)
app.use('/api/prediction', predictionRoutes)
app.use('/api/dataset',    datasetRoutes)
app.use('/api/admin',      adminRoutes)  // 👈 nouveau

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