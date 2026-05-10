const mysql = require('mysql2/promise')
require('dotenv').config()

const initDB = async () => {
  const tempConn = await mysql.createConnection({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    port: process.env.MYSQL_PORT
  })
  await tempConn.query('CREATE DATABASE IF NOT EXISTS school_db')
  await tempConn.end()
}

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  port: process.env.MYSQL_PORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
})

module.exports = { pool, initDB }