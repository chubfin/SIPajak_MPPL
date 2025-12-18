import { useState } from 'react';
import { LoginPage } from './components/LoginPage';
import { RegisterPage } from './components/RegisterPage';
import { DashboardWP } from './components/DashboardWP';
import { DashboardAdmin } from './components/DashboardAdmin';

export type User = {
  id: string;
  username: string;
  role: 'admin' | 'wajib_pajak';
  nama_lengkap?: string;
};

export type WajibPajak = {
  id_wp: string;
  nama_lengkap: string;
  npwp: string;
  pekerjaan: string;
  pendapatan_bulanan: number;
  id_user: string;
};

export type Transaksi = {
  id_transaksi: string;
  id_wp: string;
  tanggal_transaksi: string;
  total_pajak: number;
  metode_pembayaran: string;
  status_pembayaran: 'Pending' | 'Lunas';
  kode_bukti?: string;
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<'login' | 'register' | 'dashboard'>('login');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [wajibPajakData, setWajibPajakData] = useState<WajibPajak | null>(null);
  const [transaksiList, setTransaksiList] = useState<Transaksi[]>([]);

  const handleLogin = (user: User, wpData?: WajibPajak) => {
    setCurrentUser(user);
    if (wpData) {
      setWajibPajakData(wpData);
    }
    setCurrentPage('dashboard');
  };

  const handleRegister = (user: User, wpData: WajibPajak) => {
    setCurrentUser(user);
    setWajibPajakData(wpData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setWajibPajakData(null);
    setCurrentPage('login');
  };

  const handleAddTransaksi = (transaksi: Transaksi) => {
    setTransaksiList([...transaksiList, transaksi]);
  };

  const handleUpdateTransaksi = (id: string, updates: Partial<Transaksi>) => {
    setTransaksiList(transaksiList.map(t => 
      t.id_transaksi === id ? { ...t, ...updates } : t
    ));
  };

  if (currentPage === 'login') {
    return (
      <LoginPage 
        onLogin={handleLogin}
        onNavigateToRegister={() => setCurrentPage('register')}
      />
    );
  }

  if (currentPage === 'register') {
    return (
      <RegisterPage 
        onRegister={handleRegister}
        onNavigateToLogin={() => setCurrentPage('login')}
      />
    );
  }

  if (currentPage === 'dashboard' && currentUser) {
    if (currentUser.role === 'admin') {
      return (
        <DashboardAdmin 
          user={currentUser}
          transaksiList={transaksiList}
          onLogout={handleLogout}
        />
      );
    } else {
      return (
        <DashboardWP 
          user={currentUser}
          wajibPajak={wajibPajakData}
          transaksiList={transaksiList.filter(t => t.id_wp === wajibPajakData?.id_wp)}
          onLogout={handleLogout}
          onAddTransaksi={handleAddTransaksi}
          onUpdateTransaksi={handleUpdateTransaksi}
        />
      );
    }
  }

  return null;
}
