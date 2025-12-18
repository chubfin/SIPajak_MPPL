import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Shield, Users, Settings, FileText, LogOut, TrendingUp } from 'lucide-react';
import { User, Transaksi } from '../App';
import { LaporanTransaksi } from './LaporanTransaksi';
import { ManajemenTarif } from './ManajemenTarif';

type DashboardAdminProps = {
  user: User;
  transaksiList: Transaksi[];
  onLogout: () => void;
};

type MenuItem = 'overview' | 'laporan' | 'tarif' | 'users';

export function DashboardAdmin({ user, transaksiList, onLogout }: DashboardAdminProps) {
  const [activeMenu, setActiveMenu] = useState<MenuItem>('overview');

  const menuItems = [
    { id: 'overview' as MenuItem, label: 'Dashboard', icon: TrendingUp },
    { id: 'laporan' as MenuItem, label: 'Laporan Transaksi', icon: FileText },
    { id: 'tarif' as MenuItem, label: 'Kelola Tarif', icon: Settings },
    { id: 'users' as MenuItem, label: 'Kelola Pengguna', icon: Users },
  ];

  const totalTransaksi = transaksiList.length;
  const totalPajak = transaksiList.reduce((sum, t) => sum + t.total_pajak, 0);
  const transaksiLunas = transaksiList.filter(t => t.status_pembayaran === 'Lunas').length;
  const transaksiPending = transaksiList.filter(t => t.status_pembayaran === 'Pending').length;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-700 border-b border-blue-800 shadow-lg sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2 rounded-lg">
                <Shield className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h1 className="text-white">Admin Dashboard</h1>
                <p className="text-sm text-blue-100">Sistem Pembayaran Pajak - {user.nama_lengkap}</p>
              </div>
            </div>
            <Button variant="secondary" onClick={onLogout} size="sm">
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
                  <h2 className="text-slate-900 mb-1">Selamat Datang, Administrator</h2>
                  <p className="text-slate-600">Monitor dan kelola sistem pembayaran pajak</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <Card className="border-l-4 border-l-blue-600">
                    <CardHeader className="pb-3">
                      <CardDescription>Total Transaksi</CardDescription>
                      <CardTitle className="text-slate-900">{totalTransaksi}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-600">Semua transaksi</p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-green-600">
                    <CardHeader className="pb-3">
                      <CardDescription>Transaksi Lunas</CardDescription>
                      <CardTitle className="text-slate-900">{transaksiLunas}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-600">Pembayaran selesai</p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-orange-600">
                    <CardHeader className="pb-3">
                      <CardDescription>Pending</CardDescription>
                      <CardTitle className="text-slate-900">{transaksiPending}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-600">Menunggu pembayaran</p>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-purple-600">
                    <CardHeader className="pb-3">
                      <CardDescription>Total Pajak</CardDescription>
                      <CardTitle className="text-slate-900">
                        Rp {(totalPajak / 1000000).toFixed(1)}M
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-slate-600">Nilai transaksi</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Transactions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Transaksi Terbaru</CardTitle>
                    <CardDescription>5 transaksi terakhir dalam sistem</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {transaksiList.length === 0 ? (
                      <div className="text-center py-8 text-slate-600">
                        Belum ada transaksi dalam sistem
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {transaksiList.slice(-5).reverse().map((transaksi) => (
                          <div
                            key={transaksi.id_transaksi}
                            className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                          >
                            <div>
                              <p className="text-slate-900">{transaksi.id_transaksi}</p>
                              <p className="text-sm text-slate-600">
                                {new Date(transaksi.tanggal_transaksi).toLocaleDateString('id-ID')}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-slate-900">
                                Rp {transaksi.total_pajak.toLocaleString('id-ID')}
                              </p>
                              <span
                                className={`text-xs px-2 py-1 rounded ${
                                  transaksi.status_pembayaran === 'Lunas'
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-orange-100 text-orange-700'
                                }`}
                              >
                                {transaksi.status_pembayaran}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-600" />
                        Statistik Pembayaran
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-700">Tingkat Kepatuhan</span>
                          <span className="text-slate-900">
                            {totalTransaksi > 0 ? ((transaksiLunas / totalTransaksi) * 100).toFixed(1) : 0}%
                          </span>
                        </div>
                        <div className="w-full bg-blue-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{
                              width: totalTransaksi > 0 ? `${(transaksiLunas / totalTransaksi) * 100}%` : '0%',
                            }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-green-600" />
                        Total Pendapatan Pajak
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <p className="text-3xl text-slate-900">
                          Rp {totalPajak.toLocaleString('id-ID')}
                        </p>
                        <p className="text-sm text-slate-600">Dari {transaksiLunas} transaksi lunas</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeMenu === 'laporan' && (
              <LaporanTransaksi transaksiList={transaksiList} />
            )}

            {activeMenu === 'tarif' && <ManajemenTarif />}

            {activeMenu === 'users' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-slate-900 mb-1">Kelola Pengguna</h2>
                  <p className="text-slate-600">Manajemen data wajib pajak dan admin</p>
                </div>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center py-12">
                      <Users className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                      <h3 className="text-slate-900 mb-2">Fitur Manajemen Pengguna</h3>
                      <p className="text-slate-600">
                        Modul untuk mengelola data pengguna dan wajib pajak
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
