/* ----------------------------
App.jsx -> Composant principal de l'application React

==> Affiche les diff parties du portfolio (+ charge BDD)
---------------------------- */
import './App.css'
import { useState, useEffect } from 'react';
import { fetchPortfolioData } from './services/api';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import About from './components/sections/About/About';
import Experiences from './components/sections/Experiences/Experiences';
import Competences from './components/sections/Competences/Competences';
import Formations from './components/sections/Formations/Formations';
import Projets from './components/sections/Projets/Projets';
import Certifications from './components/sections/Certifications/Certifications';
import Contact from './components/sections/Contact/Contact';
import Admin from './components/admin/Admin';


//Fonction : affiche le contenu principal du portfolio 
//Paramètre : aucun 
//Return : du JSX (élément affiché par React)
function App() {
  // state: data portfolio 
  const [portfolioData, setPortfolioData] = useState({
    profil: null,
    projets: [],
    competences: [],
    experiences: [],
    certifications: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  //state: afficher vue guest / admi
  const [isAdminView, setIsAdminView] = useState(window.location.hash === '#admin');

  // Fonction : Recup data portfolio depuis API Express
  const loadPortfolioData = async () => {
    try {
      setLoading(true);
      const data = await fetchPortfolioData();
      setPortfolioData(data);
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPortfolioData();
  }, []);

  // ouvre vu admin discrement -> pas de btn portfolio
  // hashchange permet de ne pas reload la page au changement vue
  useEffect(() => {
    const handleHashChange = () => {
      setIsAdminView(window.location.hash === '#admin');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const profil = portfolioData.profil;


  const handleCloseAdmin = () => {
    window.history.replaceState(null, '', window.location.pathname);
    setIsAdminView(false);
  };

  return (
    <> 
      <Navbar 
        profil={profil}
        isAdminView={isAdminView}
        onToggleView={handleCloseAdmin}
      />

      {isAdminView ? (
        <Admin
          portfolioData={portfolioData}
          onRefresh={loadPortfolioData}
          onClose={handleCloseAdmin}
        />
      ) : (

        <main>
          <section className='hero' id='home'>

            <div className='hero-content'>
              <p className='hero-label'>
                {profil?.titre || 'Développement Web · Cybersécurité'}
              </p>
              <h1 className='hero-title'>
                Bonjour, moi c'est <span>{profil?.nom || 'Clara'}.</span>
              </h1>
              <p className='hero-description'>
                {profil?.accroche || 'Étudiante en deuxième année de Bachelor Développement Web, je souhaite me spécialiser en cybersécurité.'}
              </p>
              <a className='hero-button' href='#projects'>
                Découvrir mes projets
              </a>
            </div>
          </section>

          {error && <p className='api-warning'>{error}</p>}

          <About profil={profil} loading={loading} />
          <Formations experiences={portfolioData.experiences} loading={loading} />
          <Experiences experiences={portfolioData.experiences} loading={loading} />
          <Projets projets={portfolioData.projets} loading={loading} />
          <Certifications certifications={portfolioData.certifications} loading={loading} />
          <Competences competences={portfolioData.competences} loading={loading} />
          <Contact profil={profil} />
        </main>
      )}

      <Footer profil={profil} />
    </>
  )
}


export default App