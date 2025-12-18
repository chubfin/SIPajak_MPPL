import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Settings, Plus, Percent, Info } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';

// Data tarif pajak progresif
const tarifPajakList = [
  { id: 1, batas_min: 0, batas_maks: 60000000, persentase: 5, tahun: 2024 },
  { id: 2, batas_min: 60000000, batas_maks: 250000000, persentase: 15, tahun: 2024 },
  { id: 3, batas_min: 250000000, batas_maks: 500000000, persentase: 25, tahun: 2024 },
  { id: 4, batas_min: 500000000, batas_maks: 5000000000, persentase: 30, tahun: 2024 },
  { id: 5, batas_min: 5000000000, batas_maks: 999999999999, persentase: 35, tahun: 2024 },
];

// Data PTKP
const ptkpList = [
  { id: 1, status: 'TK/0', keterangan: 'Tidak Kawin, 0 Tanggungan', nilai: 54000000, tahun: 2024 },
  { id: 2, status: 'TK/1', keterangan: 'Tidak Kawin, 1 Tanggungan', nilai: 58500000, tahun: 2024 },
  { id: 3, status: 'TK/2', keterangan: 'Tidak Kawin, 2 Tanggungan', nilai: 63000000, tahun: 2024 },
  { id: 4, status: 'TK/3', keterangan: 'Tidak Kawin, 3 Tanggungan', nilai: 67500000, tahun: 2024 },
  { id: 5, status: 'K/0', keterangan: 'Kawin, 0 Tanggungan', nilai: 58500000, tahun: 2024 },
  { id: 6, status: 'K/1', keterangan: 'Kawin, 1 Tanggungan', nilai: 63000000, tahun: 2024 },
  { id: 7, status: 'K/2', keterangan: 'Kawin, 2 Tanggungan', nilai: 67500000, tahun: 2024 },
  { id: 8, status: 'K/3', keterangan: 'Kawin, 3 Tanggungan', nilai: 72000000, tahun: 2024 },
];

export function ManajemenTarif() {
  const formatCurrency = (value: number) => {
    return 'Rp ' + value.toLocaleString('id-ID');
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-1">Manajemen Tarif & Aturan Pajak</h2>
        <p className="text-slate-600">Kelola tarif pajak progresif dan PTKP</p>
      </div>

      {/* Tarif Pajak Progresif */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Percent className="w-5 h-5 text-blue-600" />
                Tarif Pajak Progresif PPh 21
              </CardTitle>
              <CardDescription>Pengaturan tarif pajak berdasarkan lapisan penghasilan</CardDescription>
            </div>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Tambah Tarif
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Layer</TableHead>
                  <TableHead>Batas Minimum</TableHead>
                  <TableHead>Batas Maksimum</TableHead>
                  <TableHead>Persentase Pajak</TableHead>
                  <TableHead>Tahun Berlaku</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tarifPajakList.map((tarif, index) => (
                  <TableRow key={tarif.id}>
                    <TableCell>
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm">
                        Layer {index + 1}
                      </span>
                    </TableCell>
                    <TableCell>{formatCurrency(tarif.batas_min)}</TableCell>
                    <TableCell>
                      {tarif.batas_maks > 5000000000 
                        ? 'Di atas 5 Miliar' 
                        : formatCurrency(tarif.batas_maks)}
                    </TableCell>
                    <TableCell className="font-medium">{tarif.persentase}%</TableCell>
                    <TableCell>{tarif.tahun}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Settings className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* PTKP */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Penghasilan Tidak Kena Pajak (PTKP)</CardTitle>
              <CardDescription>Pengaturan PTKP berdasarkan status perkawinan dan tanggungan</CardDescription>
            </div>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Tambah PTKP
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Status</TableHead>
                  <TableHead>Keterangan</TableHead>
                  <TableHead>Nilai PTKP</TableHead>
                  <TableHead>Tahun Berlaku</TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {ptkpList.map((ptkp) => (
                  <TableRow key={ptkp.id}>
                    <TableCell>
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded font-medium">
                        {ptkp.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-slate-600">{ptkp.keterangan}</TableCell>
                    <TableCell className="font-medium">{formatCurrency(ptkp.nilai)}</TableCell>
                    <TableCell>{ptkp.tahun}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Settings className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Form Update Tarif */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle>Update Tarif & PTKP untuk Tahun Baru</CardTitle>
          <CardDescription>Form untuk mengupdate aturan pajak sesuai peraturan terbaru</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="tahun">Tahun Berlaku</Label>
              <Input id="tahun" type="number" placeholder="2025" defaultValue="2024" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status Aturan</Label>
              <select 
                id="status" 
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="aktif">Aktif</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <Button>
              Simpan Perubahan
            </Button>
            <Button variant="outline">
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Info Card */}
      <Card className="bg-slate-50 border-slate-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Info className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="text-slate-900 mb-2">Informasi Penting</h3>
              <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
                <li>Tarif pajak progresif mengikuti Undang-Undang Pajak Penghasilan yang berlaku</li>
                <li>PTKP diatur berdasarkan status perkawinan dan jumlah tanggungan wajib pajak</li>
                <li>Perubahan tarif dan PTKP harus mengacu pada peraturan resmi Direktorat Jenderal Pajak</li>
                <li>Sistem akan otomatis menggunakan tarif yang sesuai berdasarkan tahun berlaku</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
