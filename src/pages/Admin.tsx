import React, { useState, useEffect } from 'react';
import { 
  Users, 
  CheckCircle2, 
  Shield, 
  Search, 
  RefreshCw, 
  Package, 
  Clock,
  LogOut,
  Star,
  CreditCard,
  CircleDollarSign
} from 'lucide-react';
import { upgradeService } from '../services/upgradeService';
import { Transaction } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { Navigate, Link } from 'react-router-dom';

export default function Admin() {
  const { profile, loading: authLoading } = useAuth();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const data = await upgradeService.getAllTransactions();
      setTransactions(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (authLoading) return null;
  if (!profile?.isAdmin) return <Navigate to="/dashboard" />;

  const totalRevenue = transactions.reduce((acc, curr) => acc + parseInt(curr.amount.replace(/\./g, '')), 0);

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 bottom-0 w-80 bg-slate-900 text-white p-8 z-30 hidden lg:block border-r border-slate-800">
        <div className="flex items-center gap-3 mb-16">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-900/40">
            <Shield className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-display font-black tracking-tight uppercase leading-none">Admin Panel</span>
            <span className="text-[10px] text-slate-500 font-bold tracking-widest mt-1 uppercase">DGNL Master Hub</span>
          </div>
        </div>

        <nav className="space-y-2">
           <AdminNavItem icon={<CreditCard className="w-5 h-5" />} label="Transactions" active />
           <AdminNavItem icon={<Users className="w-5 h-5" />} label="User Explorer" />
           <AdminNavItem icon={<Package className="w-5 h-5" />} label="Plan Config" />
        </nav>

        <div className="absolute bottom-8 left-8 right-8">
           <Link to="/dashboard" className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl text-xs font-bold text-slate-400 hover:text-white hover:bg-white/10 transition-all border border-white/5">
             <LogOut className="w-4 h-4" />
             Quay lại App
           </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-80 min-h-screen p-8 md:p-12">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
           <div>
              <h1 className="text-4xl font-display font-black text-slate-900 tracking-tight text-balance">Lịch sử Giao dịch</h1>
              <p className="text-slate-500 font-medium italic">Tất cả gói đã được hệ thống tự động kích hoạt ngay lập tức.</p>
           </div>
           
           <div className="flex items-center gap-3">
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl px-6 py-3 flex flex-col items-end">
                <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest">Tổng Doanh Thu</span>
                <span className="text-xl font-display font-black text-emerald-700">{totalRevenue.toLocaleString('vi-VN')} VNĐ</span>
              </div>
              <button 
                onClick={fetchTransactions}
                className="p-3 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-indigo-600 hover:border-indigo-600 transition-all shadow-sm"
              >
                <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
              </button>
           </div>
        </header>

        {/* Transactions List */}
        <div className="bg-white rounded-[3rem] border border-slate-200 shadow-xl shadow-slate-200/20 overflow-hidden min-h-[600px] flex flex-col">
           <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-emerald-50 border border-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                    <CircleDollarSign className="w-6 h-6" />
                 </div>
                 <h2 className="text-2xl font-display font-black text-slate-900">Danh sách giao dịch</h2>
              </div>
              <div className="bg-slate-100 border border-slate-200 rounded-2xl flex items-center px-4 py-2 group focus-within:border-indigo-600 transition-all min-w-[300px]">
                 <Search className="w-4 h-4 text-slate-400 mr-3" />
                 <input type="text" placeholder="Tìm theo ID người dùng..." className="bg-transparent border-none focus:ring-0 text-xs font-bold w-full uppercase tracking-widest text-slate-600" />
              </div>
           </div>

           <div className="flex-1 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="bg-slate-50/50">
                       <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400">UID Khách hàng</th>
                       <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400">Gói Đã Kích Hoạt</th>
                       <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Số Tiền</th>
                       <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400">Thời gian</th>
                       <th className="p-8 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Trạng thái</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-slate-100">
                    {loading ? (
                      <tr>
                        <td colSpan={5} className="p-20 text-center">
                           <div className="w-16 h-16 border-4 border-indigo-600/10 border-t-indigo-600 rounded-full animate-spin mx-auto mb-4" />
                           <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Đang truy xuất giao dịch...</p>
                        </td>
                      </tr>
                    ) : transactions.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="p-20 text-center">
                           <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center mx-auto mb-6">
                              <RefreshCw className="w-10 h-10 text-slate-200" />
                           </div>
                           <h3 className="text-xl font-display font-black text-slate-900 mb-1">Chưa có giao dịch</h3>
                           <p className="text-slate-500 font-medium">Hệ thống đang chờ những giao dịch đầu tiên.</p>
                        </td>
                      </tr>
                    ) : (
                      transactions.map((tx) => (
                        <tr key={tx.id} className="group hover:bg-slate-50/80 transition-all">
                          <td className="p-8">
                             <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-mono text-[10px] font-black text-slate-400">
                                   {tx.userId.slice(0, 2)}
                                </div>
                                <span className="text-xs font-mono font-bold text-slate-600 uppercase tracking-widest">
                                  {tx.userId}
                                </span>
                             </div>
                          </td>
                          <td className="p-8">
                             <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border font-black text-[10px] uppercase tracking-widest ${
                                tx.packageType === 'ADVANCED_VIP' ? 'bg-purple-50 text-purple-600 border-purple-100' :
                                tx.packageType === 'PRACTICE_VIP' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                'bg-indigo-50 text-indigo-600 border-indigo-100'
                             }`}>
                                <Star className="w-3.5 h-3.5" />
                                {tx.packageType.replace('_', ' ')}
                             </div>
                          </td>
                          <td className="p-8 text-center">
                             <span className="text-sm font-black text-slate-900">{tx.amount} <small className="text-[10px] text-slate-400">VNĐ</small></span>
                          </td>
                          <td className="p-8">
                             <div className="flex flex-col gap-1">
                                <span className="text-xs font-bold text-slate-900">{new Date(tx.createdAt).toLocaleDateString('vi-VN')}</span>
                                <span className="text-[10px] font-medium text-slate-400">{new Date(tx.createdAt).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}</span>
                             </div>
                          </td>
                          <td className="p-8 text-right">
                             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 text-[9px] font-black uppercase tracking-widest">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                {tx.status}
                             </div>
                          </td>
                        </tr>
                      ))
                    )}
                 </tbody>
              </table>
           </div>
        </div>
      </main>
    </div>
  );
}

function AdminNavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={`w-full flex items-center justify-between p-4 rounded-2xl transition-all group ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40' : 'text-slate-400 hover:bg-white/5 hover:text-white'}`}>
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-xs font-bold uppercase tracking-widest">{label}</span>
      </div>
    </button>
  );
}
