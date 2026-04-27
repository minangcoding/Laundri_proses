import { useState, useEffect } from 'react';

// Urutan proses laundry (Single Source of Truth)
export const STATUS_LAYERS = ["Antrean", "Dicuci", "Disetrika", "Siap Diambil", "Selesai"];

export const useLaundryOrders = () => {
  const [orders, setOrders] = useState([]);

  // 1. Ambil data dari LocalStorage saat pertama kali aplikasi dibuka
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('laundry_orders') || '[]');
    setOrders(saved);
  }, []);

  // 2. Simpan otomatis ke LocalStorage setiap kali ada perubahan pada state 'orders'
  useEffect(() => {
    localStorage.setItem('laundry_orders', JSON.stringify(orders));
  }, [orders]);

  // 3. Fungsi untuk menambah pesanan baru
// Di dalam useLaundry.js, update fungsi addOrder saja:
  const addOrder = (newOrder) => {
    const orderData = {
      ...newOrder,
      id: `ORD-${Date.now()}`,
      status: "Antrean",
      createdAt: new Date().toISOString()
      // total harga sudah kita hitung di komponen POS nanti
    };
    
    setOrders(prevOrders => [...prevOrders, orderData]);
  };

  // 4. Fungsi untuk memperbarui status (naik ke level berikutnya)
  const updateOrderStatus = (orderId) => {
    setOrders(prevOrders => 
      prevOrders.map(order => {
        if (order.id === orderId) {
          const currentIndex = STATUS_LAYERS.indexOf(order.status);
          
          // Cari status berikutnya, jika sudah 'Selesai' maka tetap 'Selesai'
          const nextStatus = currentIndex < STATUS_LAYERS.length - 1 
            ? STATUS_LAYERS[currentIndex + 1] 
            : order.status;
          
          return { ...order, status: nextStatus };
        }
        return order;
      })
    );
  };

  // 5. Ekspor semua variabel dan fungsi agar bisa dipakai di POS.jsx atau Tracking.jsx
  return { 
    orders, 
    setOrders, 
    updateOrderStatus, 
    addOrder 
  };
};