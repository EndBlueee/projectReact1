import { useState } from "react";

const Kontak = () => {
  const [kirim, setKirim] = useState(false);
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [pesan, setPesan] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nama && email && pesan) {
      setKirim(true);
      // Di sini biasanya data dikirim ke email atau database
      setNama("");
      setEmail("");
      setPesan("");
    } else {
      alert("Mohon isi semua field");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-blue-900 mb-2">Hubungi Kami</h2>
          <p className="text-gray-600">Punya pertanyaan? Kami siap membantu Anda.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-8 md:p-12 rounded-3xl shadow-xl">
          {/* Kolom Kiri: Info Kontak */}
          <div className="space-y-8">
            <div>
              <h4 className="text-xl font-bold text-blue-800 mb-4">Informasi Sekolah</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <span className="text-2xl">📍</span>
                  <p className="text-gray-600">Jl. Teknologi Digital No. 101, Kota Depok, Jawa Barat</p>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-2xl">📞</span>
                  <p className="text-gray-600">(021) 1234-5678</p>
                </div>
                <div className="flex items-start gap-4">
                  <span className="text-2xl">✉️</span>
                  <p className="text-gray-600">info@smadigital1.sch.id</p>
                </div>
              </div>
            </div>

            {/* Placeholder Peta */}
            <div className="w-full h-48 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-400 italic">
              [ Integrasi Google Maps di sini ]
            </div>
          </div>

          {/* Kolom Kanan: Form Pesan */}
          <div>
            {kirim ? (
              <div className="bg-green-50 p-8 rounded-2xl text-center border border-green-200">
                <span className="text-4xl">📩</span>
                <h4 className="text-xl font-bold text-green-700 mt-4">Pesan Terkirim!</h4>
                <p className="text-green-600 text-sm mt-2">Terima kasih, kami akan segera membalas pesan Anda.</p>
                <button 
                  onClick={() => setKirim(false)}
                  className="mt-4 text-sm text-green-700 underline"
                >
                  Kirim pesan lagi?
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Nama Lengkap" 
                  className="w-full p-4 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                />
                <input 
                  type="email" 
                  placeholder="Email Anda" 
                  className="w-full p-4 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <textarea 
                  placeholder="Pesan Anda..." 
                  rows="4" 
                  className="w-full p-4 bg-gray-50 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500" 
                  value={pesan}
                  onChange={(e) => setPesan(e.target.value)}
                ></textarea>
                <button type="submit" className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-100">
                  Kirim Pesan Sekarang
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Kontak;