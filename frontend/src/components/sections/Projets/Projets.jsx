/* ----------------------------
Projets.jsx -> sections projets (MAJ constante)

==> Affiche : cartes projets + ouvre une modale détails (avec améliorations prévues)
---------------------------- */
import './Projets.css'
import { useState, useEffect } from 'react'


// Fonction : retourne nom catégorie (2 choix labels)
// Paramètre : categorie (string)
// Return : string (label catégorie)
function formatCategorie(categorie) {
    if (categorie === 'cyber') return 'Cybersécurité'
    if (categorie === 'fullstack') return 'Fullstack'
    return categorie
}

// Fonction : retourne classe CSS pour le statut du projet (3 choix)
// Paramètre : statut (string)
// Return : string (classe CSS)
function getStatutClass(statut) {
    const lower = (statut || '').toLowerCase()
    if (lower.includes('ligne') || lower.includes('termin')) return 'is-done'
    if (lower.includes('cours')) return 'is-progress'
    return 'is-planned'
}

// Fonction : affiche la section + gere l'etat de la modale 
// Parametres : projets (tab objets BDD)
// Return : JSX
function Projets({ projets = [] }) {
    const [selectedProjet, setSelectedProjet] = useState(null)
    const [imageIndex, setImageIndex] = useState(0)

    // ajout : ouvre modale + remet carrousel sur la main img
    const ouvrirModale = (projet) => {
        setSelectedProjet(projet)
        setImageIndex(0)
    }

    useEffect(() => {
        if (!selectedProjet) return
        //fonction : ferme modale quand esc pressé
        function handleKeyDown(e) {
            if (e.key === 'Escape') {
                setSelectedProjet(null)
            }
        }
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [selectedProjet])

    //ajout : liste img du projet ouvert (+btn)
    const modalImages = selectedProjet && selectedProjet.images ? selectedProjet.images : []

    const imagePrecedente = () => {
        if (imageIndex === 0) {
            setImageIndex(modalImages.length - 1)
        } else {
            setImageIndex(imageIndex - 1)
        }
    }

    const imageSuivante = () => {
        if (imageIndex === modalImages.length - 1) {
            setImageIndex(0)
        } else {
            setImageIndex(imageIndex + 1)
        }
    }

    return (
        <section id='projects' className='projets-section'>
            <div className='projets-container'>
                <header className='projets-header'>
                    <span className='projets-kicker'>Réalisations</span>
                    <h2 className='projets-title'>Projets sélectionnés</h2>
                </header>

                {projets.length === 0 ? (
                    <p className='projets-empty'>Aucun projet disponible pour le moment.</p>
                ) : (
                    <div className='projets-grid'>
                        {projets.map((projet) => {
                            const imagePrincipale = projet.images && projet.images.length > 0 ? projet.images[0].image : ''

                            return (
                                <article
                                    key={projet.id}
                                    className='projet-card'
                                    role='button'
                                    tabIndex={0}
                                    aria-label={`Voir les détails du projet ${projet.titre}`}
                                    onClick={() => ouvrirModale(projet)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault()
                                            ouvrirModale(projet)
                                        }
                                    }}
                                >
                                    <div className='projet-cover'>
                                        {imagePrincipale ? (
                                            <img
                                                src={imagePrincipale}
                                                alt={`Aperçu de ${projet.titre}`}
                                                loading='lazy'
                                            />
                                        ) : (
                                            /*refonte: icone cyber/code + label (eviter repeter titre) */
                                            <div className='projet-cover-placeholder' aria-hidden='true'>
                                                {projet.categorie === 'cyber' ? (
                                                    <svg viewBox='0 0 24 24' width='36' height='36' fill='currentColor'>
                                                        <path d='M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z' />
                                                    </svg>
                                                ) : (
                                                    <svg viewBox='0 0 24 24' width='36' height='36' fill='currentColor'>
                                                        <path d='M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z' />
                                                    </svg>
                                                )}
                                                <span className='projet-cover-placeholder-label'>Aperçu à venir</span>
                                            </div>
                                        )}
                                    </div>

                                    {/*content carte */}
                                    <div className='projet-body'>
                                        <div className='projet-badges'>
                                            <span className={`projet-badge-cat is-${projet.categorie}`}>
                                                {formatCategorie(projet.categorie)}
                                            </span>
                                            <span className={`projet-badge-statut ${getStatutClass(projet.statut)}`}>
                                                {projet.statut}
                                            </span>
                                        </div>

                                        <h3 className='projet-name'>{projet.titre}</h3>
                                        <p className='projet-summary'>{projet.resume}</p>
                                        {projet.technologies && (() => {
                                            const techs = projet.technologies.split(',').map((t) => t.trim()).filter(Boolean)
                                            const visibleTechs = techs.slice(0, 3)
                                            const remaining = techs.length - visibleTechs.length
                                            return (
                                                <div className='projet-card-techs'>
                                                    {visibleTechs.map((tech, idx) => (
                                                        <span key={idx} className='projet-card-tech'>
                                                            {tech}
                                                        </span>
                                                    ))}
                                                    {remaining > 0 && (
                                                        <span className='projet-card-tech is-more'>+{remaining}</span>
                                                    )}
                                                </div>
                                            )
                                        })()}
                                    </div>

                                    {/* lien bas carte*/}
                                    <div className='projet-footer'>
                                        <span className='projet-more'>Détails →</span>

                                        <div className='projet-links'>
                                            {projet.lien_demo && (
                                                <a
                                                    href={projet.lien_demo}
                                                    target='_blank'
                                                    rel='noopener noreferrer'
                                                    className='projet-icon-btn'
                                                    aria-label={`Lancer la démo de ${projet.titre}`}
                                                    title='Voir le site en ligne'
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <svg viewBox='0 0 24 24' width='18' height='18' fill='currentColor' aria-hidden='true'>
                                                        <path d='M8 5v14l11-7z' />
                                                    </svg>
                                                </a>
                                            )}
                                            {projet.lien_github && (
                                                <a
                                                    href={projet.lien_github}
                                                    target='_blank'
                                                    rel='noopener noreferrer'
                                                    className='projet-icon-btn'
                                                    aria-label={`Code source GitHub de ${projet.titre}`}
                                                    title='Voir le dépôt GitHub'
                                                    onClick={(e) => e.stopPropagation()}
                                                >
                                                    <svg viewBox='0 0 24 24' width='18' height='18' fill='currentColor' aria-hidden='true'>
                                                        <path d='M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z' />
                                                    </svg>
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </article>
                            )
                        })}
                    </div>
                )}
            </div>

            {/* MODALE details au clic */}
            {selectedProjet && (
                <div
                    className='projet-modal-backdrop'
                    role='dialog'
                    aria-modal='true'
                    aria-labelledby='modal-projet-title'
                    onClick={() => setSelectedProjet(null)}
                >
                    <div className='projet-modal' onClick={(e) => e.stopPropagation()}>
                        <button
                            type='button'
                            className='projet-modal-close'
                            aria-label='Fermer la fenêtre'
                            onClick={() => setSelectedProjet(null)}
                        >
                            ✕
                        </button>

                        {modalImages.length > 0 && (
                            <div className='projet-modal-cover'>
                                <img
                                    src={modalImages[imageIndex].image}
                                    alt={selectedProjet.titre}
                                />
                                {modalImages.length > 1 && (
                                    <>
                                        <button
                                            type='button'
                                            className='projet-carousel-arrow is-prev'
                                            aria-label='Image précédente'
                                            onClick={imagePrecedente}
                                        >
                                            ‹
                                        </button>
                                        <button
                                            type='button'
                                            className='projet-carousel-arrow is-next'
                                            aria-label='Image suivante'
                                            onClick={imageSuivante}
                                        >
                                            ›
                                        </button>
                                        <span className='projet-carousel-counter'>
                                            {imageIndex + 1} / {modalImages.length}
                                        </span>
                                    </>
                                )}
                            </div>
                        )}

                        <div className='projet-modal-header'>
                            <h3 className='projet-modal-title'>{selectedProjet.titre}</h3>
                            <div className='projet-badges'>
                                <span className={`projet-badge-cat is-${selectedProjet.categorie}`}>
                                    {formatCategorie(selectedProjet.categorie)}
                                </span>
                                <span className={`projet-badge-statut ${getStatutClass(selectedProjet.statut)}`}>
                                    {selectedProjet.statut}
                                </span>
                            </div>
                        </div>

                        <p className='projet-modal-desc'>{selectedProjet.description}</p>

                        {selectedProjet.technologies && (
                            <div className='projet-modal-techs'>
                                {selectedProjet.technologies.split(',').map((tech, index) => (
                                    <span key={index} className='projet-tech-tag'>
                                        {tech.trim()}
                                    </span>
                                ))}
                            </div>
                        )}

                        {selectedProjet.ameliorations && (
                            <div className='projet-modal-v2'>
                                <strong>Évolutions prévues</strong>
                                <p>{selectedProjet.ameliorations}</p>
                            </div>
                        )}

                        <div className='projet-modal-actions'>
                            {selectedProjet.lien_demo && (
                                <a
                                    href={selectedProjet.lien_demo}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='projet-modal-btn is-primary'
                                >
                                    ▶ Voir le projet
                                </a>
                            )}
                            {selectedProjet.lien_github && (
                                <a
                                    href={selectedProjet.lien_github}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='projet-modal-btn is-secondary'
                                >
                                    GitHub
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default Projets