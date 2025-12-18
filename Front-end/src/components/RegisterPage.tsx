import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { FileText, ArrowLeft } from 'lucide-react';
import { User, WajibPajak } from '../App';

type RegisterPageProps = {
  onRegister: (user: User, wpData: WajibPajak) => void;
  onNavigateToLogin: () => void;
};

export function RegisterPage({ onRegister, onNavigateToLogin }: RegisterPageProps) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    confirmPassword: '',
    nama_lengkap: '',
    npwp: '',
    pekerjaan: '',
    pendapatan_bulanan: ''
  });
  const [error, setError] = useState('');

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Password tidak cocok'); return;
    }

    try {
      const response = await fetch('http://localhost/pajak_app_api/register.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const res = await response.json();
      if (res.status === 'success') {
        alert('Registrasi Berhasil!');
        onNavigateToLogin();
      } else {
        setError(res.message);
      }
    } catch (err) {
      setError('Gagal menghubungi server');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={onNavigateToLogin}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Kembali ke Login
        </Button>

        {/* Logo & Title */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-600 p-4 rounded-2xl shadow-lg">
              <FileText className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-slate-900 mb-2">Registrasi Wajib Pajak</h1>
          <p className="text-slate-600">Lengkapi data diri Anda untuk mendaftar</p>
        </div>

        {/* Register Card */}
        <Card className="shadow-xl border-slate-200">
          <CardHeader>
            <CardTitle>Buat Akun Baru</CardTitle>
            <CardDescription>Isi semua informasi dengan lengkap dan benar</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Account Information */}
              <div className="space-y-4">
                <h3 className="text-slate-900">Informasi Akun</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="username">Username</Label>
                    <Input
                      id="username"
                      type="text"
                      placeholder="Username untuk login"
                      value={formData.username}
                      onChange={(e) => handleChange('username', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nama_lengkap">Nama Lengkap</Label>
                    <Input
                      id="nama_lengkap"
                      type="text"
                      placeholder="Nama sesuai KTP"
                      value={formData.nama_lengkap}
                      onChange={(e) => handleChange('nama_lengkap', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Minimal 6 karakter"
                      value={formData.password}
                      onChange={(e) => handleChange('password', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Ulangi password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleChange('confirmPassword', e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <div className="space-y-4 pt-4 border-t border-slate-200">
                <h3 className="text-slate-900">Informasi Wajib Pajak</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="npwp">NPWP</Label>
                    <Input
                      id="npwp"
                      type="text"
                      placeholder="XX.XXX.XXX.X-XXX.XXX"
                      value={formData.npwp}
                      onChange={(e) => handleChange('npwp', e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pekerjaan">Pekerjaan</Label>
                    <Input
                      id="pekerjaan"
                      type="text"
                      placeholder="Contoh: Karyawan Swasta"
                      value={formData.pekerjaan}
                      onChange={(e) => handleChange('pekerjaan', e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pendapatan_bulanan">Pendapatan Bulanan (Rp)</Label>
                  <Input
                    id="pendapatan_bulanan"
                    type="number"
                    placeholder="Contoh: 15000000"
                    value={formData.pendapatan_bulanan}
                    onChange={(e) => handleChange('pendapatan_bulanan', e.target.value)}
                    required
                  />
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <Button type="submit" className="w-full">
                Daftar Sekarang
              </Button>
            </form>

            <div className="mt-4 text-center">
              <p className="text-sm text-slate-600">
                Sudah punya akun?{' '}
                <button
                  onClick={onNavigateToLogin}
                  className="text-blue-600 hover:text-blue-700 font-medium"
                  type="button"
                >
                  Login di sini
                </button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
