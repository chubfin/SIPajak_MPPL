import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { FileText, Download, Filter, Calendar } from 'lucide-react';
import { Transaksi } from '../App';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';

type LaporanTransaksiProps = {
  transaksiList: Transaksi[];
};

export function LaporanTransaksi({ transaksiList }: LaporanTransaksiProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleExport = () => {
    // Simulate export
    alert('Laporan akan diexport ke format Excel/PDF');
  };

  const totalLunas = transaksiList
    .filter(t => t.status_pembayaran === 'Lunas')
    .reduce((sum, t) => sum + t.total_pajak, 0);
  
  const totalPending = transaksiList
    .filter(t => t.status_pembayaran === 'Pending')
    .reduce((sum, t) => sum + t.total_pajak, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-slate-900 mb-1">Laporan Transaksi</h2>
          <p className="text-slate-600">Semua transaksi pembayaran pajak dalam sistem</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-3 rounded-lg">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm text-slate-600">Total Transaksi</p>
                <p className="text-2xl text-slate-900">{transaksiList.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardContent className="pt-6">
            <div>
              <p className="text-sm text-slate-600 mb-1">Pajak Terkumpul (Lunas)</p>
              <p className="text-2xl text-slate-900">Rp {totalLunas.toLocaleString('id-ID')}</p>
              <p className="text-xs text-green-700 mt-1">
                {transaksiList.filter(t => t.status_pembayaran === 'Lunas').length} transaksi
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-orange-50 border-orange-200">
          <CardContent className="pt-6">
            <div>
              <p className="text-sm text-slate-600 mb-1">Pending Pembayaran</p>
              <p className="text-2xl text-slate-900">Rp {totalPending.toLocaleString('id-ID')}</p>
              <p className="text-xs text-orange-700 mt-1">
                {transaksiList.filter(t => t.status_pembayaran === 'Pending').length} transaksi
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transactions Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Transaksi</CardTitle>
          <CardDescription>
            Showing {transaksiList.length} transaction(s)
          </CardDescription>
        </CardHeader>
        <CardContent>
          {transaksiList.length === 0 ? (
            <div className="text-center py-12">
              <FileText className="w-12 h-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-slate-900 mb-2">Belum Ada Transaksi</h3>
              <p className="text-slate-600">
                Belum ada transaksi yang tercatat dalam sistem
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID Transaksi</TableHead>
                    <TableHead>ID WP</TableHead>
                    <TableHead>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        Tanggal
                      </div>
                    </TableHead>
                    <TableHead>Metode</TableHead>
                    <TableHead className="text-right">Total Pajak</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Bukti</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {transaksiList.map((transaksi) => (
                    <TableRow key={transaksi.id_transaksi}>
                      <TableCell className="font-medium">{transaksi.id_transaksi}</TableCell>
                      <TableCell className="text-slate-600">{transaksi.id_wp}</TableCell>
                      <TableCell className="text-sm text-slate-600">
                        {formatDate(transaksi.tanggal_transaksi)}
                      </TableCell>
                      <TableCell>
                        <span className="text-sm capitalize">{transaksi.metode_pembayaran}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        Rp {transaksi.total_pajak.toLocaleString('id-ID')}
                      </TableCell>
                      <TableCell>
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
                      </TableCell>
                      <TableCell>
                        {transaksi.kode_bukti && (
                          <span className="text-xs text-slate-600">{transaksi.kode_bukti}</span>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Export Info */}
      <Card className="bg-slate-50 border-slate-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Download className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-slate-900 mb-2">Export Laporan</h3>
              <p className="text-sm text-slate-700 mb-3">
                Laporan dapat diexport dalam format Excel (.xlsx) atau PDF untuk keperluan dokumentasi dan pelaporan.
              </p>
              <ul className="list-disc list-inside text-sm text-slate-600 space-y-1">
                <li>Laporan Harian, Bulanan, atau Tahunan</li>
                <li>Filter berdasarkan status pembayaran</li>
                <li>Rekap total penerimaan pajak</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
