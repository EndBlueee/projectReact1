import { daftarBerita } from "../data/berita";

const Berita = () => {
  return (
    <div className="container mx-auto py-20 px-4">
      <h2 className="text-3xl font-bold mb-8 text-center text-blue-900">
        Semua Berita Sekolah
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {daftarBerita.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border">
            <span className="text-xs font-bold text-blue-500">{item.kategori}</span>
            <h4 className="text-xl font-bold mt-2">{item.judul}</h4>
            <p className="text-gray-600 mt-2 text-sm">{item.isi}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Berita;