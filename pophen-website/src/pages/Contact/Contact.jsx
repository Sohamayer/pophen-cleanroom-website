import React, { useRef } from 'react';
import './Contact.css';
import contactHeroImg from '../../assets/contact-lab.webp'; 
import emailjs from '@emailjs/browser';

function Contact() {const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    // Email to YOU
    emailjs.sendForm(
      'service_9pbf822',
      'template_iwp4jl8',
      form.current,
      'QJGDZtttCO91zKoym'
    )
    .then(() => {
      console.log("Message sent to company");

      // Auto reply to USER
      emailjs.sendForm(
        'service_9pbf822',
        'template_yhpf5kx',
        form.current,
        'QJGDZtttCO91zKoym'
      );

      alert("Message sent successfully!");
      form.current.reset();

    }, (error) => {
      console.log(error.text);
      alert("Failed to send message.");
    });
  };

  return (
    <main className="contact-page">
      {/* Hero Section - Based on image_2fd07f.png */}
      <section className="contact-hero">
        <div className="contact-hero-content animate-slide-in-left">
          <div className="content-wrapper">
            <h1 className="hero-title">CONTACT</h1>
            <div className="accent-line"></div>
          </div>
        </div>
        <div className="contact-hero-image animate-fade-in">
          <img 
            src={contactHeroImg} 
            loading="lazy"
            alt="Industrial Cleanroom Engineering Laboratory"
            className="hero-img-zoom"
          />
        </div>
      </section>

      {/* NEW: Direct Contact Section */}
      <section className="direct-contact-section">
        <div className="contact-wrapper-main animate-fade-up">
          
          {/* Left Side: Professional Details */}
          <div className="contact-info-panel">
            <p className="contact-intro-text">
              Pophen provides advanced cleanroom engineering 
              solutions for industries requiring contamination control. 
              Contact our team to discuss your cleanroom project 
              or technical requirements.
            </p>
            
            <div className="info-block">
              <span className="info-label">ADDRESS</span>
              <p>WeWork 247 Park,</p>
              <p>Vikhroli Corporate Park,</p>
              <p>LBS Marg, Gandhi Nagar,</p>
              <p>Vikhroli West, Mumbai,</p>
              <p>Maharashtra 400083</p>
              <p>India</p>
            </div>

            <div className="info-block">
              <span className="info-label">PHONE</span>
              <a href="tel:+912240000000">+91 9833522331</a>
            </div>

            <div className="info-block">
              <span className="info-label">EMAIL</span>
              <p><a href="mailto:india@pophen.com">finance@pophen.in</a></p>
            </div>

            <div className="legal-details">
                <p><strong>Company:</strong> Pophen Technology India Pvt Ltd</p>
                <p><strong>Industry:</strong> Cleanroom Engineering & Manufacturing</p>
                <p><strong>Specialization:</strong> Modular Cleanroom Systems & Controlled Environment Solutions</p>
            </div>
          </div>

          {/* Right Side: Modern Form */}
          <div className="contact-form-panel">
            <h2 className="form-heading">Contact us directly</h2>
            <form ref={form} onSubmit={sendEmail} className="modern-form">
              <div className="input-row">
                <div className="input-group">
                  <label>Name*</label>
                  <input type="text" name="name" placeholder="Your full name" required />
                </div>
                <div className="input-group">
                  <label>Company name</label>
                  <input type="text" name="company" placeholder="Your company" />
                </div>
              </div>

              <div className="input-row">
                <div className="input-group">
                  <label>E-mail*</label>
                  <input type="email" name="email" placeholder="email@address.com" required />
                </div>
                <div className="input-group">
                  <label>Phone number</label>
                  <input type="tel" name="phone" placeholder="+00 000 000 000" />
                </div>
              </div>

              <div className="input-group full-width">
                <label>Message*</label>
                <textarea name="message" placeholder="How can we help you?" rows="6" required></textarea>
              </div>

              <button type="submit" className="form-submit-btn">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </section>
    </main>
  );
}

export default Contact;