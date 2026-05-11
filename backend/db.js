const mysql = require('mysql2/promise')

const initDB = async () => {
  const tempConn = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'SAFA2012'
  })
  await tempConn.query('CREATE DATABASE IF NOT EXISTS school_db')
  await tempConn.end()
}

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'SAFA2012',
  database: 'school_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
})

module.exports = { pool, initDB }