export function ContextDiagram() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-2">Diagram Konteks</h2>
        <p className="text-slate-600">
          Diagram konteks menunjukkan sistem utama dan entitas eksternal yang berinteraksi dengan sistem pembayaran pajak.
        </p>
      </div>

      {/* Diagram */}
      <div className="flex justify-center items-center py-8">
        <svg width="1000" height="600" viewBox="0 0 1000 600" className="max-w-full h-auto">
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="10"
              refX="9"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 10 3, 0 6" fill="#475569" />
            </marker>
          </defs>

          {/* Wajib Pajak (External Entity - Left) */}
          <rect x="50" y="200" width="180" height="120" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
          <text x="140" y="260" textAnchor="middle" fill="white" fontSize="16" fontWeight="600">
            Wajib Pajak
          </text>

          {/* Central System (Process Circle) */}
          <circle cx="500" cy="300" r="120" fill="#1e40af" stroke="#1e3a8a" strokeWidth="3" />
          <text x="500" y="290" textAnchor="middle" fill="white" fontSize="16" fontWeight="600">
            Sistem Informasi
          </text>
          <text x="500" y="310" textAnchor="middle" fill="white" fontSize="16" fontWeight="600">
            Pembayaran Pajak
          </text>

          {/* Admin Pajak (External Entity - Right) */}
          <rect x="770" y="200" width="180" height="120" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
          <text x="860" y="260" textAnchor="middle" fill="white" fontSize="16" fontWeight="600">
            Admin Pajak
          </text>

          {/* Arrows from Wajib Pajak to System */}
          {/* Data Registrasi */}
          <path d="M 230 220 L 390 270" stroke="#475569" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
          <text x="290" y="235" fill="#1e3a8a" fontSize="13" fontWeight="500">
            Data Registrasi
          </text>

          {/* Data Pendapatan */}
          <path d="M 230 240 L 390 285" stroke="#475569" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
          <text x="290" y="255" fill="#1e3a8a" fontSize="13" fontWeight="500">
            Data Pendapatan
          </text>

          {/* Pembayaran */}
          <path d="M 230 260 L 390 300" stroke="#475569" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
          <text x="290" y="275" fill="#1e3a8a" fontSize="13" fontWeight="500">
            Pembayaran
          </text>

          {/* Arrows from System to Wajib Pajak */}
          {/* Hasil Perhitungan Pajak */}
          <path d="M 390 315 L 230 280" stroke="#475569" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
          <text x="290" y="295" fill="#1e3a8a" fontSize="13" fontWeight="500">
            Hasil Perhitungan
          </text>

          {/* Bukti Bayar */}
          <path d="M 390 330 L 230 300" stroke="#475569" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
          <text x="290" y="315" fill="#1e3a8a" fontSize="13" fontWeight="500">
            Bukti Bayar
          </text>

          {/* Arrows from Admin to System */}
          {/* Kelola Tarif & PTKP */}
          <path d="M 770 230 L 610 275" stroke="#475569" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
          <text x="710" y="245" fill="#1e3a8a" fontSize="13" fontWeight="500">
            Kelola Tarif & PTKP
          </text>

          {/* Kelola Data WP */}
          <path d="M 770 250 L 610 290" stroke="#475569" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
          <text x="710" y="265" fill="#1e3a8a" fontSize="13" fontWeight="500">
            Kelola Data WP
          </text>

          {/* Validasi Pembayaran */}
          <path d="M 770 270 L 610 305" stroke="#475569" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
          <text x="710" y="285" fill="#1e3a8a" fontSize="13" fontWeight="500">
            Validasi
          </text>

          {/* Arrows from System to Admin */}
          {/* Laporan Transaksi */}
          <path d="M 610 320 L 770 290" stroke="#475569" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
          <text x="710" y="305" fill="#1e3a8a" fontSize="13" fontWeight="500">
            Laporan Transaksi
          </text>

          {/* Data Wajib Pajak */}
          <path d="M 610 335 L 770 310" stroke="#475569" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
          <text x="710" y="325" fill="#1e3a8a" fontSize="13" fontWeight="500">
            Data Wajib Pajak
          </text>

          {/* Legend */}
          <g transform="translate(50, 450)">
            <text x="0" y="0" fill="#1e3a8a" fontSize="14" fontWeight="600">Keterangan:</text>
            <rect x="0" y="15" width="40" height="25" fill="#3b82f6" stroke="#1e40af" strokeWidth="2" />
            <text x="50" y="32" fill="#475569" fontSize="13">Entitas Eksternal</text>
            <circle cx="20" cy="62" r="15" fill="#1e40af" stroke="#1e3a8a" strokeWidth="2" />
            <text x="50" y="68" fill="#475569" fontSize="13">Sistem Utama</text>
            <line x1="0" y1="95" x2="35" y2="95" stroke="#475569" strokeWidth="2" markerEnd="url(#arrowhead)" />
            <text x="50" y="100" fill="#475569" fontSize="13">Aliran Data</text>
          </g>
        </svg>
      </div>

      {/* Description */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 space-y-4">
        <h3 className="text-slate-900">Penjelasan Diagram Konteks</h3>
        
        <div className="space-y-3 text-slate-700">
          <div>
            <p className="font-semibold text-slate-900">Entitas Eksternal:</p>
            <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
              <li><strong>Wajib Pajak:</strong> Pengguna yang melakukan registrasi, input data pendapatan, melakukan pembayaran, dan menerima hasil perhitungan serta bukti bayar.</li>
              <li><strong>Admin Pajak:</strong> Pengelola sistem yang mengatur tarif pajak, PTKP, data wajib pajak, validasi pembayaran, dan menerima laporan transaksi.</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-slate-900">Aliran Data Input (ke Sistem):</p>
            <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
              <li>Data Registrasi, Data Pendapatan, Pembayaran dari Wajib Pajak</li>
              <li>Kelola Tarif & PTKP, Kelola Data WP, Validasi dari Admin Pajak</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-slate-900">Aliran Data Output (dari Sistem):</p>
            <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
              <li>Hasil Perhitungan Pajak, Bukti Bayar ke Wajib Pajak</li>
              <li>Laporan Transaksi, Data Wajib Pajak ke Admin Pajak</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
