import React, { useState } from 'react';
import { auth } from '../lib/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { saveInitialUserProfile } from '../data/localData';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { UserPlus, Mail, Lock, User, School, Target, Loader2 } from 'lucide-react';

export default function Register() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    targetUni: '',
    targetScore: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;
      
      saveInitialUserProfile(user.uid, {
        name: formData.name,
        targetUni: formData.targetUni,
        targetScore: formData.targetScore,
        email: formData.email,
        hasCompletedTest: false,
        packageType: 'FREE',
        packageStatus: 'PENDING',
        premiumStatus: 'none',
        approvalStatus: 'NONE'
      });
      
      navigate('/entrance-test');
    } catch (err: any) {
      console.error('Registration error:', err);
      if (err.code === 'auth/email-already-in-use') {
        setError('Email này đã được sử dụng.');
      } else if (err.code === 'auth/invalid-email') {
        setError('Email không hợp lệ.');
      } else if (err.code === 'auth/weak-password') {
        setError('Mật khẩu quá yếu (tối thiểu 6 ký tự).');
      } else {
        setError(err.message || 'Đã có lỗi xảy ra. Vui lòng kiểm tra lại thông tin.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen py-12 flex items-center justify-center p-4 bg-slate-50 font-sans">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl bg-white p-12 rounded-[48px] shadow-2xl shadow-indigo-900/5 border border-slate-200"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-indigo-600 rounded-3xl flex items-center justify-center text-white font-bold italic text-3xl mx-auto mb-6 shadow-xl shadow-indigo-200">M</div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Tạo tài khoản</h1>
          <p className="text-slate-400 text-[10px] uppercase font-black tracking-widest leading-relaxed">Tham gia cùng hàng nghìn học sinh khác</p>
        </div>

        <form onSubmit={handleRegister} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-slate-400 font-black mb-3 ml-1">Họ và tên</label>
              <div className="relative">
                <User className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                <input name="name" placeholder="Nguyễn Minh Anh" required onChange={handleChange}
                  className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 focus:bg-white transition-all text-sm font-medium" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-slate-400 font-black mb-3 ml-1">Đại học mục tiêu</label>
              <div className="relative">
                <School className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                <input name="targetUni" placeholder="ĐHQG TP.HCM" required onChange={handleChange}
                  className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 focus:bg-white transition-all text-sm font-medium" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-slate-400 font-black mb-3 ml-1">Điểm mục tiêu</label>
              <div className="relative">
                <Target className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                <input name="targetScore" type="number" placeholder="125" min="0" max="150" required onChange={handleChange}
                  className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 focus:bg-white transition-all text-sm font-medium" />
              </div>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-slate-400 font-black mb-3 ml-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                <input name="email" type="email" placeholder="minhanh@student.vn" required onChange={handleChange}
                  className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 focus:bg-white transition-all text-sm font-medium" />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-widest text-slate-400 font-black mb-3 ml-1">Mật khẩu</label>
            <div className="relative">
              <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
              <input name="password" type="password" placeholder="••••••••" required onChange={handleChange}
                className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-600 focus:bg-white transition-all text-sm font-medium" />
            </div>
          </div>

          {error && <p className="text-red-500 text-[10px] mt-2 ml-1 font-bold uppercase tracking-widest">{error}</p>}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-5 bg-indigo-600 text-white rounded-2xl flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all font-bold uppercase tracking-widest text-xs mt-4 shadow-2xl shadow-indigo-100 disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
            Bắt đầu hành trình
          </button>
        </form>

        <p className="text-center mt-12 text-[10px] uppercase font-black tracking-widest text-slate-400">
          Đã có tài khoản? <Link to="/login" className="text-indigo-600 hover:underline">Đăng nhập ngay</Link>
        </p>
      </motion.div>
    </div>
  );
}
