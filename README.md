# Portfolio — Développement Fullstack & Cybersécurité

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

Portfolio personnel conçu pour présenter mon parcours, mes compétences, mes projets et mes certifications en **Cybersécurité** et **Développement Fullstack**.  

---

## Stack technique

- **Frontend :** React, Vite, CSS, Google Fonts (*Inter*, *JetBrains Mono*, *Playfair Display*)
- **Backend :** Node.js, Express.js (API REST)
- **Base de données :** MySQL
- **Sécurité & Auth :** JWT, gestion des variables d'environnement 
- **Outils :** Git, GitHub, VS Code

## Fonctionnalités

- **Accueil :** présentation synthétique, badge de disponibilité dynamique, terminal macOS personnalisé et accès rapide au CV / contact.
- **Parcours :** frise chronologique (formations & expériences) avec ligne de progression animée au scroll.
- **Compétences :** répartition claire par pôles (*Cybersécurité & Réseau*, *Développement Fullstack*, *Outils & Transversal*).
- **Projets :** cartes filtrées/typées avec statuts, modale détaillée et carrousel d'aperçus.
- **Certifications & CTF :** suivi des parcours (TryHackMe, Root-Me, Columbia, CNIL) avec badges harmonisés.
- **Contact :** formulaire de contact connecté au backend.
- **CV :** consultation et téléchargement direct du PDF (`/CV-Clara-Fritz.pdf`).
- **Espace d'administration sécurisé :** CRUD complet pour gérer dynamiquement les contenus du portfolio (profil, parcours, projets, certifications).

## Structure du projet

```text
Portfolio/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── routes/
│   ├── database.sql
│   ├── index.js
│   └── seedAdmin.js
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   └── CV-Clara-Fritz.pdf
│   └── src/
│       ├── components/
│       │   ├── admin/
│       │   ├── layout/
│       │   └── sections/
│       ├── App.jsx
│       └── index.css
└── README.md
