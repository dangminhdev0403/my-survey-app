import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Zap, ShieldCheck, Star, Sparkles, ArrowRight, Info, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import UpgradeModal from '../components/UpgradeModal';
import { PackageType } from '../types';

import { useAuth } from '../contexts/AuthContext';

export default function Pricing() {
  const { profile } = useAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [targetPlan, setTargetPlan] = useState<PackageType>('BASIC_VIP');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const openUpgrade = (plan: PackageType) => {
    // If they are already on this plan or higher, we might want to handle it
    // but for now, the requirement says if they are VIP, disable.
    setTargetPlan(plan);
    setModalOpen(true);
  };

  const isCurrentPlan = (planId: string) => profile?.packageType === planId;
  const isAnyVIP = profile?.packageType && profile.packageType !== 'FREE';

  const plans = [
    {
      id: 'FREE',
      name: 'Miễn Phí',
      price: '0',
      description: 'Dành cho người mới bắt đầu khám phá HSA.',
      features: [
        'Test chẩn đoán năng lực',
        'Ngân hàng đề cơ bản',
        'Cập nhật lịch thi/điểm thi',
        'Hỗ trợ cộng đồng'
      ],
      notIncluded: [
        'AI phân tích chuyên sâu',
        'Lộ trình cá nhân hóa',
        'Gia sư AI 24/7',
        'Dự đoán điểm HSA'
      ],
      color: 'slate',
      cta: 'Bắt đầu ngay',
      popular: false
    },
    {
      id: 'BASIC_VIP',
      name: 'VIP Cơ Bản',
      price: '349.000',
      description: 'Lựa chọn phổ biến nhất cho học sinh tập trung.',
      features: [
        'Lộ trình học cá nhân hóa',
        'AI phân tích năng lực',
        'Chế độ học offline',
        '3-5 đề thi nâng cao',
        'Báo cáo tiến độ chi tiết',
        'Thống kê học tập realtime'
      ],
      color: 'blue',
      cta: 'Nâng cấp VIP',
      popular: true,
      tag: 'PHỔ BIẾN NHẤT'
    },
    {
      id: 'PRACTICE_VIP',
      name: 'Luyện Đề Toàn Diện',
      price: '499.000',
      description: 'Tối ưu cho giai đoạn nước rút luyện đề.',
      features: [
        'Full 100+ đề thi cập nhật',
        'Full hệ thống Analytics',
        'AI gợi ý cải thiện lỗi sai',
        'Mock test AI chuẩn cấu trúc',
        'Phân tích lỗi sai chuyên sâu',
        'Đề thi cập nhật liên tục'
      ],
      color: 'purple',
      cta: 'Chọn gói Luyện đề',
      popular: false,
      tag: 'GIÁ TRỊ NHẤT',
      ai: true
    },
    {
      id: 'ADVANCED_VIP',
      name: 'VIP Nâng Cao AI',
      price: '599.000',
      description: 'Full quyền lợi và trợ lý AI đỉnh cao.',
      features: [
        'AI Mentor Premium 24/7',
        'Dự đoán điểm số chính xác',
        'Gia sư AI nâng cao (LLM)',
        'AI cá nhân hóa realtime',
        'Báo cáo tự động cho phụ huynh',
        'Ưu tiên xử lý AI'
      ],
      color: 'indigo',
      cta: 'Trải nghiệm Premium',
      popular: false,
      tag: 'AI RECOMMENDED',
      ai: true,
      glow: true
    }
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-blue-500/30">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] bg-indigo-600/5 rounded-full blur-[100px]" />
      </div>

      <header className="relative z-10 py-10 px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/dashboard" className="flex items-center gap-3">
             <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center font-black italic shadow-2xl backdrop-blur-xl">
               <Sparkles className="w-6 h-6 text-blue-400" />
             </div>
             <span className="text-2xl font-display font-black tracking-tight uppercase">DGNL MASTER</span>
          </Link>
          <Link to="/dashboard" className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-white hover:bg-white/10 transition-all backdrop-blur-md">Về Dashboard</Link>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto py-20 px-8">
        <div className="text-center mb-24">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-6 py-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-full mb-10 backdrop-blur-md"
          >
            <Zap className="w-4 h-4 text-indigo-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-300">Siêu ưu đãi mùa thi 2024</span>
          </motion.div>
          <h1 className="text-6xl md:text-8xl font-display font-black mb-8 tracking-tighter leading-[0.9] max-w-4xl mx-auto">
            Gói hội viên <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">DGNL Master VIP</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto font-medium leading-relaxed">
            Nâng cấp để mở khóa lộ trình AI và kho 100+ đề thi độc quyền. <br />
            <span className="text-blue-400 font-bold italic">Hệ thống tự động kích hoạt ngay sau khi thanh toán.</span>
          </p>
        </div>

          {/* Toggle */}
          <div className="mt-12 flex items-center justify-center gap-4">
             <span className={`text-sm font-bold ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-500'}`}>Thanh toán lần</span>
             <button 
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                className="w-16 h-8 bg-white/5 border border-white/10 rounded-full relative transition-all"
             >
                <div className={`absolute top-1 w-6 h-6 bg-blue-500 rounded-full transition-all ${billingCycle === 'yearly' ? 'left-9' : 'left-1'}`} />
             </button>
             <div className="flex items-center gap-2">
                <span className={`text-sm font-bold ${billingCycle === 'yearly' ? 'text-white' : 'text-slate-500'}`}>Trọn gói 1 năm</span>
                <span className="px-2 py-0.5 bg-green-500/10 border border-green-500/20 rounded-md text-[9px] font-black text-green-400 uppercase tracking-widest leading-none">-30%</span>
             </div>
          </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-40">
          {plans.map((plan, i) => (
            <motion.div 
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`relative bg-[#0F172A]/40 backdrop-blur-3xl border ${plan.popular ? 'border-blue-500/50 ring-2 ring-blue-500/20 shadow-[0_45px_100px_-20px_rgba(59,130,246,0.3)]' : 'border-white/10'} rounded-[3.5rem] p-10 flex flex-col group hover:border-white/20 transition-all duration-500`}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.02] to-transparent pointer-events-none rounded-[3.5rem]" />
              
              {plan.tag && (
                <div className={`absolute top-0 right-12 -translate-y-1/2 px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest ${plan.popular ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/40' : 'bg-white/10 text-white/50 border border-white/10'} backdrop-blur-md`}>
                  {plan.tag}
                  {(plan as any).ai && <Sparkles className="w-3 h-3 inline-block ml-1.5 mb-0.5" />}
                </div>
              )}

              <div className="mb-12 relative">
                <h3 className="text-2xl font-display font-black mb-3">{plan.name}</h3>
                <p className="text-sm text-slate-500 font-medium leading-relaxed">{plan.description}</p>
                <div className="mt-8 flex items-baseline gap-2">
                  <span className="text-[1.75rem] font-black text-slate-500 self-start mt-1">vnđ</span>
                  <span className="text-6xl font-display font-black tracking-tight">{plan.price}</span>
                </div>
                <div className="text-[10px] font-black uppercase tracking-widest text-slate-600 mt-2">Truy cập trọn khóa 2026</div>
              </div>

              <div className="flex-1 space-y-5 mb-12">
                {plan.features.map(f => (
                  <div key={f} className="flex gap-4 group/feat">
                    <div className="w-6 h-6 bg-blue-500/10 rounded-full flex items-center justify-center shrink-0 group-hover/feat:scale-110 transition-transform">
                      <Check className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                    <span className="text-[13px] font-bold text-slate-300 leading-tight">{f}</span>
                  </div>
                ))}
                {plan.notIncluded && plan.notIncluded.map(f => (
                  <div key={f} className="flex gap-4 opacity-25">
                    <div className="w-6 h-6 bg-white/5 rounded-full flex items-center justify-center shrink-0">
                      <div className="w-1 h-1 bg-slate-500 rounded-full" />
                    </div>
                    <span className="text-[13px] font-semibold text-slate-500 leading-tight">{f}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => plan.id !== 'FREE' && openUpgrade(plan.id as PackageType)}
                disabled={plan.id !== 'FREE' && isCurrentPlan(plan.id)}
                className={`w-full py-6 rounded-2xl font-black uppercase tracking-[0.25em] text-[11px] transition-all flex items-center justify-center gap-3 group/btn relative overflow-hidden ${
                  plan.id !== 'FREE' && isCurrentPlan(plan.id)
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                    : plan.popular 
                      ? 'bg-blue-600 text-white shadow-2xl shadow-blue-600/30 hover:bg-white hover:text-blue-600' 
                      : 'bg-white/5 text-white hover:bg-white/10 border border-white/10'
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-1000" />
                <span className="relative z-10">
                  {plan.id !== 'FREE' && isCurrentPlan(plan.id) ? 'Đang sử dụng' : plan.cta}
                </span>
                {!(plan.id !== 'FREE' && isCurrentPlan(plan.id)) && <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform relative z-10" />}
              </button>
              
              {(plan as any).glow && (
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[3.6rem] blur-[20px] opacity-20 -z-10 group-hover:opacity-40 transition-opacity" />
              )}
            </motion.div>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <div className="mt-40">
           <div className="text-center mb-16">
              <h2 className="text-4xl font-display font-black mb-4">So sánh các tính năng</h2>
              <p className="text-slate-500 font-medium">Cái nhìn chi tiết về sự khác biệt giữa các gói thành viên.</p>
           </div>
           
           <div className="overflow-x-auto rounded-[3rem] border border-white/10 bg-[#161B22]/50 backdrop-blur-md">
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="border-b border-white/10">
                       <th className="p-10 text-xs font-black uppercase tracking-widest text-slate-500">Tính năng</th>
                       {['MIỄN PHÍ', 'VIP CƠ BẢN', 'LUYỆN ĐỀ', 'NÂNG CAO'].map(name => (
                          <th key={name} className="p-10 text-xs font-black uppercase tracking-widest text-center">{name}</th>
                       ))}
                    </tr>
                 </thead>
                 <tbody>
                    {[
                      { name: 'Ngân hàng đề cơ bản', values: [true, true, true, true] },
                      { name: 'Ngân hàng đề chuyên sâu (100+ đề)', values: [false, '3-5 đề', true, true] },
                      { name: 'Lộ trình học AI (Dynamic)', values: [false, true, true, true] },
                      { name: 'Phân tích lỗi sai AI', values: [false, false, true, true] },
                      { name: 'AI Tutor Assistant', values: [false, 'Cơ bản', 'Nâng cao', 'Full Premium'] },
                      { name: 'Dự đoán điểm số HSA', values: [false, false, false, true] },
                      { name: 'Báo cáo phụ huynh tự động', values: [false, false, false, true] },
                      { name: 'Ưu tiên phản hồi AI', values: [false, false, false, true] }
                    ].map((row, i) => (
                      <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                        <td className="p-10 text-sm font-bold text-slate-400">{row.name}</td>
                        {row.values.map((val, idx) => (
                          <td key={idx} className="p-10 text-center">
                             {typeof val === 'boolean' ? (
                               val ? <Check className="w-5 h-5 text-green-500 mx-auto" /> : <div className="w-2 h-2 bg-white/5 rounded-full mx-auto" />
                             ) : (
                               <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">{val}</span>
                             )}
                          </td>
                        ))}
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-40 grid md:grid-cols-2 gap-20">
           <div>
              <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6">
                 <HelpCircle className="w-6 h-6 text-slate-400" />
              </div>
              <h2 className="text-4xl font-display font-black mb-4">Câu hỏi thường gặp</h2>
              <p className="text-slate-500 font-medium mb-10 leading-relaxed">Chúng tôi luôn ở đây để giúp bạn chọn được gói học tập tốt nhất cho tương lai của mình.</p>
              <button className="flex items-center gap-2 text-blue-400 font-black uppercase tracking-widest text-[10px] hover:gap-4 transition-all">
                 Liên hệ hỗ trợ 24/7 <ArrowRight className="w-4 h-4" />
              </button>
           </div>
           <div className="space-y-8">
              {[
                { q: "Tôi có thể nâng cấp từ gói này lên gói khác không?", a: "Tất nhiên, bạn chỉ cần thanh toán phần chênh lệch giá giữa hai gói để nâng cấp bất cứ lúc nào." },
                { q: "Hình thức thanh toán là gì?", a: "Hiện tại chúng tôi hỗ trợ chuyển khoản ngân hàng, ví MoMo và thẻ tín dụng. Sau khi bạn gửi yêu cầu nâng cấp, Admin sẽ gửi hướng dẫn thanh toán chi tiết." },
                { q: "Gói thành viên có thời hạn bao lâu?", a: "Phí gói thành viên là phí trọn khóa học cho kỳ thi HSA trong năm 2024. Bạn sẽ có quyền truy cập cho đến khi kỳ thi kết thúc." },
                { q: "Tôi có được hoàn tiền nếu không hài lòng?", a: "Chúng tôi cho phép hoàn tiền trong vòng 7 ngày đầu tiên nếu bạn chưa sử dụng quá 3 đề thi nâng cao." }
              ].map((item, i) => (
                <div key={i} className="group">
                   <h4 className="text-lg font-display font-black mb-3 group-hover:text-blue-400 transition-colors">{item.q}</h4>
                   <p className="text-slate-500 text-sm leading-relaxed font-medium">{item.a}</p>
                </div>
              ))}
           </div>
        </div>

        {/* Final CTA */}
        <div className="mt-40 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[4rem] p-16 md:p-24 text-center relative overflow-hidden">
           <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -mr-48 -mt-48" />
           <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/20 rounded-full blur-[100px] -ml-48 -mb-48" />
           
           <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-5xl font-display font-black mb-6 tracking-tight">Bắt đầu hành trình chinh phục Đại học ngay hôm nay!</h2>
              <p className="text-xl text-blue-100/70 font-medium mb-12">Hàng ngàn học sinh đã nâng cấp và đạt kết quả ấn tượng. Đừng để lỡ cơ hội của mình.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                 <button className="px-10 py-6 bg-white text-blue-600 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-blue-50 transition-all shadow-2xl active:scale-95">Trở thành Member VIP</button>
                 <button className="px-10 py-6 bg-blue-500 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs border border-blue-400 hover:bg-blue-400 transition-all active:scale-95">Liên hệ tư vấn viên</button>
              </div>
           </div>
        </div>
      </main>

      <footer className="relative z-10 py-20 px-6 border-t border-white/5 opacity-40">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
               <div className="w-8 h-8 bg-slate-800 rounded-lg" />
               <span className="text-sm font-black uppercase tracking-widest text-slate-400">DGNL Master © 2024</span>
            </div>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-slate-500">
               <a href="#" className="hover:text-white transition-colors">Điều khoản</a>
               <a href="#" className="hover:text-white transition-colors">Bảo mật</a>
               <a href="#" className="hover:text-white transition-colors">Chính sách hoàn tiền</a>
            </div>
         </div>
      </footer>

      <UpgradeModal isOpen={modalOpen} onClose={() => setModalOpen(false)} targetPlan={targetPlan} />
    </div>
  );
}
