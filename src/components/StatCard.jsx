const StatCard = ({ angka, label, ikon }) => {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300">
      <div className="text-4xl mb-4">{ikon}</div>
      <h4 className="text-4xl font-black text-blue-900 mb-1">{angka}</h4>
      <p className="text-gray-500 font-medium uppercase tracking-wider text-xs">{label}</p>
    </div>
  );
};

export default StatCard;