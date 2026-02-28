const Tentang = () => {
  const dataGuru = [
    { id: 1, nama: "Budi Santoso, M.Pd", mapel: "Matematika", foto: "👨‍🏫" },
    { id: 2, nama: "Siti Aminah, S.Pd", mapel: "Bahasa Inggris", foto: "👩‍🏫" },
    { id: 3, nama: "Rahmat Hidayat, M.Kom", mapel: "Informatika", foto: "👨‍💻" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Banner Tentang Kami */}
      <section className="bg-blue-50 py-20 text-center">
        <h2 className="text-4xl font-extrabold text-blue-900 mb-4">Mengenal Lebih Dekat</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          SMA Digital 1 berkomitmen melahirkan lulusan yang kompeten di bidang teknologi 
          tanpa melupakan nilai luhur budi pekerti.
        </p>
      </section>

      {/* Daftar Guru */}
      <section className="container mx-auto py-20 px-4">
        <h3 className="text-2xl font-bold text-center mb-12">Tenaga Pendidik Kami</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {dataGuru.map((guru) => (
            <div key={guru.id} className="text-center p-6 border rounded-2xl hover:shadow-lg transition">
              <div className="text-6xl mb-4">{guru.foto}</div>
              <h4 className="font-bold text-lg">{guru.nama}</h4>
              <p className="text-blue-600 text-sm">{guru.mapel}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Tentang;