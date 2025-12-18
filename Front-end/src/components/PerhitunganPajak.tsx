import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Calculator, Info } from 'lucide-react';
import { WajibPajak } from '../App';

type PerhitunganPajakProps = {
  wajibPajak: WajibPajak;
  onCalculate: (result: { total_pajak: number; pendapatan_tahunan: number }) => void;
};

// Tarif Pajak Progresif PPh 21
const tarifPajak = [
  { min: 0, max: 60000000, rate: 0.05, label: '5%' },
  { min: 60000000, max: 250000000, rate: 0.15, label: '15%' },
  { min: 250000000, max: 500000000, rate: 0.25, label: '25%' },
  { min: 500000000, max: 5000000000, rate: 0.30, label: '30%' },
  { min: 5000000000, max: Infinity, rate: 0.35, label: '35%' },
];

// PTKP berdasarkan status
const ptkpData = {
  'TK/0': 54000000,
  'TK/1': 58500000,
  'TK/2': 63000000,
  'TK/3': 67500000,
  'K/0': 58500000,
  'K/1': 63000000,
  'K/2': 67500000,
  'K/3': 72000000,
};

export function PerhitunganPajak({ wajibPajak, onCalculate }: PerhitunganPajakProps) {
  const [pendapatanBulanan, setPendapatanBulanan] = useState(wajibPajak.pendapatan_bulanan.toString());
  const [statusPTKP, setStatusPTKP] = useState<keyof typeof ptkpData>('TK/0');
  const [hasilHitung, setHasilHitung] = useState<{
    pendapatan_tahunan: number;
    ptkp: number;
    pkp: number;
    rincian: { layer: string; amount: number; rate: number; pajak: number }[];
    total_pajak: number;
  } | null>(null);

  const handleHitung = () => {
    const pendapatanBulananNum = parseFloat(pendapatanBulanan);
    const pendapatanTahunan = pendapatanBulananNum * 12;
    const ptkp = ptkpData[statusPTKP];
    const pkp = Math.max(0, pendapatanTahunan - ptkp);

    // Hitung pajak progresif
    const rincian: { layer: string; amount: number; rate: number; pajak: number }[] = [];
    let sisaPKP = pkp;
    let totalPajak = 0;

    for (let i = 0; i < tarifPajak.length && sisaPKP > 0; i++) {
      const tarif = tarifPajak[i];
      const layerMax = tarif.max - tarif.min;
      const kenaLayer = Math.min(sisaPKP, layerMax);
      const pajakLayer = kenaLayer * tarif.rate;

      if (kenaLayer > 0) {
        rincian.push({
          layer: `Layer ${i + 1} (${tarif.label})`,
          amount: kenaLayer,
          rate: tarif.rate,
          pajak: pajakLayer,
        });
        totalPajak += pajakLayer;
        sisaPKP -= kenaLayer;
      }
    }

    setHasilHitung({
      pendapatan_tahunan: pendapatanTahunan,
      ptkp,
      pkp,
      rincian,
      total_pajak: totalPajak,
    });
  };

  const handleLanjutPembayaran = () => {
    if (hasilHitung) {
      onCalculate({
        total_pajak: hasilHitung.total_pajak,
        pendapatan_tahunan: hasilHitung.pendapatan_tahunan,
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-1">Perhitungan Pajak PPh 21</h2>
        <p className="text-slate-600">Hitung pajak penghasilan Anda secara otomatis</p>
      </div>

      {/* Input Form */}
      <Card>
        <CardHeader>
          <CardTitle>Input Data Perhitungan</CardTitle>
          <CardDescription>Masukkan data pendapatan dan status PTKP Anda</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pendapatan">Pendapatan Bulanan (Rp)</Label>
              <Input
                id="pendapatan"
                type="number"
                value={pendapatanBulanan}
                onChange={(e) => setPendapatanBulanan(e.target.value)}
                placeholder="15000000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ptkp">Status PTKP</Label>
              <Select value={statusPTKP} onValueChange={(value) => setStatusPTKP(value as keyof typeof ptkpData)}>
                <SelectTrigger id="ptkp">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="TK/0">TK/0 - Tidak Kawin, 0 Tanggungan</SelectItem>
                  <SelectItem value="TK/1">TK/1 - Tidak Kawin, 1 Tanggungan</SelectItem>
                  <SelectItem value="TK/2">TK/2 - Tidak Kawin, 2 Tanggungan</SelectItem>
                  <SelectItem value="TK/3">TK/3 - Tidak Kawin, 3 Tanggungan</SelectItem>
                  <SelectItem value="K/0">K/0 - Kawin, 0 Tanggungan</SelectItem>
                  <SelectItem value="K/1">K/1 - Kawin, 1 Tanggungan</SelectItem>
                  <SelectItem value="K/2">K/2 - Kawin, 2 Tanggungan</SelectItem>
                  <SelectItem value="K/3">K/3 - Kawin, 3 Tanggungan</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Button onClick={handleHitung} className="w-full">
            <Calculator className="w-4 h-4 mr-2" />
            Hitung Pajak
          </Button>
        </CardContent>
      </Card>

      {/* Hasil Perhitungan */}
      {hasilHitung && (
        <div className="space-y-4">
          <Card className="border-blue-200 bg-blue-50">
            <CardHeader>
              <CardTitle>Hasil Perhitungan</CardTitle>
              <CardDescription>Rincian perhitungan pajak PPh 21 Anda</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-blue-200">
                  <span className="text-slate-700">Pendapatan Tahunan</span>
                  <span className="text-slate-900">Rp {hasilHitung.pendapatan_tahunan.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-blue-200">
                  <span className="text-slate-700">PTKP ({statusPTKP})</span>
                  <span className="text-slate-900">- Rp {hasilHitung.ptkp.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between py-2 border-b-2 border-blue-300">
                  <span className="text-slate-900">Penghasilan Kena Pajak (PKP)</span>
                  <span className="text-slate-900">Rp {hasilHitung.pkp.toLocaleString('id-ID')}</span>
                </div>
              </div>

              {hasilHitung.pkp > 0 && (
                <div className="space-y-3 pt-4">
                  <h4 className="text-slate-900">Rincian Tarif Progresif:</h4>
                  {hasilHitung.rincian.map((item, index) => (
                    <div key={index} className="bg-white rounded-lg p-3 space-y-1">
                      <div className="flex justify-between">
                        <span className="text-sm text-slate-700">{item.layer}</span>
                        <span className="text-sm text-slate-900">{(item.rate * 100)}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-xs text-slate-600">Rp {item.amount.toLocaleString('id-ID')}</span>
                        <span className="text-sm text-slate-900">Rp {item.pajak.toLocaleString('id-ID')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="bg-blue-600 text-white rounded-lg p-4 mt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg">Total Pajak PPh 21 Tahunan</span>
                  <span className="text-2xl">Rp {hasilHitung.total_pajak.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between items-center mt-2 pt-2 border-t border-blue-400">
                  <span className="text-sm">Pajak Per Bulan</span>
                  <span className="text-lg">Rp {(hasilHitung.total_pajak / 12).toLocaleString('id-ID', { maximumFractionDigits: 0 })}</span>
                </div>
              </div>

              <Button onClick={handleLanjutPembayaran} className="w-full" size="lg">
                Lanjut ke Pembayaran
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Info Tarif */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-600" />
            <CardTitle>Informasi Tarif Pajak Progresif</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {tarifPajak.map((tarif, index) => (
              <div key={index} className="flex justify-between py-2 border-b border-slate-100 last:border-0">
                <span className="text-sm text-slate-700">
                  {index === tarifPajak.length - 1 
                    ? `Di atas Rp ${(tarif.min / 1000000).toLocaleString('id-ID')} juta`
                    : `Rp ${(tarif.min / 1000000).toLocaleString('id-ID')} juta - Rp ${(tarif.max / 1000000).toLocaleString('id-ID')} juta`
                  }
                </span>
                <span className="text-slate-900">{tarif.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
