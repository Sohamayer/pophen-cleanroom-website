import React, { useEffect } from 'react';
import './About.css';
import aboutHeroImg from '../../assets/about-cleanroom-hero.webp'; 
import targetsImg from '../../assets/cleanroom-targets.webp';

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        {/* Content Side */}
        <div className="about-hero-content animate-slide-in-left">
          <div className="content-wrapper">
            <h4 className="section-subtitle">ABOUT POPHEN</h4>
            <h1 className="hero-main-title">
              POPHEN <br />
              CLEANROOM <br />
              DESIGN & <br />
              ENGINEERING
            </h1>
            <div className="accent-line"></div>
          </div>
        </div>

        {/* Image Side */}
        <div className="about-hero-image animate-fade-in">
          <img 
            src={aboutHeroImg} 
            loading="lazy"
            alt="Industrial Cleanroom Engineering Facility"
            className="hero-img-zoom"
          />
        </div>
      </section>

      {/* NEW: Targets Section */}
      <section className="targets-section">
        <div className="targets-text-side">
          <p className="targets-intro">
            Pophen specializes in the design, engineering, and manufacturing of 
            modular cleanroom systems and controlled environment facilities. 
            Our cleanroom solutions support industries that require strict 
            contamination control, including semiconductor manufacturing, 
            pharmaceuticals, biotechnology, electronics, and medical device production.
          </p>
          <h2 className="targets-title">Our targets</h2>
          <ul className="targets-list">
            <li>
              Continuously develop innovative cleanroom systems and modular 
              construction technologies that improve efficiency and reliability 
              for high-precision industries.
            </li>

            <li>
              Support the growth of semiconductor, pharmaceutical, and 
              high-technology manufacturing industries through advanced 
              cleanroom engineering solutions.
            </li>

            <li>
              Deliver high-quality cleanroom systems by following established 
              industry standards and maintaining strict quality control in all projects.
            </li>

            <li>
              Build long-term partnerships with clients by providing reliable 
              engineering support, turnkey project execution, and excellent 
              after-sales service.
            </li>
          </ul>
        </div>
        <div className="targets-image-side">
          <img src={targetsImg} loading="lazy" alt="Cleanroom facility entrance" />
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
              Our cleanroom specialists are ready to help you design and build 
              high-performance contamination-controlled environments for your 
              industry. Contact Pophen to discuss your cleanroom project requirements.
            </p>
            <div className="cta-actions">
              <a href="/contact" className="cta-button-white">Direct contact</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default About;