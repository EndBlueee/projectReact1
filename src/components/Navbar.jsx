import { Link } from "react-router-dom"; // 1. Wajib import ini

const Navbar = () => {
  return (
    <nav className="bg-blue-900 text-white p-4 sticky top-0 z-50 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        {/* Bungkus logo dengan Link supaya kalau diklik balik ke Home */}
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-white p-1 rounded-full">
            <span className="text-blue-900 font-black text-xl">SD</span>
          </div>
          <h1 className="text-xl font-bold tracking-tighter">SMA DIGITAL 1</h1>
        </Link>

        <ul className="flex gap-6 text-sm font-medium">
          {/* 2. Ganti li menjadi Link to="..." */}
          <li>
            <Link to="/" className="hover:text-blue-300 transition">Beranda</Link>
          </li>
          <li>
            <Link to="/berita" className="hover:text-blue-300 transition">Berita</Link>
          </li>
          <li>
            <Link to="/tentang" className="hover:text-blue-300 transition">Tentang Kami</Link>
          </li>
          <li>
            <Link to="/kontak" className="hover:text-blue-300 transition">Kontak</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;