import './HeroSection.css';

export default function HeroSection() {
    return (
        <div className="landing-page">
            <div className="background-container">
                <div className="background-overlay"></div>
                <img 
                    className="background-image" 
                    src="https://api.builder.io/api/v1/image/assets/TEMP/f3b0ecb2a9206b19e5407b7fef0e992c6440743b?width=2880" 
                    alt="Background Madu Marles" 
                />
            </div>
            
            <nav className="navigation">
                <div className="nav-item">Home</div>
                <div className="nav-item">About Us</div>
                <div className="nav-item">Product</div>
                <div className="nav-item">Contact Us</div>
            </nav>

            <div className="hero-content">
                <div className="hero-title-wrapper">
                    <div className="hero-title">
                        Rasakan Madu Asli 
                        Dari 
                    </div>
                    <div className="hero-title-highlight">
                        <div className="highlight-text">Sumbernya</div>
                        <div className="highlight-underline"></div>
                    </div>
                </div>
                
                <div className="hero-description">
                    Selamat datang di Madu Marles, tempat di mana keaslian dan kualitas bertemu. Kami bangga mempersembahkan madu 100% asli, dipanen langsung dari peternakan lebah alami tanpa campuran bahan apapun. Setiap tetes madu kami adalah hasil dari alam yang murni, yang diproses dengan hati-hati untuk menjaga manfaat dan kualitasnya.
                </div>
                
                <button className="cta-button">
                    Beli Sekarang
                </button>
            </div>
        </div>
    );
}