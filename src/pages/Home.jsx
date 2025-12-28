import { ArrowRight, CheckCircle, Zap, Shield, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-overlay"></div>
                <div className="container hero-content">
                    <h1 className="hero-title">Votre expert en solutions électriques</h1>
                    <p className="hero-subtitle">
                        Matelec S.A. : Le plus grand choix de matériel électrique, quincaillerie et plomberie en Haïti.
                        Qualité garantie et disponibilité immédiate.
                    </p>
                    <div className="hero-actions">
                        <Link to="/products" className="btn btn-primary">Voir nos Produits</Link>
                        <Link to="/succursales" className="btn btn-accent">Nos Succursales</Link>
                        <Link to="/contact" className="btn btn-outline-white">Nous Contacter</Link>
                    </div>
                </div>
            </section>

            {/* Features / Trust Signals */}
            <section className="features-section">
                <div className="container features-grid">
                    <div className="feature-card">
                        <Shield className="feature-icon" size={48} />
                        <h3>Qualité Certifiée</h3>
                        <p>Nous distribuons uniquement des marques reconnues pour leur fiabilité et leur durabilité.</p>
                    </div>
                    <div className="feature-card">
                        <Zap className="feature-icon" size={48} />
                        <h3>Large Inventaire</h3>
                        <p>Tout ce dont vous avez besoin : câbles, disjoncteurs, éclairage, génératrices et plus encore.</p>
                    </div>
                    <div className="feature-card">
                        <CheckCircle className="feature-icon" size={48} />
                        <h3>Service Conseil</h3>
                        <p>Nos experts en magasin vous guident vers les meilleurs choix pour vos installations.</p>
                    </div>
                </div>
            </section>

            {/* Intro Section */}
            <section className="intro-section">
                <div className="container intro-container">
                    <div className="intro-text">
                        <h2>Tout pour la construction et l'habitat</h2>
                        <p>
                            Depuis sa création, Matelec S.A. s'impose comme la référence en distribution de matériel électrique en Haïti.
                            Nous servons les particuliers, les électriciens et les entreprises avec un stock permanent et diversifié.
                        </p>
                        <ul className="intro-list">
                            <li><CheckCircle size={20} className="check-icon" /> Matériel électrique résidentiel et industriel</li>
                            <li><CheckCircle size={20} className="check-icon" /> Éclairage LED intérieur et extérieur</li>
                            <li><CheckCircle size={20} className="check-icon" /> Quincaillerie générale et plomberie</li>
                            <li><CheckCircle size={20} className="check-icon" /> Appareils ménagers et climatisation</li>
                        </ul>
                        <Link to="/about" className="link-arrow">En savoir plus sur nous <ArrowRight size={18} /></Link>
                    </div>
                    <div className="intro-image">
                        {/* Placeholder for an image */}
                        <div className="img-placeholder">
                            <span>Bienvenue chez Matelec</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="cta-section">
                <div className="container cta-content">
                    <h2>Prêt à démarrer votre projet ?</h2>
                    <p>Contactez-nous dès aujourd'hui pour une consultation ou un devis.</p>
                    <Link to="/contact" className="btn btn-accent">Demander un devis</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
