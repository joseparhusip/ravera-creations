import React from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import '../css/Tentang.css';

// Import semua gambar yang dibutuhkan dari folder assets
import bgTentang from '../assets/img/bg-tentang.jpg';
import iconVision from '../assets/img/our-vision.png';
import iconMission from '../assets/img/our-mision.png';
import iconTeam from '../assets/img/our-team.png';
import iconContact from '../assets/img/contact.png';
import teamRamdhani from '../assets/img/ramdhani-oktavian.png';
import teamNia from '../assets/img/nia-yulandari.png';

const Tentang = () => {
  const navigate = useNavigate(); // Inisialisasi hook navigasi

  // Fungsi untuk scroll ke section tertentu atau navigasi ke halaman lain
  const handleNavigate = (targetId) => {
    // Jika target adalah halaman eksternal (Kontak)
    if (targetId === '/kontak') {
      navigate(targetId);
      return;
    }
    
    // Jika target adalah section di halaman ini
    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start' 
      });
    }
  };

  return (
    <div className="tentang-page">
      <section className="tentang-hero" id="pelajari-lainnya">
        <h2 className="section-title-gold">Pelajari Lainnya Tentang Kami</h2>

        <div className="hero-content-container">
          <div className="hero-text">
            <h1>Kenapa Harus Ravera Creation?</h1>
            <p>
              Ravera Creation adalah Wedding Organizer terpercaya yang membantu
              mewujudkan pernikahan impian anda secara elegan dan berkesan.
              Dengan tim profesional, layanan lengkap, dan konsep yang
              disesuaikan, kami hadir untuk mendampingi setiap proses hingga
              hari pernikahan berjalan lancar dan sempurna.
            </p>
            {/* Menggunakan handleNavigate untuk scroll ke profil */}
            <button className="hero-btn-tentang" onClick={() => handleNavigate('profil-ravera')}>
              TENTANG &gt;
            </button>
          </div>
          <div className="hero-grid">
            {/* Menambahkan onClick pada setiap grid item */}
            <div className="grid-item" onClick={() => handleNavigate('visi')}>
              <img src={iconVision} alt="Our Vision" />
            </div>
            <div className="grid-item" onClick={() => handleNavigate('misi')}>
              <img src={iconMission} alt="Our Mission" />
            </div>
            <div className="grid-item" onClick={() => handleNavigate('profil-tim')}>
              <img src={iconTeam} alt="Our Team" />
            </div>
            <div className="grid-item" onClick={() => handleNavigate('/kontak')}>
              <img src={iconContact} alt="Contact" />
            </div>
          </div>
        </div>
      </section>

      <section className="dark-section" id="profil-ravera" style={{ backgroundImage: `url(${bgTentang})` }}>
        <div className="section-content">
          <span className="tag">Tentang</span>
          <h2>Profil Ravera Creation</h2>
          <p className="profil-description">
            Ravera Creation didirikan pada tahun 2025 sebagai hasil kolaborasi
            strategis dari beberapa brand, yaitu SThreek Wedding Organizer,
            @dewisri Makeup Artist, serta layanan tambahan berupa sound system
            berpengalaman. Dengan mengusung konsep brand mashup, Ravera Creation
            dirancang secara menyeluruh untuk menyatukan keunggulan dari
            masing-masing brand, sehingga dapat membantu klien dalam menciptakan
            wedding dreamers dan memberikan layanan pernikahan yang lengkap,
            modern, dan terpercaya dalam satu platform.
          </p>
          <h4>Our Social Media</h4>
          <div className="social-icons-tentang">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-instagram"></i></a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer"><i className="fab fa-tiktok"></i></a>
          </div>
        </div>
      </section>

      {/* ===== BAGIAN PROFIL TIM (id ditambahkan di sini) ===== */}
      <section id="profil-tim" className="dark-section" style={{ backgroundImage: `url(${bgTentang})` }}>
        <div className="section-content">
          <h2>Profil Tim Ravera Creation</h2>
          <div className="team-container">
            {/* --- Kartu Tim 1: Ramdhani --- */}
            <div className="team-card">
              <div className="team-card-img-container">
                <img src={teamRamdhani} alt="Muhammad Ramdhani Oktafian" className="team-photo" />
              </div>
              <div className="team-card-info">
                <h3>Muhammad Ramdhani Oktafian</h3>
                <p className="team-title">Digital Marketer & UI/UX Designer</p>
                <p className="team-description">
                  Ahli dalam strategi digital marketing dan perancangan pengalaman pengguna yang memukau. Berpengalaman lebih dari 5 tahun dalam industri kreatif dengan fokus pada branding dan user experience.
                </p>
              </div>
            </div>

            {/* --- Kartu Tim 2: Nia --- */}
            <div className="team-card">
              <div className="team-card-img-container">
                <img src={teamNia} alt="Nia Yulandari" className="team-photo" />
              </div>
              <div className="team-card-info">
                <h3>Nia Yulandari</h3>
                <p className="team-title">Account Manager & Data Analyst</p>
                <p className="team-description">
                  Spesialis dalam mengelola hubungan klien dan menganalisis data untuk mengoptimalkan layanan. Memiliki keahlian dalam project management dan business intelligence untuk memastikan kepuasan klien maksimal.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* ===== BAGIAN VISI & MISI (id ditambahkan di sini) ===== */}
      <section className="dark-section" style={{ backgroundImage: `url(${bgTentang})` }}>
        <div className="section-content">
          <h2>Visi & Misi Ravera Creation</h2>
          <div className="visi-misi-container">
            {/* Menambahkan id="visi" */}
            <div id="visi" className="visi">
              <h3>Visi</h3>
              <p>
                Menjadi platform inspiratif dan terpercaya dalam menghadirkan
                ide, solusi, serta layanan digital kreatif untuk mewujudkan momen
                pernikahan impian klien.
              </p>
            </div>
            {/* Menambahkan id="misi" */}
            <div id="misi" className="misi">
              <h3>Misi</h3>
              <ul>
                <li>Memberikan jasa layanan yang unggul dengan kualitas terbaik dan harga terjangkau untuk membangun kepercayaan serta kepuasan klien.</li>
                <li>Menyediakan platform digital yang interaktif dan user-friendly untuk membantu calon klien dalam merencanakan pernikahan secara mudah dan efisien.</li>
                <li>Menghadirkan konten inspiratif seputar pernikahan melalui blog, portofolio digital, dan testimoni untuk memberikan referensi yang relevan dan menarik.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Tentang;