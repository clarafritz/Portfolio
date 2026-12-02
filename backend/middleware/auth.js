/* ----------------------------
auth.js -> Middleware d'authentification admin 

==> Contrôle : intercepte les requêtes vers les routes privées (/api/admin)
==> Sécurité : vérifie la signature et la validité du jeton JWT
---------------------------- */
const jwt = require('jsonwebtoken');

// Fonction : verif jeton JWT pour les routes admin 
// parametres : req, res, next
// return : next() si le jeton est valide, sinon 401 ou 403 + mess error
function verifyAdmin(req, res, next) {
  // Extraction du jeton depuis l'en-tête HTTP "Authorization: Bearer <token>"
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  // Refus si aucun jeton n'est présent (401 Unauthorized)
  if (!token) {
    return res.status(401).json({ message: 'Accès refusé : authentification requise.' });
  }

  try {
    // Vérification cryptographique du jeton
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ message: 'Session expirée ou jeton invalide.' });
  }
}

module.exports = verifyAdmin;