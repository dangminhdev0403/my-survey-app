import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Brain, 
  Award, 
  BookOpen, 
  ChevronRight, 
  Play, 
  MessageSquare, 
  LogOut, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Trophy, 
  Target,
  Zap,
  Activity,
  ShieldCheck,
  TrendingUp,
  BarChart3,
  Clock,
  Star
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { auth } from '../lib/firebase';
import FeatureGate from '../components/FeatureGate';

export default function Dashboard() {
  const { profile } = useAuth();
  const roadmap = profile?.roadmap;

  return (
    <div className="flex h-screen bg-[#F0F4FF] font-sans text-slate-900 overflow-hidden">
      {/* Sidebar - Modern SaaS Style */}
      <aside className="w-72 bg-[#0F172A] flex flex-col text-white shadow-2xl relative z-40 overflow-hidden shrink-0">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/10 via-transparent to-purple-600/10 pointer-events-none" />
        
        <div className="p-8 flex items-center gap-3 border-b border-slate-800/40 relative z-10">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center font-bold text-2xl shadow-[0_0_20px_rgba(59,130,246,0.4)]">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-xl tracking-tight leading-none">DGNL AI</span>
            <span className="text-[9px] text-blue-400 font-black tracking-[0.2em] mt-1 opacity-80 uppercase font-mono">Unicorn Edition</span>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-2 relative z-10">
          <NavItem to="/dashboard" icon={<Activity className="w-5 h-5" />} label="Tổng quan" active />
          <NavItem to="/roadmap" icon={<Target className="w-5 h-5" />} label="Lộ trình" />
          <NavItem to="/lessons" icon={<BookOpen className="w-5 h-5" />} label="Học viện" />
          <NavItem to="/practice" icon={<Trophy className="w-5 h-5" />} label="Luyện tập" />
          <NavItem to="/chat" icon={<MessageSquare className="w-5 h-5" />} label="Gia sư AI" />
          <NavItem to="/tutors" icon={<Users className="w-5 h-5" />} label="Tìm gia sư" />
        </nav>

        {/* AI Progress Card In Sidebar */}
        <div className="mx-6 mb-6 p-6 bg-white/5 m-6 rounded-3xl border border-white/10 backdrop-blur-xl relative group overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative z-10 flex flex-col gap-1">
            <div className="text-[9px] text-slate-500 font-black uppercase tracking-widest leading-none mb-1">Mục tiêu điểm</div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-display font-black text-white">{profile?.targetScore || '0'}</span>
              <span className="text-xs text-blue-400 font-bold">/ 150</span>
            </div>
            <div className="w-full bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${(parseInt(profile?.targetScore || '0') / 150) * 100}%` }}
                transition={{ duration: 1.5, ease: "circOut" }}
                className="h-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 shadow-[0_0_15px_rgba(99,102,241,0.6)]" 
              />
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-white/5">
             <div className="flex items-center justify-between mb-3 text-[9px] font-black uppercase tracking-widest">
                <span className="text-slate-500 font-mono">Status</span>
                {profile?.packageType && profile.packageType !== 'FREE' ? (
                  <div className="flex items-center gap-1.5">
                     <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                     <span className="bg-blue-500/10 text-blue-400 px-2.5 py-1 rounded-full border border-blue-500/20 text-[8px] font-black italic">
                       VIP MEMBER
                     </span>
                  </div>
                ) : (
                  <span className="bg-slate-700 text-slate-400 px-2 py-0.5 rounded-md">
                    FREE
                  </span>
                )}
             </div>
             {(!profile?.packageType || profile.packageType === 'FREE') && (
               <Link to="/pricing" className="flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-white hover:to-white hover:text-indigo-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest transition-all shadow-lg active:scale-95">
                 <Sparkles className="w-3 h-3" />
                 Nâng cấp ngay
               </Link>
             )}
          </div>
        </div>

        <button 
          onClick={() => auth.signOut()}
          className="p-8 text-slate-500 hover:text-white transition-all flex items-center gap-3 text-[10px] font-black uppercase tracking-widest hover:translate-x-1"
        >
          <LogOut className="w-4 h-4" />
          Đăng xuất
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden relative bg-[#F8FAFF]">
        {/* Decorative Gradients */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[150px] -mr-[400px] -mt-[400px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[120px] -ml-[300px] -mb-[300px] pointer-events-none" />

        {/* Top Header */}
        <header className="h-24 px-10 flex items-center justify-between shadow-[0_1px_0_rgba(0,0,0,0.05)] shrink-0 relative bg-white/40 backdrop-blur-3xl z-30">
          <div className="flex flex-col">
            <div className="flex items-center gap-3">
               <h1 className="text-2xl font-display font-black text-slate-900 leading-none">Xin chào, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">{profile?.name}</span> 👋</h1>
               {profile?.packageType && profile.packageType !== 'FREE' && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    className="flex items-center gap-1.5 px-3 py-1 bg-yellow-400/10 border border-yellow-400/20 rounded-full shadow-[0_0_20px_rgba(234,179,8,0.15)] group/badge relative overflow-hidden"
                  >
                     <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent -translate-x-full group-hover/badge:translate-x-full transition-transform duration-1000" />
                     <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                     <span className="text-[8px] font-black text-yellow-700 uppercase tracking-widest">VIP MEMBER</span>
                  </motion.div>
               )}
            </div>
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mt-2 flex items-center gap-2">
              <Activity className="w-3 h-3 text-blue-500" />
              AI đang tối ưu lộ trình học tập của bạn
            </p>
          </div>
          <div className="flex items-center gap-8">
            <div className="hidden lg:flex items-center gap-6 border-r border-slate-200 pr-8">
               <div className="flex flex-col items-end">
                 <div className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1 leading-none">Streak</div>
                 <div className="flex items-center gap-1.5 font-display font-black text-slate-900 group cursor-default">
                    <Zap className="w-4 h-4 text-orange-500 fill-orange-500 group-hover:animate-bounce" />
                    <span>12 Days</span>
                 </div>
               </div>
               <div className="flex flex-col items-end">
                 <div className="text-[9px] text-slate-400 font-black uppercase tracking-widest mb-1 leading-none">Level</div>
                 <div className="flex items-center gap-1.5 font-display font-black text-slate-900">
                    <Award className="w-4 h-4 text-blue-500" />
                    <span>Lvl 4</span>
                 </div>
               </div>
            </div>
            <motion.div 
               whileHover={{ scale: 1.05 }}
               className="flex items-center gap-3 cursor-pointer group px-2 py-1 rounded-2xl hover:bg-white/40 transition-all"
            >
               <div className="w-12 h-12 rounded-[1.25rem] bg-slate-900 flex items-center justify-center text-white font-display font-black text-xl shadow-xl shadow-slate-900/10 group-hover:shadow-blue-500/20 transition-all overflow-hidden relative">
                 <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent" />
                 {profile?.name?.substring(0, 1).toUpperCase()}
               </div>
               <div className="flex items-center gap-1 bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
                 <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                 <span className="text-[10px] font-black text-green-700 uppercase tracking-widest">Online</span>
               </div>
            </motion.div>
          </div>
        </header>


        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto px-10 py-12 space-y-12 relative z-20 scroll-smooth">
          
          {/* Section: Hero AI Overview */}
          <section>
            <motion.div 
              initial={{ opacity: 0, scale: 0.98, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-slate-900 rounded-[3.5rem] p-12 text-white flex flex-col lg:grid lg:grid-cols-12 gap-12 items-center relative overflow-hidden shadow-[0_40px_80px_-20px_rgba(15,23,42,0.3)] group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-transparent to-purple-600/20 pointer-events-none" />
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] group-hover:scale-125 transition-transform duration-1000" />
              <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-purple-500/10 rounded-full blur-[80px]" />
              
              {/* Left: Content */}
              <div className="relative z-10 lg:col-span-7">
                <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-5 py-2 mb-8 shadow-xl">
                  <Sparkles className="w-4 h-4 text-blue-400" />
                  <span className="text-[10px] font-black uppercase tracking-[0.25em] text-blue-200">Phân tích AI • Lộ trình cá nhân hóa</span>
                </div>
                <h2 className="text-5xl lg:text-5xl font-display font-black mb-6 tracking-tighter leading-[1.05] drop-shadow-2xl">
                  Lộ trình học tập<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">cá nhân hóa</span>
                </h2>
                <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 mb-8 max-w-xl group-hover:bg-white/10 transition-colors">
                  <p className="text-indigo-100/90 text-sm italic font-medium leading-relaxed">
                    "{roadmap?.analysis || 'Dựa trên kết quả bài test đầu vào, AI đã xây dựng chiến lược học tập tối ưu giúp bạn tăng điểm nhanh nhất.'}"
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Link to="/lessons" className="px-8 py-5 bg-white text-slate-900 rounded-[1.5rem] text-xs font-black uppercase tracking-widest hover:bg-blue-500 hover:text-white transition-all shadow-2xl flex items-center gap-3 active:scale-95 group/btn">
                    Bắt đầu học ngay
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                  <button className="px-8 py-5 bg-white/5 border border-white/10 text-white rounded-[1.5rem] text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-3 backdrop-blur-md">
                    Xem chi tiết AI Score
                  </button>
                </div>
              </div>

              {/* Right: AI Score Visualization */}
              <div className="relative z-10 lg:col-span-5 w-full flex justify-center">
                 <div className="relative">
                    {/* Pulsing Outer Rands */}
                    <motion.div 
                      animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                      transition={{ duration: 4, repeat: Infinity }}
                      className="absolute inset-0 bg-blue-500 rounded-full blur-[60px]"
                    />
                    
                    {/* Main UI Bubble */}
                    <div className="relative bg-white/10 backdrop-blur-3xl border border-white/20 p-10 rounded-[4rem] text-center shadow-2xl min-w-[280px] border-b-white/5">
                       <div className="text-[11px] font-black uppercase tracking-[0.3em] text-blue-400 mb-4 font-mono">Chỉ số học tập</div>
                       <div className="text-8xl font-display font-black mb-4 bg-gradient-to-b from-white to-blue-200 bg-clip-text text-transparent flex items-baseline justify-center gap-1 drop-shadow-2xl">
                          {profile?.testResults?.filter((r: any) => r.isCorrect).length * 10 || 0}
                          <span className="text-2xl opacity-40 font-black">/100</span>
                       </div>
                       
                       {/* Floating Particle Elements */}
                       <div className="grid grid-cols-2 gap-4 mt-6">
                         <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                           <div className="text-[9px] font-black uppercase text-slate-500 mb-1">Độ chính xác</div>
                           <div className="text-xl font-display font-black text-indigo-300">82%</div>
                         </div>
                         <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                           <div className="text-[9px] font-black uppercase text-slate-500 mb-1">Hiệu quả</div>
                           <div className="text-xl font-display font-black text-purple-300">1.4x</div>
                         </div>
                       </div>
                    </div>

                    {/* Floating Radar Chart Miniature */}
                    <motion.div 
                       animate={{ y: [0, -10, 0] }}
                       transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                       className="absolute -top-10 -right-6 bg-white/10 backdrop-blur-2xl border border-white/20 p-5 rounded-3xl shadow-2xl"
                    >
                       <BarChart3 className="w-8 h-8 text-blue-400" />
                    </motion.div>
                 </div>
              </div>
            </motion.div>
          </section>

          {/* Section: Insight Cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1: Strength */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[3rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-slate-100 relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
              <div className="flex items-center justify-between mb-10">
                <div className="w-16 h-16 bg-green-50 rounded-[1.5rem] flex items-center justify-center shadow-lg shadow-green-500/5 group-hover:rotate-6 transition-transform">
                  <ShieldCheck className="w-8 h-8 text-green-500" />
                </div>
                <div className="text-[10px] font-black text-green-600 bg-green-50 px-3 py-1.5 rounded-full border border-green-100 uppercase tracking-widest">
                  Thế mạnh
                </div>
              </div>
              <h3 className="text-xl font-display font-black text-slate-900 mb-4 tracking-tight">Thế mạnh vượt trội</h3>
              <div className="space-y-4">
                {(roadmap?.strengths || ['Toán học', 'Logic']).map((s: string, i: number) => (
                  <div key={i} className="group/item">
                    <div className="flex justify-between items-center mb-2">
                       <span className="text-xs font-bold text-slate-700">{s}</span>
                       <span className="text-[10px] font-black text-green-600 uppercase">Làm chủ 92%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                       <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: '92%' }}
                          transition={{ duration: 1.5, delay: 0.2 }}
                          className="h-full bg-green-500 rounded-full"
                       />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Card 2: Weakness */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-[3rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-slate-100 relative group overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-3xl -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
              <div className="flex items-center justify-between mb-10">
                <div className="w-16 h-16 bg-orange-50 rounded-[1.5rem] flex items-center justify-center shadow-lg shadow-orange-500/5 group-hover:-rotate-6 transition-transform">
                  <Brain className="w-8 h-8 text-orange-500" />
                </div>
                <div className="text-[10px] font-black text-orange-600 bg-orange-50 px-3 py-1.5 rounded-full border border-orange-100 uppercase tracking-widest">
                  Cải thiện
                </div>
              </div>
              <h3 className="text-xl font-display font-black text-slate-900 mb-4 tracking-tight">Cần cải thiện</h3>
              <div className="space-y-3">
                {(roadmap?.weaknesses || ['Số liệu', 'Văn học']).map((w: string, i: number) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-orange-50/50 rounded-2xl border border-orange-100/50 hover:bg-orange-100/50 transition-colors">
                     <div className="w-2 h-2 rounded-full bg-orange-400" />
                     <span className="text-xs font-bold text-orange-800">{w}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2 p-3 bg-slate-900 rounded-2xl">
                 <Sparkles className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                 <span className="text-[10px] font-bold text-white/80 leading-tight">AI đề xuất ôn chuyên đề: <b>Phân tích số liệu</b></span>
              </div>
            </motion.div>

            {/* Card 3: AI Prediction */}
            <FeatureGate requiredPackage="ADVANCED_VIP" featureName="Dự đoán điểm số" fallback="blur">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-indigo-700 to-purple-800 rounded-[3rem] p-10 text-white shadow-[0_30px_60px_rgba(79,70,229,0.2)] relative group overflow-hidden"
              >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-[60px] -mr-20 -mt-20 group-hover:scale-125 transition-transform duration-1000" />
                
                <div className="relative z-10 flex items-center justify-between mb-10">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-xl border border-white/20 rounded-[1.5rem] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <TrendingUp className="w-8 h-8 text-blue-300" />
                  </div>
                  <div className="text-[10px] font-black text-blue-200 bg-white/10 border border-white/10 px-3 py-1.5 rounded-full uppercase tracking-widest backdrop-blur-md">
                    Dự phóng AI
                  </div>
                </div>
                <h3 className="relative z-10 text-xl font-display font-black text-white mb-2 tracking-tight">Dự đoán điểm HSA</h3>
                <p className="relative z-10 text-[11px] text-white/60 font-bold uppercase tracking-widest mb-8">Xác suất: 88%</p>
                
                <div className="relative z-10 grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-3xl p-5 border border-white/10 backdrop-blur-md">
                     <div className="text-[9px] font-black uppercase text-white/40 mb-1">Dự kiến</div>
                     <div className="text-3xl font-display font-black text-white">128<span className="text-sm opacity-40 ml-0.5">/150</span></div>
                  </div>
                  <div className="bg-white/5 rounded-3xl p-5 border border-white/10 backdrop-blur-md">
                     <div className="text-[9px] font-black uppercase text-white/40 mb-1">Ngày còn lại</div>
                     <div className="text-3xl font-display font-black text-white">45</div>
                  </div>
                </div>
                <div className="relative z-10 mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
                   <span className="text-[10px] font-black uppercase text-white/50 tracking-widest">Mức độ tin cậy</span>
                   <div className="flex gap-1">
                     {[1,2,3,4,5].map(i => <div key={i} className={`w-1.5 h-4 rounded-full ${i <= 4 ? 'bg-blue-400' : 'bg-white/10'}`} />)}
                   </div>
                </div>
              </motion.div>
            </FeatureGate>
          </section>

          {/* Section: Timeline Strategy */}
          <section>
            <div className="flex items-center justify-between mb-8 overflow-hidden">
               <div className="flex flex-col">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-2">Chiến lược thời gian</h3>
                  <h2 className="text-3xl font-display font-black text-slate-900 tracking-tight">Chiến lược chặng học</h2>
               </div>
               <Link to="/roadmap" className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-blue-600 hover:gap-4 transition-all">
                  Chi tiết roadmap <ArrowRight className="w-4 h-4" />
               </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 p-4 bg-slate-100/50 rounded-[3rem] border border-slate-200">
               {[
                 { title: 'Nền tảng', status: 'Completed', progress: 100, color: 'from-blue-500 to-indigo-500', time: '14 days' },
                 { title: 'Tăng tốc', status: 'Current', progress: 45, color: 'from-indigo-500 to-purple-500', active: true, time: '21 days' },
                 { title: 'Về đích', status: 'Unlocked', progress: 0, color: 'from-purple-500 to-pink-500', time: '15 days' },
                 { title: 'Bứt phá', status: 'Locked', progress: 0, color: 'from-pink-500 to-red-500', time: '10 days' }
               ].map((phase, idx) => (
                 <motion.div 
                    key={idx}
                    whileHover={{ scale: phase.active ? 1.02 : 1 }}
                    className={`relative rounded-[2.5rem] p-8 transition-all duration-500 h-full ${
                        phase.active ? 'bg-white shadow-[0_20px_40px_rgba(0,0,0,0.08)] ring-4 ring-blue-500/5' : 'bg-transparent'
                    }`}
                 >
                    <div className="flex flex-col h-full">
                       <div className="flex items-center justify-between mb-6">
                          <div className={`w-12 h-12 rounded-[1.25rem] bg-gradient-to-br ${phase.color} flex items-center justify-center text-white shadow-xl`}>
                             {idx === 0 ? <CheckCircle2 className="w-6 h-6" /> : phase.active ? <Activity className="w-6 h-6" /> : idx === 3 ? <Zap className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
                          </div>
                          {phase.active && <div className="w-3 h-3 bg-blue-500 rounded-full animate-ping" />}
                       </div>
                       <h4 className={`text-xl font-display font-black tracking-tight mb-2 ${phase.active ? 'text-slate-900' : 'text-slate-400'}`}>{phase.title}</h4>
                       <div className="flex items-center gap-2 mb-6">
                           <span className={`text-[10px] font-black uppercase tracking-widest ${phase.active ? 'text-blue-600' : 'text-slate-300'}`}>{phase.status}</span>
                           <span className="w-1 h-1 bg-slate-300 rounded-full" />
                           <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{phase.time}</span>
                       </div>
                       
                       <div className="mt-auto pt-6 border-t border-slate-100">
                          <div className="flex justify-between items-end mb-2">
                             <div className="text-[9px] font-black uppercase text-slate-400">Progress</div>
                             <div className={`text-lg font-display font-black ${phase.active ? 'text-blue-600' : 'text-slate-400'}`}>{phase.progress}%</div>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                             <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: `${phase.progress}%` }}
                                transition={{ duration: 1 }}
                                className={`h-full bg-gradient-to-r ${phase.color}`}
                             />
                          </div>
                       </div>
                    </div>
                 </motion.div>
               ))}
            </div>
          </section>

          {/* Section: AI Assistant & Suggested */}
          <section className="grid grid-cols-1 xl:grid-cols-12 gap-8">
             {/* Left: Suggested Academy */}
             <div className="xl:col-span-8">
                <div className="bg-white rounded-[3rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.02)] border border-slate-100 h-full">
                   <div className="flex items-center justify-between mb-10">
                      <div className="flex flex-col">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 mb-1">Gợi ý cho bạn</h3>
                        <h2 className="text-2xl font-display font-black text-slate-900 tracking-tight">Thư viện bài học tối ưu</h2>
                      </div>
                      <Link to="/lessons" className="text-[10px] font-black uppercase text-blue-600 hover:tracking-widest transition-all">Tất cả bài học</Link>
                   </div>

                   <div className="grid md:grid-cols-2 gap-4">
                      {[
                        { title: "Kỹ thuật Casio HSA 2024", duration: "20 phút", type: "Video", color: "from-blue-400 to-indigo-500", icon: <Play className="w-5 h-5" /> },
                        { title: "Phân tích số liệu đa biến", duration: "15 phút", type: "Bài tập", color: "from-purple-400 to-pink-500", icon: <BarChart3 className="w-5 h-5" /> },
                        { title: "Mẹo giải nhanh Logic", duration: "12 phút", type: "Lý thuyết", color: "from-orange-400 to-red-500", icon: <Brain className="w-5 h-5" /> },
                        { title: "Mẹo Đọc hiểu Tiếng Anh", duration: "25 phút", type: "Video", color: "from-emerald-400 to-teal-500", icon: <Play className="w-5 h-5" /> }
                      ].map((lesson, i) => (
                        <motion.div 
                           key={i}
                           whileHover={{ y: -5 }}
                           className="flex items-center gap-5 p-5 bg-slate-50 border border-slate-100 rounded-[2rem] group cursor-pointer hover:bg-white hover:shadow-xl transition-all"
                        >
                           <div className={`w-14 h-14 bg-gradient-to-br ${lesson.color} rounded-2xl flex items-center justify-center text-white shadow-xl group-hover:rotate-6 transition-all`}>
                              {lesson.icon}
                           </div>
                           <div className="flex-1">
                              <h4 className="text-[13px] font-black text-slate-800 leading-tight group-hover:text-blue-600 transition-colors uppercase tracking-tight">{lesson.title}</h4>
                              <div className="flex items-center gap-2 mt-2">
                                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{lesson.duration}</span>
                                 <span className="w-1 h-1 bg-slate-300 rounded-full" />
                                 <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">{lesson.type}</span>
                              </div>
                           </div>
                           <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-blue-600 transition-colors" />
                        </motion.div>
                      ))}
                   </div>
                </div>
             </div>

             {/* Right: Redesigned AI Mentor Card */}
             <div className="xl:col-span-4">
                <motion.div 
                   initial={{ opacity: 0, x: 30 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   viewport={{ once: true }}
                   className="bg-[#0A0F1E] rounded-[3.5rem] p-10 h-full text-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative overflow-hidden group border border-white/5"
                >
                   {/* Animated Background Mesh & Glows */}
                   <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-purple-600/20 pointer-events-none" />
                   <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px] -mr-48 -mt-48 group-hover:bg-blue-500/20 transition-colors duration-700" />
                   <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] -ml-32 -mb-32" />
                   
                   {/* Scanning Line Effect */}
                   <motion.div 
                     animate={{ top: ['-10%', '110%'] }}
                     transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                     className="absolute left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/30 to-transparent z-10 pointer-events-none"
                   />

                   {/* Header Section */}
                   <div className="relative z-20 flex items-start justify-between mb-10">
                     <div className="flex items-center gap-5">
                       <div className="relative">
                         <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-[2.5rem] flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.3)] border border-white/20 relative z-10">
                           <Sparkles className="w-10 h-10 text-white animate-pulse" />
                         </div>
                         {/* Hologram Ring */}
                         <motion.div 
                           animate={{ rotate: 360 }}
                           transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                           className="absolute -inset-3 border border-dashed border-blue-500/20 rounded-full"
                         />
                         <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-4 border-[#0A0F1E] shadow-[0_0_15px_rgba(34,197,94,0.5)] z-20" />
                       </div>
                       <div>
                         <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full mb-2">
                           <div className="w-1 h-1 bg-blue-400 rounded-full animate-ping" />
                           <span className="text-[8px] font-black uppercase tracking-[0.2em] text-blue-300">AI Đang trực tuyến</span>
                         </div>
                         <h3 className="text-2xl font-display font-black text-white tracking-tight leading-none">Gia sư AI Gemini</h3>
                         <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2 opacity-60">Cố vấn cá nhân 24/7</p>
                       </div>
                     </div>
                   </div>

                   {/* AI Conversation Preview */}
                   <div className="relative z-20 space-y-6 mb-12">
                     <motion.div 
                       initial={{ opacity: 0, scale: 0.95 }}
                       animate={{ opacity: 1, scale: 1 }}
                       className="bg-white/5 backdrop-blur-3xl border border-white/10 p-6 rounded-[2.5rem] relative group/bubble"
                     >
                        <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover/bubble:opacity-100 transition-opacity rounded-[2.5rem]" />
                        <div className="flex gap-4 relative z-10">
                          <div className="w-12 h-12 rounded-2xl bg-blue-500/20 flex items-center justify-center shrink-0 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                            <Brain className="w-6 h-6 text-blue-400" />
                          </div>
                          <div className="space-y-3">
                             <p className="text-sm font-medium leading-relaxed text-blue-100/90">
                               "Chào {profile?.name}! Dựa trên tiến độ hôm nay, mình nghĩ bạn nên dành thêm 15p cho phần <b>Tương đương logic</b>. Bạn muốn mình giải thích lại phần đó không?"
                             </p>
                             <div className="flex gap-1.5 items-center bg-blue-500/10 w-fit px-3 py-1.5 rounded-full border border-blue-500/20">
                               <div className="w-1 h-1 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                               <div className="w-1 h-1 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                               <div className="w-1 h-1 bg-blue-400 rounded-full animate-bounce" />
                               <span className="text-[9px] font-black text-blue-400 uppercase tracking-widest ml-2">AI đang suy nghĩ</span>
                             </div>
                          </div>
                        </div>
                     </motion.div>

                     {/* Waveform Visualization */}
                     <div className="flex items-center justify-center gap-1.5 h-6 opacity-30">
                       {[1.2, 2.1, 1.5, 2.8, 1.8, 2.3, 1.2, 1.9].map((val, i) => (
                         <motion.div 
                           key={i}
                           animate={{ height: ['20%', '100%', '20%'] }}
                           transition={{ duration: val, repeat: Infinity, ease: "easeInOut" }}
                           className="w-1 bg-blue-500 rounded-full"
                         />
                       ))}
                     </div>
                   </div>

                   {/* Smart Suggestions */}
                   <div className="relative z-20 grid grid-cols-2 gap-3 mb-10">
                     <SuggestionBtn icon={<Zap className="w-4 h-4" />} label="Ôn tập nhanh" />
                     <SuggestionBtn icon={<Target className="w-4 h-4" />} label="Luyện đề mới" />
                     <SuggestionBtn icon={<TrendingUp className="w-4 h-4" />} label="Phân tích HSA" />
                     <SuggestionBtn icon={<MessageSquare className="w-4 h-4" />} label="Giải bài tập" />
                   </div>

                   {/* AI Stats Micro Dashboard */}
                   <div className="relative z-20 grid grid-cols-3 gap-3 mb-12">
                     <MiniStat label="Tin cậy" value="92%" />
                     <MiniStat label="Hiệu quả" value="1.5x" />
                     <MiniStat label="Chuỗi" value="12n" />
                   </div>

                   {/* Final CTA */}
                   <div className="relative z-20 space-y-4">
                     <Link 
                       to="/chat"
                       className="group/cta relative w-full py-6 bg-blue-600 text-white rounded-[2rem] text-xs font-black uppercase tracking-[0.3em] text-center block shadow-[0_30px_60px_-10px_rgba(37,99,235,0.4)] hover:bg-blue-500 transition-all active:scale-95 overflow-hidden"
                     >
                       <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/cta:translate-x-full transition-transform duration-1000" />
                       <span className="relative z-10 flex items-center justify-center gap-3">
                         Bắt đầu học cùng AI
                         <ArrowRight className="w-5 h-5 group-hover/cta:translate-x-2 transition-transform" />
                       </span>
                     </Link>
                     <p className="text-center text-slate-600 text-[8px] font-black uppercase tracking-[0.4em] opacity-40">Integrated with Gemini 1.5 Pro</p>
                   </div>
                </motion.div>
             </div>
          </section>

        </div>
      </main>
    </div>
  );
}

function NavItem({ to, icon, label, active = false }: { to: string, icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <Link 
      to={to} 
      className={`p-4 rounded-2xl flex items-center gap-4 transition-all duration-300 cursor-pointer group relative overflow-hidden ${
        active 
          ? 'bg-blue-600 text-white shadow-[0_10px_20px_rgba(37,99,235,0.3)]' 
          : 'text-slate-500 hover:bg-slate-800/50 hover:text-slate-200'
      }`}
    >
      <div className={`shrink-0 transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110 group-hover:rotate-6'}`}>
        {icon}
      </div>
      <span className={`hidden md:block text-[10px] font-black uppercase tracking-[0.2em] transition-all ${active ? 'opacity-100' : 'opacity-70 group-hover:opacity-100 group-hover:translate-x-1'}`}>
        {label}
      </span>
      {active && (
        <div className="absolute right-4 w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
      )}
    </Link>
  );
}

function SuggestionBtn({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <button className="flex items-center gap-3 p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-blue-500/50 transition-all group/sbtn overflow-hidden relative">
      <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover/sbtn:opacity-100 transition-opacity" />
      <div className="text-blue-400 group-hover/sbtn:scale-110 transition-transform relative z-10">
        {icon}
      </div>
      <span className="text-[9px] font-black text-slate-400 group-hover/sbtn:text-white uppercase tracking-tight relative z-10">{label}</span>
    </button>
  );
}

function MiniStat({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-white/5 border border-white/5 p-4 rounded-2xl text-center backdrop-blur-sm group hover:bg-white/10 transition-colors">
      <div className="text-[8px] font-black uppercase text-slate-600 tracking-widest mb-1 group-hover:text-blue-400 transition-colors">{label}</div>
      <div className="text-lg font-display font-black text-blue-200">{value}</div>
    </div>
  );
}
