/* ----------------------------
App.jsx -> Composant principal de l'application React

==> Affiche les diff parties du portfolio (+ charge BDD)
---------------------------- */
import './App.css'
import { useState, useEffect } from 'react';
import { fetchPortfolioData } from './services/api';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Competences from './components/sections/Competences/Competences';
import Projets from './components/sections/Projets/Projets';
import Certifications from './components/sections/Certifications/Certifications';
import Contact from './components/sections/Contact/Contact';
import Admin from './components/admin/Admin';
import Parcours from './components/sections/Parcours/Parcours';

//REFONTE DA
// Fonction : met en gras léger EFREI Paris / stage / alternance dans l'accroche (affichage uniquement)
// Paramètre : texte (string)
// Return : tableau de nœuds React
function highlightTerms(text) {
  if (!text) return '';
  const regex = /(EFREI Paris|stage|alternance)/gi;
  return text.split(regex).map((part, i) =>
    regex.test(part) ? <strong key={i} className="hero-highlight">{part}</strong> : part
  );
}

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

  //state: afficher vue guest / admin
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

  // ouvre vu admin discretement -> pas de btn portfolio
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
           <div className='hero-grid'>

            <div className='hero-content'>
              <p className='hero-label'>
                Disponible : Stage (avril – juillet 2027) · Alternance (septembre 2027)
              </p>
              <h1 className='hero-title'>
                Bonjour, moi c'est <span>Clara.</span>
              </h1>
              <p className='hero-description'>
                {highlightTerms(profil?.accroche || "Comprendre comment une application est conçue pour mieux en appréhender les failles et la sécuriser. Actuellement en Bachelor Développement Fullstack, je suis admise en Bachelor 3 Cybersécurité & Ethical Hacking à l'EFREI Paris pour septembre 2027. Je suis à la recherche d'un stage de 4 mois (5 avril – 31 juillet 2027) suivi d'une alternance de 12 mois dès septembre 2027 en cybersécurité (renouvelable 24 mois pour la poursuite en Bac+5), idéalement au sein de la même entreprise.")}
              </p>

              {/* refonte : changement btn accueil : CV + me contacter */}
              <div className='hero-actions'>
                {profil?.cv_url && (
                  <a
                    className='hero-button'
                    href={profil.cv_url}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    Télécharger mon CV
                  </a>
                )}
                <a className='hero-button is-secondary' href='#contact'>
                  Me contacter
                </a>
              </div>

              {/* refonte : ajout logo rond lien home*/}
              <div className='hero-socials'>
                {profil?.linkedin_url && (
                  <a
                    href={profil.linkedin_url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='hero-social-circle'
                    aria-label='LinkedIn'
                    title='LinkedIn'
                  >
                    <svg viewBox='0 0 24 24' width='20' height='20' fill='currentColor' aria-hidden='true'>
                      <path d='M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z' />
                    </svg>
                  </a>
                )}

                {profil?.email && (
                  <a
                    href={`mailto:${profil.email}`}
                    className='hero-social-circle'
                    aria-label='Envoyer un email'
                    title='Envoyer un email'
                  >
                    <svg viewBox='0 0 24 24' width='20' height='20' fill='currentColor' aria-hidden='true'>
                      <path d='M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z' />
                    </svg>
                  </a>
                )}

                {profil?.github_url && (
                  <a
                    href={profil.github_url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='hero-social-circle'
                    aria-label='GitHub'
                    title='GitHub'
                  >
                    <svg viewBox='0 0 24 24' width='20' height='20' fill='currentColor' aria-hidden='true'>
                      <path d='M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' />
                    </svg>
                  </a>
                )}

                {profil?.whatsapp_url && (
                  <a
                    href={profil.whatsapp_url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='hero-social-circle'
                    aria-label='WhatsApp'
                    title='WhatsApp'
                  >
                    <svg viewBox='0 0 24 24' width='20' height='20' fill='currentColor' aria-hidden='true'>
                      <path d='M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M8.53 7.33C8.37 7.33 8.1 7.39 7.87 7.64C7.65 7.89 7 8.5 7 9.71C7 10.93 7.89 12.1 8 12.27C8.14 12.44 9.76 14.94 12.25 16C12.84 16.27 13.3 16.42 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.68 16.03 16.89 15.45C17.1 14.87 17.1 14.38 17.04 14.27C16.97 14.17 16.81 14.11 16.56 14C16.31 13.86 15.09 13.26 14.87 13.18C14.64 13.1 14.5 13.06 14.31 13.3C14.15 13.55 13.67 14.11 13.53 14.27C13.38 14.44 13.24 14.46 13 14.34C12.74 14.21 11.94 13.95 11 13.11C10.26 12.45 9.77 11.64 9.62 11.39C9.5 11.15 9.61 11 9.73 10.89C9.84 10.78 10 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.04C10.43 9.87 10.39 9.73 10.33 9.61C10.27 9.5 9.77 8.26 9.56 7.77C9.36 7.29 9.16 7.35 9 7.34C8.86 7.34 8.7 7.33 8.53 7.33Z' />
                    </svg>
                  </a>
                )}
              </div>
            </div>

            {/* Terminal macOS décoratif */}
            <div className='hero-terminal' role='img' aria-label='Présentation sous forme de terminal'>
              <div className='terminal-bar'>
                <span className='terminal-dot' />
                <span className='terminal-dot' />
                <span className='terminal-dot' />
                <span className='terminal-title'>clara@portfolio — zsh</span>
              </div>
              <pre className='terminal-body'>
<span className='t-prompt'>clara@portfolio:~$</span> whoami{'\n'}
Clara Fritz — Admise B3 Cybersécurité &amp; Ethical Hacking (EFREI){'\n\n'}
<span className='t-prompt'>clara@portfolio:~$</span> cat disponibilite.txt{'\n'}
&gt; Stage (4 mois)       : 05/04/2027 – 31/07/2027{'\n'}
&gt; Alternance (12m)     : Dès septembre 2027 (+24m en option Bac+5){'\n'}
&gt; Localisation         : Levallois-Perret / Île-de-France{'\n\n'}
<span className='t-prompt'>clara@portfolio:~$</span> ls focus/{'\n'}
web_security/   cryptanalyse/   reseaux_tcp_ip/   fullstack/{'\n\n'}
<span className='t-prompt'>clara@portfolio:~$</span> ls profiles/{'\n'}
github: clarafritz   root-me: clarafritz   tryhackme: clarafritz{'\n\n'}
<span className='t-prompt'>clara@portfolio:~$</span> <span className='terminal-cursor' />
              </pre>
            </div>
           </div>
          </section>

          {error && <p className='api-warning'>{error}</p>}

          <Parcours experiences={portfolioData.experiences} loading={loading} />
          <Competences competences={portfolioData.competences} loading={loading} />
          <Projets projets={portfolioData.projets} loading={loading} />
          <Certifications certifications={portfolioData.certifications} loading={loading} />
          <Contact profil={profil} />
        </main>
      )}

      <Footer profil={profil} />
    </>
  )
}


export default App