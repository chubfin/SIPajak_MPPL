export function ERDiagram() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-2">Entity Relationship Diagram (ERD)</h2>
        <p className="text-slate-600">
          ERD menunjukkan struktur database sistem pembayaran pajak dengan relasi antar entitas menggunakan notasi Crow's Foot.
        </p>
      </div>

      {/* Diagram */}
      <div className="flex justify-center items-center py-8 overflow-x-auto">
        <svg width="1200" height="800" viewBox="0 0 1200 800" className="max-w-full h-auto">
          <defs>
            {/* Crow's Foot markers */}
            <marker id="crow-one" markerWidth="12" markerHeight="12" refX="0" refY="6" orient="auto">
              <line x1="0" y1="6" x2="12" y2="6" stroke="#475569" strokeWidth="2" />
              <line x1="12" y1="2" x2="12" y2="10" stroke="#475569" strokeWidth="2" />
            </marker>
            <marker id="crow-many" markerWidth="16" markerHeight="12" refX="0" refY="6" orient="auto">
              <line x1="0" y1="6" x2="12" y2="6" stroke="#475569" strokeWidth="2" />
              <line x1="12" y1="2" x2="16" y2="6" stroke="#475569" strokeWidth="2" />
              <line x1="12" y1="10" x2="16" y2="6" stroke="#475569" strokeWidth="2" />
            </marker>
          </defs>

          {/* Entity: Role */}
          <g transform="translate(100, 50)">
            <rect x="0" y="0" width="200" height="40" fill="#1e40af" stroke="#1e3a8a" strokeWidth="2" />
            <text x="100" y="27" textAnchor="middle" fill="white" fontSize="16" fontWeight="600">
              Role
            </text>
            <rect x="0" y="40" width="200" height="100" fill="white" stroke="#1e40af" strokeWidth="2" />
            <text x="10" y="62" fill="#1e40af" fontSize="13" fontWeight="600">
              🔑 id_role (PK)
            </text>
            <text x="10" y="85" fill="#475569" fontSize="13">
              nama_role
            </text>
            <text x="10" y="108" fill="#94a3b8" fontSize="12" fontStyle="italic">
              (Admin / Wajib Pajak)
            </text>
          </g>

          {/* Entity: User */}
          <g transform="translate(450, 50)">
            <rect x="0" y="0" width="220" height="40" fill="#1e40af" stroke="#1e3a8a" strokeWidth="2" />
            <text x="110" y="27" textAnchor="middle" fill="white" fontSize="16" fontWeight="600">
              User
            </text>
            <rect x="0" y="40" width="220" height="150" fill="white" stroke="#1e40af" strokeWidth="2" />
            <text x="10" y="62" fill="#1e40af" fontSize="13" fontWeight="600">
              🔑 id_user (PK)
            </text>
            <text x="10" y="85" fill="#475569" fontSize="13">
              username
            </text>
            <text x="10" y="108" fill="#475569" fontSize="13">
              password
            </text>
            <text x="10" y="131" fill="#475569" fontSize="13">
              🔗 role_id (FK)
            </text>
            <text x="10" y="154" fill="#475569" fontSize="13">
              status_aktif
            </text>
          </g>

          {/* Entity: Wajib_Pajak */}
          <g transform="translate(450, 300)">
            <rect x="0" y="0" width="220" height="40" fill="#1e40af" stroke="#1e3a8a" strokeWidth="2" />
            <text x="110" y="27" textAnchor="middle" fill="white" fontSize="16" fontWeight="600">
              Wajib_Pajak
            </text>
            <rect x="0" y="40" width="220" height="180" fill="white" stroke="#1e40af" strokeWidth="2" />
            <text x="10" y="62" fill="#1e40af" fontSize="13" fontWeight="600">
              🔑 id_wp (PK)
            </text>
            <text x="10" y="85" fill="#475569" fontSize="13">
              nama_lengkap
            </text>
            <text x="10" y="108" fill="#475569" fontSize="13">
              npwp
            </text>
            <text x="10" y="131" fill="#475569" fontSize="13">
              pekerjaan
            </text>
            <text x="10" y="154" fill="#475569" fontSize="13">
              pendapatan_bulanan
            </text>
            <text x="10" y="177" fill="#475569" fontSize="13">
              🔗 id_user (FK)
            </text>
          </g>

          {/* Entity: Tarif_Pajak */}
          <g transform="translate(880, 50)">
            <rect x="0" y="0" width="220" height="40" fill="#1e40af" stroke="#1e3a8a" strokeWidth="2" />
            <text x="110" y="27" textAnchor="middle" fill="white" fontSize="16" fontWeight="600">
              Tarif_Pajak
            </text>
            <rect x="0" y="40" width="220" height="150" fill="white" stroke="#1e40af" strokeWidth="2" />
            <text x="10" y="62" fill="#1e40af" fontSize="13" fontWeight="600">
              🔑 id_tarif (PK)
            </text>
            <text x="10" y="85" fill="#475569" fontSize="13">
              batas_min
            </text>
            <text x="10" y="108" fill="#475569" fontSize="13">
              batas_maks
            </text>
            <text x="10" y="131" fill="#475569" fontSize="13">
              persentase_pajak
            </text>
            <text x="10" y="154" fill="#475569" fontSize="13">
              tahun_berlaku
            </text>
          </g>

          {/* Entity: Transaksi_Pajak */}
          <g transform="translate(450, 580)">
            <rect x="0" y="0" width="240" height="40" fill="#1e40af" stroke="#1e3a8a" strokeWidth="2" />
            <text x="120" y="27" textAnchor="middle" fill="white" fontSize="16" fontWeight="600">
              Transaksi_Pajak
            </text>
            <rect x="0" y="40" width="240" height="180" fill="white" stroke="#1e40af" strokeWidth="2" />
            <text x="10" y="62" fill="#1e40af" fontSize="13" fontWeight="600">
              🔑 id_transaksi (PK)
            </text>
            <text x="10" y="85" fill="#475569" fontSize="13">
              🔗 id_wp (FK)
            </text>
            <text x="10" y="108" fill="#475569" fontSize="13">
              tanggal_transaksi
            </text>
            <text x="10" y="131" fill="#475569" fontSize="13">
              total_pajak
            </text>
            <text x="10" y="154" fill="#475569" fontSize="13">
              metode_pembayaran
            </text>
            <text x="10" y="177" fill="#475569" fontSize="13">
              status_pembayaran
            </text>
          </g>

          {/* Entity: Bukti_Pembayaran */}
          <g transform="translate(880, 580)">
            <rect x="0" y="0" width="240" height="40" fill="#1e40af" stroke="#1e3a8a" strokeWidth="2" />
            <text x="120" y="27" textAnchor="middle" fill="white" fontSize="16" fontWeight="600">
              Bukti_Pembayaran
            </text>
            <rect x="0" y="40" width="240" height="150" fill="white" stroke="#1e40af" strokeWidth="2" />
            <text x="10" y="62" fill="#1e40af" fontSize="13" fontWeight="600">
              🔑 id_bukti (PK)
            </text>
            <text x="10" y="85" fill="#475569" fontSize="13">
              🔗 id_transaksi (FK)
            </text>
            <text x="10" y="108" fill="#475569" fontSize="13">
              kode_unik
            </text>
            <text x="10" y="131" fill="#475569" fontSize="13">
              tanggal_cetak
            </text>
            <text x="10" y="154" fill="#475569" fontSize="13">
              file_pdf_path
            </text>
          </g>

          {/* Relationships */}
          
          {/* Role to User (1 to Many) */}
          <line x1="300" y1="120" x2="450" y2="120" stroke="#475569" strokeWidth="2.5" />
          <circle cx="305" cy="120" r="5" fill="white" stroke="#475569" strokeWidth="2" />
          <line x1="440" y1="115" x2="450" y2="120" stroke="#475569" strokeWidth="2.5" />
          <line x1="440" y1="125" x2="450" y2="120" stroke="#475569" strokeWidth="2.5" />
          <text x="350" y="110" fill="#1e3a8a" fontSize="13" fontWeight="600">has</text>

          {/* User to Wajib_Pajak (1 to 1) */}
          <line x1="560" y1="200" x2="560" y2="300" stroke="#475569" strokeWidth="2.5" />
          <circle cx="560" cy="205" r="5" fill="white" stroke="#475569" strokeWidth="2" />
          <line x1="555" y1="290" x2="560" y2="300" stroke="#475569" strokeWidth="2.5" />
          <line x1="565" y1="290" x2="560" y2="300" stroke="#475569" strokeWidth="2.5" />
          <text x="575" y="255" fill="#1e3a8a" fontSize="13" fontWeight="600">is</text>

          {/* Wajib_Pajak to Transaksi_Pajak (1 to Many) */}
          <line x1="560" y1="480" x2="560" y2="580" stroke="#475569" strokeWidth="2.5" />
          <circle cx="560" cy="485" r="5" fill="white" stroke="#475569" strokeWidth="2" />
          <line x1="555" y1="570" x2="560" y2="580" stroke="#475569" strokeWidth="2.5" />
          <line x1="565" y1="570" x2="560" y2="580" stroke="#475569" strokeWidth="2.5" />
          <text x="575" y="535" fill="#1e3a8a" fontSize="13" fontWeight="600">makes</text>

          {/* Transaksi_Pajak to Bukti_Pembayaran (1 to 1) */}
          <line x1="690" y1="670" x2="880" y2="670" stroke="#475569" strokeWidth="2.5" />
          <circle cx="695" cy="670" r="5" fill="white" stroke="#475569" strokeWidth="2" />
          <line x1="870" y1="665" x2="880" y2="670" stroke="#475569" strokeWidth="2.5" />
          <line x1="870" y1="675" x2="880" y2="670" stroke="#475569" strokeWidth="2.5" />
          <text x="760" y="660" fill="#1e3a8a" fontSize="13" fontWeight="600">generates</text>

          {/* Cardinality Labels */}
          <text x="310" y="110" fill="#475569" fontSize="12" fontWeight="600">1</text>
          <text x="425" y="110" fill="#475569" fontSize="12" fontWeight="600">*</text>
          
          <text x="545" y="215" fill="#475569" fontSize="12" fontWeight="600">1</text>
          <text x="545" y="295" fill="#475569" fontSize="12" fontWeight="600">1</text>
          
          <text x="545" y="495" fill="#475569" fontSize="12" fontWeight="600">1</text>
          <text x="545" y="575" fill="#475569" fontSize="12" fontWeight="600">*</text>
          
          <text x="700" y="685" fill="#475569" fontSize="12" fontWeight="600">1</text>
          <text x="860" y="685" fill="#475569" fontSize="12" fontWeight="600">1</text>

          {/* Legend */}
          <g transform="translate(50, 700)">
            <text x="0" y="0" fill="#1e3a8a" fontSize="14" fontWeight="600">Keterangan:</text>
            
            <text x="0" y="25" fill="#1e40af" fontSize="13" fontWeight="600">🔑</text>
            <text x="25" y="25" fill="#475569" fontSize="12">Primary Key (PK)</text>
            
            <text x="200" y="25" fill="#475569" fontSize="13" fontWeight="600">🔗</text>
            <text x="225" y="25" fill="#475569" fontSize="12">Foreign Key (FK)</text>
            
            <circle cx="430" cy="20" r="5" fill="white" stroke="#475569" strokeWidth="2" />
            <line x1="440" y1="20" x2="470" y2="20" stroke="#475569" strokeWidth="2" />
            <line x1="465" y1="15" x2="470" y2="20" stroke="#475569" strokeWidth="2" />
            <line x1="465" y1="25" x2="470" y2="20" stroke="#475569" strokeWidth="2" />
            <text x="480" y="25" fill="#475569" fontSize="12">One to Many (1 : *)</text>
            
            <circle cx="700" cy="20" r="5" fill="white" stroke="#475569" strokeWidth="2" />
            <line x1="710" y1="20" x2="740" y2="20" stroke="#475569" strokeWidth="2" />
            <line x1="735" y1="15" x2="740" y2="20" stroke="#475569" strokeWidth="2" />
            <line x1="735" y1="25" x2="740" y2="20" stroke="#475569" strokeWidth="2" />
            <text x="750" y="25" fill="#475569" fontSize="12">One to One (1 : 1)</text>
          </g>
        </svg>
      </div>

      {/* Description */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 space-y-4">
        <h3 className="text-slate-900">Penjelasan Entity Relationship Diagram</h3>
        
        <div className="space-y-4 text-slate-700">
          <div>
            <p className="font-semibold text-slate-900 mb-2">Entitas dan Atribut:</p>
            
            <div className="space-y-3 ml-4">
              <div>
                <p className="font-semibold text-slate-800">1. Role</p>
                <ul className="list-disc list-inside ml-4 text-sm space-y-1">
                  <li><strong>id_role (PK):</strong> Identifier unik untuk role</li>
                  <li><strong>nama_role:</strong> Nama role (Admin atau Wajib Pajak)</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-slate-800">2. User</p>
                <ul className="list-disc list-inside ml-4 text-sm space-y-1">
                  <li><strong>id_user (PK):</strong> Identifier unik untuk user</li>
                  <li><strong>username:</strong> Username untuk login</li>
                  <li><strong>password:</strong> Password terenkripsi</li>
                  <li><strong>role_id (FK):</strong> Foreign key ke tabel Role</li>
                  <li><strong>status_aktif:</strong> Status aktif user (boolean)</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-slate-800">3. Wajib_Pajak</p>
                <ul className="list-disc list-inside ml-4 text-sm space-y-1">
                  <li><strong>id_wp (PK):</strong> Identifier unik untuk wajib pajak</li>
                  <li><strong>nama_lengkap:</strong> Nama lengkap wajib pajak</li>
                  <li><strong>npwp:</strong> Nomor Pokok Wajib Pajak</li>
                  <li><strong>pekerjaan:</strong> Jenis pekerjaan</li>
                  <li><strong>pendapatan_bulanan:</strong> Pendapatan per bulan</li>
                  <li><strong>id_user (FK):</strong> Foreign key ke tabel User</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-slate-800">4. Tarif_Pajak</p>
                <ul className="list-disc list-inside ml-4 text-sm space-y-1">
                  <li><strong>id_tarif (PK):</strong> Identifier unik untuk tarif</li>
                  <li><strong>batas_min:</strong> Batas minimum penghasilan kena pajak</li>
                  <li><strong>batas_maks:</strong> Batas maksimum penghasilan kena pajak</li>
                  <li><strong>persentase_pajak:</strong> Persentase tarif pajak progresif</li>
                  <li><strong>tahun_berlaku:</strong> Tahun berlakunya tarif</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-slate-800">5. Transaksi_Pajak</p>
                <ul className="list-disc list-inside ml-4 text-sm space-y-1">
                  <li><strong>id_transaksi (PK):</strong> Identifier unik untuk transaksi</li>
                  <li><strong>id_wp (FK):</strong> Foreign key ke tabel Wajib_Pajak</li>
                  <li><strong>tanggal_transaksi:</strong> Tanggal transaksi dilakukan</li>
                  <li><strong>total_pajak:</strong> Jumlah pajak yang harus dibayar</li>
                  <li><strong>metode_pembayaran:</strong> Metode yang digunakan (Transfer, VA, E-wallet)</li>
                  <li><strong>status_pembayaran:</strong> Status (Pending, Lunas)</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-slate-800">6. Bukti_Pembayaran</p>
                <ul className="list-disc list-inside ml-4 text-sm space-y-1">
                  <li><strong>id_bukti (PK):</strong> Identifier unik untuk bukti</li>
                  <li><strong>id_transaksi (FK):</strong> Foreign key ke tabel Transaksi_Pajak</li>
                  <li><strong>kode_unik:</strong> Kode unik bukti pembayaran</li>
                  <li><strong>tanggal_cetak:</strong> Tanggal bukti dicetak</li>
                  <li><strong>file_pdf_path:</strong> Path file PDF bukti pembayaran</li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <p className="font-semibold text-slate-900 mb-2">Relasi Antar Entitas (Crow's Foot Notation):</p>
            <ul className="list-disc list-inside ml-4 space-y-1">
              <li><strong>Role → User (1 : *):</strong> Satu role dapat dimiliki oleh banyak user</li>
              <li><strong>User → Wajib_Pajak (1 : 1):</strong> Satu user hanya memiliki satu profil wajib pajak</li>
              <li><strong>Wajib_Pajak → Transaksi_Pajak (1 : *):</strong> Satu wajib pajak dapat melakukan banyak transaksi</li>
              <li><strong>Transaksi_Pajak → Bukti_Pembayaran (1 : 1):</strong> Satu transaksi menghasilkan satu bukti pembayaran</li>
            </ul>
          </div>

          <div>
            <p className="font-semibold text-slate-900 mb-2">Normalisasi Database:</p>
            <p className="ml-4">Database telah mengikuti bentuk normal 3NF (Third Normal Form) dengan memisahkan entitas berdasarkan fungsinya dan menghilangkan redundansi data. Setiap tabel memiliki primary key yang unik dan foreign key untuk menjaga integritas referensial.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
