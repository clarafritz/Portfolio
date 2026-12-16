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
                <h2 className='competences-heading'>Compétences</h2>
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

    //logo ajout par categorie (3 cat)
    const getCategorieMeta = (categorie) => {
        const cat = categorie.toLowerCase();
        if (cat.includes('cyber')) {
            return {
                icon: (
                    <svg viewBox='0 0 24 24' width='18' height='18' fill='currentColor' aria-hidden='true'>
                        <path d='M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z' />
                    </svg>
                ),
                tools: [
                    { name: 'Linux', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
                    { name: 'Windows', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows11/windows11-original.svg' },
                    { name: 'Wireshark', src: 'https://cdn.simpleicons.org/wireshark/1679A7' },
                    { name: 'Burp Suite', src: 'https://cdn.simpleicons.org/burpsuite/FF6633' }
                ]
            };
        }
        if (cat.includes('fullstack') || cat.includes('développement')) {
            return {
                icon: (
                    <svg viewBox='0 0 24 24' width='18' height='18' fill='currentColor' aria-hidden='true'>
                        <path d='M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z' />
                    </svg>
                ),
                tools: [
                    { name: 'React', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
                    { name: 'JavaScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
                    { name: 'TypeScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
                    { name: 'Node.js', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
                    { name: 'Python', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
                    { name: 'MySQL', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' }
                ]
            };
        }
        return {
            icon: (
                <svg viewBox='0 0 24 24' width='18' height='18' fill='currentColor' aria-hidden='true'>
                    <path d='M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z' />
                </svg>
            ),
            tools: [
                { name: 'Git', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
                { name: 'GitHub', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
                { name: 'Docker', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
                { name: 'VS Code', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' }
            ]
        };
    };

    return (
        <section className='competences' id='skills'>
            <h2 className='competences-heading'>Compétences</h2>

            {listeCategories.length === 0 ? (
                <p>Aucune compétence renseignée pour le moment.</p>
            ) : (
                <div className='competences-grid'>
                    {listeCategories.map((categorie) => {
                        const meta = getCategorieMeta(categorie);

                        return (
                            <article className='competence-categorie-card' key={categorie}>
                                <div className='competence-categorie-header'>
                                    <span className='competence-categorie-icon'>
                                        {meta.icon}
                                    </span>
                                    <h3 className='competence-categorie-title'>{categorie}</h3>
                                </div>

                                <div className='competence-tools-row'>
                                    {meta.tools.map((tool) => (
                                        <div className='competence-tool-badge' key={tool.name} title={tool.name}>
                                            <img src={tool.src} alt={tool.name} />
                                        </div>
                                    ))}
                                </div>

                                <ul className='competences-list'>
                                    {groupesCategories[categorie].map((competence) => (
                                        <li className='competence-item' key={competence.id}>
                                            <div className='competence-item-top'>
                                                {competence.logo && (
                                                    <img
                                                        src={competence.logo}
                                                        alt=''
                                                        className='competence-logo'
                                                    />
                                                )}
                                                <span className='competence-nom'>{competence.nom}</span>
                                            </div>
                                            {competence.niveau && (
                                                <p className='competence-detail'>{competence.niveau}</p>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        );
                    })}
                </div>
            )}
        </section>
    );
}

export default Competences;