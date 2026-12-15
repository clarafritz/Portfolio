/* ----------------------------
Competences.jsx -> section competences 

==> Affiche les compétences par catégorie 
---------------------------- */
import './Competences.css';


// Fonction : affiche les skills
// Paramètres : competences (tab obj BDD), loading (booléen)
// Return : du JSX
function Competences({ competences = [], loading }) {
    if (loading) {
        return (
            <section className='competences' id='skills'>
                <div className='competences-title'>
                    <h2>Compétences</h2>
                    <h3>Savoir-faire technique</h3>
                </div>
                <p>Chargement des compétences...</p>
            </section>
        );
    }

    // groupe par catégorie
    const groupesCategories = competences.reduce((acc, item) => {
        const categorie = item.categorie || 'Autres';
        if (!acc[categorie]) {
            acc[categorie] = [];
        }
        acc[categorie].push(item);
        return acc;
    }, {});

    const listeCategories = Object.keys(groupesCategories);

    
    return (
        <section className='competences' id='skills'>
            <div className='competences-title'>
                <h2>Compétences</h2>
                <h3>Savoir-faire technique</h3>
            </div>

            {listeCategories.length === 0 ? (
                <p>Aucune compétence renseignée pour le moment.</p>
            ) : (
                <div className='competences-grid'>
                    {listeCategories.map((categorie) => (
                        <article className='competence-categorie-card' key={categorie}>
                            <h4>{categorie}</h4>
                            <ul className='competences-list'>
                                {groupesCategories[categorie].map((competence) => (
                                    <li className='competence-item' key={competence.id}>
                                        <span className='competence-nom' style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            {competence.logo && (
                                                <img
                                                    src={competence.logo}
                                                    alt=''
                                                    style={{ width: '20px', height: '20px', objectFit: 'contain' }}
                                                />
                                            )}
                                            {competence.nom}
                                        </span>
                                        {competence.niveau && (
                                            <span className='competence-niveau'>{competence.niveau}</span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Competences;