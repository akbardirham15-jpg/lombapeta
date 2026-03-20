import React, { useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate, Navigate } from 'react-router-dom';

// ==========================================
// 1. LOGIN MULTI-ROLE
// ==========================================
const Login = ({ setAuth }: { setAuth: any }) => {
  const [role, setRole] = useState('siswa');
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 animate-in fade-in duration-700 font-sans">
      <div className="bg-white w-full max-w-md p-10 rounded-[50px] border border-slate-100 shadow-2xl space-y-8 text-center">
        <div className="text-5xl mb-4">🔐</div>
        <h2 className="text-3xl font-black text-slate-800 tracking-tighter italic">Masuk LombaPeta</h2>
        <div className="flex bg-slate-100 p-1.5 rounded-2xl gap-2">
          {['siswa', 'penerbit', 'admin'].map((r) => (
            <button key={r} onClick={() => setRole(r)} className={`flex-1 py-2 rounded-xl text-[10px] font-black uppercase transition ${role === r ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}>{r}</button>
          ))}
        </div>
        <form onSubmit={(e) => { e.preventDefault(); setAuth(role); role === 'siswa' ? navigate('/profil') : navigate('/admin'); }} className="space-y-4 text-left">
          <input type="email" placeholder="Email" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-medium" required />
          <input type="password" placeholder="Password" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500" required />
          <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black shadow-xl shadow-blue-200 hover:scale-[1.02] transition">Masuk Sekarang 🚀</button>
        </form>
      </div>
    </div>
  );
};

// ==========================================
// 2. SIDEBAR DASHBOARD
// ==========================================
const Sidebar = ({ role }: { role: string }) => {
  const location = useLocation();
  const menu = [
    { name: 'Dashboard', path: '/admin', icon: '📊', show: role === 'admin' },
    { name: 'Verifikasi Lomba', path: '/admin/verifikasi', icon: '📋', show: role === 'admin' },
    { name: 'Lomba Saya', path: '/admin/penerbit', icon: '📁', show: role === 'penerbit' || role === 'admin' },
    { name: 'Tambah Lomba', path: '/admin/tambah', icon: '➕', show: role === 'penerbit' || role === 'admin' },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 min-h-screen sticky top-0">
      <div className="p-8 border-b border-slate-100 font-black text-2xl text-blue-600 italic tracking-tighter">📍 LombaPeta</div>
      <nav className="flex-1 p-4 space-y-2">
        {menu.filter(m => m.show).map((item) => (
          <Link key={item.name} to={item.path} className={`flex items-center gap-3 p-4 rounded-2xl transition ${location.pathname === item.path ? 'bg-blue-50 text-blue-600 font-bold shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}>
            <span>{item.icon}</span> {item.name}
          </Link>
        ))}
      </nav>
      <div className="p-6 border-t border-slate-100"><Link to="/" className="text-red-500 font-bold text-sm flex items-center gap-2">🚪 Logout</Link></div>
    </aside>
  );
};

// ==========================================
// 3. LANDING & KUIS (3 STEP)
// ==========================================
const LandingPage = () => {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  if (step > 0 && step < 4) return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-10 animate-in fade-in zoom-in duration-300">
      <div className="flex gap-4 mb-10">
        {[1, 2, 3].map(i => <span key={i} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${step >= i ? 'bg-blue-600 text-white' : 'bg-slate-200'}`}>{step > i ? '✓' : i}</span>)}
      </div>
      <h2 className="text-4xl font-black mb-10 text-slate-800 tracking-tighter italic">
        {step === 1 ? 'Pilih Jenjang Sekolah' : step === 2 ? 'Minat Bidang Lomba' : 'Level Pengalaman'}
      </h2>
      <div className="grid grid-cols-2 gap-6 w-full max-w-3xl">
        {step === 1 && ['SMP', 'SMA'].map(v => <button key={v} onClick={() => setStep(2)} className="bg-white p-16 rounded-[40px] border-2 border-slate-100 hover:border-blue-600 transition text-2xl font-black">{v}</button>)}
        {step === 2 && ['Sains', 'Seni', 'Olahraga', 'Teknologi'].map(v => <button key={v} onClick={() => setStep(3)} className="bg-white p-10 rounded-3xl border border-slate-100 hover:border-blue-600 font-bold transition">{v}</button>)}
        {step === 3 && ['Pemula', 'Juara'].map(v => <button key={v} onClick={() => navigate('/results')} className="bg-white p-12 rounded-[40px] border border-slate-100 hover:border-blue-600 font-black transition col-span-2">{v}</button>)}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <nav className="h-20 border-b border-slate-100 flex items-center justify-between px-20 sticky top-0 bg-white/80 backdrop-blur-md z-50">
        <div className="text-2xl font-black text-blue-600 italic tracking-tighter">📍 LombaPeta</div>
        <div className="flex gap-6"><Link to="/login" className="px-6 py-2.5 font-bold text-slate-400">Portal Admin</Link><button onClick={() => setStep(1)} className="bg-blue-600 text-white px-8 py-2.5 rounded-full font-bold shadow-xl shadow-blue-100 hover:scale-105 transition">Daftar Sekarang</button></div>
      </nav>
      <main className="flex flex-col items-center pt-32 text-center px-10">
        <h1 className="text-7xl font-black text-slate-900 mb-6 tracking-tighter leading-tight italic underline decoration-blue-600">Temukan Prestasimu</h1>
        <p className="text-xl text-slate-400 mb-12 max-w-2xl italic leading-relaxed font-sans">Platform verifikasi lomba pelajar paling terpercaya di Indonesia.</p>
        <button onClick={() => setStep(1)} className="bg-blue-600 text-white px-12 py-5 rounded-[30px] font-black text-xl shadow-2xl shadow-blue-200 hover:scale-110 transition active:scale-95">Temukan Lomba Kamu →</button>
      </main>
    </div>
  );
};

// ==========================================
// 4. HASIL CARI & DETAIL (SISWA)
// ==========================================
const ResultPage = () => (
  <div className="min-h-screen bg-slate-50 animate-in fade-in duration-500">
    <nav className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-10 sticky top-0 z-50"><Link to="/" className="text-2xl font-black text-blue-600 italic tracking-tighter">📍 LombaPeta</Link></nav>
    <div className="max-w-7xl mx-auto p-10 grid grid-cols-4 gap-10">
      <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm h-fit space-y-6">
        <h3 className="font-black text-slate-800">Filter Lomba 🔍</h3>
        <input type="text" placeholder="Cari..." className="w-full p-3 bg-slate-50 border border-slate-100 rounded-xl outline-none" />
        <div className="space-y-4 pt-4 border-t border-slate-100">
           <label className="flex items-center gap-3 text-sm font-bold"><input type="checkbox" defaultChecked /> Gratis</label>
           <label className="flex items-center gap-3 text-sm font-bold"><input type="checkbox" /> Nasional</label>
        </div>
      </div>
      <div className="col-span-3 grid grid-cols-2 gap-8">
        {[1, 2].map(i => (
          <div key={i} className="bg-white rounded-[40px] border border-slate-100 shadow-sm overflow-hidden hover:scale-[1.02] transition">
            <div className="h-44 bg-slate-100 flex items-center justify-center text-5xl">🔬</div>
            <div className="p-8 space-y-4">
              <h3 className="font-black text-slate-800 text-lg">Olimpiade Sains Nasional 2024</h3>
              <div className="flex justify-between items-center pt-6 border-t border-slate-50 mt-4"><span className="text-[10px] font-black text-green-600 italic uppercase">SKOR: 98/100</span><Link to="/lomba/1" className="bg-blue-600 text-white px-6 py-2 rounded-xl text-xs font-bold shadow-lg shadow-blue-50">Detail</Link></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const DetailLomba = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-20 animate-in fade-in duration-1000">
      <div className="p-16 bg-blue-50 rounded-[60px] text-7xl mb-10">🔬</div>
      <h1 className="text-6xl font-black mb-4 tracking-tighter italic">OSN Tingkat SMA 2024</h1>
      <p className="text-slate-400 italic mb-10">Lomba terverifikasi aman oleh tim LombaPeta.</p>
      <button onClick={() => navigate('/payment')} className="w-full max-w-md bg-blue-600 text-white py-6 rounded-[35px] font-black text-2xl shadow-2xl shadow-blue-200">DAFTAR SEKARANG 🚀</button>
    </div>
  );
};

// ==========================================
// 5. PAYMENT & QRIS 📸
// ==========================================
const PaymentPage = () => {
  const [showQR, setShowQR] = useState(false);
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 animate-in fade-in duration-500">
      <div className="bg-white w-full max-w-xl p-10 rounded-[50px] border border-slate-100 shadow-2xl space-y-8 text-center">
        <h2 className="text-3xl font-black italic">Selesaikan Pembayaran</h2>
        <div className="bg-blue-600 p-8 rounded-[35px] text-white flex justify-between items-center"><span className="text-xs font-black uppercase opacity-60 tracking-widest">Total Bayar</span><span className="text-3xl font-black tracking-tighter">Rp 50.000</span></div>
        <button onClick={() => setShowQR(true)} className="w-full p-4 rounded-2xl border-2 border-blue-600 bg-blue-50 text-blue-600 font-black">PILIH QRIS 📸</button>
        {showQR && (
          <div className="p-10 border-4 border-blue-600 rounded-[40px] flex flex-col items-center gap-4 animate-in slide-in-from-top-4">
             <div className="w-40 h-40 bg-slate-800 rounded-2xl flex flex-wrap p-2 shadow-inner">{[...Array(16)].map((_, i) => (<div key={i} className={`w-8 h-8 ${Math.random() > 0.5 ? 'bg-white' : 'bg-black'}`}></div>))}</div>
             <p className="text-[10px] font-bold text-slate-400 italic">Scan QR untuk konfirmasi pendaftaran</p>
          </div>
        )}
        <button onClick={() => { alert("Pembayaran Sukses!"); navigate('/profil'); }} className="w-full bg-blue-600 text-white py-5 rounded-3xl font-black text-xl shadow-2xl shadow-blue-200">SAYA SUDAH BAYAR ✅</button>
      </div>
    </div>
  );
};

const ProfilUser = () => (
  <div className="min-h-screen bg-white p-20 space-y-10 animate-in slide-in-from-top-4">
    <div className="max-w-4xl mx-auto"><h1 className="text-6xl font-black italic tracking-tighter decoration-blue-600 underline">Halo Budi Santoso! 👋</h1><p className="text-slate-400 font-medium italic mt-4">Pendaftaranmu berhasil terverifikasi.</p></div>
    <div className="max-w-4xl mx-auto h-96 bg-blue-600 rounded-[60px] flex items-center justify-center text-white text-3xl font-black shadow-2xl italic animate-pulse">🔭 Persiapan OSN 2024</div>
  </div>
);

// ==========================================
// 6. AREA ADMIN & FORM TAMBAH (SESUAI GAMBAR)
// ==========================================
const AdminDashboard = () => (<div className="p-10 animate-in fade-in"><h2 className="text-3xl font-black mb-10 italic">Dashboard Admin 📊</h2><div className="grid grid-cols-4 gap-6"><div className="bg-white p-8 rounded-[40px] text-center border shadow-sm"><p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Antrean</p><p className="text-5xl font-black text-blue-600">12</p></div></div></div>);

const VerifikasiLomba = () => (
  <div className="p-10 animate-in slide-in-from-bottom-6">
    <h2 className="text-3xl font-black mb-8 italic">Verifikasi Pending 📋</h2>
    <div className="bg-white rounded-[40px] border border-slate-100 overflow-hidden shadow-sm"><table className="w-full text-left border-collapse"><thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b"><th className="px-8 py-6">Nama Lomba</th><th className="px-8 py-6 text-center">Status</th><th className="px-8 py-6 text-right">Aksi</th></thead><tbody><tr><td className="px-8 py-8 font-black text-sm">Olimpiade Sains 2024</td><td className="px-8 py-8 text-center text-green-600 font-black text-[10px]">TERVERIFIKASI</td><td className="px-8 py-8 text-right font-bold text-xs"><button className="bg-green-500 text-white px-6 py-2 rounded-2xl shadow-lg shadow-green-100 transition">Setujui</button></td></tr></tbody></table></div>
  </div>
);

const PenerbitLomba = () => (<div className="p-10"><h2 className="text-3xl font-black mb-10 italic underline">Lomba Saya 📁</h2><div className="bg-white rounded-[40px] p-20 border border-slate-100 text-slate-400 italic text-center font-black">Lomba Anda Sedang Diverifikasi.</div></div>);

const FormTambahLomba = () => (
  <div className="p-10 max-w-5xl mx-auto animate-in fade-in pb-20">
    <div className="bg-blue-50 border border-blue-100 p-6 rounded-[30px] flex gap-4 mb-8">
      <span className="text-2xl">🛡️</span>
      <p className="text-blue-600 text-xs font-black uppercase tracking-widest leading-relaxed">Proses Verifikasi Ketat. Lomba yang meminta biaya pendaftaran ke rekening pribadi akan diteliti lebih lanjut.</p>
    </div>
    <div className="bg-white p-12 rounded-[50px] border border-slate-100 shadow-xl space-y-10">
      <div className="space-y-4">
        <h3 className="font-black text-xl italic border-l-8 border-blue-600 pl-4 leading-none">1. Informasi Dasar Lomba</h3>
        <input type="text" className="w-full p-5 bg-slate-50 border border-slate-100 rounded-[25px] outline-none font-bold" placeholder="Nama Lomba..." />
        <div className="grid grid-cols-2 gap-4">
          <input type="text" placeholder="Penyelenggara" className="w-full p-5 bg-slate-50 rounded-[25px] font-bold" />
          <input type="text" placeholder="Biaya Pendaftaran" className="w-full p-5 bg-slate-50 rounded-[25px] font-bold" />
        </div>
      </div>
      <div className="space-y-4">
        <h3 className="font-black text-xl italic border-l-8 border-blue-600 pl-4 leading-none">2. Transparansi</h3>
        <textarea rows={5} className="w-full p-5 bg-slate-50 rounded-[25px] outline-none font-bold italic" placeholder="Deskripsi Singkat..."></textarea>
      </div>
      <button className="w-full bg-blue-600 text-white py-6 rounded-[35px] font-black text-xl shadow-2xl shadow-blue-200 hover:scale-105 transition">Kirim Informasi Lomba 🚀</button>
    </div>
  </div>
);


// 7. MAIN APP (ROUTING)
export default function App() {
  const [auth, setAuth] = useState<string | null>(null);

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login setAuth={setAuth} />} />
      <Route path="/results" element={<ResultPage />} />
      <Route path="/lomba/:id" element={<DetailLomba />} />
      <Route path="/payment" element={<PaymentPage />} />
      <Route path="/profil" element={auth === 'siswa' ? <ProfilUser /> : <Navigate to="/login" />} />
      
      <Route path="/admin/*" element={
        (auth === 'admin' || auth === 'penerbit') ? (
          <div className="flex bg-slate-50 min-h-screen font-sans">
            <Sidebar role={auth} />
            <div className="flex-1 overflow-y-auto">
              <Routes>
                <Route path="/" element={<AdminDashboard />} />
                <Route path="/verifikasi" element={auth === 'admin' ? <VerifikasiLomba /> : <Navigate to="/admin" />} />
                <Route path="/penerbit" element={<PenerbitLomba />} />
                <Route path="/tambah" element={<FormTambahLomba />} />
              </Routes>
            </div>
          </div>
        ) : <Navigate to="/login" />
      } />
    </Routes>
  );
}