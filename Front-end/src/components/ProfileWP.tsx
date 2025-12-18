import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { User, Briefcase, CreditCard, DollarSign } from 'lucide-react';
import { WajibPajak } from '../App';

type ProfileWPProps = {
  wajibPajak: WajibPajak;
};

export function ProfileWP({ wajibPajak }: ProfileWPProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-slate-900 mb-1">Profil Wajib Pajak</h2>
        <p className="text-slate-600">Informasi data diri dan perpajakan Anda</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informasi Pribadi</CardTitle>
          <CardDescription>Data identitas wajib pajak</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="bg-blue-100 p-3 rounded-lg h-fit">
                <User className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Nama Lengkap</p>
                <p className="text-slate-900">{wajibPajak.nama_lengkap}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-green-100 p-3 rounded-lg h-fit">
                <CreditCard className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">NPWP</p>
                <p className="text-slate-900">{wajibPajak.npwp}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-purple-100 p-3 rounded-lg h-fit">
                <Briefcase className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Pekerjaan</p>
                <p className="text-slate-900">{wajibPajak.pekerjaan}</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="bg-orange-100 p-3 rounded-lg h-fit">
                <DollarSign className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-slate-600 mb-1">Pendapatan Bulanan</p>
                <p className="text-slate-900">Rp {wajibPajak.pendapatan_bulanan.toLocaleString('id-ID')}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-slate-50 border-slate-200">
        <CardHeader>
          <CardTitle>Estimasi Pajak Tahunan</CardTitle>
          <CardDescription>Berdasarkan pendapatan bulanan saat ini</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-slate-200">
              <span className="text-slate-600">Pendapatan Tahunan</span>
              <span className="text-slate-900">Rp {(wajibPajak.pendapatan_bulanan * 12).toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-slate-600">PTKP (Status TK/0)</span>
              <span className="text-slate-900">Rp 54.000.000</span>
            </div>
            <div className="flex justify-between py-2 border-t-2 border-slate-300">
              <span className="text-slate-900">Penghasilan Kena Pajak</span>
              <span className="text-slate-900">
                Rp {Math.max(0, (wajibPajak.pendapatan_bulanan * 12) - 54000000).toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <p className="text-sm text-slate-700">
          <strong>Catatan:</strong> Untuk menghitung pajak yang lebih akurat dengan tarif progresif dan status PTKP yang sesuai, gunakan menu <strong>Hitung Pajak</strong>.
        </p>
      </div>
    </div>
  );
}
