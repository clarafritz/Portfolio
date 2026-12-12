/* ----------------------------
Navbar.jsx -> Barre navigation du portfolio 

==> Affiche logo + lien nav + permet bascule en admin 
---------------------------- */
import './Navbar.css'
import { useState } from 'react' 

//Fonction : affiche barre de navigation 
//Paramètre : profil (objet bdd) isAdminView (booleen) onToggleView (fonction)
//Return : du JSX (structure navbar) 
function Navbar({ profil, isAdminView, onToggleView }) {
    //State : indique si menu mobiile est ouvert / fermé
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    //Fonction : fermer menu mobile apres clic sur un lien
    //Paramètre : aucun
    //Return : aucun (MAJ state)
    function closeMenu() {
        setIsMenuOpen(false)
    }

    //Fonction : bascule vue publique --> admin + ferme menu burger
    // parametre : aucun
    //return : aucun (MAJ state)
    function handleViewSwitch() {
        closeMenu()
        if (onToggleView) {
            onToggleView()
        }
    }

    return (
        <header className='navbar'>

            <nav className='navbar-content' aria-label='Navigation principale'>
                <a 
                    className='navbar-logo' 
                    href='#home' 
                    onClick={() => {
                        closeMenu()
                        if (isAdminView && onToggleView) {
                            onToggleView()
                        }
                    }}
                >
                    {profil?.nom || 'Clara'}<span>.</span>
                </a>

                {/* bouton ouvre / ferme menu mobile */}
                <button 
                    className='navbar-toggle'
                    type='button'
                    aria-label={isMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
                    aria-expanded={isMenuOpen}
                    aria-controls='navbar-links'
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? '✖' : '☰'}
                </button>

                <div id='navbar-links' className={`navbar-links ${isMenuOpen ? 'is-open' : ''}`}>
                    {!isAdminView ? (
                        <>
                            <a href="#about" onClick={closeMenu}>À propos</a>
                            <a href="#education" onClick={closeMenu}>Formation</a>
                            <a href="#experiences" onClick={closeMenu}>Expériences</a>
                            <a href="#projects" onClick={closeMenu}>Projets</a>
                            <a href="#certifications" onClick={closeMenu}>Certifications</a>
                            <a href="#skills" onClick={closeMenu}>Compétences</a>
                            <a 
                                href="#contact" 
                                className="navbar-contact-link"
                                aria-label="Contact" 
                                title="Contact"
                                onClick={closeMenu}
                            >
                                ✉️
                            </a>
                        </>
                    ) : (
                        <button 
                            type='button'
                            className="navbar-admin-btn"
                            onClick={handleViewSwitch}
                        >
                            Retour au portfolio
                        </button>
                    )}
                </div>
            </nav>
        </header>
    )
}


export default Navbar