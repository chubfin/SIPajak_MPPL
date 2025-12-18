import { useState } from 'react';

type SubProcess = 'pengguna' | 'perhitungan' | 'pembayaran' | 'bukti';

export function DFDLevel1() {
  const [activeProcess, setActiveProcess] = useState<SubProcess>('pengguna');

  const processes = [
    { id: 'pengguna' as SubProcess, label: 'Manajemen Pengguna' },
    { id: 'perhitungan' as SubProcess, label: 'Perhitungan Pajak' },
    { id: 'pembayaran' as SubProcess, label: 'Pembayaran Pajak' },
    { id: 'bukti' as SubProcess, label: 'Bukti Pembayaran' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-2">DFD Level 1</h2>
        <p className="text-slate-600">
          DFD Level 1 memperinci proses-proses utama menjadi sub-proses yang lebih detail.
        </p>
      </div>

      {/* Sub-Process Navigation */}
      <div className="flex gap-3 flex-wrap">
        {processes.map((proc) => (
          <button
            key={proc.id}
            onClick={() => setActiveProcess(proc.id)}
            className={`px-4 py-2 rounded-lg transition-all ${
              activeProcess === proc.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {proc.label}
          </button>
        ))}
      </div>

      {/* Diagram Content */}
      <div className="border-2 border-slate-200 rounded-lg p-4 bg-slate-50">
        {activeProcess === 'pengguna' && <ManajemenPenggunaLevel1 />}
        {activeProcess === 'perhitungan' && <PerhitunganPajakLevel1 />}
        {activeProcess === 'pembayaran' && <PembayaranPajakLevel1 />}
        {activeProcess === 'bukti' && <BuktiPembayaranLevel1 />}
      </div>
    </div>
  );
}

function ManajemenPenggunaLevel1() {
  return (
    <div className="space-y-6">
      <h3 className="text-slate-900">1.0 Manajemen Pengguna - Level 1</h3>
      
      <div className="flex justify-center items-center py-6">
        <svg width="900" height="500" viewBox="0 0 900 500" className="max-w-full h-auto">
          <defs>
            <marker id="arrow1" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#475569" />
            </marker>
          </defs>

          {/* External Entity - Wajib Pajak */}
          <rect x="50" y="200" width="120" height="70" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
          <text x="110" y="240" textAnchor="middle" fill="white" fontSize="13" fontWeight="600">
            Wajib Pajak
          </text>

          {/* Process 1.1: Registrasi */}
          <rect x="280" y="80" width="160" height="60" rx="30" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="360" y="105" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">1.1</text>
          <text x="360" y="122" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">Registrasi Akun</text>

          {/* Process 1.2: Validasi */}
          <rect x="280" y="200" width="160" height="60" rx="30" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="360" y="225" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">1.2</text>
          <text x="360" y="242" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">Validasi Password</text>

          {/* Process 1.3: Login */}
          <rect x="280" y="320" width="160" height="60" rx="30" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="360" y="345" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">1.3</text>
          <text x="360" y="362" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">Login</text>

          {/* Data Store - D1: Data User */}
          <line x1="560" y1="200" x2="750" y2="200" stroke="#475569" strokeWidth="2" />
          <line x1="560" y1="230" x2="750" y2="230" stroke="#475569" strokeWidth="2" />
          <text x="570" y="220" fill="#475569" fontSize="13" fontWeight="600">D1: Data User</text>

          {/* Arrows */}
          {/* Wajib Pajak to 1.1 */}
          <path d="M 170 215 L 280 110" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow1)" />
          <text x="200" y="155" fill="#1e3a8a" fontSize="11">NPWP, NIK,</text>
          <text x="200" y="168" fill="#1e3a8a" fontSize="11">Email, Password</text>

          {/* 1.1 to 1.2 */}
          <path d="M 360 140 L 360 200" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow1)" />
          <text x="365" y="175" fill="#1e3a8a" fontSize="11">Data Registrasi</text>

          {/* 1.2 to D1 */}
          <path d="M 440 230 L 560 215" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow1)" />
          <text x="470" y="220" fill="#1e3a8a" fontSize="11">Simpan User Baru</text>

          {/* D1 to 1.2 */}
          <path d="M 560 225 L 440 240" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow1)" />
          <text x="470" y="240" fill="#1e3a8a" fontSize="11">Cek Username</text>

          {/* 1.2 to Wajib Pajak */}
          <path d="M 280 225 L 170 225" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow1)" />
          <text x="195" y="220" fill="#1e3a8a" fontSize="11">Status Registrasi</text>

          {/* Wajib Pajak to 1.3 */}
          <path d="M 170 250 L 280 345" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow1)" />
          <text x="200" y="305" fill="#1e3a8a" fontSize="11">Username,</text>
          <text x="200" y="318" fill="#1e3a8a" fontSize="11">Password</text>

          {/* D1 to 1.3 */}
          <path d="M 600 230 L 400 320" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow1)" />
          <text x="480" y="270" fill="#1e3a8a" fontSize="11">Data User</text>

          {/* 1.3 to Wajib Pajak */}
          <path d="M 280 355 L 170 260" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow1)" />
          <text x="195" y="310" fill="#1e3a8a" fontSize="11">Token/Session</text>
        </svg>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="font-semibold text-slate-900 mb-2">Sub-Proses:</p>
        <ul className="list-disc list-inside space-y-1 text-slate-700">
          <li><strong>1.1 Registrasi Akun:</strong> Menerima input NPWP/NIK, email, dan password dari Wajib Pajak</li>
          <li><strong>1.2 Validasi Password:</strong> Memvalidasi data registrasi, mengecek keunikan username, dan menyimpan ke database</li>
          <li><strong>1.3 Login:</strong> Memverifikasi username dan password, lalu memberikan akses (token/session)</li>
        </ul>
      </div>
    </div>
  );
}

function PerhitunganPajakLevel1() {
  return (
    <div className="space-y-6">
      <h3 className="text-slate-900">4.0 Perhitungan Pajak Otomatis (PPh 21) - Level 1</h3>
      
      <div className="flex justify-center items-center py-6">
        <svg width="1000" height="550" viewBox="0 0 1000 550" className="max-w-full h-auto">
          <defs>
            <marker id="arrow2" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#475569" />
            </marker>
          </defs>

          {/* External Entity */}
          <rect x="50" y="220" width="120" height="70" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
          <text x="110" y="260" textAnchor="middle" fill="white" fontSize="13" fontWeight="600">
            Wajib Pajak
          </text>

          {/* Process 4.1: Input Pendapatan */}
          <rect x="280" y="80" width="170" height="60" rx="30" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="365" y="105" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">4.1</text>
          <text x="365" y="122" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">Input Pendapatan</text>

          {/* Process 4.2: Ambil Tarif & PTKP */}
          <rect x="280" y="200" width="170" height="60" rx="30" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="365" y="225" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">4.2</text>
          <text x="365" y="242" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">Ambil Tarif & PTKP</text>

          {/* Process 4.3: Hitung Pajak */}
          <rect x="280" y="320" width="170" height="60" rx="30" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="365" y="345" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">4.3</text>
          <text x="365" y="362" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">Hitung Pajak</text>

          {/* Process 4.4: Simpan Hasil */}
          <rect x="280" y="440" width="170" height="60" rx="30" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="365" y="465" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">4.4</text>
          <text x="365" y="482" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">Simpan Hasil</text>

          {/* Data Stores */}
          {/* D2: Data Wajib Pajak */}
          <line x1="580" y1="80" x2="750" y2="80" stroke="#475569" strokeWidth="2" />
          <line x1="580" y1="110" x2="750" y2="110" stroke="#475569" strokeWidth="2" />
          <text x="590" y="100" fill="#475569" fontSize="12" fontWeight="600">D2: Data Wajib Pajak</text>

          {/* D3: Data Tarif & PTKP */}
          <line x1="580" y1="200" x2="750" y2="200" stroke="#475569" strokeWidth="2" />
          <line x1="580" y1="230" x2="750" y2="230" stroke="#475569" strokeWidth="2" />
          <text x="590" y="220" fill="#475569" fontSize="12" fontWeight="600">D3: Tarif & PTKP</text>

          {/* D4: Data Transaksi */}
          <line x1="580" y1="450" x2="750" y2="450" stroke="#475569" strokeWidth="2" />
          <line x1="580" y1="480" x2="750" y2="480" stroke="#475569" strokeWidth="2" />
          <text x="590" y="470" fill="#475569" fontSize="12" fontWeight="600">D4: Data Transaksi</text>

          {/* Arrows */}
          {/* Wajib Pajak to 4.1 */}
          <path d="M 170 240 L 280 110" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow2)" />
          <text x="195" y="165" fill="#1e3a8a" fontSize="11">Pendapatan</text>
          <text x="195" y="178" fill="#1e3a8a" fontSize="11">Bulanan</text>

          {/* 4.1 to D2 */}
          <path d="M 450 110 L 580 95" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow2)" />
          <text x="490" y="100" fill="#1e3a8a" fontSize="11">Simpan Pendapatan</text>

          {/* 4.1 to 4.2 */}
          <path d="M 365 140 L 365 200" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow2)" />
          <text x="370" y="175" fill="#1e3a8a" fontSize="11">Data Pendapatan</text>

          {/* D3 to 4.2 */}
          <path d="M 580 215 L 450 230" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow2)" />
          <text x="490" y="220" fill="#1e3a8a" fontSize="11">Tarif Progresif</text>
          <text x="490" y="233" fill="#1e3a8a" fontSize="11">& PTKP</text>

          {/* 4.2 to 4.3 */}
          <path d="M 365 260 L 365 320" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow2)" />
          <text x="370" y="295" fill="#1e3a8a" fontSize="11">Tarif & PTKP</text>

          {/* 4.3 to 4.4 */}
          <path d="M 365 380 L 365 440" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow2)" />
          <text x="370" y="415" fill="#1e3a8a" fontSize="11">Hasil Perhitungan</text>

          {/* 4.4 to D4 */}
          <path d="M 450 470 L 580 465" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow2)" />
          <text x="490" y="465" fill="#1e3a8a" fontSize="11">Simpan Transaksi</text>

          {/* 4.3 to Wajib Pajak */}
          <path d="M 280 350 L 170 260" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow2)" />
          <text x="195" y="300" fill="#1e3a8a" fontSize="11">Total Pajak</text>
          <text x="195" y="313" fill="#1e3a8a" fontSize="11">Terutang</text>
        </svg>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="font-semibold text-slate-900 mb-2">Sub-Proses:</p>
        <ul className="list-disc list-inside space-y-1 text-slate-700">
          <li><strong>4.1 Input Pendapatan:</strong> Menerima input pendapatan bulanan dari Wajib Pajak dan menyimpannya</li>
          <li><strong>4.2 Ambil Tarif & PTKP:</strong> Mengambil tarif pajak progresif dan nilai PTKP dari database</li>
          <li><strong>4.3 Hitung Pajak:</strong> Menghitung PPh 21 menggunakan rumus: (Pendapatan Tahunan - PTKP) × Tarif Progresif</li>
          <li><strong>4.4 Simpan Hasil:</strong> Menyimpan hasil perhitungan ke database transaksi</li>
        </ul>
      </div>
    </div>
  );
}

function PembayaranPajakLevel1() {
  return (
    <div className="space-y-6">
      <h3 className="text-slate-900">5.0 Pembayaran Pajak - Level 1</h3>
      
      <div className="flex justify-center items-center py-6">
        <svg width="900" height="500" viewBox="0 0 900 500" className="max-w-full h-auto">
          <defs>
            <marker id="arrow3" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#475569" />
            </marker>
          </defs>

          {/* External Entity */}
          <rect x="50" y="200" width="120" height="70" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
          <text x="110" y="240" textAnchor="middle" fill="white" fontSize="13" fontWeight="600">
            Wajib Pajak
          </text>

          {/* Process 5.1 */}
          <rect x="280" y="80" width="170" height="60" rx="30" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="365" y="105" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">5.1</text>
          <text x="365" y="122" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">Pilih Metode Bayar</text>

          {/* Process 5.2 */}
          <rect x="280" y="200" width="170" height="60" rx="30" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="365" y="225" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">5.2</text>
          <text x="365" y="242" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">Proses Transaksi</text>

          {/* Process 5.3 */}
          <rect x="280" y="320" width="170" height="60" rx="30" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="365" y="345" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">5.3</text>
          <text x="365" y="362" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">Simpan Pembayaran</text>

          {/* Data Store D4 */}
          <line x1="580" y1="200" x2="750" y2="200" stroke="#475569" strokeWidth="2" />
          <line x1="580" y1="230" x2="750" y2="230" stroke="#475569" strokeWidth="2" />
          <text x="590" y="220" fill="#475569" fontSize="12" fontWeight="600">D4: Data Transaksi</text>

          {/* Arrows */}
          {/* Wajib Pajak to 5.1 */}
          <path d="M 170 220 L 280 110" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow3)" />
          <text x="200" y="155" fill="#1e3a8a" fontSize="11">Konfirmasi Bayar</text>

          {/* 5.1 to 5.2 */}
          <path d="M 365 140 L 365 200" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow3)" />
          <text x="370" y="175" fill="#1e3a8a" fontSize="11">Metode (Transfer,</text>
          <text x="370" y="188" fill="#1e3a8a" fontSize="11">VA, E-wallet)</text>

          {/* 5.2 to 5.3 */}
          <path d="M 365 260 L 365 320" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow3)" />
          <text x="370" y="295" fill="#1e3a8a" fontSize="11">Data Pembayaran</text>

          {/* 5.3 to D4 */}
          <path d="M 450 350 L 580 215" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow3)" />
          <text x="490" y="275" fill="#1e3a8a" fontSize="11">Update Status</text>
          <text x="490" y="288" fill="#1e3a8a" fontSize="11">Pembayaran</text>

          {/* D4 to 5.2 */}
          <path d="M 580 225 L 450 230" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow3)" />
          <text x="490" y="225" fill="#1e3a8a" fontSize="11">Data Transaksi</text>

          {/* 5.3 to Wajib Pajak */}
          <path d="M 280 345 L 170 250" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow3)" />
          <text x="195" y="295" fill="#1e3a8a" fontSize="11">Status Bayar</text>
        </svg>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="font-semibold text-slate-900 mb-2">Sub-Proses:</p>
        <ul className="list-disc list-inside space-y-1 text-slate-700">
          <li><strong>5.1 Pilih Metode Bayar:</strong> Wajib Pajak memilih metode pembayaran (Transfer Bank, Virtual Account, E-wallet)</li>
          <li><strong>5.2 Proses Transaksi:</strong> Memproses transaksi pembayaran sesuai metode yang dipilih</li>
          <li><strong>5.3 Simpan Pembayaran:</strong> Menyimpan data pembayaran dan mengupdate status transaksi menjadi "Lunas"</li>
        </ul>
      </div>
    </div>
  );
}

function BuktiPembayaranLevel1() {
  return (
    <div className="space-y-6">
      <h3 className="text-slate-900">6.0 Bukti Pembayaran & Riwayat - Level 1</h3>
      
      <div className="flex justify-center items-center py-6">
        <svg width="900" height="500" viewBox="0 0 900 500" className="max-w-full h-auto">
          <defs>
            <marker id="arrow4" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
              <polygon points="0 0, 10 3, 0 6" fill="#475569" />
            </marker>
          </defs>

          {/* External Entity */}
          <rect x="50" y="200" width="120" height="70" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
          <text x="110" y="240" textAnchor="middle" fill="white" fontSize="13" fontWeight="600">
            Wajib Pajak
          </text>

          {/* Process 6.1 */}
          <rect x="280" y="80" width="170" height="60" rx="30" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="365" y="105" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">6.1</text>
          <text x="365" y="122" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">Generate PDF</text>

          {/* Process 6.2 */}
          <rect x="280" y="200" width="170" height="60" rx="30" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="365" y="225" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">6.2</text>
          <text x="365" y="242" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">Simpan Bukti</text>

          {/* Process 6.3 */}
          <rect x="280" y="320" width="170" height="60" rx="30" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="365" y="345" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">6.3</text>
          <text x="365" y="362" textAnchor="middle" fill="#1e40af" fontSize="12" fontWeight="600">Tampilkan Riwayat</text>

          {/* Data Stores */}
          {/* D4 */}
          <line x1="580" y1="80" x2="750" y2="80" stroke="#475569" strokeWidth="2" />
          <line x1="580" y1="110" x2="750" y2="110" stroke="#475569" strokeWidth="2" />
          <text x="590" y="100" fill="#475569" fontSize="12" fontWeight="600">D4: Data Transaksi</text>

          {/* D5 */}
          <line x1="580" y1="200" x2="750" y2="200" stroke="#475569" strokeWidth="2" />
          <line x1="580" y1="230" x2="750" y2="230" stroke="#475569" strokeWidth="2" />
          <text x="590" y="220" fill="#475569" fontSize="12" fontWeight="600">D5: Data Bukti</text>

          {/* Arrows */}
          {/* D4 to 6.1 */}
          <path d="M 580 95 L 450 110" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow4)" />
          <text x="490" y="100" fill="#1e3a8a" fontSize="11">Data Pembayaran</text>

          {/* 6.1 to 6.2 */}
          <path d="M 365 140 L 365 200" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow4)" />
          <text x="370" y="175" fill="#1e3a8a" fontSize="11">File PDF</text>

          {/* 6.2 to D5 */}
          <path d="M 450 230 L 580 215" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow4)" />
          <text x="490" y="220" fill="#1e3a8a" fontSize="11">Simpan Bukti</text>

          {/* 6.1 to Wajib Pajak */}
          <path d="M 280 110 L 170 220" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow4)" />
          <text x="195" y="160" fill="#1e3a8a" fontSize="11">Bukti PDF</text>

          {/* Wajib Pajak to 6.3 */}
          <path d="M 170 250 L 280 345" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow4)" />
          <text x="195" y="305" fill="#1e3a8a" fontSize="11">Request Riwayat</text>

          {/* D5 to 6.3 */}
          <path d="M 620 230 L 400 320" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow4)" />
          <text x="490" y="270" fill="#1e3a8a" fontSize="11">Data Bukti</text>

          {/* D4 to 6.3 */}
          <path d="M 600 110 L 410 320" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow4)" />
          <text x="490" y="200" fill="#1e3a8a" fontSize="11">Data Transaksi</text>

          {/* 6.3 to Wajib Pajak */}
          <path d="M 280 355 L 170 260" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrow4)" />
          <text x="195" y="315" fill="#1e3a8a" fontSize="11">Riwayat Bayar</text>
        </svg>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="font-semibold text-slate-900 mb-2">Sub-Proses:</p>
        <ul className="list-disc list-inside space-y-1 text-slate-700">
          <li><strong>6.1 Generate PDF:</strong> Membuat file bukti pembayaran dalam format PDF berisi detail transaksi dan kode unik</li>
          <li><strong>6.2 Simpan Bukti:</strong> Menyimpan file PDF dan metadata bukti pembayaran ke database</li>
          <li><strong>6.3 Tampilkan Riwayat:</strong> Menampilkan riwayat pembayaran dan bukti yang pernah diunduh oleh Wajib Pajak</li>
        </ul>
      </div>
    </div>
  );
}
