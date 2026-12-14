/* ----------------------------
publicRoutes.js -> Routes API accessibles aux visiteurs

==> Lecture : recup data du portfolio depuis MySQL
==> Écriture : enregistrement des messages du form de contact
==> Sécurité : requêtes SQL paramétrées (contre sqli)
---------------------------- */
const express = require('express');
const router = express.Router();
const db = require('../config/db');


/* GET /api/portfolio : charge toutes les données publiques */
router.get('/portfolio', async (req, res) => {
  try {
    const [profil] = await db.query('SELECT * FROM profil LIMIT 1');
    const [projets] = await db.query('SELECT * FROM projets ORDER BY id ASC');
    const [competences] = await db.query('SELECT * FROM competences ORDER BY id ASC');
    const [experiences] = await db.query('SELECT * FROM experiences ORDER BY id ASC');
    const [certifications] = await db.query('SELECT * FROM certifications ORDER BY id ASC');
    //ajout img separe : 1 principale -> suite carrousel
    const [projetImages] = await db.query("SELECT * FROM projet_images ORDER BY ordre ASC, id ASC")
    const [certificationImages] = await db.query('SELECT * FROM certification_images ORDER BY ordre ASC, id ASC');

    for (let i = 0; i < projets.length; i++) {
      projets[i].images = projetImages.filter((img) => img.projet_id === projets[i].id);
    }
    for (let i = 0; i < certifications.length; i++) {
      certifications[i].images = certificationImages.filter((img) => img.certification_id === certifications[i].id);
    }

    res.json({
      profil: profil[0] || null,
      projets,
      competences,
      experiences,
      certifications
    });
  } catch (err) {
    console.error('Erreur GET /portfolio :', err);
    res.status(500).json({ message: 'Erreur serveur lors du chargement du portfolio.' });
  }
});


/* POST /api/contact : enregistre mess visiteur */
router.post('/contact', async (req, res) => {
  const { nom, email, sujet, contenu } = req.body;

  //verif si champs obligatoire remplis
  if (!nom || !email || !contenu) {
    return res.status(400).json({ message: 'Veuillez remplir les champs obligatoires (nom, email, message).' });
  }

  try {
    await db.query(
      'INSERT INTO messages (nom, email, sujet, contenu) VALUES (?, ?, ?, ?)',
      [nom.trim(), email.trim(), sujet ? sujet.trim() : 'Contact Portfolio', contenu.trim()]
    );
    res.status(201).json({ message: 'Message envoyé avec succès !' });
  } catch (err) {
    console.error('Erreur POST /contact :', err);
    res.status(500).json({ message: 'Erreur lors de l\'enregistrement du message.' });
  }
});

module.exports = router;