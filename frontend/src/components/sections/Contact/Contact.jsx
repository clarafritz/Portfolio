/* ----------------------------
Contact.jsx -> form contact public

==> envoie mess guest vers POST /api/contact
---------------------------- */
import './Contact.css'
import { useState } from 'react'
import { sendContactMessage } from '../../../services/api'


// Fonction : affiche le formulaire + gere envoie vers l'API
// Parametres : profil (objet BDD pour afficher email/dispo)
// Return : JSX
function Contact({ profil }) {
    const [formData, setFormData] = useState({
        nom: '',
        email: '',
        sujet: '',
        contenu: ''
    })
    const [status, setStatus] = useState({
        loading: false,
        success: '',
        error: ''
    })

    // Fonction : MAJ champ du formulaire
    // Parametre : e -> event (champ modifié)
    function handleChange(e) {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    // Fonction : Submit form vers POST /api/contact
    // Parametre : e -> event (submit)
    async function handleSubmit(e) {
        e.preventDefault()

        if (!formData.nom.trim() || !formData.email.trim() || !formData.contenu.trim()) {
            setStatus({
                loading: false,
                success: '',
                error: 'Veuillez remplir les champs obligatoires !'
            })
            return
        }
        try {
            setStatus({ loading: true, success: '', error: '' })
            const res = await sendContactMessage(formData)
            setStatus({
                loading: false,
                success: res.message || 'Message envoyé avec succès !',
                error: ''
            })
            setFormData({ nom: '', email: '', sujet: '', contenu: '' })
        } catch (err) {
            setStatus({
                loading: false,
                success: '',
                error: err.message || "Erreur lors de l'envoi du message."
            })
        }
    }

    return (
        <section id='contact' className='contact-section'>
            <div className='contact-container'>
                <div className='contact-info'>
                    <span className='contact-kicker'>Échangeons</span>
                    <h2 className='contact-title'>Me contacter</h2>
                    <p className='contact-desc'>
                        {profil?.disponibilite ||
                            'Disponible pour échanger autour d’une opportunité de stage et/ou d’alternance en cybersécurité.'}
                    </p>

                    <ul className='contact-details'>
                        {profil?.email && (
                            <li>
                                <strong>Email :</strong>{' '}
                                <a href={`mailto:${profil.email}`}>{profil.email}</a>
                            </li>
                        )}
                        {profil?.ville && (
                            <li>
                                <strong>Localisation :</strong> {profil.ville}
                            </li>
                        )}
                    </ul>
                </div>

                <form className='contact-form' onSubmit={handleSubmit} noValidate>
                    <div className='contact-row'>
                        <div className='contact-field'>
                            <label htmlFor='contact-nom'>Nom / Entreprise *</label>
                            <input
                                id='contact-nom'
                                type='text'
                                name='nom'
                                value={formData.nom}
                                onChange={handleChange}
                                placeholder='Votre nom'
                                required
                            />
                        </div>

                        <div className='contact-field'>
                            <label htmlFor='contact-email'>Email *</label>
                            <input
                                id='contact-email'
                                type='email'
                                name='email'
                                value={formData.email}
                                onChange={handleChange}
                                placeholder='nom@entreprise.com'
                                required
                            />
                        </div>
                    </div>

                    <div className='contact-field'>
                        <label htmlFor='contact-sujet'>Sujet</label>
                        <input
                            id='contact-sujet'
                            type='text'
                            name='sujet'
                            value={formData.sujet}
                            onChange={handleChange}
                            placeholder='Proposition de stage / alternance, question...'
                        />
                    </div>

                    <div className='contact-field'>
                        <label htmlFor='contact-contenu'>Message *</label>
                        <textarea
                            id='contact-contenu'
                            name='contenu'
                            rows={5}
                            value={formData.contenu}
                            onChange={handleChange}
                            placeholder='Votre message...'
                            required
                        />
                    </div>

                    {status.error && (
                        <p className='contact-feedback is-error' role='alert'>
                            {status.error}
                        </p>
                    )}

                    {status.success && (
                        <p className='contact-feedback is-success' role='status'>
                            {status.success}
                        </p>
                    )}

                    <button
                        type='submit'
                        className='contact-submit'
                        disabled={status.loading}
                    >
                        {status.loading ? 'Envoi en cours...' : 'Envoyer le message'}
                    </button>
                </form>
            </div>
        </section>
    )
}

export default Contact