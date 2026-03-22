import React from 'react';
import './Ceilings.css';
import ceilingsHeroImg from '../../assets/cleanroom-ceilings-hero.webp'; 
import ceilingsDetailImg from '../../assets/cleanroom-ceilings-detail.webp';
import targetsImg from '../../assets/cleanroom-targets.webp';

function Ceilings() {
  return (
    <main className="ceilings-page">
      {/* Hero Section */}
      <section className="ceilings-hero">
        <div className="ceilings-hero-content animate-slide-in-left">
          <div className="content-wrapper">
            <h4 className="category-subtitle">PRODUCTS</h4>
            <h1 className="hero-main-title">CLEANROOM CEILING SYSTEMS</h1>
            <div className="accent-line"></div>
          </div>
        </div>
        
        <div className="ceilings-hero-image animate-fade-in">
          <img 
            src={ceilingsHeroImg} 
            loading="lazy"
            alt="Cleanroom Modular Ceiling System" 
            className="hero-img-zoom"
          />
        </div>
      </section>

        {/* NEW: Technical Details Section */}
        <section className="ceilings-info-section">
            <div className="info-container animate-fade-up">
            
            {/* Left Side: Technical Content */}
            <div className="info-text-content">
                <p className="intro-text">
                Pophen Cleanroom Ceiling Systems are engineered to provide a reliable, contamination-controlled environment for high-precision manufacturing industries. Our modular ceiling solutions are designed to integrate seamlessly with lighting, filtration, and ventilation systems while maintaining excellent airtight performance.
                </p>

                <p className="intro-text">
                With a focus on flexibility and efficiency, Pophen ceiling systems allow easy installation, maintenance, and scalability for modern cleanroom facilities. The modular design ensures long-term durability while supporting strict environmental control standards required by advanced industries.
                </p>

                <div className="technical-box">
                <h3 className="tech-title">POPHEN MODULAR CEILING SYSTEM</h3>
                <p>
                Pophen modular ceiling systems are developed for controlled environments such as semiconductor fabrication, pharmaceutical production, biotechnology laboratories, and advanced electronics manufacturing.
                </p>

                <p>
                Our ceiling structures are built using high-precision aluminum grid systems combined with coated steel panels, providing exceptional durability, airtight sealing, and compatibility with FFU filtration units.
                </p>

                <p>
                The systems support integrated cleanroom components including lighting fixtures, HEPA filters, and service modules. Their modular structure allows quick installation and easy maintenance while maintaining the strict cleanliness standards required by ISO cleanroom environments.
                </p>
                </div>
            </div>

            {/* Right Side: Single Image */}
            <div className="info-image-container">
                <img 
                src={ceilingsDetailImg} 
                loading="lazy"
                alt="Cleanroom Walkable Ceiling Installation" 
                className="side-image"
                />
            </div>

            </div>
        </section>

        {/* NEW: Targets Section (Image on Left) */}
      <section className="ceilings-targets-section">
        <div className="targets-container">
          
          {/* Left Side: Single Image */}
          <div className="targets-image-wrapper animate-slide-in-left">
            <img 
              src={targetsImg} 
              loading="lazy"
              alt="Industrial Cleanroom Entry System"
              className="targets-side-image"
            />
          </div>

          {/* Right Side: Text & Bullet Points */}
          <div className="targets-text-content animate-slide-in-right">
            <h2 className="section-main-title">Our targets</h2>
            <p className="section-description">
              Pophen is committed to delivering innovative cleanroom architectural systems that support the development of advanced manufacturing industries. Through continuous engineering development and technical expertise, we provide reliable solutions for controlled environments.
            </p>
            
            <ul className="targets-list">
                <li>
                    Develop advanced cleanroom ceiling and partition systems that meet international industry standards.
                </li>

                <li>
                    Support semiconductor, pharmaceutical, biotechnology, and electronics industries with reliable contamination control solutions.
                </li>

                <li>
                    Strengthen engineering capabilities and deliver reliable cleanroom solutions for modern manufacturing facilities.
                </li>

                <li>
                    Promote sustainable and energy-efficient cleanroom technologies for the next generation of manufacturing facilities.
                </li>
            </ul>
          </div>

        </div>
      </section>

        {/* Contact CTA Section */}
        <section className="ceilings-cta-section">
            <div className="cta-container animate-fade-up">
                <div className="cta-left">
                <h2 className="cta-title">LET'S BUILD YOUR <br /> CLEANROOM SOLUTION.</h2>
                </div>
                <div className="cta-right">
                <p className="cta-description">
                    Our team is ready to support your cleanroom project from design to installation. 
                    Contact Pophen to discuss your requirements and discover the right solution for your facility.
                </p>
                <div className="cta-buttons">
                    <a href="/contact" className="btn-direct">Direct contact</a>
                </div>
                </div>
            </div>
        </section>
    </main>
  );
}

export default Ceilings;