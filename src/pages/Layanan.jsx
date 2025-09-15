// Layanan.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Layanan.css'; // Path ke file CSS Anda

// Impor gambar untuk bagian CTA
import bungaPeony from '../assets/img/bunga-peony.jpg';

function Layanan() {
  const services = [
    {
      icon: '💍',
      title: 'Wedding Organizer',
      description: 'Ravera Creation menyediakan layanan Wedding Organizer profesional yang mencakup perencanaan dan koordinasi acara pernikahan secara menyeluruh.'
    },
    {
      icon: '💄',
      title: 'MakeUp Artist',
      description: 'Ravera Creation menghadirkan layanan Make Up Artist profesional untuk menciptakan tampilan memukau di hari pernikahan. Dengan teknik rias yang disesuaikan agar tetap bersinar sepanjang hari.'
    },
    {
      icon: '🔊',
      title: 'Sound System',
      description: 'Ravera Creation menyediakan layanan sound system berkualitas tinggi untuk memastikan seluruh rangkaian acara pernikahan berjalan lancar dan berkesan.'
    }
  ];

  return (
    <div className="layanan-page-container">
      {/* Bagian Header Halaman */}
      <div className="layanan-header">
        <span className="layanan-tag">Layanan</span>
        <h1>Cek Layanan Kami</h1>
      </div>

      {/* Bagian Daftar Layanan */}
      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>

      {/* Bagian Call to Action (CTA) */}
      <section className="cta-section">
        <div className="cta-image" style={{ backgroundImage: `url(${bungaPeony})` }}></div>
        <div className="cta-overlay">
          <div className="cta-content">
            <h2>Tertarik dengan layanan kami?</h2>
            <p>
              Kami hadir untuk mewujudkan pernikahan impianmu dengan layanan yang profesional, detail, dan penuh kehangatan.
              Mari diskusikan rencanamu, kami siap mendampingi setiap langkahmu agar berjalan sempurna.
            </p>
            <Link to="/kontak" className="cta-button">Hubungi Kami</Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Layanan;