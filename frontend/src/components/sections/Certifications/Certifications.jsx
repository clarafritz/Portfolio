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
    const [imageIndex, setImageIndex] = useState(0)

    const ouvrirModale = (item) => {
        setSelectedCertif(item)
        setImageIndex(0)
    }

    useEffect(() => {
        if (!selectedCertif) return

        // Fonction : ferme modale si ESC pressé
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

    //ajout : img selectionnée (certif)
    const modalImages = selectedCertif && selectedCertif.images ? selectedCertif.images : []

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
                        {certifications.map((item) => {
                            const imagePrincipale = item.images && item.images.length > 0 ? item.images[0].image : ''

                            return (
                                <article
                                    key={item.id}
                                    className='certif-row'
                                    role='button'
                                    tabIndex={0}
                                    aria-label={`Consulter ${item.titre}`}
                                    onClick={() => ouvrirModale(item)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter' || e.key === ' ') {
                                            e.preventDefault()
                                            ouvrirModale(item)
                                        }
                                    }}
                                >
                                    {/* minia certif */}
                                    <div className='certif-thumb'>
                                        {imagePrincipale ? (
                                            <img src={imagePrincipale} alt={item.titre} loading='lazy' />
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
                            )
                        })}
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

                        {modalImages.length > 0 ? (
                            <div className='certif-modal-image'>
                                <img
                                    src={modalImages[imageIndex].image}
                                    alt={`Certificat ${selectedCertif.titre}`}
                                />
                                {modalImages.length > 1 && (
                                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', marginTop: '8px' }}>
                                        <button type='button' onClick={imagePrecedente}>←</button>
                                        <span>{imageIndex + 1} / {modalImages.length}</span>
                                        <button type='button' onClick={imageSuivante}>→</button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className='certif-modal-placeholder'>
                                <p>Visuel du certificat non disponible ou certification en cours d'obtention.</p>
                            </div>
                        )}

                        {selectedCertif.description && (
                            <p className='certif-modal-desc'>{selectedCertif.description}</p>
                        )}

                        {selectedCertif.lien && (
                            <div className='certif-modal-links'>
                                <a
                                    href={selectedCertif.lien}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='certif-modal-btn is-primary'
                                >
                                    Voir le certificat / profil
                                </a>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </section>
    )
}

export default Certifications