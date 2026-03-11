const express = require('express')
const createTables = require('./config')  // ✅ Fixed: was '.\config'

const app = express()
app.use(express.json())

const PORT = process.env.PORT || 3000

const start = async () => {
  try {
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