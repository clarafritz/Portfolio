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
  const { nom, titre, accroche, disponibilite, email, ville, linkedin_url, github_url, tryhackme_url, rootme_url, whatsapp_url, cv_url } = req.body;
  try {
    await db.query(
      `UPDATE profil SET nom=?, titre=?, accroche=?, disponibilite=?, email=?, ville=?, linkedin_url=?, github_url=?, tryhackme_url=?, rootme_url=?, whatsapp_url=?, cv_url=? WHERE id=?`,
      [nom, titre, accroche, disponibilite, email, ville, linkedin_url, github_url, tryhackme_url, rootme_url, whatsapp_url, cv_url, req.params.id]
    );
    res.json({ message: 'Profil mis à jour.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur mise à jour profil.' });
  }
});


/* PROJETS : ajout, modif, suppr */
router.post('/projets', verifyAdmin, async (req, res) => {
  const { titre, categorie, statut, resume, description, ameliorations, technologies, lien_demo, lien_github, images } = req.body;
  try {
    const [result] = await db.query(
      `INSERT INTO projets (titre, categorie, statut, resume, description, ameliorations, technologies, lien_demo, lien_github)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [titre, categorie, statut || 'En ligne', resume, description, ameliorations || '', technologies, lien_demo || '', lien_github || '']
    );

    //ajout : si IMG -> inserer 1 par 1 avec ordre 
    if (images && images.length > 0) {
      for (let i = 0; i < images.length; i++) {
        if (images[i].trim() !== '') {
          await db.query(
            'INSERT INTO projet_images (projet_id, image, ordre) VALUES (?, ?, ?)',
            [result.insertId, images[i].trim(), i + 1]
          );
        }
      }
    }

    res.status(201).json({ id: result.insertId, message: 'Projet ajouté.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur ajout projet.' });
  }
});


router.put('/projets/:id', verifyAdmin, async (req, res) => {
  const { titre, categorie, statut, resume, description, ameliorations, technologies, lien_demo, lien_github, images } = req.body;  
  try {
    await db.query(
      `UPDATE projets SET titre=?, categorie=?, statut=?, resume=?, description=?, ameliorations=?, technologies=?, lien_demo=?, lien_github=? WHERE id=?`,
      [titre, categorie, statut, resume, description, ameliorations, technologies, lien_demo, lien_github, req.params.id]
    );
    //ajout MAJ liste img 
    if (images) {
      await db.query('DELETE FROM projet_images WHERE projet_id = ?', [req.params.id]);
      for (let i = 0; i < images.length; i++) {
        if (images[i].trim() !== '') {
          await db.query(
            'INSERT INTO projet_images (projet_id, image, ordre) VALUES (?, ?, ?)',
            [req.params.id, images[i].trim(), i + 1]
          );
        }
      }
    }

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
/* AJOUT : parcours (xp & ecoles) : edition */
router.post('/experiences', verifyAdmin, async (req, res) => {
  const { type, intitule, organisation, periode, description, logo } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO experiences (type, intitule, organisation, periode, description, logo) VALUES (?, ?, ?, ?, ?, ?)',
      [type, intitule, organisation, periode, description, logo || '']
    );
    res.status(201).json({ id: result.insertId, message: 'Élément du parcours ajouté.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur ajout parcours.' });
  }
});

router.put('/experiences/:id', verifyAdmin, async (req, res) => {
  //MAJ formation xp existante
  const { type, intitule, organisation, periode, description, logo } = req.body;
  try {
    await db.query(
      'UPDATE experiences SET type=?, intitule=?, organisation=?, periode=?, description=?, logo=? WHERE id=?',
      [type, intitule, organisation, periode, description, logo || '', req.params.id]
    );
    res.json({ message: 'Élément du parcours modifié.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur modification parcours.' });
  }
});

router.delete('/experiences/:id', verifyAdmin, async (req, res) => {
  try {
    await db.query('DELETE FROM experiences WHERE id = ?', [req.params.id]);
    res.json({ message: 'Élément du parcours supprimé.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur suppression parcours.' });
  }
});


/* ------------------ */ 
/* COMPÉTENCES : ajout, modif, suppr */
router.post('/competences', verifyAdmin, async (req, res) => {
  const { nom, categorie, niveau, logo } = req.body;
  try {
    //ajout : colonne logo
    const [result] = await db.query(
      'INSERT INTO competences (nom, categorie, niveau, logo) VALUES (?, ?, ?, ?)',
      [nom, categorie, niveau || '', logo || '']
    );
    res.status(201).json({ id: result.insertId, message: 'Compétence ajoutée.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur ajout compétence.' });
  }
});

router.put('/competences/:id', verifyAdmin, async (req, res) => {
  const { nom, categorie, niveau, logo } = req.body;
  try {
    //ajout : colonne logo
    await db.query(
      'UPDATE competences SET nom=?, categorie=?, niveau=?, logo=? WHERE id=?',
      [nom, categorie, niveau, logo || '', req.params.id]
    );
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
  const { type, titre, organisme, statut, description, lien, images } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO certifications (type, titre, organisme, statut, description, lien) VALUES (?, ?, ?, ?, ?, ?)',
      [type, titre, organisme, statut, description || '', lien || '']
    );

    //ajout pour img
    if (images && images.length > 0) {
      for (let i = 0; i < images.length; i++) {
        if (images[i].trim() !== '') {
          await db.query(
            'INSERT INTO certification_images (certification_id, image, ordre) VALUES (?, ?, ?)',
            [result.insertId, images[i].trim(), i + 1]
          );
        }
      }
    }

    res.status(201).json({ id: result.insertId, message: 'Élément ajouté.' });
  } catch (err) {
    res.status(500).json({ message: 'Erreur ajout certification.' });
  }
});

router.put('/certifications/:id', verifyAdmin, async (req, res) => {
  const { type, titre, organisme, statut, description, lien, images } = req.body;
  try {
    await db.query(
      'UPDATE certifications SET type=?, titre=?, organisme=?, statut=?, description=?, lien=? WHERE id=?',
      [type, titre, organisme, statut, description, lien || '', req.params.id]
    );

    //ajout maj liste img certif
    if (images) {
      await db.query('DELETE FROM certification_images WHERE certification_id = ?', [req.params.id]);
      for (let i = 0; i < images.length; i++) {
        if (images[i].trim() !== '') {
          await db.query(
            'INSERT INTO certification_images (certification_id, image, ordre) VALUES (?, ?, ?)',
            [req.params.id, images[i].trim(), i + 1]
          );
        }
      }
    }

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