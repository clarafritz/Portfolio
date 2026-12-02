/* ----------------------------
seedAdmin.js -> Script d'initialisation du compte admin

==> Exécution : à lancer une fois via "node seedAdmin.js"
==> Sécurité : hash du mot de passe avec bcrypt (10 rounds) avant insertion
---------------------------- */
require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./config/db');

// Fonction : initialise / MAJ compte admin en BDD (pas d'infos en clair)
async function createAdmin() {
  const username = process.env.ADMIN_USERNAME;
  const plainPassword = process.env.ADMIN_PASSWORD;

  if (!username || !plainPassword) {
    console.error('Erreur : ADMIN_USERNAME et ADMIN_PASSWORD doivent être définis dans le fichier .env');
    process.exit(1);
  }

  try {
    const hash = await bcrypt.hash(plainPassword, 10);
    await db.query(
      'INSERT INTO users (username, password_hash) VALUES (?, ?) ON DUPLICATE KEY UPDATE password_hash = ?',
      [username, hash, hash]
    );

    console.log(`Compte admin prêt !`);
    process.exit(0);
  } catch (err) {
    console.error('Erreur création admin :', err);
    process.exit(1);
  }
}

createAdmin();