import React from 'react';
import { Link } from 'react-router-dom';
import '../css/NavbarFooter.css'; // Menggunakan CSS yang sama

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-column">
            <h4>LAYANAN KAMI</h4>
            <ul>
              <li><Link to="/layanan/silver">Paket Silver</Link></li>
              <li><Link to="/layanan/gold">Paket Gold</Link></li>
              <li><Link to="/layanan/platinum">Paket Platinum</Link></li>
              <li><Link to="/layanan/dekorasi">Dekorasi Premium</Link></li>
              <li><Link to="/layanan/rias">Tata Rias Pengantin</Link></li>
              <li><Link to="/layanan/dokumentasi">Dokumentasi</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>INFORMASI</h4>
            <ul>
              <li><Link to="/tentang">Tentang Kami</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/testimoni">Testimoni</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/kebijakan-privasi">Kebijakan Privasi</Link></li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>HUBUNGI KAMI</h4>
            <ul className="contact-info">
              <li><i className="fas fa-map-marker-alt"></i> Jalan Proklamasi No. 17A<br />Jakarta Pusat, 10320<br />Indonesia</li>
              <li><i className="fas fa-envelope"></i> info@raveracreative.com</li>
              <li><i className="fas fa-phone-alt"></i> +62 812-3456-7890</li>
            </ul>
            <div className="social-icons">
              {/* Ganti # dengan link sosial media Anda */}
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              <a href="#" aria-label="TikTok"><i className="fab fa-tiktok"></i></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 Ravera Creation. Semua Hak Cipta Dilindungi Undang-Undang.</p>
        </div>
      </footer>
      {/* Tombol WhatsApp Melayang */}
      <a 
        href="https://wa.me/6281234567890" // <-- Ganti dengan nomor WhatsApp Anda
        className="whatsapp-float" 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Hubungi kami di WhatsApp"
      >
        <i className="fab fa-whatsapp"></i>
      </a>
    </>
  );
};

export default Footer;