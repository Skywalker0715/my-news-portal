import logo from '../assets/images/loo.png';

const Footer = () => {
  return (
    <footer className="bg-[#2C3E50] text-white py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap justify-between gap-8 items-start">
          {/* Kolom Logo dan Ikuti Kami */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
            <img src={logo} alt="Berita Kini Logo" className="w-10 h-10" />
              <span className="font-bold text-xl">Berita Kini</span>
            </div>
            <p className="text-gray-400 text-sm mb-6">© 2023 Berita Kini. All Rights Reserved.</p>

            <div>
            <h4 className="font-semibold mb-3 text-center md:text-left">Ikuti Kami</h4>
            <div className="flex justify-center md:justify-start space-x-6 text-2xl text-white">
              {/* YouTube Icon */}
              <a href="#" aria-label="YouTube" className="hover:text-blue-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  fill="#FF0000" // YouTube color
                  viewBox="0 0 24 24"
                >
                  <path d="M19.615 3.184c-1.54-.13-7.615-.13-7.615-.13s-6.075 0-7.615.13c-1.68.14-2.99 1.45-3.13 3.13-.13 1.54-.13 4.75-.13 4.75s0 3.21.13 4.75c.14 1.68 1.45 2.99 3.13 3.13 1.54.13 7.615.13 7.615.13s6.075 0 7.615-.13c1.68-.14 2.99-1.45 3.13-3.13.13-1.54.13-4.75.13-4.75s0-3.21-.13-4.75c-.14-1.68-1.45-2.99-3.13-3.13zM10 15.5v-7l6 3.5-6 3.5z" />
                </svg>
              </a>
              {/* Instagram Icon */}
              <a href="#" aria-label="Instagram" className="hover:text-pink-500">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  fill="#C13584" // Instagram color
                  viewBox="0 0 24 24"
                >
                  <path d="M7 2C4.243 2 2 4.243 2 7v10c0 2.757 2.243 5 5 5h10c2.757 0 5-2.243 5-5V7c0-2.757-2.243-5-5-5H7zm10 3a1 1 0 110 2 1 1 0 010-2zm-5 2a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6z" />
                </svg>
              </a>
              {/* Facebook Icon */}
              <a href="#" aria-label="Facebook" className="hover:text-blue-700">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="28"
                  height="28"
                  fill="#1877F2" // Facebook color
                  viewBox="0 0 24 24"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54v-2.89h2.54v-2.205c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.772-1.63 1.562v1.878h2.773l-.443 2.89h-2.33v6.987C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>
            </div>
            </div>
          </div>

          {/* Kolom Telusuri */}
          <div>
            <h3 className="font-semibold mb-4">Telusuri</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">Beranda</a></li>
              <li><a href="#" className="hover:text-white">Kesehatan</a></li>
              <li><a href="#" className="hover:text-white">Otomotif</a></li>
              <li><a href="#" className="hover:text-white">Politik</a></li>
              <li><a href="#" className="hover:text-white">Olahraga</a></li>
              <li><a href="#" className="hover:text-white">Nasional</a></li>
              <li><a href="#" className="hover:text-white">Internasional</a></li>
            </ul>
          </div>

          {/* Kolom Bantuan */}
          <div>
            <h3 className="font-semibold mb-4">Bantuan</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">Kontak Kami</a></li>
              <li><a href="#" className="hover:text-white">Laporan Pembajakan</a></li>
              <li><a href="#" className="hover:text-white">Kebijakan</a></li>
            </ul>
          </div>

          {/* Kolom Berlangganan Berita Terbaru */}
          <div className="flex flex-col justify-start">
            <h3 className="font-semibold mb-4">Berlangganan Berita Terbaru</h3>
            <div className="flex max-w-md">
              <input
                type="email"
                placeholder="Masukan email"
                className="flex-1 px-4 py-2 bg-white text-gray-900 border border-gray-300 rounded-l placeholder-gray-400 focus:outline-none focus:border-blue-500"
              />
              <button
                aria-label="Kirim"
                className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-r font-medium flex items-center justify-center"
              >
                {/* Paper plane icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 10l9-3 9 3-9 3-9 3v4l9-3 9 3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
