export function DFDLevel0() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-2">DFD Level 0</h2>
        <p className="text-slate-600">
          Data Flow Diagram Level 0 menunjukkan 6 proses utama dalam sistem pembayaran pajak dengan data store yang terkait.
        </p>
      </div>

      {/* Diagram */}
      <div className="flex justify-center items-center py-8 overflow-x-auto">
        <svg width="1200" height="900" viewBox="0 0 1200 900" className="max-w-full h-auto">
          <defs>
            <marker
              id="arrowhead2"
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 10 3, 0 6" fill="#475569" />
            </marker>
          </defs>

          {/* External Entities */}
          {/* Wajib Pajak - Left */}
          <rect x="50" y="350" width="140" height="90" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
          <text x="120" y="400" textAnchor="middle" fill="white" fontSize="14" fontWeight="600">
            Wajib Pajak
          </text>

          {/* Admin Pajak - Right */}
          <rect x="1010" y="350" width="140" height="90" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
          <text x="1080" y="400" textAnchor="middle" fill="white" fontSize="14" fontWeight="600">
            Admin Pajak
          </text>

          {/* Process Circles (Gane & Sarson style - rounded rectangles) */}
          {/* Process 1: Manajemen Pengguna */}
          <rect x="280" y="80" width="180" height="80" rx="40" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="370" y="110" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">1.0</text>
          <text x="370" y="130" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">Manajemen</text>
          <text x="370" y="147" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">Pengguna</text>

          {/* Process 2: Manajemen Data WP */}
          <rect x="540" y="80" width="180" height="80" rx="40" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="630" y="110" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">2.0</text>
          <text x="630" y="130" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">Manajemen Data</text>
          <text x="630" y="147" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">Wajib Pajak</text>

          {/* Process 3: Manajemen Tarif */}
          <rect x="800" y="80" width="180" height="80" rx="40" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="890" y="110" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">3.0</text>
          <text x="890" y="130" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">Manajemen Tarif</text>
          <text x="890" y="147" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">& Aturan Pajak</text>

          {/* Process 4: Perhitungan Pajak */}
          <rect x="280" y="340" width="180" height="80" rx="40" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="370" y="370" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">4.0</text>
          <text x="370" y="390" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">Perhitungan Pajak</text>
          <text x="370" y="407" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">Otomatis (PPh 21)</text>

          {/* Process 5: Pembayaran Pajak */}
          <rect x="540" y="340" width="180" height="80" rx="40" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="630" y="370" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">5.0</text>
          <text x="630" y="390" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">Pembayaran</text>
          <text x="630" y="407" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">Pajak</text>

          {/* Process 6: Bukti Pembayaran */}
          <rect x="800" y="340" width="180" height="80" rx="40" fill="white" stroke="#1e40af" strokeWidth="2" />
          <text x="890" y="370" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">6.0</text>
          <text x="890" y="390" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">Bukti Pembayaran</text>
          <text x="890" y="407" textAnchor="middle" fill="#1e40af" fontSize="13" fontWeight="600">& Riwayat</text>

          {/* Data Stores (parallel lines) */}
          {/* D1: Data User */}
          <line x1="280" y1="220" x2="460" y2="220" stroke="#475569" strokeWidth="2" />
          <line x1="280" y1="250" x2="460" y2="250" stroke="#475569" strokeWidth="2" />
          <text x="290" y="240" fill="#475569" fontSize="13" fontWeight="600">D1: Data User</text>

          {/* D2: Data Wajib Pajak */}
          <line x1="540" y1="220" x2="720" y2="220" stroke="#475569" strokeWidth="2" />
          <line x1="540" y1="250" x2="720" y2="250" stroke="#475569" strokeWidth="2" />
          <text x="550" y="240" fill="#475569" fontSize="13" fontWeight="600">D2: Data Wajib Pajak</text>

          {/* D3: Data Tarif Pajak & PTKP */}
          <line x1="800" y1="220" x2="980" y2="220" stroke="#475569" strokeWidth="2" />
          <line x1="800" y1="250" x2="980" y2="250" stroke="#475569" strokeWidth="2" />
          <text x="810" y="235" fill="#475569" fontSize="12" fontWeight="600">D3: Data Tarif</text>
          <text x="810" y="248" fill="#475569" fontSize="12" fontWeight="600">Pajak & PTKP</text>

          {/* D4: Data Transaksi Pajak */}
          <line x1="540" y1="500" x2="720" y2="500" stroke="#475569" strokeWidth="2" />
          <line x1="540" y1="530" x2="720" y2="530" stroke="#475569" strokeWidth="2" />
          <text x="550" y="520" fill="#475569" fontSize="13" fontWeight="600">D4: Data Transaksi</text>

          {/* D5: Data Bukti Pembayaran */}
          <line x1="800" y1="500" x2="980" y2="500" stroke="#475569" strokeWidth="2" />
          <line x1="800" y1="530" x2="980" y2="530" stroke="#475569" strokeWidth="2" />
          <text x="810" y="520" fill="#475569" fontSize="13" fontWeight="600">D5: Data Bukti</text>

          {/* Data Flows */}
          {/* From Wajib Pajak to Process 1 */}
          <path d="M 190 380 L 280 120" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="220" y="240" fill="#1e3a8a" fontSize="11">Registrasi</text>

          {/* From Process 1 to D1 */}
          <path d="M 370 160 L 370 220" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="375" y="195" fill="#1e3a8a" fontSize="11">Simpan User</text>

          {/* From D1 to Process 1 */}
          <path d="M 350 220 L 350 160" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="310" y="195" fill="#1e3a8a" fontSize="11">Validasi</text>

          {/* From Process 1 to Process 2 */}
          <path d="M 460 120 L 540 120" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="475" y="115" fill="#1e3a8a" fontSize="11">Data User</text>

          {/* From Process 2 to D2 */}
          <path d="M 630 160 L 630 220" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="635" y="195" fill="#1e3a8a" fontSize="11">Simpan WP</text>

          {/* From D2 to Process 2 */}
          <path d="M 610 220 L 610 160" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="575" y="195" fill="#1e3a8a" fontSize="11">Baca</text>

          {/* From Admin to Process 2 */}
          <path d="M 1010 370 L 720 120" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="850" y="240" fill="#1e3a8a" fontSize="11">Kelola WP</text>

          {/* From Admin to Process 3 */}
          <path d="M 1010 380 L 980 120" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="990" y="245" fill="#1e3a8a" fontSize="11">Kelola Tarif</text>

          {/* From Process 3 to D3 */}
          <path d="M 890 160 L 890 220" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="895" y="195" fill="#1e3a8a" fontSize="11">Simpan</text>

          {/* From Wajib Pajak to Process 4 */}
          <path d="M 190 390 L 280 380" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="210" y="380" fill="#1e3a8a" fontSize="11">Input Pendapatan</text>

          {/* From D2 to Process 4 */}
          <path d="M 580 250 L 370 340" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="460" y="290" fill="#1e3a8a" fontSize="11">Data WP</text>

          {/* From D3 to Process 4 */}
          <path d="M 860 250 L 400 340" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="620" y="285" fill="#1e3a8a" fontSize="11">Tarif & PTKP</text>

          {/* From Process 4 to Wajib Pajak */}
          <path d="M 280 390 L 190 400" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="210" y="410" fill="#1e3a8a" fontSize="11">Hasil Hitung</text>

          {/* From Process 4 to Process 5 */}
          <path d="M 460 380 L 540 380" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="475" y="375" fill="#1e3a8a" fontSize="11">Total Pajak</text>

          {/* From Wajib Pajak to Process 5 */}
          <path d="M 190 410 L 540 395" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="330" y="405" fill="#1e3a8a" fontSize="11">Konfirmasi Bayar</text>

          {/* From Process 5 to D4 */}
          <path d="M 630 420 L 630 500" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="635" y="460" fill="#1e3a8a" fontSize="11">Simpan Transaksi</text>

          {/* From Process 5 to Process 6 */}
          <path d="M 720 380 L 800 380" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="735" y="375" fill="#1e3a8a" fontSize="11">Data Bayar</text>

          {/* From Process 6 to D5 */}
          <path d="M 890 420 L 890 500" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="895" y="460" fill="#1e3a8a" fontSize="11">Simpan Bukti</text>

          {/* From D4 to Process 6 */}
          <path d="M 680 500 L 850 420" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="750" y="455" fill="#1e3a8a" fontSize="11">Baca Transaksi</text>

          {/* From Process 6 to Wajib Pajak */}
          <path d="M 800 390 L 190 420" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="480" y="415" fill="#1e3a8a" fontSize="11">Bukti Bayar</text>

          {/* From D4 to Admin */}
          <path d="M 680 515 L 1010 390" stroke="#475569" strokeWidth="1.5" fill="none" markerEnd="url(#arrowhead2)" />
          <text x="830" y="450" fill="#1e3a8a" fontSize="11">Laporan</text>

          {/* Legend */}
          <g transform="translate(50, 650)">
            <text x="0" y="0" fill="#1e3a8a" fontSize="14" fontWeight="600">Keterangan:</text>
            
            <rect x="0" y="15" width="35" height="20" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
            <text x="45" y="30" fill="#475569" fontSize="12">Entitas Eksternal</text>
            
            <rect x="200" y="15" width="60" height="25" rx="12" fill="white" stroke="#1e40af" strokeWidth="2" />
            <text x="270" y="32" fill="#475569" fontSize="12">Proses</text>
            
            <line x1="400" y1="25" x2="400" y2="35" stroke="#475569" strokeWidth="2" />
            <line x1="390" y1="25" x2="450" y2="25" stroke="#475569" strokeWidth="2" />
            <line x1="390" y1="35" x2="450" y2="35" stroke="#475569" strokeWidth="2" />
            <text x="460" y="32" fill="#475569" fontSize="12">Data Store</text>
            
            <line x1="600" y1="28" x2="650" y2="28" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead2)" />
            <text x="660" y="32" fill="#475569" fontSize="12">Aliran Data</text>
          </g>
        </svg>
      </div>

      {/* Description */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 space-y-4">
        <h3 className="text-slate-900">Penjelasan DFD Level 0</h3>
        
        <div className="space-y-3 text-slate-700">
          <div>
            <p className="font-semibold text-slate-900">6 Proses Utama:</p>
            <ol className="list-decimal list-inside ml-4 mt-1 space-y-1">
              <li><strong>Manajemen Pengguna (1.0):</strong> Mengelola registrasi dan login pengguna (Wajib Pajak & Admin)</li>
              <li><strong>Manajemen Data Wajib Pajak (2.0):</strong> Mengelola profil dan data wajib pajak</li>
              <li><strong>Manajemen Tarif & Aturan Pajak (3.0):</strong> Mengelola tarif pajak dan PTKP oleh Admin</li>
              <li><strong>Perhitungan Pajak Otomatis (4.0):</strong> Menghitung PPh 21 berdasarkan pendapatan, tarif, dan PTKP</li>
              <li><strong>Pembayaran Pajak (5.0):</strong> Memproses pembayaran pajak dari wajib pajak</li>
              <li><strong>Bukti Pembayaran & Riwayat (6.0):</strong> Generate bukti pembayaran dan menyimpan riwayat</li>
            </ol>
          </div>

          <div>
            <p className="font-semibold text-slate-900">5 Data Store:</p>
            <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
              <li><strong>D1 - Data User:</strong> Menyimpan informasi akun pengguna</li>
              <li><strong>D2 - Data Wajib Pajak:</strong> Menyimpan profil dan data wajib pajak</li>
              <li><strong>D3 - Data Tarif Pajak & PTKP:</strong> Menyimpan aturan tarif progresif dan PTKP</li>
              <li><strong>D4 - Data Transaksi Pajak:</strong> Menyimpan riwayat transaksi pembayaran</li>
              <li><strong>D5 - Data Bukti Pembayaran:</strong> Menyimpan bukti pembayaran yang digenerate</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-slate-900">Aliran Data Utama:</p>
            <p className="mt-1">Sistem dimulai dari registrasi pengguna, dilanjutkan dengan input pendapatan yang kemudian dihitung pajaknya menggunakan tarif dan PTKP. Setelah pembayaran dilakukan, sistem generate bukti pembayaran dan laporan untuk admin.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
