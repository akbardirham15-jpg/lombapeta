import React from 'react';
import { Link, useLocation } from 'react-router-dom';
const VerifikasiLomba = () => {
  const dataLomba = [
    { id: '#1001', nama: 'Olimpiade Sains Nasional (OSN) Tingkat SMA 2024', penyelenggara: 'Kementerian Pendidikan dan Kebudayaan RI', jenjang: 'SMA', waktu: 'Hari ini, 10:45', kategori: 'Sains', status: 'Lengkap', statusColor: 'green' },
    { id: '#1002', nama: 'Lomba Esai Nasional Pemuda Inovatif', penyelenggara: 'Universitas Indonesia', jenjang: 'SMA', waktu: 'Hari ini, 10:46', kategori: 'Menulis', status: 'Cek Rekening', statusColor: 'orange' },
    { id: '#1003', nama: 'Olimpiade Matematika ITS 2024', penyelenggara: 'Himpunan Mahasiswa Matematika ITS', jenjang: 'SMP/SMA', waktu: 'Hari ini, 10:47', kategori: 'Matematika', status: 'Bukti Kurang', statusColor: 'red' },
    { id: '#1004', nama: 'Kompetisi Kimia Terapan Nasional', penyelenggara: 'Universitas Gadjah Mada', jenjang: 'SMA', waktu: 'Hari ini, 10:48', kategori: 'Sains', status: 'Lengkap', statusColor: 'green' },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-800">
      {/* Sidebar - Sama seperti dashboard sebelumnya */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-100 font-bold text-xl text-blue-600">📍 LombaPeta</div>
        <nav className="flex-1 p-4 space-y-2">
          <button className="flex items-center gap-3 p-3 w-full text-slate-500 hover:bg-slate-50 rounded-xl transition"><span>📊</span> Dashboard</button>
          <button className="flex items-center gap-3 p-3 w-full bg-blue-50 text-blue-600 rounded-xl font-medium"><span>📋</span> Verifikasi Lomba</button>
          <button className="flex items-center gap-3 p-3 w-full text-slate-500 hover:bg-slate-50 rounded-xl transition"><span>⚙️</span> Pengaturan</button>
        </nav>
      </aside>

      <main className="flex-1 flex flex-col">
        {/* Header Search */}
        <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">
            <h2 className="font-bold text-lg">Verifikasi Lomba - Antrean Pending</h2>
            <div className="flex items-center gap-4">
                <div className="relative w-72">
                    <input type="text" placeholder="Cari ID atau nama..." className="w-full pl-10 pr-4 py-2 bg-slate-100 rounded-full text-sm border-none focus:ring-2 focus:ring-blue-500" />
                    <span className="absolute left-3 top-2.5 opacity-40">🔍</span>
                </div>
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">AD</div>
            </div>
        </header>

        {/* Content */}
        <div className="p-8 space-y-6">
          {/* Summary Cards Kecil */}
          <div className="grid grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl border-2 border-blue-500 shadow-sm relative overflow-hidden">
                <div className="text-blue-600 font-semibold mb-1 flex items-center gap-2"><span className="w-2 h-2 bg-blue-500 rounded-full"></span> Menunggu Verifikasi</div>
                <div className="text-4xl font-bold">12</div>
                <div className="w-full bg-slate-100 h-1 mt-4 rounded-full"><div className="bg-blue-600 h-full w-1/3"></div></div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="text-green-500 font-semibold mb-1 flex items-center gap-2"><span className="w-2 h-2 bg-green-500 rounded-full"></span> Disetujui (Bulan Ini)</div>
                <div className="text-4xl font-bold">48</div>
                <div className="text-xs text-green-500 mt-1">+12% dari bulan lalu</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="text-orange-500 font-semibold mb-1 flex items-center gap-2"><span className="w-2 h-2 bg-orange-500 rounded-full"></span> Ditolak (Bulan Ini)</div>
                <div className="text-4xl font-bold">3</div>
                <div className="text-xs text-slate-400 mt-1">Duplikat/Tidak Valid</div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="text-purple-500 font-semibold mb-1 flex items-center gap-2"><span className="w-2 h-2 bg-purple-500 rounded-full"></span> Total Lomba Aktif</div>
                <div className="text-4xl font-bold">156</div>
                <div className="text-xs text-slate-400 mt-1">Seluruh kategori</div>
            </div>
          </div>

          {/* Table Card */}
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <div className="flex gap-4">
                    <button className="px-4 py-2 bg-slate-100 rounded-xl font-bold text-sm">Menunggu (12)</button>
                    <button className="px-4 py-2 text-slate-400 font-bold text-sm hover:bg-slate-50 rounded-xl">Disetujui</button>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm hover:bg-slate-50 transition">
                    <span>⏳</span> Filter
                </button>
            </div>

            <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 text-slate-400 text-[11px] uppercase tracking-wider font-bold">
                    <tr>
                        <th className="px-6 py-4">ID / Nama Lomba</th>
                        <th className="px-6 py-4">Penyelenggara</th>
                        <th className="px-6 py-4">Tanggal Submit</th>
                        <th className="px-6 py-4">Kategori</th>
                        <th className="px-6 py-4 text-center">Status Verifikasi</th>
                        <th className="px-6 py-4 text-right">Aksi</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                    {dataLomba.map((lomba, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50 transition">
                            <td className="px-6 py-5">
                                <div className="text-[10px] text-slate-400 font-mono mb-1">{lomba.id}</div>
                                <div className="text-sm font-bold text-slate-800 line-clamp-1">{lomba.nama}</div>
                            </td>
                            <td className="px-6 py-5">
                                <div className="text-xs font-semibold text-slate-600">{lomba.penyelenggara}</div>
                                <div className="text-[10px] text-slate-400">{lomba.jenjang}</div>
                            </td>
                            <td className="px-6 py-5">
                                <div className="text-xs text-slate-500">{lomba.waktu.split(',')[0]}</div>
                                <div className="text-[10px] text-slate-400">{lomba.waktu.split(',')[1]}</div>
                            </td>
                            <td className="px-6 py-5">
                                <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[10px] font-bold uppercase">{lomba.kategori}</span>
                            </td>
                            <td className="px-6 py-5">
                                <div className={`flex items-center justify-center gap-1 mx-auto w-fit px-3 py-1 rounded-full text-[10px] font-bold border ${
                                    lomba.statusColor === 'green' ? 'bg-green-50 text-green-600 border-green-100' : 
                                    lomba.statusColor === 'orange' ? 'bg-orange-50 text-orange-600 border-orange-100' : 
                                    'bg-red-50 text-red-600 border-red-100'
                                }`}>
                                    {lomba.statusColor === 'green' ? '✓' : lomba.statusColor === 'orange' ? '⚠' : '✕'} {lomba.status}
                                </div>
                            </td>
                            <td className="px-6 py-5 text-right">
                                <div className="flex gap-2 justify-end items-center">
                                    <button className="text-[11px] font-bold text-slate-500 hover:underline">Lihat</button>
                                    <button className="bg-green-500 text-white px-4 py-1.5 rounded-lg text-[11px] font-bold hover:bg-green-600 transition shadow-sm shadow-green-200">Setujui</button>
                                    <button className="w-8 h-8 flex items-center justify-center border border-red-100 text-red-500 rounded-lg hover:bg-red-50 transition text-sm font-bold">✕</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            
            <div className="p-6 bg-slate-50 flex justify-between items-center text-xs font-medium text-slate-400">
                <p>Menampilkan <span className="text-slate-800 font-bold">4</span> dari <span className="text-slate-800 font-bold">12</span> antrean menunggu</p>
                <button className="text-blue-600 font-bold hover:underline">Lihat Semua →</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default VerifikasiLomba;