/* ----------------------------
Footer.jsx -> footer portfolio

==> liens logo (github linkedin THM Root me CV)
---------------------------- */
import './Footer.css'


// Fonction : affiche le footer
// Parametres : profil (objet BDD)
// Return : JSX
function Footer({ profil }) {
    const currentYear = new Date().getFullYear()

    return (
        <footer className='footer'>
            <div className='footer-container'>
                <div className='footer-brand'>
                    <a href='#home' className='footer-logo'>
                        {profil?.nom || 'Clara Fritz'}<span>.</span>
                    </a>
                    <p className='footer-tagline'>
                        Portfolio Cybersécurité & Développement Web
                    </p>
                </div>

                <div className='footer-links'>
                    {profil?.github_url && (
                        <a href={profil.github_url} target='_blank' rel='noopener noreferrer'>
                            GitHub
                        </a>
                    )}
                    {profil?.linkedin_url && (
                        <a href={profil.linkedin_url} target='_blank' rel='noopener noreferrer'>
                            LinkedIn
                        </a>
                    )}
                    {profil?.tryhackme_url && (
                        <a href={profil.tryhackme_url} target='_blank' rel='noopener noreferrer'>
                            TryHackMe
                        </a>
                    )}
                    {profil?.rootme_url && (
                        <a href={profil.rootme_url} target='_blank' rel='noopener noreferrer'>
                            Root-Me
                        </a>
                    )}
                    {profil?.cv_url && (
                        <a href={profil.cv_url} target='_blank' rel='noopener noreferrer'>
                            Télécharger le CV
                        </a>
                    )}
                </div>
            </div>

            <div className='footer-bottom'>
                <p>© {currentYear} {profil?.nom || 'Clara Fritz'} — Tous droits réservés.</p>
            </div>
        </footer>
    )
}

export default Footer