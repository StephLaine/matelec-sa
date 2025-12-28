import { MapPin, Phone, Clock } from 'lucide-react';
import './Succursales.css';

const Succursales = () => {
    return (
        <div className="succursales-page">
            <section className="succursales-hero">
                <div className="container">
                    <h1>Nos Succursales</h1>
                    <p>Retrouvez-nous dans nos différents points de vente à Port-au-Prince.</p>
                </div>
            </section>

            <section className="branches-section">
                <div className="container">
                    <div className="branches-grid">
                        {/* Pétion-Ville Branch */}
                        <div className="branch-card">
                            <div className="branch-header">
                                <h2>Pétion-Ville</h2>
                                <span className="branch-badge">Magasin Principal</span>
                            </div>
                            <div className="branch-info">
                                <div className="info-item">
                                    <MapPin className="info-icon" size={24} />
                                    <div>
                                        <h3>Adresse</h3>
                                        <p>Rue Rébecca</p>
                                        <p>Pétion-Ville, Haïti</p>
                                    </div>
                                </div>
                                <div className="info-item">
                                    <Phone className="info-icon" size={24} />
                                    <div>
                                        <h3>Téléphone</h3>
                                        <p><a href="tel:+50928130000">+509 2813-0000</a></p>
                                    </div>
                                </div>
                                <div className="info-item">
                                    <Clock className="info-icon" size={24} />
                                    <div>
                                        <h3>Horaires</h3>
                                        <p>Lun - Ven: 8h00 - 16h00</p>
                                        <p>Sam: 8h00 - 12h00</p>
                                    </div>
                                </div>
                            </div>
                            <div className="branch-map-placeholder">
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.576206121696!2d-72.29656862426338!3d18.50749898258384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eb9e802371900ad%3A0xe10438cf5668c2d1!2sRue%20Rebecca%2C%20P%C3%A9tion-Ville!5e0!3m2!1sen!2sht!4v1703770000000!5m2!1sen!2sht" 
                                    width="100%" 
                                    height="250" 
                                    style={{border:0}} 
                                    allowFullScreen="" 
                                    loading="lazy" 
                                    referrerPolicy="no-referrer-when-downgrade">
                                </iframe>
                            </div>
                        </div>

                        {/* Centre-Ville Branch */}
                        <div className="branch-card">
                            <div className="branch-header">
                                <h2>Centre-Ville</h2>
                                <span className="branch-badge">Succursale</span>
                            </div>
                            <div className="branch-info">
                                <div className="info-item">
                                    <MapPin className="info-icon" size={24} />
                                    <div>
                                        <h3>Adresse</h3>
                                        <p>Centre-Ville</p>
                                        <p>Port-au-Prince, Haïti</p>
                                    </div>
                                </div>
                                <div className="info-item">
                                    <Phone className="info-icon" size={24} />
                                    <div>
                                        <h3>Téléphone</h3>
                                        <p><a href="tel:+50928130000">+509 2813-0000</a></p>
                                    </div>
                                </div>
                                <div className="info-item">
                                    <Clock className="info-icon" size={24} />
                                    <div>
                                        <h3>Horaires</h3>
                                        <p>Lun - Ven: 8h00 - 16h00</p>
                                        <p>Sam: 8h00 - 12h00</p>
                                    </div>
                                </div>
                            </div>
                             <div className="branch-map-placeholder">
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.5686004946356!2d-72.34140082426217!3d18.541999982555566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eb9c3057e6c4309%3A0xb3538466e017688c!2sPort-au-Prince!5e0!3m2!1sen!2sht!4v1703770000000!5m2!1sen!2sht" 
                                    width="100%" 
                                    height="250" 
                                    style={{border:0}} 
                                    allowFullScreen="" 
                                    loading="lazy" 
                                    referrerPolicy="no-referrer-when-downgrade">
                                </iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Succursales;
