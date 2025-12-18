import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Calculator, Receipt, History, LogOut, User as UserIcon, Wallet } from 'lucide-react';
import { User, WajibPajak, Transaksi } from '../App';
import { PerhitunganPajak } from './PerhitunganPajak';
import { PembayaranPajak } from './PembayaranPajak';
import { RiwayatTransaksi } from './RiwayatTransaksi';
import { ProfileWP } from './ProfileWP';

type DashboardWPProps = {
  user: User;
  wajibPajak: WajibPajak | null;
  transaksiList: Transaksi[];
  onLogout: () => void;
  onAddTransaksi: (transaksi: Transaksi) => void;
  onUpdateTransaksi: (id: string, updates: Partial<Transaksi>) => void;
};

type MenuItem = 'overview' | 'profile' | 'perhitungan' | 'pembayaran' | 'riwayat';

export function DashboardWP({ user, wajibPajak, transaksiList, onLogout, onAddTransaksi, onUpdateTransaksi }: DashboardWPProps) {
  const [activeMenu, setActiveMenu] = useState<MenuItem>('overview');
  const [currentCalculation, setCurrentCalculation] = useState<{
    total_pajak: number;
    pendapatan_tahunan: number;
  } | null>(null);

  const menuItems = [
    { id: 'overview' as MenuItem, label: 'Dashboard', icon: Wallet },
    { id: 'profile' as MenuItem, label: 'Profil Saya', icon: UserIcon },
    { id: 'perhitungan' as MenuItem, label: 'Hitung Pajak', icon: Calculator },
    { id: 'pembayaran' as MenuItem, label: 'Pembayaran', icon: Receipt },
    { id: 'riwayat' as MenuItem, label: 'Riwayat', icon: History },
  ];

  const totalLunas = transaksiList.filter(t => t.status_pembayaran === 'Lunas').reduce((sum, t) => sum + t.total_pajak, 0);
  const totalPending = transaksiList.filter(t => t.status_pembayaran === 'Pending').reduce((sum, t) => sum + t.total_pajak, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-slate-900">Sistem Pembayaran Pajak</h1>
                <p className="text-sm text-slate-600">Wajib Pajak - {user.nama_lengkap}</p>
              </div>
            </div>
            <Button variant="outline" onClick={onLogout} size="sm">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-12 gap-6">
          {/* Sidebar */}
          <div className="col-span-12 lg:col-span-3">
            <Card>
              <CardContent className="p-4">
                <nav className="space-y-2">
                  {menuItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveMenu(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                          activeMenu === item.id
                            ? 'bg-blue-600 text-white shadow-md'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="col-span-12 lg:col-span-9">
            {activeMenu === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-slate-900 mb-1">Selamat Datang, {user.nama_lengkap}!</h2>
                  <p className="text-slate-600">Kelola pajak Anda dengan mudah dan cepat</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card className="border-l-4 border-l-blue-600">
                    <CardHeader className="pb-3">
                      <CardDescription>Total Transaksi</CardDescription>
                      <CardTitle className="text-slate-900">{transaksiList.length}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-600">Semua transaksi pajak</p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-green-600">
                    <CardHeader className="pb-3">
                      <CardDescription>Total Dibayar</CardDescription>
                      <CardTitle className="text-slate-900">
                        Rp {totalLunas.toLocaleString('id-ID')}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-600">{transaksiList.filter(t => t.status_pembayaran === 'Lunas').length} transaksi lunas</p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-orange-600">
                    <CardHeader className="pb-3">
                      <CardDescription>Menunggu Pembayaran</CardDescription>
                      <CardTitle className="text-slate-900">
                        Rp {totalPending.toLocaleString('id-ID')}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-600">{transaksiList.filter(t => t.status_pembayaran === 'Pending').length} transaksi pending</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Aksi Cepat</CardTitle>
                    <CardDescription>Pilih menu untuk memulai</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Button
                        variant="outline"
                        className="h-auto py-6 flex-col gap-2"
                        onClick={() => setActiveMenu('perhitungan')}
                      >
                        <Calculator className="w-8 h-8 text-blue-600" />
                        <div className="text-center">
                          <p className="font-medium">Hitung Pajak</p>
                          <p className="text-xs text-slate-600">Hitung PPh 21 otomatis</p>
                        </div>
                      </Button>

                      <Button
                        variant="outline"
                        className="h-auto py-6 flex-col gap-2"
                        onClick={() => setActiveMenu('riwayat')}
                      >
                        <History className="w-8 h-8 text-green-600" />
                        <div className="text-center">
                          <p className="font-medium">Lihat Riwayat</p>
                          <p className="text-xs text-slate-600">Transaksi & bukti bayar</p>
                        </div>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Info Card */}
                <Card className="bg-blue-50 border-blue-200">
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <div className="bg-blue-600 p-3 rounded-lg h-fit">
                        <Receipt className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-slate-900 mb-2">Informasi Pajak Penghasilan (PPh 21)</h3>
                        <p className="text-sm text-slate-700">
                          Sistem ini menghitung pajak penghasilan karyawan secara otomatis berdasarkan:
                        </p>
                        <ul className="list-disc list-inside text-sm text-slate-700 mt-2 space-y-1">
                          <li>Pendapatan bulanan/tahunan</li>
                          <li>PTKP (Penghasilan Tidak Kena Pajak)</li>
                          <li>Tarif progresif sesuai peraturan perpajakan</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeMenu === 'profile' && wajibPajak && (
              <ProfileWP wajibPajak={wajibPajak} />
            )}

            {activeMenu === 'perhitungan' && wajibPajak && (
              <PerhitunganPajak 
                wajibPajak={wajibPajak}
                onCalculate={(result) => {
                  setCurrentCalculation(result);
                  setActiveMenu('pembayaran');
                }}
              />
            )}

            {activeMenu === 'pembayaran' && wajibPajak && (
              <PembayaranPajak 
                wajibPajak={wajibPajak}
                currentCalculation={currentCalculation}
                onPaymentComplete={(transaksi) => {
                  onAddTransaksi(transaksi);
                  setCurrentCalculation(null);
                  setActiveMenu('riwayat');
                }}
              />
            )}

            {activeMenu === 'riwayat' && (
              <RiwayatTransaksi 
                transaksiList={transaksiList}
                onUpdateTransaksi={onUpdateTransaksi}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
