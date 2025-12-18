import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { CreditCard, Smartphone, Building2, CheckCircle2, AlertCircle } from 'lucide-react';
import { WajibPajak, Transaksi } from '../App';

type PembayaranPajakProps = {
  wajibPajak: WajibPajak;
  currentCalculation: { total_pajak: number; pendapatan_tahunan: number } | null;
  onPaymentComplete: (transaksi: Transaksi) => void;
};

const metodePembayaran = [
  { id: 'transfer', label: 'Transfer Bank', icon: Building2, description: 'BCA, Mandiri, BNI, BRI' },
  { id: 'va', label: 'Virtual Account', icon: CreditCard, description: 'Pembayaran via VA' },
  { id: 'ewallet', label: 'E-Wallet', icon: Smartphone, description: 'GoPay, OVO, Dana, LinkAja' },
];

export function PembayaranPajak({ wajibPajak, currentCalculation, onPaymentComplete }: PembayaranPajakProps) {
  const [metode, setMetode] = useState('transfer');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handleBayar = () => {
    if (!currentCalculation) return;

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      const transaksi: Transaksi = {
        id_transaksi: 'TRX' + Date.now(),
        id_wp: wajibPajak.id_wp,
        tanggal_transaksi: new Date().toISOString(),
        total_pajak: currentCalculation.total_pajak,
        metode_pembayaran: metode,
        status_pembayaran: 'Lunas',
        kode_bukti: 'BKT' + Date.now(),
      };

      onPaymentComplete(transaksi);
      setPaymentSuccess(true);
      setIsProcessing(false);
    }, 2000);
  };

  if (!currentCalculation) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-slate-900 mb-1">Pembayaran Pajak</h2>
          <p className="text-slate-600">Lakukan pembayaran pajak Anda</p>
        </div>

        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="pt-6">
            <div className="flex gap-4">
              <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0" />
              <div>
                <h3 className="text-slate-900 mb-2">Belum Ada Perhitungan Pajak</h3>
                <p className="text-sm text-slate-700">
                  Silakan hitung pajak Anda terlebih dahulu di menu <strong>Hitung Pajak</strong> sebelum melakukan pembayaran.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (paymentSuccess) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-slate-900 mb-1">Pembayaran Berhasil</h2>
          <p className="text-slate-600">Transaksi Anda telah diproses</p>
        </div>

        <Card className="border-green-200 bg-green-50">
          <CardContent className="pt-6">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <div className="bg-green-600 p-4 rounded-full">
                  <CheckCircle2 className="w-12 h-12 text-white" />
                </div>
              </div>
              <div>
                <h3 className="text-slate-900 mb-2">Pembayaran Berhasil!</h3>
                <p className="text-slate-700">
                  Pajak Anda sebesar <strong>Rp {currentCalculation.total_pajak.toLocaleString('id-ID')}</strong> telah berhasil dibayarkan.
                </p>
              </div>
              <div className="pt-4">
                <p className="text-sm text-slate-600 mb-4">
                  Bukti pembayaran dapat diunduh di menu <strong>Riwayat</strong>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-1">Pembayaran Pajak</h2>
        <p className="text-slate-600">Pilih metode pembayaran dan selesaikan transaksi</p>
      </div>

      {/* Ringkasan Pembayaran */}
      <Card className="border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle>Ringkasan Pembayaran</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex justify-between py-2 border-b border-blue-200">
            <span className="text-slate-700">Nama Wajib Pajak</span>
            <span className="text-slate-900">{wajibPajak.nama_lengkap}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-blue-200">
            <span className="text-slate-700">NPWP</span>
            <span className="text-slate-900">{wajibPajak.npwp}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-blue-200">
            <span className="text-slate-700">Pendapatan Tahunan</span>
            <span className="text-slate-900">Rp {currentCalculation.pendapatan_tahunan.toLocaleString('id-ID')}</span>
          </div>
          <div className="flex justify-between py-3 bg-blue-600 text-white rounded-lg px-4 mt-2">
            <span className="text-lg">Total Pajak</span>
            <span className="text-2xl">Rp {currentCalculation.total_pajak.toLocaleString('id-ID')}</span>
          </div>
        </CardContent>
      </Card>

      {/* Metode Pembayaran */}
      <Card>
        <CardHeader>
          <CardTitle>Pilih Metode Pembayaran</CardTitle>
          <CardDescription>Pilih salah satu metode pembayaran yang tersedia</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup value={metode} onValueChange={setMetode}>
            <div className="space-y-3">
              {metodePembayaran.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.id}
                    className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                      metode === item.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                    onClick={() => setMetode(item.id)}
                  >
                    <RadioGroupItem value={item.id} id={item.id} />
                    <div className="flex items-center gap-3 flex-1">
                      <div className={`p-2 rounded-lg ${metode === item.id ? 'bg-blue-600' : 'bg-slate-100'}`}>
                        <Icon className={`w-5 h-5 ${metode === item.id ? 'text-white' : 'text-slate-600'}`} />
                      </div>
                      <div>
                        <Label htmlFor={item.id} className="cursor-pointer">
                          {item.label}
                        </Label>
                        <p className="text-sm text-slate-600">{item.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Instruksi Pembayaran */}
      <Card>
        <CardHeader>
          <CardTitle>Instruksi Pembayaran</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm text-slate-700">
            {metode === 'transfer' && (
              <>
                <p>1. Transfer ke rekening berikut:</p>
                <div className="bg-slate-50 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Bank</span>
                    <span className="text-slate-900">BCA</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">No. Rekening</span>
                    <span className="text-slate-900">1234567890</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Atas Nama</span>
                    <span className="text-slate-900">Direktorat Jenderal Pajak</span>
                  </div>
                </div>
                <p>2. Gunakan jumlah yang tertera pada ringkasan pembayaran</p>
                <p>3. Simpan bukti transfer sebagai konfirmasi pembayaran</p>
              </>
            )}
            {metode === 'va' && (
              <>
                <p>1. Gunakan nomor Virtual Account berikut:</p>
                <div className="bg-slate-50 p-4 rounded-lg">
                  <div className="text-center">
                    <span className="text-slate-600 text-sm">Virtual Account</span>
                    <p className="text-2xl text-slate-900 tracking-wider mt-1">8808 {wajibPajak.id_wp.slice(-8)}</p>
                  </div>
                </div>
                <p>2. Bayar melalui ATM, Internet Banking, atau Mobile Banking</p>
                <p>3. Pembayaran akan otomatis terverifikasi</p>
              </>
            )}
            {metode === 'ewallet' && (
              <>
                <p>1. Scan QR Code berikut dengan aplikasi E-Wallet Anda</p>
                <div className="bg-slate-50 p-4 rounded-lg">
                  <div className="text-center text-slate-600">
                    <div className="w-48 h-48 bg-slate-200 rounded-lg mx-auto flex items-center justify-center">
                      [QR Code]
                    </div>
                    <p className="text-sm mt-2">Atau pilih E-Wallet di aplikasi</p>
                  </div>
                </div>
                <p>2. Konfirmasi pembayaran di aplikasi E-Wallet</p>
                <p>3. Simpan bukti pembayaran digital</p>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tombol Bayar */}
      <Button
        onClick={handleBayar}
        disabled={isProcessing}
        className="w-full"
        size="lg"
      >
        {isProcessing ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
            Memproses Pembayaran...
          </>
        ) : (
          `Bayar Sekarang - Rp ${currentCalculation.total_pajak.toLocaleString('id-ID')}`
        )}
      </Button>

      <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
        <p className="text-sm text-slate-600">
          <strong>Catatan:</strong> Ini adalah simulasi pembayaran untuk tujuan demo. Pada aplikasi sebenarnya, pembayaran akan terhubung dengan payment gateway resmi.
        </p>
      </div>
    </div>
  );
}
