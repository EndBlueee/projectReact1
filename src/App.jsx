import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Berita from "./pages/Berita"; 
import Tentang from "./pages/Tentang";
import Kontak from "./pages/Kontak";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar /> {/* Navbar muncul di semua halaman */}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/berita" element={<Berita />} />
        <Route path="/tentang" element={<Tentang />} />
        <Route path="/kontak" element={<Kontak />} />
      </Routes>

      <footer className="py-10 text-center text-gray-400 text-sm">
        © 2026 SMA Digital 1 - Depok, Jawa Barat
      </footer>
    </div>
  );
};

export default App;