/* ----------------------------
AdminMessages.jsx -> gere messagerie form contact

==> Affiche mess recus (+ marquage vu) + suppression
---------------------------- */
import { useState, useEffect } from 'react';
import {
  fetchAdminMessages,
  markMessageAsRead,
  deleteAdminItem,
} from '../../services/api';


// Fonction : affiche la boîte de réception 
// Paramètres : onFeedback (notification), onUnauthorized (déconnexion si token expiré), onCountChange (MAJ badge non-lus)
// Return : JSX
function AdminMessages({ onFeedback, onUnauthorized, onCountChange }) {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadMessages = async () => {
    try {
      setLoading(true);
      const data = await fetchAdminMessages();
      setMessages(data);
      onCountChange?.(data.filter((m) => !m.lu).length);
    } catch (err) {
      if (err.message.toLowerCase().includes('token') || err.message.toLowerCase().includes('expiré')) {
        onUnauthorized();
      } else {
        onFeedback('error', err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleMarkRead = async (id) => {
    try {
      await markMessageAsRead(id);
      const updated = messages.map((m) => (m.id === id ? { ...m, lu: 1 } : m));
      setMessages(updated);
      onCountChange?.(updated.filter((m) => !m.lu).length);
      onFeedback('success', 'Marqué comme lu.');
    } catch (err) {
      onFeedback('error', err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer définitivement ce message ?')) return;
    try {
      await deleteAdminItem('messages', id);
      const updated = messages.filter((m) => m.id !== id);
      setMessages(updated);
      onCountChange?.(updated.filter((m) => !m.lu).length);
      onFeedback('success', 'Message supprimé.');
    } catch (err) {
      onFeedback('error', err.message);
    }
  };

  return (
    <section className="admin-panel">
      <div className="panel-header">
        <h2>Messages reçus ({messages.length})</h2>
        <button type="button" className="btn-secondary" onClick={loadMessages}>
          Actualiser
        </button>
      </div>

      {loading ? (
        <p>Chargement des messages...</p>
      ) : messages.length === 0 ? (
        <p className="empty-text">Aucun message reçu pour le moment.</p>
      ) : (
        <div className="admin-list">
          {messages.map((msg) => (
            <article key={msg.id} className={`admin-card ${!msg.lu ? 'unread' : ''}`}>
              <div className="card-top">
                <div>
                  <strong>{msg.nom}</strong> — <a href={`mailto:${msg.email}`}>{msg.email}</a>
                  <p className="card-meta">
                    Sujet : {msg.sujet || 'Sans sujet'} · {new Date(msg.created_at).toLocaleString('fr-FR')}
                  </p>
                </div>
                <span className={`status-pill ${msg.lu ? 'read' : 'new'}`}>
                  {msg.lu ? 'Lu' : 'Nouveau'}
                </span>
              </div>
              <p className="card-body">{msg.contenu}</p>
              <div className="card-actions">
                {!msg.lu && (
                  <button type="button" className="btn-secondary" onClick={() => handleMarkRead(msg.id)}>
                    Marquer comme lu
                  </button>
                )}
                <button type="button" className="btn-danger" onClick={() => handleDelete(msg.id)}>
                  Supprimer
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default AdminMessages;