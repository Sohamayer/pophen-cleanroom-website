import React from 'react';
import "./CleanroomWindows.css";
import windowsHeroImg from '../../assets/cleanroom-windows-hero.webp'; 
import windowsDoctorImg from '../../assets/cleanroom-windows-doctor.webp'; 

function CleanroomWindows() {
  return ( 
    <main className="windows-page">
      {/* Hero Section */}
      <section className="windows-hero">
        {/* Left Side: Brand Content */}
        <div className="windows-hero-content animate-slide-in-left">
          <div className="content-inner">
            <h4 className="category-label">PRODUCTS</h4>
            <h1 className="main-title">CLEANROOM WINDOW SYSTEMS</h1>
            <div className="accent-line"></div>
          </div>
        </div>

        {/* Right Side: Showcase Image */}
        <div className="windows-hero-image animate-fade-in">
          <img 
            src={windowsHeroImg} 
            loading="lazy"
            alt="Industrial Cleanroom Window System Installation" 
            className="hero-right-img"
          />
        </div>
      </section>

        {/* Technical Details Section */}
        <section className="windows-info-section">
        <div className="info-container">
            
            {/* Left Side: Technical Text */}
            <div className="info-text-content animate-fade-up">
            <p className="intro-text">
                Pophen cleanroom window systems are designed to provide clear visibility between controlled environments while maintaining strict airtight and contamination control standards. The windows integrate seamlessly with modular cleanroom wall systems and provide smooth, flush surfaces that are easy to clean and maintain.
            </p>

            <div className="technical-group">
                <div className="tech-item">
                <h3 className="tech-title">POPHEN DOUBLE GLASS CLEANROOM WINDOWS</h3>
                <p>
                Pophen cleanroom windows feature double-layer tempered safety glass integrated within a precision aluminum frame. The flush-mounted design ensures airtight sealing and smooth wall integration, supporting contamination-controlled environments in high-tech manufacturing facilities.
                </p>
                </div>

                <div className="tech-item">
                <h3 className="tech-title">POPHEN STANDARD CLEANROOM WINDOW</h3>
                <p>
                Standard cleanroom windows are built with reinforced aluminum frames and high-quality safety glass to provide reliable visibility between cleanroom areas while maintaining structural stability and airtight performance.
                </p>
                </div>

                <div className="tech-item">
                <h3 className="tech-title">POPHEN FLUSH-MOUNTED WINDOW PANEL</h3>
                <p>
                Pophen flush-mounted glass panels provide a seamless wall surface with excellent transparency and easy maintenance. The system integrates directly with modular wall panels, ensuring clean aesthetics and strict environmental control.
                </p>
                </div>
            </div>
            </div>

            {/* Right Side: Large Showcase Image */}
            <div className="info-image-container animate-slide-in-right">
            <img 
                src={windowsDoctorImg}
                loading="lazy" 
                alt="Cleanroom Window Panel Detail" 
                className="large-side-image"
            />
            </div>

        </div>
        </section>

        {/* Final Contact Section */}
        <section className="windows-cta-section">
        <div className="cta-container animate-fade-up">
            <div className="cta-content-left">
            <h2 className="cta-display-title">START YOUR <br /> CLEANROOM PROJECT</h2>
            </div>
            <div className="cta-content-right">
            <p className="cta-text">
                Our engineers and project specialists are ready to assist you in selecting the right cleanroom window systems for your facility. Contact Pophen to learn more about our solutions.
            </p>
            <div className="cta-action-group">
                <a href="/contact" className="btn-primary">Direct contact</a>
            </div>
            </div>
        </div>
        </section>
    </main>
  );
}

export default CleanroomWindows;