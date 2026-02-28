import { useState } from "react";

const FormPendaftaran = () => {
  // JAVASCRIPT: State untuk menampung data form
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [jurusan, setJurusan] = useState("IPA");
  const [sudahDaftar, setSudahDaftar] = useState(false);

  // FUNGSI: Menangani saat tombol submit diklik
  const handleSimpan = (e) => {
    e.preventDefault(); // Mencegah halaman reload
    
    // KONDISI: Validasi sederhana
    if (nama === "" || email === "") {
      alert("Waduh, isi dulu nama dan emailnya ya!");
      return;
    }

    console.log("Data Pendaftar:", { nama, email, jurusan });
    setSudahDaftar(true);
  };

  // KONDISI: Jika sudah daftar, tampilkan pesan sukses saja
  if (sudahDaftar) {
    return (
      <div className="bg-green-100 p-8 rounded-2xl text-center border-2 border-green-200">
        <h3 className="text-2xl font-bold text-green-700">Pendaftaran Berhasil! ✅</h3>
        <p className="text-green-600 mt-2">Halo {nama}, tim admin kami akan segera menghubungi email {email}.</p>
        <button 
          onClick={() => setSudahDaftar(false)}
          className="mt-4 text-sm text-green-700 underline"
        >
          Daftar lagi?
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 max-w-lg mx-auto">
      <h3 className="text-2xl font-bold mb-6 text-gray-800">Formulir Siswa Baru</h3>
      
      <form onSubmit={handleSimpan} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Nama Lengkap</label>
          <input 
            type="text" 
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
            placeholder="Masukkan nama sesuai ijazah"
            value={nama}
            onChange={(e) => setNama(e.target.value)} // JAVASCRIPT: Menangkap ketikan
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Email Aktif</label>
          <input 
            type="email" 
            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition"
            placeholder="contoh@gmail.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Pilihan Jurusan</label>
          <select 
            className="w-full p-3 border rounded-xl bg-white"
            value={jurusan}
            onChange={(e) => setJurusan(e.target.value)}
          >
            <option value="IPA">IPA (Sains)</option>
            <option value="IPS">IPS (Sosial)</option>
            <option value="Bahasa">Bahasa & Budaya</option>
          </select>
        </div>

        <button 
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95"
        >
          Kirim Pendaftaran
        </button>
      </form>
    </div>
  );
};

export default FormPendaftaran;