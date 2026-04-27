// src/pages/Tracking.jsx
import { CheckCircle, ArrowRightCircle } from 'lucide-react';
import { useLaundryOrders, STATUS_LAYERS } from '../hooks/useLaundry';

const Tracking = () => {
  const { orders, updateOrderStatus } = useLaundryOrders();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Status Produksi Laundry</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {orders.length === 0 ? (
          <p className="text-gray-500 italic">Belum ada pesanan aktif.</p>
        ) : (
          orders.map((order) => (
// Ganti bagian di dalam orders.map pada file Tracking.jsx
<div key={order.id} className="bg-white p-5 rounded-xl shadow-sm border-l-4 border-l-blue-600 border-gray-200">
  <div className="flex justify-between items-start mb-2">
    <div>
      <h3 className="font-bold text-lg">{order.customerName}</h3>
      <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">{order.serviceType}</p>
    </div>
    <span className="text-right text-sm font-bold text-gray-800">
      Rp {order.totalPrice?.toLocaleString()}
    </span>
  </div>
  
  <p className="text-sm text-gray-500 mb-4">{order.id} • {order.weight}kg</p>
  
  {/* Tombol Update Status tetap sama seperti sebelumnya */}
</div>
          ))
        )}
      </div>
    </div>
  );
};

export default Tracking;