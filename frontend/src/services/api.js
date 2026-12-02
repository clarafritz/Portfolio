/* ----------------------------
api.js -> appel vers API backend express

==> Public : chargement du portfolio et envoi du formulaire de contact
==> Admin : authentification JWT et opérations CRUD sécurisées
---------------------------- */

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Fonction : construit les headers HTTP avec le jeton JWT de session si présent
// Paramètres : aucun
// return : objet headers prêt pour fetch()
function getAuthHeaders() {
  const token = localStorage.getItem('admin_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

// Fonction : gère uniformément la réponse HTTP et extrait le JSON ou l'erreur
// Paramètre : response (objet Response de fetch)
// Return : données JSON parsées ou Error avec le message serveur
async function handleResponse(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || 'Erreur lors de la communication avec le serveur.');
  }
  return data;
}


/* -------------- */
/*ROUTES PUBLIQUES */

// Fonction : recup toutes les données publiques du portfolio
export async function fetchPortfolioData() {
  const res = await fetch(`${API_URL}/portfolio`);
  return handleResponse(res);
}

// Fonction : envoie mess depuis le form de contact public
export async function sendContactMessage(payload) {
  const res = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return handleResponse(res);
}


/* -------------- */
/*ROUTES ADMIN */

// Fonction : authentifie admin et récupère son jeton JWT
export async function loginAdmin(credentials) {
  const res = await fetch(`${API_URL}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
  });
  return handleResponse(res);
}

// Fonction : MAJ infos profil principale
export async function updateProfil(id, payload) {
  const res = await fetch(`${API_URL}/admin/profil/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload)
  });
  return handleResponse(res);
}

// Fonction : creation elt dans une ressource CRUD (projets, competences, certifications)
export async function createAdminItem(resource, payload) {
  const res = await fetch(`${API_URL}/admin/${resource}`, {
    method: 'POST',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload)
  });
  return handleResponse(res);
}

// Fonction : modif un elt existant par son ID
export async function updateAdminItem(resource, id, payload) {
  const res = await fetch(`${API_URL}/admin/${resource}/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(),
    body: JSON.stringify(payload)
  });
  return handleResponse(res);
}

// Fonction : suppr un elt existant par son ID
export async function deleteAdminItem(resource, id) {
  const res = await fetch(`${API_URL}/admin/${resource}/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders()
  });
  return handleResponse(res);
}

// Fonction : recup tous les mess recus
export async function fetchAdminMessages() {
  const res = await fetch(`${API_URL}/admin/messages`, {
    headers: getAuthHeaders()
  });
  return handleResponse(res);
}

// Fonction : marque un message visiteur comme lu
export async function markMessageAsRead(id) {
  const res = await fetch(`${API_URL}/admin/messages/${id}/lu`, {
    method: 'PATCH',
    headers: getAuthHeaders()
  });
  return handleResponse(res);
}