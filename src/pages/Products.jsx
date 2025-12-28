import { Zap, Lightbulb, Hammer, Droplets, Home } from 'lucide-react';
import './Products.css';

const Products = () => {
    const products = [
        {
            id: 1,
            category: "Électrique",
            description: "Tout pour vos installations résidentielles et industrielles.",
            icon: <Zap size={40} />,
            items: ["Câbles & Fils", "Disjoncteurs", "Interrupteurs & Prises", "Extensions & Adaptateurs"]
        },
        {
            id: 2,
            category: "Éclairage",
            description: "Illuminez votre espace avec nos solutions LED modernes.",
            icon: <Lightbulb size={40} />,
            items: ["Ampoules LED", "Projecteurs Extérieurs", "Luminaires de Plafond", "Tubes Fluorescents"]
        },
        {
            id: 3,
            category: "Quincaillerie",
            description: "Outils et matériel pour tous vos travaux de construction.",
            icon: <Hammer size={40} />,
            items: ["Outils à Main", "Visserie & Boulonnerie", "Serrures & Cadenas", "Peinture & Accessoires"]
        },
        {
            id: 4,
            category: "Plomberie",
            description: "Tuyauterie et accessoires pour cuisines et salles de bain.",
            icon: <Droplets size={40} />,
            items: ["Tuyaux PVC & CPVC", "Robinetterie", "Accessoires de Toilette", "Pompes à Eau"]
        },
        {
            id: 5,
            category: "Maison & Appareils",
            description: "Équipements essentiels pour le confort de votre foyer.",
            icon: <Home size={40} />,
            items: ["Petits Électroménagers", "Ventilateurs", "Climatiseurs", "Accessoires de Cuisine"]
        }
    ];

    const handleWhatsAppClick = (category) => {
        const message = `Bonjour Matelec, je voudrais savoir la disponibilité pour des produits de la catégorie : ${category}`;
        window.open(`https://wa.me/50928130000?text=${encodeURIComponent(message)}`, '_blank');
    };

    return (
        <div className="products-page">
            <div className="page-header-products">
                <div className="container">
                    <h1>Nos Produits</h1>
                    <p>Découvrez notre vaste sélection de produits disponibles en magasin dès aujourd'hui.</p>
                </div>
            </div>

            <section className="products-section section">
                <div className="container">
                    <div className="products-grid">
                        {products.map((product) => (
                            <div key={product.id} className="product-card">
                                <div className="product-icon-wrapper">
                                    {product.icon}
                                </div>
                                <h3>{product.category}</h3>
                                <p className="product-desc">{product.description}</p>
                                <ul className="product-list">
                                    {product.items.map((item, index) => (
                                        <li key={index}>• {item}</li>
                                    ))}
                                </ul>
                                <button className="btn-link" onClick={() => handleWhatsAppClick(product.category)}>
                                    Demander disponibilité <span style={{ marginLeft: '5px' }}>💬</span>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cta-section-small">
                <div className="container">
                    <p>Vous ne trouvez pas ce que vous cherchez ? Contactez-nous pour une commande spéciale.</p>
                </div>
            </section>
        </div>
    );
};

export default Products;
