CREATE DATABASE IF NOT EXISTS portfolio_clara CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE portfolio_clara;

DROP TABLE IF EXISTS certification_images, projet_images, messages, certifications, experiences, competences, projets, profil, users;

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
    whatsapp_url TEXT,
    cv_url TEXT
);

# 3) table projets + infos techniques (MODIF : "resume" au lieu de "resume_court", retrait de "image_url")
CREATE TABLE projets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    titre VARCHAR(100) NOT NULL,
    categorie ENUM('cyber', 'fullstack') NOT NULL,
    statut VARCHAR(30) NOT NULL DEFAULT 'En ligne',
    resume VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    ameliorations TEXT,
    technologies VARCHAR(255) NOT NULL,
    lien_demo TEXT,
    lien_github TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

# 4) table images liés projets (id1 : main, 2+ carrousel) 
CREATE TABLE projet_images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    projet_id INT NOT NULL,
    image TEXT NOT NULL,
    ordre INT NOT NULL DEFAULT 1,
    FOREIGN KEY (projet_id) REFERENCES projets(id) ON DELETE CASCADE
);

# 4) table competences + niveau de pratique (MODIF : ajout de "logo")
CREATE TABLE competences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    categorie VARCHAR(50) NOT NULL,
    niveau TEXT,
    logo TEXT
);

# 5) parcours & experiences professionnelles (MODIF : "intitule" au lieu de "poste_ou_diplome", "logo" au lieu de "logo_url")
CREATE TABLE experiences (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('experience', 'formation') NOT NULL,
    intitule VARCHAR(150) NOT NULL,
    organisation VARCHAR(150) NOT NULL,
    periode VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    logo TEXT
);

# 6) table certif & pratique CTF (MODIF : retrait de "lien_writeups" et "image_url")
CREATE TABLE certifications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type ENUM('ctf', 'certif') NOT NULL,
    titre VARCHAR(150) NOT NULL,
    organisme VARCHAR(100) NOT NULL,
    statut VARCHAR(150) NOT NULL,
    description TEXT,
    lien TEXT
);

# 7) table images : lie aux certifs (id1 : main img // 2+ : carrousel) 
CREATE TABLE certification_images (
    id INT AUTO_INCREMENT PRIMARY KEY,
    certification_id INT NOT NULL,
    image TEXT NOT NULL,
    ordre INT NOT NULL DEFAULT 1,
    FOREIGN KEY (certification_id) REFERENCES certifications(id) ON DELETE CASCADE
);

# 8) table contact (form)
CREATE TABLE messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    sujet VARCHAR(150),
    contenu TEXT NOT NULL,
    lu BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO profil (nom, titre, accroche, disponibilite, email, ville, linkedin_url, github_url, tryhackme_url, rootme_url, whatsapp_url, cv_url)
VALUES (
    'Clara Fritz',
    'Admise Bachelor 3 Cybersécurité & Ethical Hacking — EFREI Paris',
    'Comprendre comment une application est conçue pour mieux en appréhender les failles et la sécuriser. Actuellement en Bachelor Développement Fullstack, je suis admise en Bachelor 3 Cybersécurité & Ethical Hacking à l''EFREI Paris pour septembre 2027. Je suis à la recherche d''un stage de 4 mois (5 avril – 31 juillet 2027) suivi d''une alternance de 12 mois dès septembre 2027 en cybersécurité (renouvelable 24 mois pour la poursuite en Bac+5), idéalement au sein de la même entreprise.',
    'Vous recrutez pour un stage (avril – juillet 2027) ou une alternance (septembre 2027) en cybersécurité ? N''hésitez pas à me contacter, je serais ravie d''en discuter.',
    'clara21.fritz@gmail.com',
    'Levallois-Perret 92300',
    'https://www.linkedin.com/in/clarafritz',
    'https://github.com/clarafritz',
    'https://tryhackme.com/p/clarafritz',
    'https://www.root-me.org/clarafritz',
    'https://wa.me/33767604390',
    '/CV_Clara_Fritz.pdf'
);

INSERT INTO projets (titre, categorie, statut, resume, description, ameliorations, technologies, lien_demo, lien_github) VALUES
('CryptoLab', 'cyber', 'En ligne',
 'Laboratoire web de chiffrement César, analyse fréquentielle et attaque par force brute automatique.',
 'Outil de cryptanalyse classique développé en Python et Flask pour m''accompagner dans mes challenges Root-Me. Il permet de chiffrer et déchiffrer un message (26 décalages), de visualiser la distribution des lettres (A–Z) par rapport à la moyenne française, et de casser automatiquement un texte chiffré grâce à un double algorithme : correspondance avec un lexique de 30 000 mots (Lexique 4.1) et écart statistique.',
 '- Dictionnaire et fréquences anglaises avec sélecteur FR/EN
- Chiffrement de Vigenère (Kasiski / indice de coïncidence) et masque binaire XOR
- Résolution automatique de substitution monoalphabétique',
 'Python, Flask, Cryptanalyse, Tests Unitaires, HTML/CSS/JS',
 'https://clarafritz.pythonanywhere.com',
 'https://github.com/clarafritz/CryptoLab'),

('Bloom', 'fullstack', 'En ligne',
 'Application web combinant calendrier interactif, gestionnaire de tâches, notes et suivi d''objectifs.',
 'Outil de productivité conçu pour centraliser l''organisation quotidienne : création, filtrage et suivi des tâches intégrés à une vue calendrier dynamique, accompagnés d''un espace de prise de notes et d''une section dédiée aux objectifs (goals).',
 '- Remplacement du stockage local par une base de données persistante avec authentification multi-utilisateurs
- Ajout d''alertes par e-mail pour les événements du calendrier',
 'React, JavaScript, Tailwind CSS',
 'https://todolist-bloom.vercel.app',
 'https://github.com/clarafritz/Todolist'),

('Portfolio Cybersécurité & Fullstack', 'fullstack', 'En cours',
 'Portfolio administrable avec API REST sécurisée et base de données MySQL.',
 'Conception et développement d''une application fullstack complète permettant de présenter mes projets cyber et web, mes statistiques CTF et mon parcours, pilotée par un back-office sécurisé (JWT et bcrypt).',
 '- Synchronisation automatique des points et challenges validés sur TryHackMe et Root-Me',
 'React, Vite, Tailwind CSS, Node.js, Express, MySQL',
 '',
 'https://github.com/clarafritz/Portfolio'),

('Calculateur IPv4 CLI', 'cyber', 'Prochainement',
 'Futur outil terminal en Python automatisant les calculs d''adressage IPv4 et le découpage en sous-réseaux.',
 'Projet à venir : script d''administration réseau permettant de saisir et valider une adresse IP/CIDR, convertir les masques en binaire/décimal, calculer l''adresse réseau, le broadcast et la plage d''hôtes utilisables, identifier le type d''adresse (privée RFC 1918, publique, loopback) et générer un résumé clair dans le terminal.',
 '',
 'Python, Réseaux TCP/IP, CIDR, CLI',
 '',
 '');

INSERT INTO competences (nom, categorie, niveau) VALUES
('Sécurité Web & OWASP Top 10', 'Cybersécurité & Réseau', 'Injections SQL, obfuscation JS, interception HTTP (Burp Suite) & contrôle d''accès (CTF Root-Me / TryHackMe)'),
('Réseaux TCP/IP & Adressage IPv4', 'Cybersécurité & Réseau', 'Analyse de trames avec Wireshark, scan de ports Nmap, modèle OSI & calcul de sous-réseaux CIDR en Python'),
('Cryptanalyse & Cassage de mots de passe', 'Cybersécurité & Réseau', 'Chiffrement César & force brute (projet CryptoLab), Hashcat / wordlists (MD5, SHA-256) & hachage bcrypt'),
('Systèmes Linux & Windows', 'Cybersécurité & Réseau', 'Navigation en ligne de commande (CLI), gestion des droits et privilèges (chmod, sudo) & environnements CTF'),
('Notions SOC & Conformité (RGPD / IA)', 'Cybersécurité & Réseau', 'Découverte SIEM & détection d''incidents (TryHackMe Cyber Security 101 / Advent of Cyber), attestation RGPD (CNIL) & gouvernance IA'),
('Développement Front-End & Intégration', 'Développement Fullstack', 'Interfaces responsives et modernes avec React, Vite, HTML5, CSS3/SCSS et Tailwind CSS'),
('JavaScript & TypeScript', 'Développement Fullstack', 'Programmation asynchrone, manipulation du DOM, typage statique et architecture par composants'),
('Back-End & Conception d''API REST', 'Développement Fullstack', 'Développement serveur, routage et authentification sécurisée (JWT) avec Node.js, Express, Python (Flask) et PHP'),
('Bases de Données Relationnelles & NoSQL', 'Développement Fullstack', 'Modélisation, requêtage et administration sous MySQL, PostgreSQL et MongoDB'),
('Versioning & Conteneurisation', 'Outils & Transversal', 'Gestion de code source, branches et travail collaboratif avec Git/GitHub et déploiement sous Docker'),
('Conception & Modélisation SI', 'Outils & Transversal', 'Structuration d''architectures applicatives et de modèles de données (Merise, UML)'),
('Documentation Technique & Writeups', 'Outils & Transversal', 'Rédaction de rapports de résolution CTF, cahiers des charges et documentation projet'),
('Veille Cybersécurité & Anglais Technique', 'Outils & Transversal', 'Suivi des alertes de sécurité (ANSSI, CERT-FR) et lecture de documentation technique (Niveau B1)');

INSERT INTO experiences (type, intitule, organisation, periode, description) VALUES
('formation', 'Bachelor 3 — Cybersécurité & Ethical Hacking (Admise)', 'EFREI Paris', '09/2027 – 08/2028', 'Spécialisation en sécurité offensive et défensive, sécurité des réseaux, des systèmes et gouvernance cyber. Rythme alternance : 1 à 2 semaines en école / 2 semaines en entreprise, puis temps plein dès avril 2028 (poursuite envisagée en cycle Bac+5).'),
('experience', 'Développeuse Web & Webmarketeuse', 'Complianz System', '06/2026 – 07/2026', 'Conception et développement de plusieurs landing pages responsives, optimisation des performances web et du référencement naturel (SEO). Gestion, structuration et requêtage de bases de données clients, et pilotage de campagnes d''emailing.'),
('formation', 'Bachelor Développement Web Fullstack', '3W Academy — Paris', '09/2025 – 07/2027', 'Développement d''applications web complètes (JavaScript, TypeScript, React, Node.js, PHP, HTML/SCSS), modélisation et gestion de bases de données relationnelles et NoSQL (Merise/UML, MySQL, MongoDB) et conteneurisation avec Docker.'),
('experience', 'Support Informatique & Maintenance', 'Institution Saint-Dominique — Neuilly-sur-Seine', '07/2022', 'Stage au sein du service informatique : diagnostic matériel et logiciel, maintenance du parc informatique, préparation et déploiement de postes sous Windows.'),
('formation', 'Baccalauréat Général — Mention Bien (Spécialité NSI)', 'Institution Saint-Dominique — Neuilly-sur-Seine', '09/2022 – 06/2025', 'Spécialité Numérique et Sciences Informatiques (NSI) : programmation Python, algorithmique, structures de données (arbres), bases du SQL, architectures matérielles et représentation des données (binaire, hexadécimal).');

INSERT INTO certifications (type, titre, organisme, statut, description, lien) VALUES
('ctf', 'Pre-Security', 'TryHackMe',
 'Validé',
 'Parcours fondamental de cybersécurité couvrant les bases techniques indispensables :
- Réseaux : fonctionnement d''Internet, modèle OSI, TCP/IP, DNS, HTTP
- Systèmes : architecture et prise en main de Linux et Windows
- Web : principes fondamentaux de la sécurité web
Mes writeups de labs sont disponibles via le bouton ci-dessous.',
 'https://tryhackme.com/p/clarafritz'),
('ctf', 'Cyber Security 101', 'TryHackMe',
 'En cours',
 'Parcours complet orienté pratique couvrant les fondamentaux offensifs et défensifs :
- Systèmes & réseaux : ligne de commande Linux/Windows et bases réseau
- Cryptographie : chiffrement, hachage et protocoles sécurisés
- Offensif : exploitation web et bases du pentesting (reconnaissance, exploitation)
- Défensif : introduction au SOC, SIEM et détection d''incidents',
 'https://tryhackme.com/p/clarafritz'),
('ctf', 'Root-Me — 550 points', 'Root-Me',
 'En cours',
 'Pratique régulière de challenges CTF (42 challenges validés) répartis dans les catégories suivantes :
- Réseau : analyse de trames, DNS, FTP, Telnet, SSL, Wireshark
- Web-Client : HTML, obfuscation JavaScript, Webpack
- Web-Serveur : HTTP, contournement de filtrage, injections SQL, injection de commande PHP
- Cryptanalyse : chiffrements classiques (César), encodages ASCII/UU
- Forensic : métadonnées EXIF, récupération de fichier supprimé
- Programmation : défis TCP',
 'https://www.root-me.org/clarafritz?lang=fr#1da33e67aea935faa61aff12d249f83d'),
('certif', 'AI Cybersecurity and Governance', 'Columbia University (Columbia+)',
 'En cours',
 'Online university course (in English) taught by Dr. Neil Daswani.
Module 1 validated (score: 80%).
6-module program:
- Cybersecurity Primer: major data breaches, root cause analysis, and ransomware
- AI Primer: history, fundamentals of AI/ML, and associated risks
- Multimodal GenAI Risks: deepfakes, hallucinations, and adversarial attacks
- Agentic AI Risks: jailbreaks and prompt injections
- Breaches on and with AI: model extraction, data leakage, and attacks involving AI agents
- AI Governance and Regulation: governance frameworks, EU AI Act, and FTC regulation',
 ''),
('certif', 'Atelier RGPD (Modules 1 à 4)', 'CNIL',
 'Validé',
 'Parcours officiel de sensibilisation à la protection des données personnelles délivré par la CNIL (score de 100 % obtenu à chacun des 4 modules) :
- Module 1 : Le RGPD et ses notions clés
- Module 2 : Les principes de la protection des données
- Module 3 : Les responsabilités des acteurs
- Module 4 : Le DPO et les outils de la conformité',
 '');

INSERT INTO certification_images (certification_id, image, ordre) VALUES
(1, '/images/certifs/PreSecurity.png', 1),
(5, '/images/certifs/Module1.png', 1),
(5, '/images/certifs/Module2.png', 2),
(5, '/images/certifs/Module3.png', 3),
(5, '/images/certifs/Module4.png', 4);

INSERT INTO projet_images (projet_id, image, ordre) VALUES
(1, '/images/projets/Cryptolab1.png', 1),
(1, '/images/projets/Cryptolab2.png', 2),
(1, '/images/projets/Cryptolab3.png', 3),
(2, '/images/projets/Bloom1.png', 1),
(2, '/images/projets/Bloom2.png', 2),
(2, '/images/projets/Bloom3.png', 3),
(2, '/images/projets/Bloom4.png', 4),
(2, '/images/projets/Bloom5.png', 5);