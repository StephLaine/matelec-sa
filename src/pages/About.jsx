import { Target, Eye, Heart, Award } from 'lucide-react';
import './About.css';

const About = () => {
    return (
        <div className="about-page">
            <div className="page-header">
                <div className="container">
                    <h1>À Propos de Matelec S.A.</h1>
                    <p>Votre partenaire de confiance pour tous vos besoins en matériaux et équipements.</p>
                </div>
            </div>

            <section className="about-content section">
                <div className="container">
                    <div className="about-grid">
                        <div className="about-text">
                            <h2>Plus qu'un magasin, une institution</h2>
                            <p>
                                Matelec S.A. est reconnu comme l'un des principaux distributeurs de matériel électrique,
                                de quincaillerie et d'appareils ménagers en Haïti. Nous nous engageons à offrir à nos clients
                                des produits de marques mondiales, garantissant durabilité et performance.
                            </p>
                            <p>
                                Que vous soyez un professionnel du bâtiment, un électricien ou un particulier,
                                vous trouverez dans nos succursales un large inventaire répondant à tous vos projets de construction et de rénovation.
                            </p>
                        </div>
                        <div className="about-image">
                            <div className="img-placeholder-about">
                                <span>Notre Magasin</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="values-section section">
                <div className="container">
                    <div className="values-grid">
                        <div className="value-card">
                            <Target size={40} className="value-icon" />
                            <h3>Mission</h3>
                            <p>Rendre accessible les meilleurs produits électriques et industriels sur le marché haïtien.</p>
                        </div>
                        <div className="value-card">
                            <Eye size={40} className="value-icon" />
                            <h3>Vision</h3>
                            <p>Être le premier choix pour l'achat de matériaux de construction et l'équipement de la maison.</p>
                        </div>
                        <div className="value-card">
                            <Heart size={40} className="value-icon" />
                            <h3>Valeurs</h3>
                            <p>Service Client, Qualité des Produits, Intégrité et Disponibilité.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="commitment-section section">
                <div className="container commitment-container">
                    <Award size={64} className="commitment-icon" />
                    <div className="commitment-text">
                        <h2>Des Marques de Confiance</h2>
                        <p>
                            Nous sélectionnons rigoureusement nos partenaires et fournisseurs pour vous garantir des produits authentiques et performants.
                            Votre satisfaction et la longévité de vos installations sont notre priorité absolue.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
