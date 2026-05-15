import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { 
  Compass, 
  Flag, 
  Rocket, 
  Zap, 
  CheckCircle2, 
  Clock, 
  Brain, 
  Sparkles, 
  ChevronRight, 
  Lock,
  BookOpen,
  Trophy,
  MessageSquare,
  Users,
  LogOut,
  Target,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { auth } from '../lib/firebase';
import FeatureGate from '../components/FeatureGate';

const roadmapData = [
  {
    id: 'foundation',
    title: 'Nền tảng',
    description: 'Xây dựng kiến thức cơ bản vững chắc các môn.',
    icon: <Compass className="w-8 h-8" />,
    progress: 60,
    stats: '24/40 bài',
    status: 'completed',
    color: 'from-blue-500 to-indigo-500',
    details: 'Tập trung vào các chuyên đề Toán (Tập hợp, Hàm số), Tiếng Việt (Thành ngữ, Từ vựng) và các khái niệm Khoa học nền tảng.',
    aiRec: 'Bạn đang làm rất tốt phần Toán, hãy dành thêm 15% thời gian cho phần Đọc hiểu Tiếng Việt nhé.'
  },
  {
    id: 'acceleration',
    title: 'Tăng tốc',
    description: 'Nâng cao kỹ năng giải nhanh và tư duy phản biện.',
    icon: <Rocket className="w-8 h-8" />,
    progress: 27,
    stats: '8/30 bài',
    status: 'in-progress',
    color: 'from-indigo-500 to-purple-500',
    details: 'Học các thủ thuật Casio, phương pháp loại trừ trong đề trắc nghiệm và phân tích dữ liệu đa biến.',
    aiRec: 'Sử dụng công cụ TABLE trên máy tính sẽ giúp bạn tiết kiệm 30s mỗi câu khảo sát hàm số.'
  },
  {
    id: 'finish',
    title: 'Về đích',
    description: 'Luyện đề thực chiến và tối ưu hóa điểm số.',
    icon: <Flag className="w-8 h-8" />,
    progress: 0,
    stats: '0/25 bài',
    status: 'unlocked',
    color: 'from-purple-500 to-pink-500',
    details: 'Tiếp cận với 50+ đề thi thử sát cấu trúc HSA nhất. Rèn luyện tâm lý phòng thi.',
    aiRec: 'Giai đoạn này AI sẽ tập trung phân tích lỗi sai thường gặp để bạn không mất điểm đáng tiếc.'
  },
  {
    id: 'breakthrough',
    title: 'Bứt phá',
    description: 'Chinh phục các câu hỏi phân hóa 110+.',
    icon: <Zap className="w-8 h-8" />,
    progress: 0,
    stats: 'Locked',
    status: 'locked',
    color: 'from-orange-500 to-red-500',
    details: 'Chuyên đề cực khó dành riêng cho mục tiêu Top 1% thí sinh có điểm cao nhất.',
    aiRec: 'Cần hoàn thành 90% lộ trình "Về đích" để mở khóa giai đoạn này.'
  }
];

export default function Roadmap() {
  const { profile } = useAuth();

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-slate-900 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 flex flex-col text-white shadow-2xl relative z-20 overflow-hidden hidden md:flex shrink-0">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />
        
        <div className="p-8 flex items-center gap-3 border-b border-slate-800/50">
          <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center font-bold text-2xl italic shadow-lg shadow-indigo-500/20">M</div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl tracking-tight leading-none uppercase">DGNL Master</span>
            <span className="text-[10px] text-indigo-400 font-bold tracking-[0.2em] mt-1 opacity-80 uppercase">Nền tảng học tập AI</span>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-3 font-medium">
          <NavItem to="/dashboard" icon={<div className="w-2 h-2 rounded-full bg-slate-500" />} label="Tổng quan" />
          <NavItem to="/roadmap" icon={<Target className="w-5 h-5" />} label="Lộ trình học" active />
          <NavItem to="/lessons" icon={<BookOpen className="w-5 h-5" />} label="Bài giảng" />
          <NavItem to="/practice" icon={<Trophy className="w-5 h-5" />} label="Luyện đề" />
          <NavItem to="/chat" icon={<MessageSquare className="w-5 h-5" />} label="Gia sư AI" />
          <NavItem to="/tutors" icon={<Users className="w-5 h-5" />} label="Sàn gia sư" />
        </nav>

        <button 
          onClick={() => auth.signOut()}
          className="p-8 text-slate-400 hover:text-white transition-all flex items-center gap-3 text-xs font-bold uppercase tracking-widest hover:translate-x-1"
        >
          <LogOut className="w-4 h-4" />
          Đăng xuất
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <header className="h-24 bg-white border-b border-slate-200/60 px-10 flex items-center justify-between shadow-sm shrink-0 relative z-10">
          <div className="flex flex-col">
            <h1 className="text-2xl font-display font-black text-slate-900 leading-none">Lộ trình học cá nhân</h1>
            <p className="text-[11px] text-slate-500 font-bold uppercase tracking-[0.1em] mt-2">
              Bản đồ về đích HSA vinh quang
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100">
               <Clock className="w-4 h-4 text-indigo-500" />
               <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Dự kiến 45 ngày tới</span>
            </div>
            <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center text-white shadow-xl">
              <Compass className="w-6 h-6 outline-none" />
            </div>
          </div>
        </header>

        <FeatureGate requiredPackage="BASIC_VIP" featureName="Lộ trình cá nhân hóa" fallback="blur" className="flex-1 overflow-hidden flex flex-col">
          <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-12">
            {/* AI Advisor Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[3rem] p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-[80px] -mr-32 -mt-32" />
            <div className="w-24 h-24 bg-indigo-600 rounded-[2rem] shrink-0 flex items-center justify-center shadow-2xl relative z-10">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
            <div className="relative z-10">
               <h2 className="text-2xl font-display font-bold text-slate-900 mb-2">Lời khuyên từ AI Advisor</h2>
               <p className="text-slate-600 leading-relaxed font-medium">
                 "Dựa trên kết quả bài thi thử gần nhất, {profile?.name} đã nắm chắc kiến thức cơ bản. Tuy nhiên, tốc độ giải các bài về <b>Phân tích số liệu</b> vẫn chậm hơn trung bình 15s. Mình đã điều chỉnh lộ trình 'Tăng tốc' để ưu tiên phần này cho bạn!"
               </p>
            </div>
            <button className="relative z-10 px-8 py-4 bg-indigo-600 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl hover:translate-x-1 shrink-0">
               Chi tiết phân tích
            </button>
          </motion.div>

          {/* Timeline Section */}
          <div className="relative">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 mb-8 ml-2">Timeline Roadmap</h3>
            
            {/* Horizontal Timeline Container */}
            <div className="relative flex flex-col lg:flex-row gap-8 lg:gap-0 h-full pb-10">
              {/* Connector Line (Desktop) */}
              <div className="absolute top-[85px] left-20 right-20 h-1.5 bg-slate-100 hidden lg:block rounded-full overflow-hidden">
                 <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: '40%' }}
                   transition={{ duration: 2, ease: "easeInOut" }}
                   className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 shadow-[0_0_10px_rgba(79,70,229,0.3)]"
                 />
              </div>

              {roadmapData.map((stage, idx) => {
                const isActive = stage.status === 'in-progress';
                const isCompleted = stage.status === 'completed';
                const isLocked = stage.status === 'locked';

                return (
                  <div key={stage.id} className="relative flex-1 lg:px-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.15 }}
                      whileHover={{ y: -10 }}
                      className={`group bg-white rounded-[3rem] p-8 border-2 transition-all duration-500 relative flex flex-col h-full shadow-sm hover:shadow-2xl ${
                        isActive ? 'border-indigo-500 shadow-indigo-100 ring-4 ring-indigo-50' : 
                        isCompleted ? 'border-emerald-100' : 'border-slate-100'
                      }`}
                    >
                      {isLocked && (
                        <div className="absolute inset-0 bg-slate-50/60 backdrop-blur-[2px] rounded-[3rem] z-20 flex items-center justify-center">
                          <div className="w-16 h-16 bg-white rounded-2xl shadow-xl border border-slate-200 flex items-center justify-center">
                            <Lock className="w-8 h-8 text-slate-300" />
                          </div>
                        </div>
                      )}

                      {/* Icon Header */}
                      <div className="flex items-start justify-between mb-8 relative">
                        <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center shadow-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 bg-gradient-to-br ${stage.color} text-white`}>
                          {stage.icon}
                        </div>
                        {isCompleted && (
                           <div className="bg-emerald-500 p-2 rounded-full text-white shadow-lg shadow-emerald-200">
                             <CheckCircle2 className="w-5 h-5" />
                           </div>
                        )}
                        {isActive && (
                           <div className="px-3 py-1 bg-indigo-100 text-indigo-600 rounded-full text-[9px] font-black uppercase tracking-widest animate-pulse border border-indigo-200">
                             Đang diễn ra
                           </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h4 className="text-2xl font-display font-black text-slate-900 mb-2">{stage.title}</h4>
                        <p className="text-slate-500 text-sm font-medium mb-6 leading-relaxed">{stage.description}</p>
                        
                        <div className="space-y-4 pt-6 border-t border-slate-50">
                            <div className="flex justify-between items-end">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tiến độ</span>
                                <span className="text-lg font-display font-black text-indigo-600">{stage.progress}%</span>
                            </div>
                            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${stage.progress}%` }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                    className={`h-full bg-gradient-to-r ${stage.color} shadow-sm`}
                                />
                            </div>
                            <div className="flex items-center justify-between text-[11px] font-bold text-slate-500">
                                <div className="flex items-center gap-1.5">
                                    <BookOpen className="w-3.5 h-3.5" />
                                    {stage.stats}
                                </div>
                                <span>{isCompleted ? 'Hoàn thành' : isActive ? 'Đang học' : isLocked ? 'Bị khóa' : 'Sắp tới'}</span>
                            </div>
                        </div>
                      </div>

                      {/* Action Button */}
                      <button className={`w-full mt-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          isActive ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100 hover:bg-slate-900' :
                          isCompleted ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100' :
                          'bg-slate-50 text-slate-400'
                      }`}>
                          {isActive ? 'Vào học ngay' : isCompleted ? 'Xem lại bài' : isLocked ? 'Cần mở khóa' : 'Bắt đầu chặng'}
                      </button>

                      {/* Glow Effect for Active */}
                      {isActive && (
                         <div className="absolute inset-0 bg-indigo-500/5 rounded-[3rem] blur-2xl -z-10 group-hover:bg-indigo-500/10 transition-colors" />
                      )}
                    </motion.div>

                    {/* Connecting Dot (Desktop) */}
                    <div className={`absolute top-[88px] -right-[15px] w-8 h-8 rounded-full border-4 border-white shadow-lg z-10 hidden lg:flex items-center justify-center transition-all ${
                        isCompleted ? 'bg-emerald-500' : 'bg-slate-200'
                    }`}>
                        {isCompleted && <CheckCircle2 className="w-4 h-4 text-white" />}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Details Section (Appears when active/selected) */}
          <div className="grid lg:grid-cols-2 gap-10">
             <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden"
             >
                <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-[100px] -mr-40 -mt-40" />
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400 mb-6 flex items-center gap-3">
                    <Brain className="w-5 h-5 outline-none" />
                    Nội dung chi tiết chặng: Tăng tốc
                </h3>
                <p className="text-slate-400 text-sm mb-10 leading-relaxed font-medium">
                  {roadmapData[1].details}
                </p>
                <div className="space-y-4">
                    {[
                        "Ôn tập kỹ chuyên đề Hàm số & Đạo hàm",
                        "Nắm vững 5 thủ thuật Casio giải nhanh",
                        "Phân tích 5 cấu trúc đề thi HSA 2024",
                        "Hoàn thành 3 bài test tư duy định lượng"
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                            <div className="w-2 h-2 rounded-full bg-indigo-500" />
                            <span className="text-sm font-medium">{item}</span>
                        </div>
                    ))}
                </div>
             </motion.div>

             <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[#EEF2FF] rounded-[3rem] p-10 border border-indigo-100 shadow-sm"
             >
                <h3 className="text-xl font-display font-black text-slate-800 mb-6 tracking-tight">Thống kê học tập</h3>
                <div className="grid grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-3xl shadow-sm">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Đã học</div>
                        <div className="text-3xl font-display font-black text-indigo-600">32 bài</div>
                    </div>
                    <div className="bg-white p-6 rounded-3xl shadow-sm">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Trung bình</div>
                        <div className="text-3xl font-display font-black text-indigo-600">8.5/10</div>
                    </div>
                    <div className="bg-white p-6 rounded-3xl shadow-sm">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Streaks</div>
                        <div className="text-3xl font-display font-black text-orange-500">🔥 12</div>
                    </div>
                    <div className="bg-white p-6 rounded-3xl shadow-sm">
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Tiến độ kỳ</div>
                        <div className="text-3xl font-display font-black text-emerald-500">42%</div>
                    </div>
                </div>
                <div className="mt-8 p-6 bg-white rounded-3xl shadow-sm flex items-center justify-between group cursor-pointer hover:bg-indigo-600 transition-all duration-500">
                    <div>
                        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors mb-1">Mục tiêu tiếp theo</div>
                        <div className="text-sm font-bold text-slate-800 group-hover:text-white transition-colors">Thi thử chặng Tăng tốc</div>
                    </div>
                    <ArrowRight className="w-6 h-6 text-indigo-600 group-hover:text-white group-hover:translate-x-2 transition-all translate-x-0" />
                </div>
             </motion.div>
          </div>
        </div>
      </FeatureGate>
    </main>
    </div>
  );
}

function NavItem({ to, icon, label, active = false }: { to: string, icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <Link 
      to={to} 
      className={`p-4 rounded-2xl flex items-center gap-4 transition-all cursor-pointer font-bold uppercase tracking-widest text-[10px] ${
        active 
          ? 'bg-indigo-600 text-white shadow-2xl shadow-indigo-600/40' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
      }`}
    >
      <div className={`shrink-0 transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`}>{icon}</div>
      <span className="hidden md:block transition-all">{label}</span>
    </Link>
  );
}
