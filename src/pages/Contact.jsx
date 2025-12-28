import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="page-header-contact">
                <div className="container">
                    <h1>Contactez-nous</h1>
                    <p>Notre équipe est à votre écoute pour répondre à toutes vos questions.</p>
                </div>
            </div>

            <section className="contact-section section">
                <div className="container">
                    <div className="contact-grid">

                        <div className="contact-info-panel">
                            <h2>Nos Coordonnées</h2>
                            <p className="contact-intro">
                                N'hésitez pas à nous rendre visite ou à nous contacter par téléphone ou email.
                            </p>

                            <div className="info-item">
                                <MapPin className="info-icon" size={24} />
                                <div>
                                    <h3>Adresse</h3>
                                    <p>Delmas 33, Rue Charlemagne Peralte #12<br />Port-au-Prince, Haïti</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <Phone className="info-icon" size={24} />
                                <div>
                                    <h3>Téléphone</h3>
                                    <p>+509 3701-2345</p>
                                    <p>+509 2940-1234</p>
                                </div>
                            </div>

                            <div className="info-item">
                                <Mail className="info-icon" size={24} />
                                <div>
                                    <h3>Email</h3>
                                    <p>info@matelecsa.com</p>
                                    <p>support@matelecsa.com</p>
                                </div>
                            </div>

                            <a href="https://wa.me/50937012345" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                                <MessageSquare size={20} /> Discuter sur WhatsApp
                            </a>
                        </div>

                        <div className="contact-form-panel">
                            <h2>Envoyez-nous un message</h2>
                            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                                <div className="form-group">
                                    <label htmlFor="name">Nom complet</label>
                                    <input type="text" id="name" placeholder="Votre nom" required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="email">Email</label>
                                    <input type="email" id="email" placeholder="votre@email.com" required />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="subject">Sujet</label>
                                    <select id="subject">
                                        <option value="devis">Demande de devis</option>
                                        <option value="info">Renseignements généraux</option>
                                        <option value="support">Support technique</option>
                                        <option value="autre">Autre</option>
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="message">Message</label>
                                    <textarea id="message" rows="5" placeholder="Comment pouvons-nous vous aider ?" required></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary submit-btn">Envoyer le message</button>
                            </form>
                        </div>

                    </div>
                </div>
            </section>

            {/* Map Placeholder */}
            <section className="map-section">
                <div className="map-placeholder">
                    <p>Carte Google Maps intégrée ici</p>
                </div>
            </section>
        </div>
    );
};

export default Contact;
