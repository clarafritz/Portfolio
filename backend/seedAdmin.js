/* ----------------------------
seedAdmin.js -> Script d'initialisation du compte admin

==> Exécution : à lancer une fois via "node seedAdmin.js"
==> Sécurité : insertion du hash (bcrypt) dans .env
---------------------------- */
require('dotenv').config();
const db = require('./config/db');

// Fonction : initialise / MAJ compte admin en BDD (pas d'infos en clair)
async function createAdmin() {
  const username = process.env.ADMIN_USERNAME;
  const passwHash = process.env.ADMIN_PASSWORD_HASH;

  if (!username || !passwHash) {
    console.error('Erreur : ADMIN_USERNAME et ADMIN_PASSWORD_HASH doivent être définis dans le fichier .env');
    process.exit(1);
  }

  try {
    await db.query(
      'INSERT INTO users (username, password_hash) VALUES (?, ?) ON DUPLICATE KEY UPDATE password_hash = ?',
      [username, passwHash, passwHash]
    );

    console.log(`Compte admin prêt !`);
    process.exit(0);
  } catch (err) {
    console.error('Erreur création admin :', err);
    process.exit(1);
  }
}

createAdmin();