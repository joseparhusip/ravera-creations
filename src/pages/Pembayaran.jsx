import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import '../css/Pembayaran.css';

const Pembayaran = () => {
  const location = useLocation();
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [formData, setFormData] = useState({
    namaLengkap: '',
    email: '',
    nomorTelepon: '',
    tanggalAcara: ''
  });

  useEffect(() => {
    // Ambil data paket dari state yang dikirim dari halaman Portfolio
    if (location.state && location.state.packageData) {
      setSelectedPackage(location.state.packageData);
    } else {
      // Default package jika tidak ada data yang dikirim
      setSelectedPackage({
        title: 'Paket Platinum',
        price: 'IDR 11.000.000',
        priceNumber: 11000000,
        features: [
          'Dekorasi elegan sesuai tema pilihan',
          'Tata rias untuk pengantin dan rias pendamping',
          'Hair do / hijab untuk 2 orang',
          'Hair do / hijab untuk ibu mempelai'
        ]
      });
    }
  }, [location.state]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
    alert('Pembayaran berhasil diproses!');
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID').format(price);
  };

  if (!selectedPackage) {
    return <div>Loading...</div>;
  }

  return (
    <div className="pembayaran-container">
      <div className="pembayaran-content">
        {/* Keranjang Anda Section */}
        <div className="keranjang-section">
          <h2>Keranjang Anda</h2>
          <div className="package-card">
            <h3 className="package-title">{selectedPackage.title}</h3>
            <ul className="features-list">
              {selectedPackage.features.map((feature, index) => (
                <li key={index}>✓ {feature}</li>
              ))}
            </ul>
            
            <div className="price-summary">
              <div className="price-row">
                <span>Subtotal</span>
                <span>{selectedPackage.price}</span>
              </div>
              <div className="price-row">
                <span>Diskon</span>
                <span>Rp 0</span>
              </div>
              <hr />
              <div className="total-row">
                <span>Total</span>
                <span className="total-price">{selectedPackage.price}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Detail Pembayaran Section */}
        <div className="detail-pembayaran-section">
          <h2>Detail Pembayaran</h2>
          <form onSubmit={handleSubmit} className="payment-form">
            <div className="form-group">
              <label htmlFor="namaLengkap">Nama Lengkap</label>
              <input
                type="text"
                id="namaLengkap"
                name="namaLengkap"
                value={formData.namaLengkap}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Alamat Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="nomorTelepon">Nomor Telepon</label>
              <input
                type="tel"
                id="nomorTelepon"
                name="nomorTelepon"
                value={formData.nomorTelepon}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="tanggalAcara">Tanggal Acara</label>
              <input
                type="date"
                id="tanggalAcara"
                name="tanggalAcara"
                value={formData.tanggalAcara}
                onChange={handleInputChange}
                required
              />
            </div>

            <button type="submit" className="lanjutkan-pembayaran-btn">
              Lanjutkan ke Pembayaran
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Pembayaran;