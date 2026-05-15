import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Send, Zap, ShieldCheck, Star, QrCode, Copy, CreditCard, Sparkles as SparklesIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { upgradeService } from '../services/upgradeService';
import { PackageType } from '../types';
import confetti from 'canvas-confetti';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetPlan?: PackageType;
}

export default function UpgradeModal({ isOpen, onClose, targetPlan = 'BASIC_VIP' }: UpgradeModalProps) {
  const { profile, user, setProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PackageType>(targetPlan);
  const [paymentMethod, setPaymentMethod] = useState('BANK_TRANSFER');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleUpgrade = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !profile) return;

    setLoading(true);

    // Simulate real-world transaction verification delay for 1.5 seconds
    await new Promise(resolve => setTimeout(resolve, 1500));

    const res = await upgradeService.autoActivateUpgrade(user.uid, {
      name: profile.name,
      email: user.email || '',
      phone,
      packageType: selectedPlan,
      paymentMethod,
      notes,
    });

    if (res.success && res.updatedFields) {
      // CRITICAL: Optimistic Update to prevent revert loop
      console.log("[UpgradeModal] Performance optimistic update");
      setProfile(prev => prev ? ({
        ...prev,
        ...res.updatedFields
      }) : null);

      setSuccess(true);
      setShowToast(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3B82F6', '#2DD4BF', '#FFFFFF']
      });
      setTimeout(() => setShowToast(false), 5000);
    } else {
      let errorMessage = "Có lỗi xảy ra khi nâng cấp.";
      try {
        const parsed = JSON.parse(res.error || '{}');
        if (parsed.error) errorMessage = `Lỗi hệ thống: ${parsed.error}`;
      } catch {
        errorMessage = res.error || errorMessage;
      }
      alert(errorMessage);
    }
    setLoading(false);
  };

  const isAlreadyVIP = profile?.packageType !== 'FREE';
  const isCurrentPlanSelected = profile?.packageType === selectedPlan;

  const planInfo = {
    'BASIC_VIP': { name: 'VIP Cơ Bản', price: '349.000đ' },
    'PRACTICE_VIP': { name: 'Luyện Đề Toàn Diện', price: '499.000đ' },
    'ADVANCED_VIP': { name: 'VIP Nâng Cao AI', price: '599.000đ' }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0A0F1E]/90 backdrop-blur-xl"
          />

          {/* Toast Notification */}
          <AnimatePresence>
            {showToast && (
              <motion.div 
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 20 }}
                exit={{ opacity: 0, y: -50 }}
                className="fixed top-4 left-1/2 -translate-x-1/2 z-[110] bg-emerald-600 text-white px-8 py-4 rounded-2xl shadow-2xl shadow-emerald-600/40 flex items-center gap-3 border border-emerald-500"
              >
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-white" />
                </div>
                <span className="text-xs font-black uppercase tracking-widest whitespace-nowrap">Nâng cấp thành công!</span>
              </motion.div>
            )}
          </AnimatePresence>
          
          <motion.div 
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            className="relative w-full max-w-2xl bg-[#0F172A] border border-white/10 rounded-none md:rounded-[3rem] shadow-[0_0_80px_rgba(37,99,235,0.2)] overflow-hidden flex flex-col md:flex-row h-full md:h-auto max-h-[95vh]"
          >
            {/* Left Decor / Benefits */}
            <div className="hidden md:flex md:w-56 bg-gradient-to-b from-indigo-600 to-blue-700 p-10 flex-col justify-between relative overflow-hidden">
               <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
               <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-md">
                     <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-display font-black text-white leading-tight mb-4">Mở khóa sức mạnh AI</h3>
                  <div className="space-y-4">
                     {['Luyện đề 100+', 'Lộ trình AI', 'Gia sư 24/7'].map(b => (
                       <div key={b} className="flex items-center gap-2 text-[10px] font-black uppercase text-white/70">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {b}
                       </div>
                     ))}
                  </div>
               </div>
               <div className="relative z-10 text-[10px] font-black uppercase tracking-widest text-white/40">
                  DGNL Master VIP
               </div>
            </div>

            <div className="flex-1 p-8 md:p-12 relative overflow-y-auto custom-scrollbar">
              <button 
                onClick={onClose}
                className="absolute top-8 right-8 p-3 text-slate-500 hover:text-white hover:bg-white/5 rounded-full transition-all z-50 md:z-20"
              >
                <X className="w-5 h-5" />
              </button>

              {!success ? (
                <>
                  <div className="mb-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full mb-6">
                       <SparklesIcon className="w-3.5 h-3.5 text-blue-400" />
                       <span className="text-[10px] font-black text-blue-300 uppercase tracking-widest">Nâng cấp VIP Hội viên</span>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-black text-white tracking-tight mb-3">Xác nhận thanh toán</h2>
                    <p className="text-slate-400 text-sm font-medium">Chuyển khoản theo thông tin bên dưới và bấm xác nhận để mở khóa ngay lập tức.</p>
                  </div>

                  {/* Payment Details Card */}
                  <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6 mb-8 relative overflow-hidden group/card shadow-2xl">
                     <div className="absolute top-0 right-0 p-4 opacity-10 group-hover/card:scale-110 transition-transform">
                        <QrCode className="w-32 h-32 text-white" />
                     </div>
                     <div className="relative z-10 space-y-5">
                        <div className="grid grid-cols-2 gap-4">
                           <div className="space-y-1">
                              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Ngân hàng</span>
                              <p className="text-sm font-bold text-white">MB BANK</p>
                           </div>
                           <div className="space-y-1">
                              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Chủ tài khoản</span>
                              <p className="text-sm font-bold text-white">PHAM THANH BINH</p>
                           </div>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-black/30 rounded-2xl border border-white/5">
                           <div className="space-y-1">
                              <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Số tài khoản</span>
                              <p className="text-lg font-mono font-black text-blue-400">123456789</p>
                           </div>
                           <button 
                              onClick={() => handleCopy('123456789')}
                              className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all text-slate-400 hover:text-white"
                           >
                              {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                           </button>
                        </div>
                        <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20">
                           <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest block mb-1">Nội dung chuyển khoản</span>
                           <p className="text-xs font-bold text-indigo-200 uppercase tracking-tight">DGNL_{user?.uid.slice(0,6).toUpperCase()}_{(selectedPlan as string).replace('_', '')}</p>
                        </div>
                     </div>
                  </div>

                  <form onSubmit={handleUpgrade} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2.5 ml-1">Gói đăng ký</label>
                        <select 
                          value={selectedPlan}
                          onChange={(e) => setSelectedPlan(e.target.value as PackageType)}
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white font-bold focus:outline-none focus:border-blue-500/50 appearance-none cursor-pointer hover:bg-white/[0.08] transition-colors"
                        >
                          <option value="BASIC_VIP" className="bg-[#0F172A]">VIP Cơ Bản - 349k</option>
                          <option value="PRACTICE_VIP" className="bg-[#0F172A]">Luyện Đề Toàn Diện - 499k</option>
                          <option value="ADVANCED_VIP" className="bg-[#0F172A]">VIP Nâng Cao AI - 599k</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2.5 ml-1">Số điện thoại</label>
                        <input 
                          required
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="Nhập SĐT Zalo của bạn..."
                          className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white font-bold focus:outline-none focus:border-blue-500/50 hover:bg-white/[0.08] transition-colors"
                        />
                      </div>
                    </div>

                    <div className="pt-4">
                      <button 
                         type="submit"
                         disabled={loading || isCurrentPlanSelected}
                         className={`group relative w-full py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-[11px] shadow-lg transition-all active:scale-[0.98] disabled:opacity-50 overflow-hidden ${
                          isCurrentPlanSelected 
                            ? 'bg-slate-700 text-slate-400 cursor-not-allowed border border-slate-600' 
                            : 'bg-blue-600 text-white shadow-[0_20px_40px_-10px_rgba(37,99,235,0.4)] hover:bg-blue-500 hover:shadow-blue-600/30'
                         }`}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                        <span className="relative flex items-center justify-center gap-3">
                           {loading ? 'Đang kích hoạt...' : isCurrentPlanSelected ? (
                             <>
                               Bạn đang sử dụng gói này
                               <Zap className="w-4 h-4" />
                             </>
                           ) : (
                             <>
                               Tôi đã chuyển khoản
                               <CreditCard className="w-4 h-4" />
                             </>
                           )}
                        </span>
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div className="h-full flex flex-col items-center justify-center py-20 text-center space-y-8">
                  <motion.div 
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="w-32 h-32 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/20 shadow-[0_0_60px_rgba(34,197,94,0.2)]"
                  >
                    <CheckCircle2 className="w-16 h-16 text-green-500" />
                  </motion.div>
                  <div className="space-y-4 max-w-sm">
                    <h2 className="text-4xl font-display font-black text-white tracking-tight">Kích hoạt thành công!</h2>
                    <p className="text-slate-400 font-medium leading-relaxed">
                       Chúc mừng <span className="text-white font-bold">{profile?.name}</span> đã trở thành hội viên <span className="text-blue-400 font-bold">{planInfo[selectedPlan].name}</span>. Toàn bộ tính năng cao cấp đã được mở khóa!
                    </p>
                  </div>
                  <button 
                    onClick={onClose}
                    className="px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-600/20 active:scale-95"
                  >
                     Trải nghiệm ngay
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
