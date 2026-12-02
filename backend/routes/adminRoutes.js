/* ----------------------------
adminRoutes.js -> Routes API de l'espace admin

==> Auth : connexion avec verif bcrypt + génération token JWT
==> CRUD : gestion complète (profil, projets, compétences, certifs, messages)
==> Protection : middleware verifyAdmin obligatoire sur toutes les routes privées
---------------------------- */
const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');
const verifyAdmin = require('../middleware/auth');


/* AUTHENTIFICATION : POST /api/admin/login */
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Identifiant et mot de passe requis.' });
  }

  try {
    const [rows] = await db.query('SELECT * FROM users WHERE username = ?', [username]);
    const user = rows[0];

    // comparé mdp saisi avec hash stocké en bdd
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return res.status(401).json({ message: 'Identifiants incorrects.' });
    }

    // creation JWT avec id + username, expiration 8h 
    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({ token, username: user.username });
  } catch (err) {
    console.error('Erreur login :', err);
    res.status(500).json({ message: 'Erreur serveur lors de la connexion.' });
  }
});


/* PROFIL : MAJ infos perso */
router.put('/profil/:id', verifyAdmin, async (req, res) => {
  const { nom, titre, accroche, disponibilite, email, ville, linkedin_url, github_url, tryhackme_url, rootme_url, cv_url } = req.body;
  try {
    await db.query(
      `UPDATE profil SET nom=?, titre=?, accroche=?, disponibilite=?, email=?, ville=?, linkedin_url=?, github_url=?, tryhackme_url=?, rootme_url=?, cv_url=? WHERE id=?`,
      [nom, titre, accroche, disponibilite, email, ville, linkedin_url, github_url, tryhackme_url, rootme_url, cv_url, req.params.id]
    );
    res.json({ message: 'Profil mis à jour.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur mise à jour profil.' });
  }
});


/* PROJETS : ajout, modif, suppr */
router.post('/projets', verifyAdmin, async (req, res) => {
  const { titre, categorie, statut, resume_court, description, ameliorations_v2, technologies, lien_demo, lien_github, image_url } = req.body;
  try {
    const [result] = await db.query(
      `INSERT INTO projets (titre, categorie, statut, resume_court, description, ameliorations_v2, technologies, lien_demo, lien_github, image_url)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [titre, categorie, statut || 'En ligne', resume_court, description, ameliorations_v2 || '', technologies, lien_demo || '', lien_github || '', image_url || '']
    );
    res.status(201).json({ id: result.insertId, message: 'Projet ajouté.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur ajout projet.' });
  }
});

router.put('/projets/:id', verifyAdmin, async (req, res) => {
  const { titre, categorie, statut, resume_court, description, ameliorations_v2, technologies, lien_demo, lien_github, image_url } = req.body;
  try {
    await db.query(
      `UPDATE projets SET titre=?, categorie=?, statut=?, resume_court=?, description=?, ameliorations_v2=?, technologies=?, lien_demo=?, lien_github=?, image_url=? WHERE id=?`,
      [titre, categorie, statut, resume_court, description, ameliorations_v2, technologies, lien_demo, lien_github, image_url, req.params.id]
    );
    res.json({ message: 'Projet modifié.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur modification projet.' });
  }
});

router.delete('/projets/:id', verifyAdmin, async (req, res) => {
  try {
    await db.query('DELETE FROM projets WHERE id = ?', [req.params.id]);
    res.json({ message: 'Projet supprimé.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur suppression projet.' });
  }
});


/* ------------------ */ 
/* COMPÉTENCES : ajout, modif, suppr */
router.post('/competences', verifyAdmin, async (req, res) => {
  const { nom, categorie, niveau } = req.body;
  try {
    const [result] = await db.query('INSERT INTO competences (nom, categorie, niveau) VALUES (?, ?, ?)', [nom, categorie, niveau || '']);
    res.status(201).json({ id: result.insertId, message: 'Compétence ajoutée.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur ajout compétence.' });
  }
});

router.put('/competences/:id', verifyAdmin, async (req, res) => {
  const { nom, categorie, niveau } = req.body;
  try {
    await db.query('UPDATE competences SET nom=?, categorie=?, niveau=? WHERE id=?', [nom, categorie, niveau, req.params.id]);
    res.json({ message: 'Compétence modifiée.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur modification compétence.' });
  }
});

router.delete('/competences/:id', verifyAdmin, async (req, res) => {
  try {
    await db.query('DELETE FROM competences WHERE id = ?', [req.params.id]);
    res.json({ message: 'Compétence supprimée.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur suppression compétence.' });
  }
});


/* ------------------ */ 
/* CERTIF : ajout, modif, suppr */
router.post('/certifications', verifyAdmin, async (req, res) => {
  const { type, titre, organisme, statut, description, lien, lien_writeups, image_url } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO certifications (type, titre, organisme, statut, description, lien, lien_writeups, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [type, titre, organisme, statut, description || '', lien || '', lien_writeups || '', image_url || '']
    );
    res.status(201).json({ id: result.insertId, message: 'Élément ajouté.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur ajout certification.' });
  }
});

router.put('/certifications/:id', verifyAdmin, async (req, res) => {
  const { type, titre, organisme, statut, description, lien, lien_writeups, image_url } = req.body;
  try {
    await db.query(
      'UPDATE certifications SET type=?, titre=?, organisme=?, statut=?, description=?, lien=?, lien_writeups=?, image_url=? WHERE id=?',
      [type, titre, organisme, statut, description, lien, lien_writeups, image_url, req.params.id]
    );
    res.json({ message: 'Certification/CTF mis à jour.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur modification certification.' });
  }
});

router.delete('/certifications/:id', verifyAdmin, async (req, res) => {
  try {
    await db.query('DELETE FROM certifications WHERE id = ?', [req.params.id]);
    res.json({ message: 'Élément supprimé.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur suppression certification.' });
  }
});


/* ------------------ */ 
/* MESS : lu, suppr */
router.get('/messages', verifyAdmin, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM messages ORDER BY created_at DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Erreur chargement messages.' });
  }
});

router.patch('/messages/:id/lu', verifyAdmin, async (req, res) => {
  try {
    await db.query('UPDATE messages SET lu = TRUE WHERE id = ?', [req.params.id]);
    res.json({ message: 'Message marqué comme lu.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur mise à jour message.' });
  }
});

router.delete('/messages/:id', verifyAdmin, async (req, res) => {
  try {
    await db.query('DELETE FROM messages WHERE id = ?', [req.params.id]);
    res.json({ message: 'Message supprimé.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur suppression message.' });
  }
});

module.exports = router;