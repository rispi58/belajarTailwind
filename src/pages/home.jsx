import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-linear-to-r from-black to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Selamat Datang di Website Kami</h1>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Kami menyediakan solusi terbaik untuk kebutuhan bisnis Anda dengan 
            teknologi terkini dan tim profesional.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link 
              to="/about" 
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300"
            >
              Pelajari Lebih Lanjut
            </Link>
            <Link 
              to="/contact" 
              className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition duration-300"
            >
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;