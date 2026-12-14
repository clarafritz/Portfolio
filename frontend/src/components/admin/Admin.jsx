/* ----------------------------
Admin.jsx -> espace admin portfolio (centralisation)

==> Auth : connexion JWT (stockage localStorage) // déconnexion
---------------------------- */
import './Admin.css';
import { useState } from 'react';
import { loginAdmin } from '../../services/api';
import AdminMessages from './AdminMessages';
import AdminProfil from './AdminProfil';
import AdminEdition from './AdminEdition';



// Fonction : affiche la page de connexion OU dashboard admin (depend session JWT)
// Paramètres : portfolioData (objet BDD), onRefresh (recharge données publiques), onClose (retour portfolio)
// Return : JSX
function Admin({ portfolioData, onRefresh, onClose }) {
  const [token, setToken] = useState(() => localStorage.getItem('admin_token') || '');
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('messages');
  const [feedback, setFeedback] = useState({ type: '', text: '' });
  const [unreadCount, setUnreadCount] = useState(0);

  // Fonction : affiche une notification temporaire
  // Paramètres : type (success / error), text (message)
  // Return : aucun
  const showFeedback = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback({ type: '', text: '' }), 4000);
  };

  // Fonction : soumet le form de connexion JWT
// Paramètres : e (événement submit)
  // Return : aucun
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      const data = await loginAdmin(credentials);
      localStorage.setItem('admin_token', data.token);
      setToken(data.token);
      setCredentials({ username: '', password: '' });
    } catch (err) {
      setLoginError(err.message);
    } finally {
      setLoginLoading(false);
    }
  };

  // Fonction : suppr token jwt + deconnexion admin
  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setToken('');
    setUnreadCount(0);
  };


  /* possibilité 1 : vu form connexion  */
  if (!token) {
    return (
      <main className="admin-section">
        <div className="admin-login-card">
          <p className="admin-label">ACCÈS RESTREINT</p>
          <h1 className="admin-title">Espace Administration</h1>
          <p className="admin-subtitle">Connexion à l'espace Administrateur</p>

          <form onSubmit={handleLogin} className="admin-form">
            <div className="admin-field">
              <label htmlFor="admin-user">Identifiant</label>
              <input
                id="admin-user"
                type="text"
                value={credentials.username}
                onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                required
                autoComplete="username"
              />
            </div>

            <div className="admin-field">
              <label htmlFor="admin-pass">Mot de passe</label>
              <input
                id="admin-pass"
                type="password"
                value={credentials.password}
                onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                required
                autoComplete="current-password"
              />
            </div>

            {loginError && <p className="admin-alert error">{loginError}</p>}

            <div className="admin-login-actions">
              <button type="submit" className="btn-primary" disabled={loginLoading}>
                {loginLoading ? 'Connexion...' : 'Se connecter'}
              </button>
              <button type="button" className="btn-secondary" onClick={onClose}>
                Retour au portfolio
              </button>
            </div>
          </form>
        </div>
      </main>
    );
  }

  /* possibilité 2 : dashboard admin */
  return (
    <main className="admin-section">
      <div className="admin-container">
        <header className="admin-header">
          <div>
            <p className="admin-label">Espace Administrateur</p>
            <h1 className="admin-title">Gestion du Portfolio</h1>
          </div>
          <div className="admin-header-actions">
            <button type="button" className="btn-danger" onClick={handleLogout}>
              Déconnexion
            </button>
          </div>
        </header>

        {feedback.text && (
          <p className={`admin-alert ${feedback.type}`}>{feedback.text}</p>
        )}

        <nav className="admin-tabs">
          <button
            type="button"
            className={activeTab === 'messages' ? 'active' : ''}
            onClick={() => setActiveTab('messages')}
          >
            Messages {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
          </button>
          <button
            type="button"
            className={activeTab === 'profil' ? 'active' : ''}
            onClick={() => setActiveTab('profil')}
          >
            Profil
          </button>
          <button
            type="button"
            className={activeTab === 'projets' ? 'active' : ''}
            onClick={() => setActiveTab('projets')}
          >
            Projets
          </button>
          <button
            type="button"
            className={activeTab === 'experiences' ? 'active' : ''}
            onClick={() => setActiveTab('experiences')}
          >
            Parcours
          </button>
          <button
            type="button"
            className={activeTab === 'certifications' ? 'active' : ''}
            onClick={() => setActiveTab('certifications')}
          >
            Certifications
          </button>
          <button
            type="button"
            className={activeTab === 'competences' ? 'active' : ''}
            onClick={() => setActiveTab('competences')}
          >
            Compétences
          </button>
        </nav>

        {activeTab === 'messages' && (
          <AdminMessages
            onFeedback={showFeedback}
            onUnauthorized={handleLogout}
            onCountChange={setUnreadCount}
          />
        )}
        {activeTab === 'profil' && (
          <AdminProfil
            profil={portfolioData.profil}
            onRefresh={onRefresh}
            onFeedback={showFeedback}
          />
        )}
        {['projets', 'experiences', 'certifications', 'competences'].includes(activeTab) && (
          <AdminEdition
            resource={activeTab}
            items={portfolioData[activeTab]}
            onRefresh={onRefresh}
            onFeedback={showFeedback}
          />
        )}
      </div>
    </main>
  );
}

export default Admin;