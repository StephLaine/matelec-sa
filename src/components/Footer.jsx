import { Zap, Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-col">
                    <Link to="/" className="footer-logo">
                        <img src={logo} alt="Matelec S.A." className="logo-img" style={{ height: '40px' }} />
                    </Link>
                    <p className="footer-desc">
                        Votre partenaire de confiance pour des solutions électriques durables et performantes. Expertise, qualité et sécurité avant tout.
                    </p>
                </div>

                <div className="footer-col">
                    <h3>Liens Rapides</h3>
                    <ul className="footer-links">
                        <li><Link to="/about">À propos</Link></li>
                        <li><Link to="/products">Nos Produits</Link></li>
                        <li><Link to="/succursales">Nos Succursales</Link></li>
                        <li><Link to="/contact">Contact</Link></li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h3>Contactez-nous</h3>
                    <ul className="contact-info">
                        <li>
                            <MapPin size={18} />
                            <span>Delmas 33, Rue Charlemagne Peralte #12, Port-au-Prince, Haïti</span>
                        </li>
                        <li>
                            <Phone size={18} />
                            <span>+509 3701-2345 / 2940-1234</span>
                        </li>
                        <li>
                            <Mail size={18} />
                            <span>info@matelecsa.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom container">
                <p>&copy; {new Date().getFullYear()} Matelec S.A. Tous droits réservés.</p>
                <div className="social-links">
                    <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                    <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                    <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
