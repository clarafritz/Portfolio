/* ----------------------------
Formations.jsx -> section formation portfolio

==> affiche : parcours académique depuis la BDD
(texte a revoir)
---------------------------- */
import './Formations.css';


// Fonction : affiche la section
// Paramètres : experiences (tab obj BDD) / loading (booleen)
// Return : du JSX
function Formations({ experiences = [], loading }) {
    const listeFormations = experiences.filter((item) => item.type === 'formation');

    if (loading) {
        return (
            <section className='formation' id='education'>
                <div className='formation-title'>
                    <h2>Formation</h2>
                    <h3>Mon parcours académique</h3>
                </div>
                <p>Chargement des formations...</p>
            </section>
        );
    }

    return (
        <section className='formation' id='education'>
            <div className='formation-title'>
                <h2>Formation</h2>
                <h3>Mon parcours académique</h3>
            </div>

            {listeFormations.length === 0 ? (
                <p>Aucune formation renseignée pour le moment.</p>
            ) : (
                <div className='formation-list'>
                    {listeFormations.map((form) => (
                        <article className='formation-card' key={form.id}>
                            <div className='formation-header'>
                                <div>
                                    <h4>{form.poste_ou_diplome}</h4>
                                    <p className='formation-organisation'>{form.organisation}</p>
                                </div>
                                <span className='formation-periode'>{form.periode}</span>
                            </div>

                            {form.description && (
                                <p className='formation-description'>{form.description}</p>
                            )}
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Formations;