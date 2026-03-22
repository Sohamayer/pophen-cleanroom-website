import React from 'react';
import "./Doors.css";
import doorsHeroImg from '../../assets/cleanroom-doors-hero.webp'; 
import AnotherdoorsHeroImg from '../../assets/cleanroom-another-doors.webp';

function Doors() {
  return (
    <main className="doors-page">
      <section className="doors-hero">
        {/* Left Side: Content */}
        <div className="doors-hero-content animate-slide-in-left">
          <div className="content-inner">
            <h4 className="category-label">PRODUCTS</h4>
            <h1 className="main-title">CLEANROOM DOOR SYSTEMS</h1>
          </div>
        </div>

        {/* Right Side: Image */}
        <div className="doors-hero-image animate-fade-in">
          <img 
            src={doorsHeroImg} 
            loading="lazy"
            alt="Industrial Cleanroom Door System Installation"
            className="hero-right-img"
          />
        </div>
      </section>

        {/* Technical Info Section */}
        <section className="doors-info-section">
        <div className="info-container">
            
            {/* Left Side: Technical Text */}
            <div className="info-text-content animate-fade-up">
            <p className="intro-text">
                Pophen cleanroom door systems are designed for controlled environments where airtight performance, hygiene, and durability are essential. Our doors provide reliable sealing, smooth surfaces, and easy cleaning to meet the strict requirements of modern cleanroom facilities.
                </p>

                <p className="intro-text">
                The modular design allows integration with cleanroom wall systems while supporting different configurations, including automatic operation, access control systems, observation windows, and safety sensors.
                </p>

            <div className="technical-box">
                <h3 className="tech-title">POPHEN CLEANROOM DOOR SYSTEM</h3>
                <p>
                Pophen cleanroom doors are engineered to maintain airtight performance while providing smooth and durable surfaces suitable for sterile environments. The door and frame structure are designed as a single integrated system to ensure reliable sealing and structural stability.
                </p>

                <p>
                The door panels are manufactured using insulated core materials and reinforced aluminum frames, ensuring excellent mechanical strength and thermal insulation performance.
                </p>

                <p>
                Both sides of the door panel are finished with coated steel or HPL laminate surfaces, providing high resistance to chemicals, corrosion, and repeated cleaning in controlled environments.
                </p>
            </div>
            </div>

            {/* Right Side: Image */}
            <div className="info-image-container animate-slide-in-right">
            <img 
                src={AnotherdoorsHeroImg} 
                loading="lazy"
                alt="Cleanroom Door Detail" 
                className="side-image"
            />
            </div>

        </div>
        </section>

        {/* Standard Cleanroom Door Section */}
        <section className="doors-standard-section">
        <div className="standard-container">
            
            {/* Left Side: Image */}
            <div className="standard-image-container animate-slide-in-left">
            <img 
                src={AnotherdoorsHeroImg} 
                loading="lazy"
                alt="Standard Cleanroom Door System"
                className="standard-side-image"
            />
            </div>

            {/* Right Side: Content */}
            <div className="standard-text-content animate-fade-up">
            <div className="standard-info-box">
                <h3 className="standard-title">POPHEN STANDARD CLEANROOM DOOR</h3>
                <p className="standard-description">
                Pophen standard cleanroom doors are flush-mounted systems designed to integrate seamlessly with modular wall panels. The door structure features insulated cores, durable surface coatings, and precision aluminum framing to ensure reliable performance in controlled environments.
                </p>
            </div>
            </div>

        </div>
        </section>

        {/* Contact CTA Section */}
        <section className="doors-cta-section">
        <div className="cta-container animate-fade-up">
            <div className="cta-left">
            <h2 className="cta-title">START YOUR CLEANROOM <br /> PROJECT WITH POPHEN</h2>
            </div>
            <div className="cta-right">
            <p className="cta-description">
                Our team is ready to support your cleanroom project from design to installation. 
                Contact Pophen today to discover the right door system for your facility.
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

export default Doors;