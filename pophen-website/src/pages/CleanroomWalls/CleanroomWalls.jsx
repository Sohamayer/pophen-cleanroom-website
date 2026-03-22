import React from 'react';
import './CleanroomWalls.css';
import wallsHeroImg from '../../assets/cleanroom-walls-hallway.webp'; 
import wallsDetailImg from '../../assets/cleanroom-walls-detail.webp';
import wallsSystemsImg from '../../assets/cleanroom-systems-interior.webp';

function CleanroomWalls() {
  return (
    <main className="walls-page">
      {/* Hero Section based on image_2ed0a0.png */}
      <section className="walls-hero">
        <div className="walls-hero-content animate-slide-in-left">
          <div className="content-wrapper">
            <h4 className="category-subtitle">PRODUCTS</h4>
            <h1 className="hero-main-title">CLEANROOM WALLS</h1>
            <div className="accent-line"></div>
          </div>
        </div>
        
        <div className="walls-hero-image animate-fade-in">
          <img 
            src={wallsHeroImg} 
            loading="lazy"
            alt="Industrial Cleanroom Wall System Installation"
            className="hero-img-zoom"
          />
        </div>
      </section>

      {/* NEW: Technical Details Section */}
      <section className="walls-details-section">
        <div className="details-container animate-fade-up">
          
          {/* Left Side: Technical Content */}
          <div className="details-text-content">
            <p className="intro-paragraph">
                Pophen cleanroom wall systems are modular panel solutions designed for 
                controlled environments where strict contamination control is essential.
                These systems are widely used in semiconductor manufacturing, 
                pharmaceutical production, biotechnology laboratories, and other 
                high-precision industries.
            </p>
            <p className="intro-paragraph">
                The modular design of Pophen cleanroom walls allows fast installation, 
                flexible layout configuration, and easy maintenance. Panels can be 
                quickly installed or replaced while maintaining strict cleanroom 
                standards and structural stability.
            </p>

            <div className="spec-box">
              <h3 className="spec-title">Pophen Modular Cleanroom Wall System</h3>
              <p>
                The Pophen modular cleanroom wall system consists of precision-engineered 
                panels designed for high-performance cleanroom environments. Panels are 
                typically manufactured with a thickness ranging from 50 mm to 100 mm and 
                can be installed up to heights of 6 meters depending on project 
                requirements.
              </p>
              
              <div className="insulation-info">
                <p>The wall panels are provided with a sound and heat insulating material, which can consist of:</p>
                <ul>
                  <li>Rock wool insulation material with high compression strength</li>
                  <li>Aluminum honeycomb core for lightweight and strong panel structure</li>
                  <li>Polyurethane (PU) insulation for enhanced thermal performance</li>
                </ul>
              </div>

              <div className="finishing-info">
                <p>A panel is composed of aluminium frame profiles all around and has two surface finishing options:</p>
                <ul className="bullet-list">
                  <li>0.6 mm galvanized steel with high-quality powder coating</li>
                  <li>Stainless steel surface for pharmaceutical cleanrooms</li>
                  <li>HPL (High Pressure Laminate) panels for durability and hygiene</li>
                  <li>Optional food-grade PVC or antimicrobial coating</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Side: Detail Image */}
          <div className="details-image-container">
            <img 
              src={wallsDetailImg} 
              loading="lazy"
              alt="Cleanroom Wall Installation Detail" 
              className="detail-img-parallax"
            />
          </div>

        </div>
      </section>

      {/* NEW: Wall Systems Overview Section */}
      <section className="systems-overview-section">
        <div className="systems-container">
          
          {/* Left Side: Image */}
          <div className="systems-image-box animate-slide-in-left">
             <img 
              src={wallsSystemsImg} 
              loading="lazy"
              alt="Cleanroom interior wall systems" 
              className="systems-main-img"
            />
          </div>

          {/* Right Side: Text Content */}
          <div className="systems-text-box animate-fade-in">
            <div className="system-entry">
              <h3>POPHEN SS2000 WALL SYSTEM</h3>
                <p>
                    A modular stud wall panel system designed for high-performance cleanroom 
                    applications. The SS2000 system offers strong structural stability, 
                    excellent sealing performance, and easy installation.
                </p>
            </div>

            <div className="system-entry">
              <h3>POPHEN SL2000 WALL SYSTEM</h3>
                <p>
                    A stud-less modular wall system providing a smooth and flush finish 
                    for controlled environments. It is widely used in semiconductor and 
                    microelectronics cleanroom facilities.
                </p>
            </div>

            <div className="system-entry">
              <h3>POPHEN PM50 PHARMACEUTICAL WALL SYSTEM</h3>
                <p>
                    A cleanroom wall system specifically designed for pharmaceutical 
                    manufacturing environments. It complies with GMP requirements and 
                    provides excellent hygiene and contamination control.
                </p>
            </div>

            <div className="system-entry">
              <h3>POPHEN CL2000 CLADDING WALL SYSTEM</h3>
                <p>
                    A cladding wall system designed for upgrading existing facilities 
                    into controlled environments. The system allows quick installation 
                    and seamless integration with cleanroom ceilings and doors.
                </p>
            </div>
          </div>

        </div>
      </section>

      {/* NEW: Contact CTA Section */}
      <section className="contact-cta-section animate-fade-in">
        <div className="cta-container">
          <div className="cta-left">
            <h2 className="cta-title">START YOUR CLEANROOM PROJECT WITH POPHEN</h2>
          </div>
          <div className="cta-right">
            <p className="cta-text">
                Our cleanroom specialists are ready to support your project 
                from design and engineering to installation. Contact Pophen 
                to discuss your cleanroom requirements.
            </p>
            <div className="cta-actions">
              <a href="/contact" className="cta-button-white">Request Consultation</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default CleanroomWalls;