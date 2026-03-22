import React from 'react';
import './Home.css';
import heroImg from '../../assets/hero-cleanroom.webp'; 
import aboutImg from '../../assets/about-cleanroom.webp';
// Segment Images
import lifeScienceImg from '../../assets/life-science.webp'; 
import highTechImg from '../../assets/high-tech.webp';
// News Images
import news1 from '../../assets/news-biotech.webp';  
import news2 from '../../assets/news-training.webp';
import news3 from '../../assets/news-usa.webp';
import news4 from '../../assets/news-team.webp';
// Import your activity images here
import act1 from '../../assets/activity1.webp'; 
import act2 from '../../assets/activity2.webp';
import act3 from '../../assets/activity3.webp';
import act4 from '../../assets/activity4.webp'; 
import act5 from '../../assets/activity5.webp';
import act6 from '../../assets/activity6.webp';

function Home() {
  const activities = [
    {
      title: "Cleanrooms and laboratories",
      description: "Pophen Cleanroom Systems is your partner in high-end controlled environments.",
      img: act1
    },
    {
      title: "Clean Interior",
      description: "Our dedicated cleaning business unit provides comprehensive maintenance proposals.",
      img: act2
    },
    {
      title: "Design and Engineering",
      description: "Together with our reliable partners, we realize turnkey projects from scratch.",
      img: act3
    },
    {
      title: "Maintenance",
      description: "Ensuring your facilities remain compliant and operational with routine checks.",
      img: act4
    },
    {
      title: "Academy",
      description: "Expert training for your staff on protocols and cleanroom behavior.",
      img: act5
    },
    {
      title: "International",
      description: "Global solutions for worldwide contamination control requirements.",
      img: act6
    }
  ];

  const newsItems = [
    {
      title: 'Global Cleanroom Technology Collaboration',
      desc: "Through international partnerships, Pophen introduces innovative cleanroom technologies to support modern manufacturing industries.",
      img: news1
    },
    {
      title: "Training Programs for Cleanroom Professionals",
      desc: "Pophen continues to support industry growth through professional training programs on contamination control and cleanroom operations.",
      img: news2
    },
    {
      title: "Pophen Expands Cleanroom Solutions in India",
      desc: "Pophen continues to deliver advanced cleanroom engineering solutions for pharmaceutical and semiconductor industries.",
      img: news3
    },
    {
      title: "Expanding Engineering Team",
      desc: "Pophen continues to expand its engineering capabilities to support the growing demand for high-precision cleanroom construction.",
      img: news4
    }
  ];

  return (
    <main className="home-container">
      <section className="hero-section">
        {/* Left Side: Blue Content Area */}
        <div className="hero-content">
          <div className="content-inner">
            <h1 className="hero-title">
              PRECISION <br />
              CLEANROOM <br />
              SYSTEMS 
            </h1><br /><br />
            <p className="hero-description">
              Advanced cleanroom engineering solutions for semiconductor, pharmaceutical, 
              biotechnology, and high-tech manufacturing industries.
            </p>
          </div>
        </div>

        {/* Right Side: Image Area */}
        <div className="hero-image-container">
          <img src={heroImg} loading="lazy" alt="Cleanroom professional" className="hero-image" />
        </div>
      </section>

      {/* Activities Section */}
      <section className="activities-section">
        <div className="section-header">
          <h4 className="section-subtitle">OUR ACTIVITIES</h4>
          <h2 className="section-title">The basis for turnkey projects</h2>
          <p className="section-desc">
            Pophen provides end-to-end cleanroom solutions including 
            design, engineering, construction, and maintenance of controlled 
            environment facilities for high-precision manufacturing industries.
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

      <section className="about-split-section">
        <div className="about-image-side">
          <img src={aboutImg} loading="lazy" alt="Laboratory worker" className="about-img" />
        </div>
        <div className="about-text-side">
          <div className="about-text-inner">
            <h4 className="section-subtitle">ABOUT US</h4>
            <h2 className="section-title">Advanced Cleanroom Engineering for High-Tech Industries</h2>
            <p className="about-description">
                Pophen specializes in the design, engineering, and manufacturing 
                of modular cleanroom systems and controlled environment facilities. 
                Our solutions support industries that require strict contamination 
                control including semiconductor manufacturing, pharmaceuticals, 
                biotechnology, electronics, and medical device production.

                We design and build GMP compliant cleanrooms and controlled 
                laboratory environments that meet international standards and 
                industry regulations. With decades of engineering experience, 
                Pophen delivers reliable, efficient, and scalable cleanroom 
                solutions tailored to the needs of modern manufacturing industries.
              </p>
            <p className="about-mission">
              In all activities we strive to create added value for our stakeholders 
              in economic, social and ecological areas.
            </p>
            <a href="/about" className="read-more-btn">Read more</a>
          </div>
        </div>
      </section>

      {/* NEW: Reference Projects Section */}
      <section className="reference-section">
        <div className="section-header">
          <h4 className="section-subtitle">REFERENCE PROJECTS</h4>
          <h2 className="section-title">View our segments</h2>
        </div>

        <div className="segments-grid">
          {/* Life Science Card */}
          <div className="segment-card">
            <div className="segment-image">
              <img src={lifeScienceImg} loading="lazy" alt="Life Science" />
            </div>
            <div className="segment-content">
              <h3>Life Science</h3>
              <p>
                  Life sciences facilities require strict environmental control. 
                  Pophen cleanroom solutions support pharmaceutical manufacturing,
                  biotechnology laboratories, and medical device production.
              </p>
            </div>
          </div>

          {/* High Tech Card */}
          <div className="segment-card">
            <div className="segment-image">
              <img src={highTechImg} loading="lazy" alt="High Tech" />
            </div>
            <div className="segment-content">
              <h3>High Tech</h3>
              <p>
                The high-tech industry requires ultra-clean manufacturing environments 
                for semiconductor fabrication, electronics production, and advanced 
                technology development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: News & Insights Section */}
      <section className="news-section">
        <div className="news-grid">
          {newsItems.map((item, index) => (
            <div className="news-card" key={index}>
              <div className="news-image">
                <img src={item.img} loading="lazy" alt={item.title} />
              </div>
              <div className="news-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* NEW: Contact CTA Section (Based on image_3121bb.png) */}
      <section className="contact-cta-section">
        <div className="cta-container">
          <div className="cta-left">
            <h2 className="cta-title">
              START YOUR CLEANROOM PROJECT
              WITH POPHEN
            </h2>
          </div>
          <div className="cta-right">
            <p className="cta-text">
              Our specialists are ready to support your cleanroom project from 
              design to installation. Contact Pophen today to discuss
              your contamination control requirements.
            </p>
            <div className="cta-actions">
              <a href="/contact" className="cta-button-white">Direct contact</a>
              {/* Route button removed as per request */}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;