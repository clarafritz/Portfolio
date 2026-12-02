CREATE DATABASE IF NOT EXISTS portfolio_clara CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE portfolio_clara;

DROP TABLE IF EXISTS messages, certifications, experiences, competences, projets, profil, users;

# 1) table admin 
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

# 2) table profil + infos coordonnées 
CREATE TABLE profil (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    titre VARCHAR(150) NOT NULL,
    accroche TEXT NOT NULL,
    disponibilite VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL,
    ville VARCHAR(100),
    linkedin_url TEXT,
    github_url TEXT,
    tryhackme_url TEXT,
    rootme_url TEXT,
    cv_url TEXT
);

#3) table projets + infos techniques
CREATE TABLE projets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(100) NOT NULL,
    categorie ENUM('cyber', 'fullstack') NOT NULL,
    statut VARCHAR(30) NOT NULL DEFAULT 'En ligne',
    resume_court VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    ameliorations_v2 TEXT,
    technologies VARCHAR(255) NOT NULL,
    lien_demo TEXT,
    lien_github TEXT,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

# 4) table competences + niveau de pratique
CREATE TABLE competences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    categorie VARCHAR(50) NOT NULL,
    niveau VARCHAR(50)
);

# 5) parcours & experiences professionnelles
CREATE TABLE experiences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('experience', 'formation') NOT NULL,
    poste_ou_diplome VARCHAR(150) NOT NULL,
    organisation VARCHAR(150) NOT NULL,
    periode VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    logo_url TEXT
);

# 6) table certif & pratique CTF 
CREATE TABLE certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('ctf', 'certif') NOT NULL,
    titre VARCHAR(150) NOT NULL,
    organisme VARCHAR(100) NOT NULL,
    statut VARCHAR(150) NOT NULL,
    description TEXT,
    lien TEXT,
    lien_writeups TEXT,
    image_url TEXT
);

# 7) table contact (form)
CREATE TABLE messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    sujet VARCHAR(150),
    contenu TEXT NOT NULL,
    lu BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO profil (nom, titre, accroche, disponibilite, email, ville, linkedin_url, github_url, tryhackme_url, rootme_url, cv_url)
VALUES (
    'Clara Fritz',
    'Admise Bachelor 3 Cybersécurité & Ethical Hacking — EFREI Paris',
    'Développeuse Fullstack de formation (Bachelor 2), je me spécialise en cybersécurité offensive et défensive avant d''intégrer l''EFREI Paris en septembre 2027.',
    'Recherche stage de 4 mois (5 avril – 31 juillet 2027) suivi d''une alternance de 12 mois (dès septembre 2027) en cybersécurité, idéalement dans la même entreprise.',
    'clara.fritz@3wa.io',
    'Levallois-Perret / Paris',
    'https://www.linkedin.com/in/clarafritz',
    'https://github.com/clarafritz',
    'https://tryhackme.com/p/clarafritz',
    'https://www.root-me.org/clarafritz',
    '/CV_Clara_Fritz.pdf'
);

INSERT INTO projets (titre, categorie, statut, resume_court, description, ameliorations_v2, technologies, lien_demo, lien_github) VALUES
('CryptoLab V1', 'cyber', 'En ligne', 'Laboratoire web de chiffrement César, analyse fréquentielle et attaque par force brute.', 'Application web interactive dédiée à la cryptanalyse classique. Permet de chiffrer/déchiffrer un message, de visualiser la distribution fréquentielle des lettres et de casser automatiquement un texte chiffré grâce à un double algorithme (lexique français de 30 000 mots + écart statistique).', 'V2 : Ajout du chiffrement polyalphabétique de Vigenère (indice de coïncidence / Kasiski) et du masque binaire XOR.', 'Python, Flask, Cryptanalyse, Tests Unitaires, HTML/CSS/JS', 'https://clarafritz.pythonanywhere.com', 'https://github.com/clarafritz/CryptoLab'),
('Bloom V1', 'fullstack', 'En ligne', 'Application web fullstack combinant calendrier interactif et gestionnaire de tâches.', 'Outil de productivité conçu pour centraliser l''organisation quotidienne : création, filtrage et suivi des tâches intégrés directement à une vue calendrier dynamique.', 'V2 : Remplacement du stockage local par une base de données complète et ajout d''un système d''authentification multi-utilisateurs.', 'React, JavaScript, Tailwind CSS', 'https://todolist-bloom.vercel.app', 'https://github.com/clarafritz/Todolist'),
('Portfolio Cyber & Fullstack', 'fullstack', 'En cours', 'Portfolio professionnel administrable avec API REST sécurisée et base de données MySQL.', 'Conception et développement d''une application fullstack complète permettant de présenter mes projets cyber et web, mes statistiques CTF et mon parcours, pilotée par un back-office sécurisé (JWT + bcrypt).', 'V2 : Ajout d''un flux RSS d''actualités cyber et d''un export automatique des statistiques CTF.', 'React, Vite, Tailwind CSS, Node.js, Express, MySQL', '', 'https://github.com/clarafritz/Portfolio'),
('Calculateur IPv4 CLI', 'cyber', 'Prochainement', 'Outil terminal en Python automatisant les calculs d''adressage IPv4 et le découpage en sous-réseaux.', 'Script d''administration réseau permettant de valider une adresse IP/CIDR, convertir les masques en binaire/décimal, calculer l''adresse réseau, le broadcast, la plage d''hôtes utilisables et identifier la classe/portée RFC 1918.', 'V2 : Découpage VLSM multi-sous-réseaux et export du plan d''adressage en JSON/CSV.', 'Python, Réseaux TCP/IP, CIDR, CLI', '', 'https://github.com/clarafritz');

INSERT INTO competences (nom, categorie, niveau) VALUES
('OWASP Top 10 & Sécurité Web', 'Cybersécurité & Réseau', 'Pratique régulière'),
('Modèles OSI & TCP/IP (DHCP, DNS, ARP)', 'Cybersécurité & Réseau', 'Bases solides'),
('Cryptanalyse & Hachage', 'Cybersécurité & Réseau', 'Pratique régulière'),
('Linux, Windows & Docker', 'Cybersécurité & Réseau', 'Intermédiaire'),
('Nmap, Wireshark & Burp Suite', 'Cybersécurité & Réseau', 'Pratique CTF'),
('Notions SOC, RGPD & Gouvernance IA', 'Cybersécurité & Réseau', 'En cours'),
('JavaScript (ES6+) & TypeScript', 'Développement Fullstack', 'Maîtrisé'),
('React & Vite', 'Développement Fullstack', 'Maîtrisé'),
('Node.js & Express', 'Développement Fullstack', 'Intermédiaire'),
('Python & PHP', 'Développement Fullstack', 'Intermédiaire'),
('MySQL, PostgreSQL & MongoDB', 'Développement Fullstack', 'Intermédiaire'),
('Git, GitHub & Power BI', 'Outils & Transversal', 'Maîtrisé'),
('Rédaction de Writeups & Documentation', 'Outils & Transversal', 'Pratique régulière'),
('Anglais Technique (Niveau B1)', 'Outils & Transversal', 'Opérationnel');

INSERT INTO experiences (type, poste_ou_diplome, organisation, periode, description) VALUES
('formation', 'Bachelor 3 — Cybersécurité & Ethical Hacking (Admise)', 'EFREI Paris', 'Septembre 2027 – 2028', 'Spécialisation en sécurité offensive et défensive, sécurité des réseaux et des systèmes. Rythme alternance : 1 à 2 semaines d''école / 2 semaines en entreprise, puis temps plein dès avril 2028.'),
('formation', 'Bachelor Développement Web Fullstack', '3W Academy — Paris', '2025 – 2027', 'Conception d''architectures web modernes (React, Node.js, PHP), modélisation de bases de données relationnelles (Merise/UML) et déploiement.'),
('formation', 'Baccalauréat Général — Mention Bien (Spécialité NSI)', 'Institution Saint-Dominique — Neuilly-sur-Seine', '2022 – 2025', 'Numérique et Sciences Informatiques, algorithmique et structures de données.'),
('experience', 'Développeuse & Webmarketeuse (Stage)', 'Complianz System', 'Juin – Juillet 2026', 'Développement d''une landing page responsive, optimisation des performances web et du SEO technique, gestion et requêtage de bases de données, campagnes d''emailing.'),
('experience', 'Support Informatique & Maintenance (Stage)', 'Institution Saint-Dominique', 'Juillet 2022', 'Diagnostic matériel et logiciel, maintenance du parc informatique, déploiement et configuration de postes Windows.');

INSERT INTO certifications (type, titre, organisme, statut, description, lien, lien_writeups) VALUES
('ctf', 'TryHackMe — Top 6 % Mondial (Niveau 0x8)', 'TryHackMe', 'Pre-Security validé • Cyber Security 101 (72 %)', 'Pratique quotidienne offensive & défensive (réseau, Linux, analyse de trames, exploitation web). Prochains parcours : SOC Level 1 & Jr Penetration Tester.', 'https://tryhackme.com/p/clarafritz', 'https://github.com/clarafritz'),
('ctf', 'Root-Me — 360 points (31 challenges validés)', 'Root-Me', 'Web-Client, Web-Serveur, Réseau & Cryptanalyse', 'Résolution de challenges pratiques (HTTP, obfuscation JS, verb tampering, analyse réseau).', 'https://www.root-me.org/clarafritz', ''),
('certif', 'AI Cybersecurity and Governance', 'Columbia University (Columbia+)', 'En cours — Module 1/6', 'Programme universitaire dédié à la sécurisation des systèmes d''intelligence artificielle, à la gestion des risques cyber et à la gouvernance des données.', '', ''),
('certif', 'Atelier RGPD (Modules 1 à 4)', 'CNIL', 'Certificat validé', 'Maîtrise du cadre réglementaire européen sur la protection des données personnelles, la sécurité des traitements et la conformité.', '', '');