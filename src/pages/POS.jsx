import { useState, useEffect } from 'react';
import { useLaundryOrders } from '../hooks/useLaundry';

const PRICE_LIST = {
  "Cuci Kering": 5000,
  "Cuci Setrika": 8000,
  "Ekspres": 12000
};

const POS = () => {
  const { addOrder } = useLaundryOrders();
  const [name, setName] = useState('');
  const [weight, setWeight] = useState(0);
  const [service, setService] = useState("Cuci Kering");
  const [total, setTotal] = useState(0);

  // Setiap kali berat atau layanan berubah, hitung ulang totalnya
  useEffect(() => {
    setTotal(weight * PRICE_LIST[service]);
  }, [weight, service]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || weight <= 0) return alert("Mohon lengkapi data!");
    
    addOrder({ 
      customerName: name, 
      weight: weight, 
      serviceType: service,
      totalPrice: total 
    });

    setName('');
    setWeight(0);
    alert("Pesanan Masuk!");
  };

  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100 mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Kasir Laundry</h2>
      
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Nama Pelanggan</label>
          <input 
            type="text" value={name} onChange={(e) => setName(e.target.value)}
            className="w-full border-2 border-gray-100 p-3 rounded-xl focus:border-blue-500 outline-none transition"
            placeholder="Masukkan nama..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Layanan</label>
          <select 
            value={service} onChange={(e) => setService(e.target.value)}
            className="w-full border-2 border-gray-100 p-3 rounded-xl focus:border-blue-500 outline-none"
          >
            {Object.keys(PRICE_LIST).map(item => (
              <option key={item} value={item}>{item} (Rp {PRICE_LIST[item]}/kg)</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">Berat (Kg)</label>
          <input 
            type="number" value={weight} onChange={(e) => setWeight(e.target.value)}
            className="w-full border-2 border-gray-100 p-3 rounded-xl focus:border-blue-500 outline-none"
            placeholder="0"
          />
        </div>

        <div className="bg-blue-50 p-4 rounded-xl">
          <p className="text-sm text-blue-600 font-medium">Estimasi Total</p>
          <p className="text-3xl font-black text-blue-800">Rp {total.toLocaleString()}</p>
        </div>

        <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-lg shadow-blue-200 transition">
          Buat Pesanan
        </button>
      </form>
    </div>
  );
};

export default POS;