/* ----------------------------
Experiences.jsx -> Section experiences portfolio

==> Affiche les expériences professionnelles depuis la BDD
---------------------------- */
import './Experiences.css';


//Fonction : affiche experiences
//Paramètre : experiences (tab obj BDD), loading (booleen)
//Return : du JSX
function Experiences({ experiences = [], loading }) {
    // prendre que sorties type experiences (!= formation) 
    const listeExperiences = experiences.filter((item) => item.type === 'experience');
    if (loading) {
        return (
            <section className='experiences' id='experiences'>
                <div className='experiences-title'>
                    <h2>Expériences</h2>
                    <h3>Mon parcours professionnel</h3>
                </div>
                <p>Chargement des expériences...</p>
            </section>
        );
    }

    return (
        <section className='experiences' id='experiences'>
            <div className='experiences-title'>
                <h2>Expériences</h2>
                <h3>Mon parcours professionnel</h3>
            </div>

            {listeExperiences.length === 0 && (
                <p>Aucune expérience pour le moment</p>
            )}

            <div className='experiences-list'>
                {listeExperiences.map((exp) => (
                    <article className='experience-card' key={exp.id}>
                        <div className='experience-header'>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                {exp.logo && (
                                    <img
                                        src={exp.logo}
                                        alt={exp.organisation}
                                        className='experience-logo'
                                        style={{ width: '40px', height: '40px', objectFit: 'contain' }}
                                    />
                                )}
                                <div>
                                    <h4>{exp.intitule}</h4>
                                    <p className='experience-company'>{exp.organisation}</p>
                                </div>
                            </div>

                            <span className='experience-dates'>{exp.periode}</span>
                        </div>

                        {exp.description && (
                            <p className='experience-description'>{exp.description}</p>
                        )}
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Experiences;