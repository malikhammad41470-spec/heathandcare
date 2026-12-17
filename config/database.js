/**
 * Health and Care — Core MySQL Database Pool & Query Helpers (Node.js / mysql2)
 * Uses prepared statements cleanly via mysql2/promise to prevent SQL injection.
 */

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  database: process.env.DB_NAME || 'health_and_care',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASS ?? '',
  charset: 'utf8mb4',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  dateStrings: true,
});

/**
 * Execute a prepared SQL query and return [rows, fields].
 */
async function execute(sql, params = []) {
  return pool.execute(sql, params);
}

/**
 * Execute a SELECT query and return all rows.
 */
async function queryAll(sql, params = []) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

/**
 * Execute a SELECT query and return the first row or null.
 */
async function queryOne(sql, params = []) {
  const [rows] = await pool.execute(sql, params);
  return rows[0] || null;
}

/**
 * Run a callback inside a MySQL transaction.
 */
async function withTransaction(work) {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const result = await work(conn);
    await conn.commit();
    return result;
  } catch (err) {
    try {
      await conn.rollback();
    } catch (_) {
      // ignore rollback error
    }
    throw err;
  } finally {
    conn.release();
  }
}

module.exports = {
  pool,
  execute,
  queryAll,
  queryOne,
  withTransaction,
};
