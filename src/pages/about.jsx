import React from 'react';

const About = () => {

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-6 text-gray-800">Tentang Kami</h1>
          <p className="text-xl text-gray-600 text-center max-w-3xl mx-auto">
            Kami adalah perusahaan teknologi yang berdedikasi untuk memberikan 
            solusi digital inovatif sejak tahun 2015. Dengan tim yang berpengalaman 
            dan passion terhadap teknologi, kami membantu bisnis tumbuh dan berkembang 
            di era digital.
          </p>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-50 p-8 rounded-lg border-l-4 border-blue-500">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Misi Kami</h3>
              <p className="text-gray-600">
                Menyediakan solusi teknologi yang terjangkau, berkualitas tinggi, 
                dan mudah diakses oleh semua kalangan untuk mendorong transformasi 
                digital di Indonesia.
              </p>
            </div>
            <div className="bg-blue-50 p-8 rounded-lg border-l-4 border-red-400">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Visi Kami</h3>
              <p className="text-gray-600">
                Menjadi perusahaan teknologi terdepan yang diakui secara global 
                dalam memberikan nilai tambah melalui inovasi dan kualitas terbaik.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-500">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold text-white mb-2">50+</h3>
              <p className="text-white font-medium">Proyek Selesai</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-white mb-2">30+</h3>
              <p className="text-white font-medium">Klien Puas</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-white mb-2">5+</h3>
              <p className="text-white font-medium">Tahun Pengalaman</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-white mb-2">15+</h3>
              <p className="text-white font-medium">Anggota Tim</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;