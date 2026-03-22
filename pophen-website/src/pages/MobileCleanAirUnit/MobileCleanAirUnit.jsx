import React from 'react';
import "./MobileCleanAirUnit.css";
import mobileAirUnitImg from '../../assets/mobile-cleanair-unit.webp'; 
import mobileAirClinicUnitImg from '../../assets/mobile-cleanair-clinic-unit.webp'; 
import mobileAirClinicUnitInteriorImg from '../../assets/cleanroom-systems-interior.webp'; 

function MobileCleanAirUnit() {
  return (
    <main className="mobile-air-page">
      {/* Hero Section */}
      <section className="mobile-air-hero">
        {/* Left Side: Category & Title */}
        <div className="mobile-air-hero-content animate-slide-in-left">
          <div className="content-inner">
            <h4 className="category-label">PRODUCTS</h4>
            <h1 className="main-title">MOBILE CLEAN AIR UNIT</h1>
          </div>
        </div>

        {/* Right Side: Product Image */}
        <div className="mobile-air-hero-image animate-fade-in">
          <img 
            src={mobileAirUnitImg} 
            loading="lazy"
            alt="Mobile CleanAir Unit in Laboratory" 
            className="hero-right-img"
          />
        </div>
      </section>

        {/* Technical Info Section */}
        <section className="air-unit-info-section">
        <div className="info-container">
            
            {/* Left Side: Technical Text */}
            <div className="info-text-content animate-fade-up">
            <p className="intro-text">
            Pophen Mobile Clean Air Units are engineered to provide localized contamination-controlled environments for critical operations. These portable systems are widely used in laboratories, hospitals, electronics manufacturing, and pharmaceutical facilities where flexible clean air solutions are required.
            </p>

            <p className="intro-text">
            The system integrates high-efficiency filtration, controlled airflow technology, and a compact modular structure. It can be easily installed and relocated within existing facilities, providing reliable clean air conditions without the need to construct a full cleanroom environment.
            </p>

            <div className="technical-specs-box">
                <h3 className="specs-title">POPHEN MOBILE CLEAN AIR UNIT</h3>
                <p>
                The Pophen Mobile Clean Air Unit is a self-contained filtration system designed to generate a controlled clean air environment. The unit combines a high-efficiency fan filter unit (FFU) with HEPA or ULPA filters to remove airborne particles and maintain a stable airflow.
                </p>
                
                <div className="insulation-details">
                <p className="insulation-header">Key features of the mobile clean air unit include:</p>
                <ul>
                <li>High efficiency HEPA or ULPA filtration system</li>
                <li>Stable laminar airflow for particle control</li>
                <li>Compact and portable design for flexible use</li>
                <li>Low noise and energy-efficient operation</li>
                <li>Suitable for laboratories, hospitals, and electronics manufacturing</li>
                </ul>
                </div>
            </div>
            </div>

            {/* Right Side: Large Showcase Image */}
            <div className="info-image-container animate-slide-in-right">
            <img 
                src={mobileAirClinicUnitImg} 
                loading="lazy"
                alt="Mobile Clean Air Unit for Clinical Environment"
                className="large-feature-image"
            />
            </div>

        </div>
        </section>

        {/* Multi-System Wall Section */}
        <section className="air-unit-systems-section">
        <div className="systems-container">
            
            {/* Left Side: Large Image */}
            <div className="systems-image-container animate-slide-in-left">
            <img 
                src={mobileAirClinicUnitInteriorImg} 
                loading="lazy"
                alt="Cleanroom Interior Wall Systems" 
                className="large-systems-image"
            />
            </div>

            {/* Right Side: Systems Text */}
            <div className="systems-text-content animate-fade-up">
            <div className="system-entry">
                <h3 className="system-title">LABORATORY CLEAN AIR UNIT</h3>
                <p className="system-description">
                Designed for research laboratories and electronics manufacturing, this mobile unit provides localized clean airflow to protect sensitive equipment and processes from contamination.
                </p>
            </div>

            <div className="system-entry">
                <h3 className="system-title">MEDICAL CLEAN AIR UNIT</h3>
                <p className="system-description">
                Ideal for hospitals and clinical environments, this unit provides controlled airflow to maintain hygienic working areas for medical equipment preparation and sensitive procedures.
                </p>
            </div>

            <div className="system-entry">
                <h3 className="system-title">PORTABLE CLEANROOM WORKSTATION</h3>
                <p className="system-description">
                A compact cleanroom workstation designed for small-scale precision operations that require contamination control without building a full cleanroom facility.
                </p>
            </div>
            </div>

        </div>
        </section>

        {/* Final Contact CTA Section */}
        <section className="air-unit-cta-section">
        <div className="cta-container animate-fade-up">
            <div className="cta-left">
            <h2 className="cta-title">START YOUR CLEAN AIR <br /> SOLUTION TODAY.</h2>
            </div>
            <div className="cta-right">
            <p className="cta-subtext">
                Our specialists are ready to help you select the right mobile clean air solution for your laboratory, medical facility, or manufacturing environment.
            </p>
            <div className="cta-buttons">
                <a href="/contact" className="btn-contact">Direct contact</a>
            </div>
            </div>
        </div>
        </section>
    </main>
  );
}

export default MobileCleanAirUnit;