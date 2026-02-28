const Produk = (props) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition text-center">
      <h3 className="text-xl font-bold text-gray-800">{props.nama}</h3>
      <p className="text-gray-500 mb-4 font-medium">Harga: Rp {props.harga}</p>
      <button onClick={props.onBeli} className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-lg transition-all active:scale-95 w-full">Tambah Keranjang</button>
    </div>
  )
}

export default Produk;