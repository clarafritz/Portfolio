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
    if (lower.includes('cours')) return 'is-progress'
    return 'is-planned'
}

// Fonction: associe chaque card a son logo 
// Parametre : organisme (string)
// Return : string (chemin du logo)
function getOrgLogo(organisme) {
    const org = (organisme || '').toLowerCase()
    if (org.includes('tryhackme')) return '/images/logos/THM.png'
    if (org.includes('root-me')) return '/images/logos/RootMe.jpg'
    if (org.includes('columbia')) return '/images/logos/ColumbiaUni.svg'
    if (org.includes('cnil')) return '/images/logos/CNIL.jpg'
    return ''
}

// Fonction : affiche certifs en cartes + gere modale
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
                    <span className='certifs-kicker'>Pratique & Validation</span>
                    <h2 className='certifs-title'>Certifications & Parcours</h2>
                </header>

                {loading ? (
                    <p className='certifs-empty'>Chargement...</p>
                ) : certifications.length === 0 ? (
                    <p className='certifs-empty'>Aucune certification renseignée pour le moment.</p>
                ) : (
                    /*refonte DA : card comme projets */
                    <div className='certifs-grid'>
                        {certifications.map((item) => {
                            const orgLogo = getOrgLogo(item.organisme)
                            const isFullBanner = (item.organisme || '').toLowerCase().includes('tryhackme')

                            return (
                                <article
                                    key={item.id}
                                    className='certif-card'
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
                                    <div className='certif-cover'>
                                        {orgLogo ? (
                                            <img
                                                src={orgLogo}
                                                alt={`Logo ${item.organisme}`}
                                                className={isFullBanner ? 'certif-cover-logo is-full' : 'certif-cover-logo'}
                                                loading='lazy'
                                            />
                                        ) : (
                                            <div className='certif-cover-placeholder' aria-hidden='true'>
                                                <span className='certif-cover-initials'>
                                                    {(item.organisme || item.titre || 'C').slice(0, 2).toUpperCase()}
                                                </span>
                                                <span className='certif-cover-org'>{item.organisme}</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className='certif-body'>
                                        <div className='certif-badges'>
                                            {item.type && (
                                                <span className={`certif-badge-type is-${item.type}`}>
                                                    {formatType(item.type)}
                                                </span>
                                            )}
                                            {item.statut && (
                                                <span className={`certif-badge-statut ${getStatutClass(item.statut)}`}>
                                                    {item.statut}
                                                </span>
                                            )}
                                        </div>

                                        <h3 className='certif-name'>{item.titre}</h3>

                                        {item.organisme && (
                                            <span className='certif-org-italic'>{item.organisme}</span>
                                        )}

                                        {item.description && (
                                            <p className='certif-summary'>{item.description}</p>
                                        )}
                                    </div>

                                    <div className='certif-footer'>
                                        <span className='certif-more'>Voir détails →</span>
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
                                    <div className='certif-modal-carousel-nav'>
                                        <button type='button' onClick={imagePrecedente}>←</button>
                                        <span>{imageIndex + 1} / {modalImages.length}</span>
                                        <button type='button' onClick={imageSuivante}>→</button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            !(selectedCertif.organisme || '').toLowerCase().includes('root-me') && (
                                <div className='certif-modal-placeholder'>
                                    <p>Visuel du certificat non disponible ou certification en cours d'obtention.</p>
                                </div>
                            )
                        )}

                        {selectedCertif.description && (
                            <p className='certif-modal-desc'>{selectedCertif.description}</p>
                        )}

                        <div className='certif-modal-links'>
                            {selectedCertif.lien && (
                                <a
                                    href={selectedCertif.lien}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='certif-modal-btn is-primary'
                                >
                                    {selectedCertif.type === 'ctf' ? 'Voir le profil' : 'Voir le certificat'}
                                </a>
                            )}
                            {/* ajout : btn vers depo writeups */}
                            {selectedCertif.organisme === 'TryHackMe' && (
                                <a
                                    href='https://github.com/clarafritz/TryHackMe-Writeups'
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    className='certif-modal-btn is-secondary'
                                >
                                    Writeups
                                </a>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default Certifications