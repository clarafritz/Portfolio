/* ----------------------------
Parcours.jsx -> ajout section pour unifier formations + expériences

==> Affiche : frise chronologique depuis la BDD (date/type à gauche, carte à droite)
---------------------------- */
import { useEffect, useRef } from 'react';
import './Parcours.css';


// Fonction : affiche la frise chronologique unifiée
// Paramètres : experiences (tableau d'objets BDD), loading (booléen)
// Return : JSX
function Parcours({ experiences = [], loading }) {
  const timelineRef = useRef(null);

  //REFONTE DA : ligne qui agit comme le scroll
  useEffect(() => {
    const el = timelineRef.current;
    if (!el) return undefined;

    const update = () => {
      const rect = el.getBoundingClientRect();
      const trigger = window.innerHeight * 0.6;
      const ratio = (trigger - rect.top) / rect.height;
      el.style.setProperty('--progress', Math.min(1, Math.max(0, ratio)).toFixed(3));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [loading, experiences.length]);

  if (loading) {
    return (
      <section className="parcours" id="parcours">
        <h2 className="parcours-heading">Parcours</h2>
        <p>Chargement du parcours...</p>
      </section>
    );
  }

  if (experiences.length === 0) {
    return (
      <section className="parcours" id="parcours">
        <h2 className="parcours-heading">Parcours</h2>
        <p>Aucun élément renseigné pour le moment.</p>
      </section>
    );
  }

  return (
    <section className="parcours" id="parcours">
      <h2 className="parcours-heading">Parcours</h2>

      <div className="parcours-timeline" ref={timelineRef}>
        <span className="parcours-progress" aria-hidden="true" />
        {experiences.map((item) => {
          let typeLabel = 'Stage';
          let typeClasse = 'is-experience';

          if (item.type === 'formation') {
            typeLabel = 'Formation';
            typeClasse = 'is-formation';
          } else if (item.intitule.toLowerCase().includes('alternance')) {
            typeLabel = 'Alternance';
          }

          return (
            <article className={`parcours-row ${typeClasse}`} key={item.id}>
              {/* Colonne gauche : période + type */}
              <div className="parcours-left">
                <span className="parcours-periode">{item.periode}</span>
                <span className={`parcours-type ${typeClasse}`}>
                  {item.type === 'formation' ? (
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                      <path d="M12 3L1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                      <path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z" />
                    </svg>
                  )}
                  <span>{typeLabel}</span>
                </span>
              </div>

              {/* Ligne centrale + point */}
              <div className="parcours-axis" aria-hidden="true">
                <span className="parcours-dot" />
              </div>

              {/* Colonne droite : carte détaillée */}
              <div className="parcours-card">
                <div className="parcours-card-header">
                  {item.logo && (
                    <img
                      src={item.logo}
                      alt={item.organisation}
                      className="parcours-logo"
                    />
                  )}
                  <div>
                    <h3 className="parcours-card-title">{item.intitule}</h3>
                    <p className="parcours-location">
                      <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
                      </svg>
                      <span>{item.organisation}</span>
                    </p>
                  </div>
                </div>

                {item.description && (
                  <p className="parcours-description">{item.description}</p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Parcours;