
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
