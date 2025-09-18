import logo from '../assets/images/loo.png';
import { Link } from 'react-router-dom';


const Header = () => {
  return (
  <header className="bg-white shadow-md p-4 fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4">
        <div className="flex items-center space-x-3">
          {/* Removed broken logo image */}
          {/* <img src="/assets/logos/logo-berita-kini.svg" alt="Logo Berita Kini" className="h-10" /> */}
          <img src={logo} alt="Berita Kini Logo" className="w-10 h-10" />
       <span className="text-blue-600 text-xl font-bold">Berita Kini</span>
        </div>
        <nav>
        <ul className="flex space-x-6 text-blue-600 font-semibold whitespace-nowrap overflow-x-auto list-none p-0 m-0">
            <Link to = "/" className="hover:underline">Beranda</Link>
            <Link to = "/nasional" className="hover:underline">Nasional</Link>
            <li><a href="#" className="hover:underline">Internasional</a></li>
            <li><a href="#" className="hover:underline">Ekonomi</a></li>
            <li><a href="#" className="hover:underline">Olahraga</a></li>
            <li><a href="#" className="hover:underline">Hiburan</a></li>
            <li><a href="#" className="hover:underline">Teknologi</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
