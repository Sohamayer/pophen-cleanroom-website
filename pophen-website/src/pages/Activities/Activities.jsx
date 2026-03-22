import React from 'react';
import "./Activities.css";
import turnkeyProjectImg from '../../assets/turnkey-projects.webp'; 
// Import your activity images here
import act1 from '../../assets/activity1.webp'; 
import act2 from '../../assets/activity2.webp';
import act3 from '../../assets/activity3.webp';
import act4 from '../../assets/activity4.webp'; 
import act5 from '../../assets/activity5.webp';
import act6 from '../../assets/activity6.webp';

function Activities() {
    const activities = [
        {
          title: "Cleanrooms and laboratories",
          description: "Pophen provides advanced cleanroom and controlled environment solutions for high-precision industries.",
          img: act1
        },
        {
          title: "Clean Interior",
          description: "Professional cleanroom interior services ensuring contamination control, hygiene, and regulatory compliance.",
          img: act2
        },
        {
          title: "Design and Engineering",
          description: "Complete cleanroom design and engineering services from concept planning to turnkey project execution.",
          img: act3
        },
        {
          title: "Maintenance",
          description: "Preventive maintenance services to ensure cleanroom systems remain efficient, compliant, and reliable.",
          img: act4
        },
        {
          title: "Academy",
          description: "Professional training programs on cleanroom protocols, contamination control, and operational best practices.",
          img: act5
        },
        {
          title: "Consulting",
description: "Specialized consulting services for cleanroom design, compliance, and contamination control strategies.",
          img: act6
        }
      ];

  return (
    <main className="activities-page">
      {/* Hero Section */}
      <section className="activities-hero">
        {/* Left Side: Brand Gradient & Heading */}
        <div className="activities-hero-content animate-slide-in-left">
          <div className="content-inner">
            <h4 className="category-label">ACTIVITIES</h4>
            <h1 className="main-title">
              CLEANROOM <br /> DESIGN & <br /> ENGINEERING
            </h1>
          </div>
        </div>

        {/* Right Side: Showcase Image */}
        <div className="activities-hero-image animate-fade-in">
          <img 
            src={turnkeyProjectImg} 
            loading="lazy"
            alt="Cleanroom Turnkey Project Laboratory" 
            className="hero-right-img"
          />
        </div>
      </section>

      {/* Activities Section */}
      <section className="activities-section">
        <div className="section-header">
          <h4 className="section-subtitle">OUR ACTIVITIES</h4>
          <h2 className="section-title">The basis for turnkey projects</h2>
          <p className="section-desc">
            Pophen delivers complete cleanroom engineering solutions including 
            design, engineering, installation, and maintenance of 
            contamination-controlled environments for high-precision industries.
          </p>
        </div>

        <div className="activities-grid">
          {activities.map((act, index) => (
            <div className="activity-card" key={index}>
              <div className="card-image">
                <img src={act.img} loading="lazy" alt={act.title} />
              </div>
              <div className="card-content">
                <h3>{act.title}</h3>
                <p>{act.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final Contact CTA Section */}
    <section className="activities-cta-section">
    <div className="cta-container animate-fade-up">
        <div className="cta-left">
        <h2 className="cta-title">START YOUR <br /> CLEANROOM PROJECT</h2>
        </div>
        <div className="cta-right">
        <p className="cta-subtext">
            Our specialists are ready to help you design and build 
            the right cleanroom solution for your facility.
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

export default Activities;