import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Portfolio.css';

// --- Import semua gambar yang dibutuhkan ---
import wedding1 from '../assets/img/imgportfolio/wedding-1.jpg';
import wedding2 from '../assets/img/imgportfolio/wedding-2.jpg';
import wedding3 from '../assets/img/imgportfolio/wedding-3.jpg';
import wedding4 from '../assets/img/imgportfolio/wedding-4.jpg';
import wedding5 from '../assets/img/imgportfolio/wedding-5.jpg';

import makeup1 from '../assets/img/imgportfolio/makeup-artist-1.jpg';
import makeup2 from '../assets/img/imgportfolio/makeup-artist-2.jpg';
import makeup3 from '../assets/img/imgportfolio/makeup-artist-3.jpg';
import makeup4 from '../assets/img/imgportfolio/makeup-artist-4.jpg';
import makeup5 from '../assets/img/imgportfolio/makeup-artist-5.jpg';

import blogImg from '../assets/img/imgportfolio/img-blog.jpg';
import testimoniImg from '../assets/img/imgportfolio/img-testimoni.webp';

const PortfolioContent = () => {
  const [activeTab, setActiveTab] = useState('wedding');

  const weddingImages = [wedding1, wedding2, wedding3, wedding4, wedding5];
  const makeupImages = [makeup1, makeup2, makeup3, makeup4, makeup5];

  const renderContent = () => {
    switch (activeTab) {
      case 'wedding':
        return (
          <div className="portfolio-gallery">
            <h3 className="content-title">Wedding</h3>
            <div className="image-grid">
              {weddingImages.map((image, index) => (
                <img key={index} src={image} alt={`Wedding ${index + 1}`} className="gallery-image" />
              ))}
            </div>
          </div>
        );
      case 'makeup':
        return (
          <div className="portfolio-gallery">
            <h3 className="content-title">Makeup Artist</h3>
            <div className="image-grid">
              {makeupImages.map((image, index) => (
                <img key={index} src={image} alt={`Makeup Artist ${index + 1}`} className="gallery-image" />
              ))}
            </div>
          </div>
        );
      case 'blog':
        return (
          <div className="portfolio-blog">
             <h3 className="content-title">Blog</h3>
             <div className="blog-card">
                <img src={blogImg} alt="Blog post" />
                <div className="blog-content">
                    <h4>Menyiapkan Diri Sebelum Menikah: Tips dan Trik untuk Perempuan Agar Pernikahan Bahagia</h4>
                    <p className="blog-date">Jumat, 24 Mei 2024 | 10.47 WIB</p>
                    <p className="blog-excerpt">
                        Menikah merupakan ibadah yang sangat diimpikan oleh Hambaullah. Saat bagi mereka yang memiliki kemampuan untuk melaksanakannya...
                    </p>
                    <a href="#" className="read-more">Baca selengkapnya</a>
                </div>
             </div>
          </div>
        );
      case 'testimoni':
        return (
          <div className="portfolio-testimoni">
            <h3 className="content-title">Testimoni</h3>
            <div className="testimoni-card">
                <img src={testimoniImg} alt="Testimonial from Jessica & Michael" />
                <div className="testimoni-content">
                    <p className="testimoni-date">11 April 2024</p>
                    <h4>Jessica & Michael Wedding</h4>
                    <p className="testimoni-text">
                        "Kesan pertama kali menggunakan jasa layanan wedding organizer di Shreek sangat memuaskan, terutama di acara sekali seumur hidup kami. Semua service yang diberikan dari pihak Shreek maksimal banget mulai dari H- jauh jauh hari sampai ke hari H-nya semua tertata secara sistematis. Itu yang bikin kita betah sih pake jasa layanan dari Shreek, apalagi dengan harga yang ramah budget dan bisa disesuaikan dengan apa yang kami minta. Thank you Shreek Wedding Organizer!" - Jessica & Michael.
                    </p>
                </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section className="portfolio-section">
      <div className="portfolio-header">
        <p>PORTFOLIO</p>
        <h1>Portofolio Kami</h1>
      </div>

      <div className="portfolio-tabs">
        <button
          className={`tab-button ${activeTab === 'wedding' ? 'active' : ''}`}
          onClick={() => setActiveTab('wedding')}
        >
          Wedding
        </button>
        <button
          className={`tab-button ${activeTab === 'makeup' ? 'active' : ''}`}
          onClick={() => setActiveTab('makeup')}
        >
          Makeup Artist
        </button>
        <button
          className={`tab-button ${activeTab === 'blog' ? 'active' : ''}`}
          onClick={() => setActiveTab('blog')}
        >
          Blog
        </button>
        <button
          className={`tab-button ${activeTab === 'testimoni' ? 'active' : ''}`}
          onClick={() => setActiveTab('testimoni')}
        >
          Testimoni
        </button>
      </div>

      <div className="portfolio-content">
        {renderContent()}
      </div>
    </section>
  );
};

const PricingSection = () => {
  const navigate = useNavigate();

  const packages = [
    {
      title: 'Paket Silver',
      price: 'IDR 8.000.000',
      priceNumber: 8000000,
      features: [
        'Dekorasi minimalis dan elegan',
        'Tata rias untuk pengantin dan rias pendamping',
        'Hair do / hijab untuk ibu mempelai'
      ]
    },
    {
      title: 'Paket Platinum',
      price: 'IDR 11.000.000',
      priceNumber: 11000000,
      features: [
        'Dekorasi elegan sesuai tema pilihan',
        'Tata rias untuk pengantin dan rias pendamping',
        'Hair do / hijab untuk 2 orang',
        'Hair do / hijab untuk ibu mempelai'
      ]
    },
    {
      title: 'Paket Gold',
      price: 'IDR 15.000.000',
      priceNumber: 15000000,
      features: [
        'Dekorasi elegan dengan tema khusus',
        'Tata rias untuk pengantin dan rias pendamping',
        'Hair do / hijab untuk 3 orang',
        'Tata rias untuk ibu mempelai'
      ]
    }
  ];

  const handlePackageSelect = (packageData) => {
    navigate('/pembayaran', { state: { packageData } });
  };

  return (
    <section className="pricing-section">
      <div className="portfolio-header">
        <div>
          <p className="price-tag">Price</p>
        </div>
        <h1>Harga Paket Layanan</h1>
      </div>

      <div className="pricing-container">
        {packages.map((pkg, index) => (
          <div key={index} className="pricing-card">
            <h3 className="package-title">{pkg.title}</h3>
            <ul className="features-list">
              {pkg.features.map((feature, featureIndex) => (
                <li key={featureIndex}>✓ {feature}</li>
              ))}
            </ul>
            <p className="price">{pkg.price}</p>
            <button 
              className="select-button"
              onClick={() => handlePackageSelect(pkg)}
            >
              +
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

const Portfolio = () => {
  return (
    <div>
      <PortfolioContent />
      <PricingSection />
    </div>
  );
};

export default Portfolio;