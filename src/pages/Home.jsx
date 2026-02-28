import { useState } from "react";
import { daftarBerita } from "../data/berita";
import StatCard from "../components/StatCard";
import FormPendaftaran from "../components/FormPendaftaran";

const Home = () => {
  const [filter, setFilter] = useState("Semua");
  const beritaTerfilter = filter === "Semua" ? daftarBerita : daftarBerita.filter(item => item.kategori === filter);

  const dataStatistik = [
    { id: 1, angka: "1.200+", label: "Siswa Aktif", ikon: "👨‍🎓" },
    { id: 2, angka: "85", label: "Guru Ahli", ikon: "👩‍🏫" },
    { id: 3, angka: "42", label: "Ruang Kelas", ikon: "🏫" },
    { id: 4, angka: "A", label: "Akreditasi", ikon: "🏆" },
  ];

  return (
    <>
      <header className="bg-blue-800 py-20 text-white text-center">
        <h2 className="text-5xl font-extrabold mb-4">Masa Depan Dimulai di Sini</h2>
        <p className="text-blue-100 text-lg">Sekolah Berbasis Teknologi & Karakter</p>
      </header>

      <main className="container mx-auto py-12 px-4">
        <section className="-mt-16 mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {dataStatistik.map((item) => (
              <StatCard key={item.id} {...item} />
            ))}
          </div>
        </section>

        {/* Konten berita dan filter */}
        <section className="mb-20">
          <div className="flex justify-between items-center mb-10">
            <h3 className="text-3xl font-bold text-gray-800">Berita Terkini</h3>
            <div className="flex gap-2">
              {["Semua", "Akademik", "Prestasi", "Kegiatan"].map(kat => (
                <button 
                  key={kat} 
                  onClick={() => setFilter(kat)} 
                  className={`px-4 py-2 rounded-full font-medium transition ${
                    filter === kat 
                      ? "bg-blue-600 text-white" 
                      : "bg-white border border-gray-300 text-gray-700 hover:border-blue-500"
                  }`}
                >
                  {kat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {beritaTerfilter.map((news) => (
              <div 
                key={news.id} 
                className={`bg-white p-6 rounded-2xl border-l-4 shadow-sm hover:shadow-lg transition ${
                  news.penting ? "border-l-red-500 border border-gray-100" : "border-l-blue-500 border border-gray-100"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">{news.kategori}</span>
                  {news.penting && <span className="text-sm font-bold text-red-500">🔴 Penting</span>}
                </div>
                <h4 className="font-bold text-lg text-gray-800 mb-2">{news.judul}</h4>
                <p className="text-sm text-gray-600 mb-3">{news.isi}</p>
                <p className="text-xs text-gray-400">{news.tanggal}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section Pendaftaran */}
        <section className="bg-blue-50 py-16 px-8 rounded-3xl mb-12">
          <h3 className="text-3xl font-bold text-center text-blue-900 mb-8">Daftar Siswa Baru Sekarang</h3>
          <FormPendaftaran />
        </section>
      </main>
    </>
  );
};

export default Home;