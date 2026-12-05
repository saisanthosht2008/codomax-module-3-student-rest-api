const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "codomax_students",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

async function verifyDatabaseConnection() {
  const connection = await pool.getConnection();
  try {
    await connection.ping();
    console.log("MySQL database connection verified.");
  } finally {
    connection.release();
  }
}

module.exports = { pool, verifyDatabaseConnection };
