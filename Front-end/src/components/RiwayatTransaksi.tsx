import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Download, Calendar, CreditCard, FileText, CheckCircle2, Clock } from 'lucide-react';
import { Transaksi } from '../App';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';

type RiwayatTransaksiProps = {
  transaksiList: Transaksi[];
  onUpdateTransaksi: (id: string, updates: Partial<Transaksi>) => void;
};

export function RiwayatTransaksi({ transaksiList }: RiwayatTransaksiProps) {
  const [selectedTransaksi, setSelectedTransaksi] = useState<Transaksi | null>(null);
  const [showBukti, setShowBukti] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleDownloadBukti = (transaksi: Transaksi) => {
    setSelectedTransaksi(transaksi);
    setShowBukti(true);
  };

  const handlePrintBukti = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-1">Riwayat Transaksi</h2>
        <p className="text-slate-600">Lihat semua transaksi pembayaran pajak Anda</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-3 rounded-lg">
                <FileText className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Total Transaksi</p>
                <p className="text-2xl text-slate-900">{transaksiList.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Lunas</p>
                <p className="text-2xl text-slate-900">
                  {transaksiList.filter((t) => t.status_pembayaran === 'Lunas').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-orange-100 p-3 rounded-lg">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Pending</p>
                <p className="text-2xl text-slate-900">
                  {transaksiList.filter((t) => t.status_pembayaran === 'Pending').length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaksi List */}
      {transaksiList.length === 0 ? (
        <Card>
          <CardContent className="pt-6">
            <div className="text-center py-12">
              <div className="flex justify-center mb-4">
                <div className="bg-slate-100 p-4 rounded-full">
                  <FileText className="w-8 h-8 text-slate-400" />
                </div>
              </div>
              <h3 className="text-slate-900 mb-2">Belum Ada Transaksi</h3>
              <p className="text-slate-600">
                Anda belum memiliki riwayat transaksi pembayaran pajak
              </p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Daftar Transaksi</CardTitle>
            <CardDescription>Semua transaksi pembayaran pajak Anda</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transaksiList.map((transaksi) => (
                <div
                  key={transaksi.id_transaksi}
                  className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <div className="bg-blue-100 p-2 rounded-lg">
                          <FileText className="w-4 h-4 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-slate-900">{transaksi.id_transaksi}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <Calendar className="w-3 h-3 text-slate-500" />
                            <p className="text-sm text-slate-600">{formatDate(transaksi.tanggal_transaksi)}</p>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 ml-11">
                        <div className="flex items-center gap-1.5">
                          <CreditCard className="w-3 h-3 text-slate-500" />
                          <span className="text-sm text-slate-600 capitalize">{transaksi.metode_pembayaran}</span>
                        </div>
                        <Badge
                          variant={transaksi.status_pembayaran === 'Lunas' ? 'default' : 'secondary'}
                          className={
                            transaksi.status_pembayaran === 'Lunas'
                              ? 'bg-green-600'
                              : 'bg-orange-500'
                          }
                        >
                          {transaksi.status_pembayaran}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-slate-600">Total Pajak</p>
                        <p className="text-xl text-slate-900">
                          Rp {transaksi.total_pajak.toLocaleString('id-ID')}
                        </p>
                      </div>
                      {transaksi.status_pembayaran === 'Lunas' && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDownloadBukti(transaksi)}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Bukti
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Bukti Pembayaran Dialog */}
      <Dialog open={showBukti} onOpenChange={setShowBukti}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Bukti Pembayaran Pajak</DialogTitle>
            <DialogDescription>
              Simpan atau cetak bukti pembayaran ini sebagai arsip
            </DialogDescription>
          </DialogHeader>

          {selectedTransaksi && (
            <div className="space-y-6">
              {/* Bukti Content */}
              <div className="border-2 border-slate-200 rounded-lg p-6 bg-white">
                <div className="text-center mb-6 pb-6 border-b-2 border-slate-200">
                  <h3 className="text-slate-900 mb-1">BUKTI PEMBAYARAN PAJAK</h3>
                  <p className="text-sm text-slate-600">Direktorat Jenderal Pajak</p>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-600 mb-1">Kode Bukti</p>
                      <p className="text-slate-900">{selectedTransaksi.kode_bukti}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-1">ID Transaksi</p>
                      <p className="text-slate-900">{selectedTransaksi.id_transaksi}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-600 mb-1">Tanggal Pembayaran</p>
                      <p className="text-slate-900">{formatDate(selectedTransaksi.tanggal_transaksi)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-600 mb-1">Metode Pembayaran</p>
                      <p className="text-slate-900 capitalize">{selectedTransaksi.metode_pembayaran}</p>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-700">Total Pajak Dibayarkan</span>
                      <span className="text-2xl text-slate-900">
                        Rp {selectedTransaksi.total_pajak.toLocaleString('id-ID')}
                      </span>
                    </div>
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-4">
                    <div className="flex items-center gap-2 justify-center">
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                      <span className="text-green-800">Status: {selectedTransaksi.status_pembayaran}</span>
                    </div>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-200">
                    <p className="text-xs text-slate-500 text-center">
                      Dokumen ini adalah bukti pembayaran resmi yang sah.
                      <br />
                      Simpan dengan baik untuk keperluan administrasi perpajakan.
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Button onClick={handlePrintBukti} className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Download PDF
                </Button>
                <Button variant="outline" onClick={() => setShowBukti(false)}>
                  Tutup
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
