import { useState } from 'react';
import POS from './pages/POS';
import Tracking from './pages/Tracking';

function App() {
  const [view, setView] = useState('POS'); // State untuk pindah halaman

  return (
    <div className="min-h-screen bg-gray-50 text-slate-900">
      <nav className="bg-white border-b p-4 flex justify-between items-center shadow-sm">
        <h1 className="text-xl font-bold text-blue-800">Laundry Pintar 🧺</h1>
        <div className="flex gap-4">
          <button 
            onClick={() => setView('POS')}
            className={`px-4 py-2 rounded-lg ${view === 'POS' ? 'bg-blue-100 text-blue-700' : ''}`}
          >
            Kasir (Input)
          </button>
          <button 
            onClick={() => setView('Tracking')}
            className={`px-4 py-2 rounded-lg ${view === 'Tracking' ? 'bg-blue-100 text-blue-700' : ''}`}
          >
            Produksi (Status)
          </button>
        </div>
      </nav>
      
      <main className="p-4">
        {view === 'POS' ? <POS /> : <Tracking />}
      </main>
    </div>
  );
}

export default App;