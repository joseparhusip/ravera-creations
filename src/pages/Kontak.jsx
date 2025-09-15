import React, { useState } from 'react';
import '../css/Kontak.css';

const Kontak = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic untuk mengirim form (bisa ke email service, API, dll)
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    console.log('Form Data:', formData);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="kontak-page">
      {/* === HERO SECTION === */}
      <section className="kontak-hero">
        <div className="hero-overlay">
          <div className="hero-content">
            <h1>Hubungi Kami</h1>
            <p>Mari wujudkan project digital impian Anda bersama Ravera Creations</p>
          </div>
        </div>
      </section>

      {/* === CONTACT INFO & FORM SECTION === */}
      <section className="contact-main">
        <div className="contact-container">
          
          {/* Contact Information */}
          <div className="contact-info">
            <div className="contact-info-header">
              <h2>Informasi Kontak</h2>
              <p>Jangan ragu untuk menghubungi kami kapan saja. Kami siap membantu Anda!</p>
            </div>

            <div className="contact-methods">
              <div className="contact-method">
                <div className="method-icon">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div className="method-details">
                  <h4>Alamat</h4>
                  <p>Jakarta, Indonesia</p>
                </div>
              </div>

              <div className="contact-method">
                <div className="method-icon">
                  <i className="fas fa-phone"></i>
                </div>
                <div className="method-details">
                  <h4>Telepon</h4>
                  <p>+62 812-3456-7890</p>
                </div>
              </div>

              <div className="contact-method">
                <div className="method-icon">
                  <i className="fas fa-envelope"></i>
                </div>
                <div className="method-details">
                  <h4>Email</h4>
                  <p>hello@raveracreations.com</p>
                </div>
              </div>

              <div className="contact-method">
                <div className="method-icon">
                  <i className="fas fa-clock"></i>
                </div>
                <div className="method-details">
                  <h4>Jam Kerja</h4>
                  <p>Senin - Jumat: 09:00 - 17:00</p>
                  <p>Sabtu: 09:00 - 14:00</p>
                </div>
              </div>
            </div>

            <div className="social-media">
              <h4>Ikuti Kami</h4>
              <div className="social-icons">
                <a href="#" aria-label="Facebook"><i className="fab fa-facebook"></i></a>
                <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                <a href="#" aria-label="Twitter"><i className="fab fa-twitter"></i></a>
                <a href="#" aria-label="LinkedIn"><i className="fab fa-linkedin"></i></a>
                <a href="#" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-section">
            <div className="form-header">
              <h2>Kirim Pesan</h2>
              <p>Ceritakan project Anda dan kami akan memberikan solusi terbaik</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Nama Lengkap *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Masukkan nama lengkap Anda"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="nama@email.com"
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Nomor Telepon</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+62 812-3456-7890"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Pilih layanan</option>
                    <option value="wedding">Wedding</option>
                    <option value="makeup-artist">Makeup Artist</option>
                    <option value="paket-silver">Paket Silver</option>
                    <option value="paket-platinum">Paket Platinum</option>
                    <option value="paket-gold">Paket Gold</option>
                    <option value="consultation">Konsultasi</option>
                    <option value="other">Lainnya</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Pesan *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="6"
                  placeholder="Ceritakan detail project Anda, timeline, budget, dan kebutuhan spesifik lainnya..."
                ></textarea>
              </div>

              <button type="submit" className="submit-btn">
                <i className="fas fa-paper-plane"></i>
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* === MAP SECTION === */}
      <section className="map-section">
        <div className="map-container">
          <h3>Lokasi Kami</h3>
          <div className="map-placeholder">
            {/* Placeholder untuk Google Maps */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253840.65645858775!2d106.68942860659474!3d-6.229387333648047!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e945e34b9d%3A0x5371bf0fdad786a2!2sJakarta!5e0!3m2!1sen!2sid!4v1635756936915!5m2!1sen!2sid"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Ravera Creations"
            ></iframe>
          </div>
        </div>
      </section>

      {/* === CTA SECTION === */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Siap Memulai Project Anda?</h2>
          <p>Mari diskusikan ide Anda dan wujudkan menjadi kenyataan</p>
          <div className="cta-buttons">
            <a href="tel:+6281234567890" className="cta-btn primary">
              <i className="fas fa-phone"></i>
              Telepon Sekarang
            </a>
            <a href="https://wa.me/6281234567890" className="cta-btn secondary" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-whatsapp"></i>
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Kontak;