/* ----------------------------
index.js -> point entrée backend 

==> Middlewares : CORS (autorisation frontend) + parsing JSON
==> Routes : branchement des endpoints /api et /api/admin
---------------------------- */
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const publicRoutes = require('./routes/publicRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

/* ---------- SECURITE -----------*/
// securisation : headers HTTP (xss Mime)
app.use(helmet());
// autorisation stricte CORS pour le frontend React Vite
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));
//Limite json recu (contre payloads abusifs)
app.use(express.json({ limit: '10kb' }));
//protection brute force sur route admin (5 essais max / 15min)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {message: 'Trop de tentatives de connexion, veuillez réessayer après 15 minutes'}
});
app.use('/api/admin/login', loginLimiter);



/* branchement routes */
app.use('/api', publicRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
  res.json({ status: 'OK', message: 'Portfolio Cyber & Dev API running' });
});


/* ----- SERVEUR demarrage */
app.listen(PORT, () => {
  console.log(`Serveur API démarré sur http://localhost:${PORT}`);
});