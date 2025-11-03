import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Pesan berhasil dikirim! Kami akan menghubungi Anda segera.');
    
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <h2 className="text-2xl font-bold mb-6">Kontak & Informasi</h2>

      {/* UBAH: gunakan sm:grid-cols-3 agar berdampingan mulai dari layar small */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 items-start">
        <div className="sm:col-span-2 bg-white p-6 rounded-lg shadow-sm">
          {/* form (tetap seperti sebelumnya) */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
                <input id="name" name="name" type="text" value={formData.name} onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300"
                  placeholder="Nama lengkap" required />
              </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300"
                    placeholder="Masukkan email"
                  />
                </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subjek
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300"
                    placeholder="Masukkan subjek pesan"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-300"
                    placeholder="Tulis pesan Anda di sini..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
                >
                  Kirim Pesan
                </button>
              </form>
            </div>

            <div className="sm:col-span-1">
          {/* kotak 2x2 */}
          <div className="grid grid-cols-2 gap-6 sm:gap-6 md:gap-8 items-stretch">
            <div className="bg-white p-5 sm:p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center text-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 font-bold text-lg">📍</div>
              <h3 className="text-md sm:text-lg font-semibold">Alamat</h3>
              <p className="text-sm text-gray-600">Jl. Contoh No.1, Kota</p>
            </div>

            <div className="bg-white p-5 sm:p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center text-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-green-50 text-green-600 font-bold text-lg">☎️</div>
              <h3 className="text-md sm:text-lg font-semibold">Telepon</h3>
              <p className="text-sm text-gray-600">+62 812 3456 7890</p>
            </div>

            <div className="bg-white p-5 sm:p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center text-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-purple-50 text-purple-600 font-bold text-lg">📧</div>
              <h3 className="text-md sm:text-lg font-semibold">Email</h3>
              <p className="text-sm text-gray-600">info@contoh.com</p>
            </div>

            <div className="bg-white p-5 sm:p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-center text-center gap-3">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-yellow-50 text-yellow-600 font-bold text-lg">🕔</div>
              <h3 className="text-md sm:text-lg font-semibold">Jam Kerja</h3>
              <p className="text-sm text-gray-600">Sen–Jum 09:00–17:00</p>
            </div>
          </div>

          {/* social icons - proporsional, responsif */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook"
               className="p-2 rounded-full bg-gray-100 hover:bg-blue-50 transition">
              <svg className="w-5 h-5 sm:w-8 sm:h-8 text-blue-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
              </svg>
            </a>

            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter"
               className="p-2 rounded-full bg-gray-100 hover:bg-blue-50 transition">
              <svg className="w-5 h-5 sm:w-8 sm:h-8 text-sky-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23 4.6c-.8.4-1.6.6-2.5.8a4.3 4.3 0 001.9-2.4 8.6 8.6 0 01-2.7 1 4.3 4.3 0 00-7.4 3.9A12.2 12.2 0 013 3.8a4.3 4.3 0 001.3 5.7c-.7 0-1.4-.2-2-.5v.1a4.3 4.3 0 003.4 4.2c-.6.2-1.2.2-1.8.1.5 1.6 2 2.7 3.8 2.8A8.6 8.6 0 012 19.5 12.1 12.1 0 008.3 21c7.5 0 11.6-6.2 11.6-11.6v-.5A8.2 8.2 0 0023 4.6z"/>
              </svg>
            </a>

            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram"
               className="p-2 rounded-full bg-gray-100 hover:bg-pink-50 transition">
              <svg className="w-5 h-5 sm:w-8 sm:h-8 text-pink-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
                <path d="M17.5 6.5h.01"></path>
              </svg>
            </a>

            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
               className="p-2 rounded-full bg-gray-100 hover:bg-blue-50 transition">
              <svg className="w-5 h-5 sm:w-8 sm:h-8 text-sky-700" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 11.02 0zM3 8.98h4v12H3zM9 8.98h3.8v1.6h.1c.5-.9 1.8-1.8 3.6-1.8 3.9 0 4.6 2.6 4.6 6v7.2h-4v-6.4c0-1.5 0-3.4-2.2-3.4-2.2 0-2.6 1.7-2.6 3.3v6.5H9z"/>
              </svg>
            </a>
          </div>
        </div>
        </div>
    </div>
  );
};

export default Contact;