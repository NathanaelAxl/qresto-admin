import { useState } from 'react';
import { initialOrders } from './data/mockOrders';
import { LayoutDashboard, CheckCircle, Clock, ChefHat, Bell } from 'lucide-react';

function App() {
  const [orders, setOrders] = useState(initialOrders);

  // Fungsi untuk mengubah status pesanan (Simulasi sebelum ada API)
  const updateStatus = (id, newStatus) => {
    setOrders(orders.map(order => 
      order.id === id ? { ...order, status: newStatus } : order
    ));
  };

  return (
    <div className="flex h-screen bg-light font-sans">
      {/* SIDEBAR KIRI */}
      <aside className="w-64 bg-dark text-white p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-primary p-2 rounded-lg">
            <LayoutDashboard size={24} color="white" />
          </div>
          <h1 className="text-xl font-bold tracking-wider">QRESTO<span className="text-primary">.CMS</span></h1>
        </div>
        
        <nav className="flex flex-col gap-4">
          <a href="#" className="flex items-center gap-3 bg-primary text-white p-3 rounded-lg font-medium transition-all shadow-md shadow-primary/20">
            <Clock size={20} /> Order Masuk
          </a>
          <a href="#" className="flex items-center gap-3 hover:bg-gray-800 text-gray-300 p-3 rounded-lg font-medium transition-all">
            <CheckCircle size={20} /> Summary
          </a>
        </nav>
      </aside>

      {/* KONTEN UTAMA KANAN */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* HEADER */}
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-dark">Daftar Pesanan</h2>
            <p className="text-gray-500 text-sm mt-1">Pantau pesanan masuk secara live</p>
          </div>
          <button className="relative bg-white p-3 rounded-full shadow-sm hover:shadow-md transition-all border border-gray-100">
            <Bell size={24} className="text-dark" />
            <span className="absolute top-2 right-2 bg-red-500 w-3 h-3 rounded-full border-2 border-white"></span>
          </button>
        </header>

        {/* GRID KARTU PESANAN */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map((order) => (
            <div key={order.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
              
              {/* Bagian Atas Kartu (Header) */}
              <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <div>
                  <h3 className="font-bold text-lg text-dark">{order.table}</h3>
                  <p className="text-xs text-gray-500 font-medium">{order.id} • {order.time}</p>
                </div>
                <StatusBadge status={order.status} />
              </div>

              {/* Bagian Tengah Kartu (Daftar Menu) */}
              <div className="p-4 flex-1">
                <ul className="space-y-3 mb-4">
                  {order.items.map((item, idx) => (
                    <li key={idx} className="flex justify-between text-sm">
                      <span className="font-medium text-dark">
                        <span className="text-primary font-bold mr-2">{item.qty}x</span>
                        {item.name}
                      </span>
                      <span className="text-gray-600 font-medium">Rp {(item.price * item.qty).toLocaleString('id-ID')}</span>
                    </li>
                  ))}
                </ul>
                
                {/* Bagian Catatan */}
                {order.notes !== "-" && (
                  <div className="bg-gray-100 text-gray-700 p-3 rounded-lg text-sm mb-4 border border-gray-200">
                    <span className="font-bold block mb-1 text-dark">📝 Catatan:</span>
                    {order.notes}
                  </div>
                )}
              </div>

              {/* Bagian Bawah Kartu (Total & Tombol Aksi) */}
              <div className="p-4 bg-gray-50 border-t border-gray-100">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-gray-500 text-sm font-bold">Total Tagihan</span>
                  <span className="text-xl font-black text-primary">Rp {order.total.toLocaleString('id-ID')}</span>
                </div>
                
                {/* Tombol berubah sesuai status */}
                {order.status === 'pending' && (
                  <button 
                    onClick={() => updateStatus(order.id, 'processing')}
                    className="w-full bg-dark hover:bg-black text-white py-3 rounded-lg flex justify-center items-center gap-2 transition-colors font-bold text-sm"
                  >
                    <ChefHat size={18} /> Proses Pesanan
                  </button>
                )}
                {order.status === 'processing' && (
                  <button 
                    onClick={() => updateStatus(order.id, 'completed')}
                    className="w-full bg-primary hover:bg-[#00700a] text-white py-3 rounded-lg flex justify-center items-center gap-2 transition-colors font-bold text-sm shadow-md shadow-primary/30"
                  >
                    <CheckCircle size={18} /> Selesaikan Pesanan
                  </button>
                )}
                {order.status === 'completed' && (
                  <div className="w-full bg-gray-200 text-gray-500 py-3 rounded-lg flex justify-center items-center gap-2 font-bold text-sm cursor-not-allowed">
                    Pesanan Selesai
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

// Komponen Pembantu untuk Label Status
function StatusBadge({ status }) {
  if (status === 'pending') {
    return <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold border border-yellow-200">Menunggu</span>;
  }
  if (status === 'processing') {
    return <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold border border-blue-200">Diproses</span>;
  }
  return <span className="bg-green-100 text-primary px-3 py-1 rounded-full text-xs font-bold border border-green-200">Selesai</span>;
}

export default App;