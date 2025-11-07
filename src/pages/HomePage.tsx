import './HomePage.css';
import HeroSection from '../components/HeroSection';
import BestSeller from '../components/BestSeller';
import Product from '../components/Product';

export default function HomePage() {
    return (
        <div className="home-container">
            <section className="hero-section">
                <HeroSection />
            </section>
            
            <section className="bestseller-section">
                <BestSeller />
            </section>
            
            <section className="product-section">
                <Product />
            </section>
        </div>
    );
}