/* ----------------------------
db.js -> config la connexion MySQL

==> Pool : gestion automatique des connexions simultanées
---------------------------- */

const mysql = require('mysql2/promise');
require('dotenv').config();

// Création du pool a partir de .env
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'portfolio_clara',
  allowPublicKeyRetrieval: true,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;