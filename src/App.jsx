import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import komponen-komponen Anda
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Tentang from './pages/Tentang';
import Layanan from './pages/Layanan';
import Portfolio from './pages/Portfolio';
import Pembayaran from './pages/Pembayaran';
import Kontak from './pages/Kontak'; // <-- IMPORT KOMPONEN KONTAK

function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          {/* Rute untuk Halaman Utama */}
          <Route path="/" element={<Home />} />
          <Route path="/tentang" element={<Tentang />} />
          <Route path="/layanan" element={<Layanan />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/pembayaran" element={<Pembayaran />} />
          <Route path="/kontak" element={<Kontak />} /> {/* <-- GANTI DENGAN KOMPONEN KONTAK */}
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;