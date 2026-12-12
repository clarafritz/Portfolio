/* ----------------------------
Certifications.jsx -> section certifcations (+ certificat THM)
---------------------------- */
import './Certifications.css'
import { useState, useEffect } from 'react'

// Fonction : retourne nom type (2 choix labels)
// Parametre : type (string)
// Return : string (label type)
function formatType(type) {
    if (type === 'ctf') return 'Parcours CTF'
    if (type === 'certif') return 'Certification'
    return type
}

// Fonction : retourne classe CSS pour le statut (3 choix)
// Parametre : statut (string)
// Return : string (classe CSS)
function getStatutClass(statut) {
    const lower = (statut || '').toLowerCase()
    if (lower.includes('valid') || lower.includes('obtenu')) return 'is-done'
    if (lower.includes('cours') || lower.includes('%')) return 'is-progress'
    return 'is-planned'
}

// Fonction : affiche certif en bandes compactes + gere modale
// Parametres : certifications (tab obj BDD), loading (booleen)
// Return : JSX
function Certifications({ certifications = [], loading = false }) {
    const [selectedCertif, setSelectedCertif] = useState(null)
    useEffect(() => {
        if (!selectedCertif) return

        // Fonction : ferme modale si ESC pressé (comme projet)
        function handleKeyDown(e) {
            if (e.key === 'Escape') {
                setSelectedCertif(null)
            }
        }

        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = ''
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [selectedCertif])

    return (
        <section id='certifications' className='certifs-section'>
            <div className='certifs-container'>
                <header className='certifs-header'>
                    <h2 className='certifs-title'>Certifications & Parcours</h2>
                </header>

                {loading ? (
                    <p className='certifs-empty'>Chargement...</p>
                ) : certifications.length === 0 ? (
                    <p className='certifs-empty'>Aucune certification renseignée pour le moment.</p>
                ) : (
                    <div className='certifs-list'>
                        {certifications.map((item) => (
                            <article
                                key={item.id}
                                className='certif-row'
                                role='button'
                                tabIndex={0}
                                aria-label={`Consulter ${item.titre}`}
                                onClick={() => setSelectedCertif(item)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault()
                                        setSelectedCertif(item)
                                    }
                                }}
                            >
                                {/* minia certif */}
                                <div className='certif-thumb'>
                                    {item.image_url ? (
                                        <img src={item.image_url} alt={item.titre} loading='lazy' />
                                    ) : (
                                        <span aria-hidden='true'>
                                            {(item.organisme || item.titre || 'C').slice(0, 2).toUpperCase()}
                                        </span>
                                    )}
                                </div>

                                <div className='certif-info'>
                                    <h3 className='certif-name'>{item.titre}</h3>

                                    <div className='certif-subline'>
                                        {item.type && (
                                            <span className={`certif-badge-type is-${item.type}`}>
                                                {formatType(item.type)}
                                            </span>
                                        )}
                                        {item.organisme && (
                                            <span className='certif-org-italic'>
                                                — {item.organisme}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className='certif-right'>
                                    {item.statut && (
                                        <span className={`certif-badge-statut ${getStatutClass(item.statut)}`}>
                                            {item.statut}
                                        </span>
                                    )}
                                    <span className='certif-arrow' aria-hidden='true'>→</span>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>

            {/* MODALE affiche certif */}
            {selectedCertif && (
                <div
                    className='certif-modal-backdrop'
                    role='dialog'
                    aria-modal='true'
                    aria-labelledby='modal-certif-title'
                    onClick={() => setSelectedCertif(null)}
                >
                    <div className='certif-modal' onClick={(e) => e.stopPropagation()}>
                        <button
                            type='button'
                            className='certif-modal-close'
                            aria-label='Fermer la fenêtre'
                            onClick={() => setSelectedCertif(null)}
                        >
                            ✕
                        </button>

                        <div className='certif-badges'>
                            {selectedCertif.type && (
                                <span className={`certif-badge-type is-${selectedCertif.type}`}>
                                    {formatType(selectedCertif.type)}
                                </span>
                            )}
                            {selectedCertif.statut && (
                                <span className={`certif-badge-statut ${getStatutClass(selectedCertif.statut)}`}>
                                    {selectedCertif.statut}
                                </span>
                            )}
                        </div>

                        <h3 id='modal-certif-title' className='certif-modal-title'>
                            {selectedCertif.titre}
                        </h3>

                        {selectedCertif.organisme && (
                            <span className='certif-modal-org'>{selectedCertif.organisme}</span>
                        )}

                        {selectedCertif.image_url ? (
                            <div className='certif-modal-image'>
                                <img src={selectedCertif.image_url} alt={`Certificat ${selectedCertif.titre}`} />
                            </div>
                        ) : (
                            <div className='certif-modal-placeholder'>
                                <p>Visuel du certificat non disponible ou certification en cours d'obtention.</p>
                            </div>
                        )}

                        {selectedCertif.description && (
                            <p className='certif-modal-desc'>{selectedCertif.description}</p>
                        )}

                        {(selectedCertif.lien || selectedCertif.lien_writeups) && (
                            <div className='certif-modal-links'>
                                {selectedCertif.lien && (
                                    <a
                                        href={selectedCertif.lien}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        className='certif-modal-btn is-primary'
                                    >
                                        Voir le profil
                                    </a>
                                )}
                                {selectedCertif.lien_writeups && (
                                    <a
                                        href={selectedCertif.lien_writeups}
                                        target='_blank'
                                        rel='noopener noreferrer'
                                        className='certif-modal-btn is-secondary'
                                    >
                                        Writeups GitHub
                                    </a>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </section>
    )
}

export default Certifications