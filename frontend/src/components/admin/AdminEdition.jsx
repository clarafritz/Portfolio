/* ----------------------------
AdminEdition.jsx -> composant (CRUD) relie BDD 

==> Permet : ajout / modif / suppr : projets / experiences / certifications / competences
---------------------------- */
import { useState, useEffect } from 'react';
import {
  createAdminItem,
  updateAdminItem,
  deleteAdminItem,
} from '../../services/api';


const SECTIONS_CONFIG = {
  projets: {
    singular: 'un projet',
    titleKey: 'titre',
    subtitleKey: 'technologies',
    badgeKey: 'statut',
    avecImages: true,
    fields: [
      { name: 'titre', label: 'Titre du projet *', type: 'text', required: true },
      {
        name: 'categorie',
        label: 'Catégorie *',
        type: 'select',
        options: [
          { value: 'cyber', label: 'Cybersécurité' },
          { value: 'fullstack', label: 'Fullstack' },
        ],
        defaultValue: 'cyber',
        required: true,
      },
      {
        name: 'statut',
        label: 'Statut *',
        type: 'text',
        placeholder: 'En ligne, En cours, Prochainement...',
        defaultValue: 'En ligne',
        required: true,
      },
      {
        name: 'technologies',
        label: 'Technologies *',
        type: 'text',
        placeholder: 'React, Node.js, Python...',
        required: true,
      },
      {
        name: 'resume',
        label: 'Résumé court (carte) *',
        type: 'text',
        fullWidth: true,
        required: true,
      },
      {
        name: 'description',
        label: 'Description détaillée *',
        type: 'textarea',
        rows: 4,
        fullWidth: true,
        required: true,
      },
      {
        name: 'ameliorations',
        label: 'Améliorations prévues',
        type: 'textarea',
        rows: 2,
        fullWidth: true,
      },
      { name: 'lien_demo', label: 'Lien démo', type: 'url', placeholder: 'https://...' },
      { name: 'lien_github', label: 'Lien GitHub', type: 'url', placeholder: 'https://github.com/...' },
    ],
  },

  experiences: {
    singular: 'un élément du parcours',
    titleKey: 'intitule',
    subtitleKey: 'organisation',
    badgeKey: 'periode',
    fields: [
      {
        name: 'type',
        label: 'Type *',
        type: 'select',
        options: [
          { value: 'formation', label: 'Formation' },
          { value: 'experience', label: 'Expérience professionnelle' },
        ],
        defaultValue: 'formation',
        required: true,
      },
      {
        name: 'periode',
        label: 'Période *',
        type: 'text',
        placeholder: 'Ex: 2025 – 2027',
        required: true,
      },
      {
        name: 'intitule',
        label: 'Intitulé (Poste ou Diplôme) *',
        type: 'text',
        required: true,
      },
      {
        name: 'organisation',
        label: 'École ou Entreprise *',
        type: 'text',
        required: true,
      },
      {
        name: 'description',
        label: 'Description *',
        type: 'textarea',
        rows: 4,
        fullWidth: true,
        required: true,
      },
      { name: 'logo', label: 'URL du logo', type: 'text', fullWidth: true },
    ],
  },

  certifications: {
    singular: 'une certification ou plateforme CTF',
    titleKey: 'titre',
    subtitleKey: 'organisme',
    badgeKey: 'statut',
    avecImages: true,
    fields: [
      {
        name: 'type',
        label: 'Type *',
        type: 'select',
        options: [
          { value: 'certif', label: 'Certification' },
          { value: 'ctf', label: 'Plateforme CTF' },
        ],
        defaultValue: 'certif',
        required: true,
      },
      {
        name: 'organisme',
        label: 'Organisme / Plateforme *',
        type: 'text',
        placeholder: 'CNIL, Cisco, TryHackMe...',
        required: true,
      },
      { name: 'titre', label: 'Titre *', type: 'text', required: true },
      {
        name: 'statut',
        label: 'Statut / Progression *',
        type: 'text',
        placeholder: 'Certificat validé, En cours...',
        required: true,
      },
      {
        name: 'description',
        label: 'Description',
        type: 'textarea',
        rows: 3,
        fullWidth: true,
      },
      { name: 'lien', label: 'Lien certificat / profil / writeups', type: 'url', placeholder: 'https://...', fullWidth: true },
    ],
  },

  competences: {
    singular: 'une compétence',
    titleKey: 'nom',
    subtitleKey: 'categorie',
    badgeKey: 'niveau',
    fields: [
      { name: 'nom', label: 'Nom de la compétence *', type: 'text', required: true },
      {
        name: 'categorie',
        label: 'Catégorie *',
        type: 'text',
        placeholder: 'Cybersécurité & Réseau, Développement Fullstack...',
        defaultValue: 'Cybersécurité & Réseau',
        required: true,
      },
      {
        name: 'niveau',
        label: 'Niveau / Pratique',
        type: 'text',
        placeholder: 'Maîtrisé, Intermédiaire, Pratique régulière...',
      },
      { name: 'logo', label: 'URL du logo', type: 'text', placeholder: 'https://... ou /images/...' },
    ],
  },
};

// Fonction : genere objet form vide 
// Parametres : config 
// Return : obj initial avec valeur par default 
function buildEmptyForm(config) {
  const initial = {};
  config.fields.forEach((field) => {
    initial[field.name] = field.defaultValue ?? '';
  });
  if (config.avecImages) {
    initial.images = [''];
  }
  return initial;
}

// Fonction : affiche form edition 
// Paramètres : resource (string), items (tab), onRefresh, onFeedback 
// Return : JSX
function AdminEdition({ resource, items = [], onRefresh, onFeedback }) {
  const config = SECTIONS_CONFIG[resource];
  const [formData, setFormData] = useState(() => buildEmptyForm(config));
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  // changement onglet -> reset form
  useEffect(() => {
    setFormData(buildEmptyForm(SECTIONS_CONFIG[resource]));
    setEditingId(null);
  }, [resource]);

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (index, value) => {
    const nouvelleListe = [...formData.images];
    nouvelleListe[index] = value;
    setFormData({ ...formData, images: nouvelleListe });
  };
  const handleAddImage = () => {
    const nouvelleListe = [...formData.images, ''];
    setFormData({ ...formData, images: nouvelleListe });
  };
  const handleRemoveImage = (index) => {
    const nouvelleListe = [];
    for (let i = 0; i < formData.images.length; i++) {
      if (i !== index) {
        nouvelleListe.push(formData.images[i]);
      }
    }
    if (nouvelleListe.length === 0) {
      nouvelleListe.push('');
    }
    setFormData({ ...formData, images: nouvelleListe });
  };

  const handleEdit = (item) => {
    const filled = {};
    config.fields.forEach((field) => {
      filled[field.name] = item[field.name] ?? field.defaultValue ?? '';
    });

    if (config.avecImages) {
      const listeImages = [];
      if (item.images && item.images.length > 0) {
        for (let i = 0; i < item.images.length; i++) {
          listeImages.push(item.images[i].image);
        }
      } else {
        listeImages.push('');
      }
      filled.images = listeImages;
    }

    setFormData(filled);
    setEditingId(item.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setFormData(buildEmptyForm(config));
    setEditingId(null);
  };

  // soumet : POST (creation) // PUT (modif)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const dataToSend = { ...formData };

      //ajout : garder url img pas vide
      if (config.avecImages) {
        const imagesPropres = [];
        for (let i = 0; i < formData.images.length; i++) {
          if (formData.images[i].trim() !== '') {
            imagesPropres.push(formData.images[i].trim());
          }
        }
        dataToSend.images = imagesPropres;
      }

      if (editingId) {
        await updateAdminItem(resource, editingId, dataToSend);
        onFeedback('success', 'Élément mis à jour avec succès.');
      } else {
        await createAdminItem(resource, dataToSend);
        onFeedback('success', 'Élément ajouté avec succès.');
      }
      setFormData(buildEmptyForm(config));
      setEditingId(null);
      await onRefresh();
    } catch (err) {
      onFeedback('error', err.message);
    } finally {
      setSaving(false);
    }
  };

  //Suppr elt
  const handleDelete = async (id, label) => {
    if (!window.confirm(`Supprimer définitivement « ${label} » ?`)) return;
    try {
      await deleteAdminItem(resource, id);
      if (editingId === id) {
        handleCancelEdit();
      }
      onFeedback('success', 'Élément supprimé.');
      await onRefresh();
    } catch (err) {
      onFeedback('error', err.message);
    }
  };

  return (
    <div className="admin-edition">
      {/* Form ajout/ modif */}
      <div className="admin-card">
        <h2>
          {editingId
            ? `Modifier ${config.singular}`
            : `Ajouter ${config.singular}`}
        </h2>

        <form onSubmit={handleSubmit} className="admin-form admin-grid-form">
          {config.fields.map((field) => (
            <div
              key={field.name}
              className={`admin-field ${field.fullWidth ? 'full-width' : ''}`}
            >
              <label htmlFor={`${resource}-${field.name}`}>{field.label}</label>

              {field.type === 'textarea' ? (
                <textarea
                  id={`${resource}-${field.name}`}
                  rows={field.rows || 3}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  placeholder={field.placeholder || ''}
                  required={field.required}
                />
              ) : field.type === 'select' ? (
                <select
                  id={`${resource}-${field.name}`}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  required={field.required}
                >
                  {field.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={`${resource}-${field.name}`}
                  type={field.type}
                  value={formData[field.name] || ''}
                  onChange={(e) => handleChange(field.name, e.target.value)}
                  placeholder={field.placeholder || ''}
                  required={field.required}
                />
              )}
            </div>
          ))}

          {/* ajout : gestion img (id1 main , 2 carrousel) */}
          {config.avecImages && formData.images && (
            <div className="admin-field full-width">
              <label>Images</label>
              {formData.images.map((url, index) => (
                <div key={index} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <input
                    type="text"
                    value={url}
                    onChange={(e) => handleImageChange(index, e.target.value)}
                    placeholder={`URL de l'image ${index + 1}`}
                    style={{ flex: 1 }}
                  />
                  {formData.images.length > 1 && (
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => handleRemoveImage(index)}
                    >
                      Supprimer
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                className="btn-secondary"
                onClick={handleAddImage}
              >
                + Ajouter une image
              </button>
            </div>
          )}

          <div className="admin-form-actions full-width">
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving
                ? 'Enregistrement...'
                : editingId
                  ? 'Enregistrer les modifications'
                  : 'Ajouter'}
            </button>

            {editingId && (
              <button
                type="button"
                className="btn-secondary"
                onClick={handleCancelEdit}
              >
                Annuler
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Liste elt (lie BDD) */}
      <div className="admin-card">
        <h2>Éléments enregistrés ({items.length})</h2>

        {items.length === 0 ? (
          <p className="admin-empty">Aucun élément enregistré dans cette section.</p>
        ) : (
          <div className="admin-items-list">
            {items.map((item) => (
              <div key={item.id} className="admin-item-row">
                <div className="admin-item-info">
                  <strong>{item[config.titleKey]}</strong>
                  <span>
                    {item[config.subtitleKey]}
                    {item[config.badgeKey] ? ` · ${item[config.badgeKey]}` : ''}
                  </span>
                </div>

                <div className="admin-item-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => handleEdit(item)}
                  >
                    Modifier
                  </button>
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() => handleDelete(item.id, item[config.titleKey])}
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminEdition;