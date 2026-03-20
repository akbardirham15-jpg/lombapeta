import { Link, useLocation } from 'react-router-dom';
const AdminDashboard = () => {
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-xl font-bold text-blue-600 flex items-center gap-2">
            <span className="p-2 bg-blue-100 rounded-lg">📍</span> LombaPeta <span className="text-[10px] bg-blue-50 px-2 py-1 rounded text-blue-500">Admin</span>
          </h1>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link className="flex items-center gap-3 p-3 bg-blue-50 text-blue-600 rounded-xl font-medium">
            <span>📊</span> Dashboard
          </Link>
          <Link  className="flex items-center gap-3 p-3 text-slate-500 hover:bg-slate-50 rounded-xl transition">
            <span>📋</span> Verifikasi Lomba
          </Link>
           <Link className="flex items-center gap-3 p-3 text-slate-500 hover:bg-slate-50 rounded-xl transition">
            <span>⚙️</span> Pengaturan
          </Link>
        </nav>
        <div className="p-4 border-t border-slate-100">
          <button className="flex items-center gap-3 p-3 text-red-500 w-full hover:bg-red-50 rounded-xl transition">
            <span>🚪</span> Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Navbar */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div className="relative w-96">
            <input 
              type="text" 
              placeholder="Cari ID atau nama..." 
              className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500"
            />
            <span className="absolute left-3 top-2.5 opacity-40 text-sm">🔍</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 bg-slate-100 rounded-full relative">🔔<span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span></button>
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">AD</div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">Selamat Datang, Admin Peta👋</h2>
            <p className="text-slate-500">Kelola dan monitor semua kompetisi yang masuk di platform.</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-4 gap-6">
            {[
              { label: 'Antrean Menunggu', value: '12', color: 'blue', icon: '⏳' },
              { label: 'Disetujui (Bulan Ini)', value: '48', color: 'green', icon: '✅', sub: '+12% dari bulan lalu' },
              { label: 'Total Aktif', value: '156', color: 'orange', icon: '🏆' },
              { label: 'Total Pengguna', value: '2.3K', color: 'purple', icon: '👥', sub: '+5% minggu ini' }
            ].map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden">
                <div className={`text-${stat.color}-500 font-semibold mb-2`}>{stat.label}</div>
                <div className="text-4xl font-bold text-slate-800">{stat.value}</div>
                {stat.sub && <div className="text-xs text-green-500 mt-2 font-medium">{stat.sub}</div>}
                <div className="absolute right-4 top-4 text-2xl opacity-20">{stat.icon}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6">
            {/* Chart Area Placeholder */}
            <div className="col-span-2 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm min-h-[300px] flex flex-col items-center justify-center text-slate-400">
              <span className="text-4xl mb-4">📈</span>
              <p>Grafik area akan ditampilkan di sini</p>
            </div>
            
            {/* Populer Category */}
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="font-bold text-slate-800 mb-6">Kategori Populer</h3>
              <div className="space-y-4">
                {['Sains', 'Seni', 'Olahraga', 'Teknologi'].map((cat, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">{cat}</span>
                      <span className="text-slate-400">{45 - (i*3)}%</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-full" style={{ width: `${45 - (i*3)}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;