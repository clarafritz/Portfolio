/* ----------------------------
AdminProfil.jsx -> Permet de modif les infos du profil 

==> Form pour edition via BDD + Enregistre modif via PUT /api/admin/profil/:id + refresh portfolio
---------------------------- */
import { useState, useEffect } from 'react';
import { updateProfil } from '../../services/api';


// Fonction : affiche et enregistre le formulaire d'edition
// Paramètres : profil (objet profil BDD), onRefresh, onFeedback 
// Return : JSX
function AdminProfil({ profil, onRefresh, onFeedback }) {
  const [form, setForm] = useState({
    nom: '',
    titre: '',
    accroche: '',
    disponibilite: '',
    email: '',
    ville: '',
    linkedin_url: '',
    github_url: '',
    tryhackme_url: '',
    rootme_url: '',
    whatsapp_url: '',
    cv_url: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profil) {
      setForm({
        nom: profil.nom || '',
        titre: profil.titre || '',
        accroche: profil.accroche || '',
        disponibilite: profil.disponibilite || '',
        email: profil.email || '',
        ville: profil.ville || '',
        linkedin_url: profil.linkedin_url || '',
        github_url: profil.github_url || '',
        tryhackme_url: profil.tryhackme_url || '',
        rootme_url: profil.rootme_url || '',
        whatsapp_url: profil.whatsapp_url || '',
        cv_url: profil.cv_url || '',
      });
    }
  }, [profil]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!profil?.id) return;
    setSaving(true);
    try {
      await updateProfil(profil.id, form);
      await onRefresh();
      onFeedback('success', 'Profil mis à jour.');
    } catch (err) {
      onFeedback('error', err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="admin-panel">
      <h2>Modifier les informations du profil</h2>

      <form onSubmit={handleSubmit} className="admin-form grid-2">
        <div className="admin-field">
          <label htmlFor="profil-nom">Nom complet *</label>
          <input
            id="profil-nom"
            type="text"
            value={form.nom}
            onChange={(e) => handleChange('nom', e.target.value)}
            required
          />
        </div>

        <div className="admin-field">
          <label htmlFor="profil-titre">Titre</label>
          <input
            id="profil-titre"
            type="text"
            value={form.titre}
            onChange={(e) => handleChange('titre', e.target.value)}
          />
        </div>

        <div className="admin-field full">
          <label htmlFor="profil-dispo">Sur-titre</label>
          <textarea
            id="profil-dispo"
            rows="2"
            value={form.disponibilite}
            onChange={(e) => handleChange('disponibilite', e.target.value)}
          />
        </div>

        <div className="admin-field full">
          <label htmlFor="profil-accroche">Accroche</label>
          <textarea
            id="profil-accroche"
            rows="3"
            value={form.accroche}
            onChange={(e) => handleChange('accroche', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="profil-email">Email</label>
          <input
            id="profil-email"
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="profil-ville">Ville</label>
          <input
            id="profil-ville"
            type="text"
            value={form.ville}
            onChange={(e) => handleChange('ville', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="profil-linkedin">Lien LinkedIn</label>
          <input
            id="profil-linkedin"
            type="url"
            value={form.linkedin_url}
            onChange={(e) => handleChange('linkedin_url', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="profil-github">Lien GitHub</label>
          <input
            id="profil-github"
            type="url"
            value={form.github_url}
            onChange={(e) => handleChange('github_url', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="profil-thm">Lien TryHackMe</label>
          <input
            id="profil-thm"
            type="url"
            value={form.tryhackme_url}
            onChange={(e) => handleChange('tryhackme_url', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="profil-rootme">Lien Root-Me</label>
          <input
            id="profil-rootme"
            type="url"
            value={form.rootme_url}
            onChange={(e) => handleChange('rootme_url', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="profil-whatsapp">Lien WhatsApp</label>
          <input
            id="profil-whatsapp"
            type="url"
            placeholder="https://wa.me/33767604390"
            value={form.whatsapp_url}
            onChange={(e) => handleChange('whatsapp_url', e.target.value)}
          />
        </div>

        <div className="admin-field">
          <label htmlFor="profil-cv">Lien CV (PDF)</label>
          <input
            id="profil-cv"
            type="text"
            placeholder="/CV_Clara_Fritz.pdf ou URL"
            value={form.cv_url}
            onChange={(e) => handleChange('cv_url', e.target.value)}
          />
        </div>

        <div className="full">
          <button type="submit" className="btn-primary" disabled={saving}>
            {saving ? 'Enregistrement...' : 'Enregistrer le profil'}
          </button>
        </div>
      </form>
    </section>
  );
}

export default AdminProfil;