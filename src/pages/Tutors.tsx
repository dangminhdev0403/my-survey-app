import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { TUTORS } from '../constants';
import { Users, Search, Phone, MapPin, GraduationCap, DollarSign, Award, LogOut, BookOpen, MessageSquare, Briefcase, Star, Info, ChevronRight, Trophy, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { auth } from '../lib/firebase';

export default function Tutors() {
  const { profile } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTutors = TUTORS.filter(tutor => 
    tutor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tutor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 flex flex-col text-white shadow-2xl relative z-20 overflow-hidden hidden md:flex">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />
        
        <div className="p-8 flex items-center gap-3 border-b border-slate-800/50">
          <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center font-bold text-2xl italic shadow-lg shadow-indigo-500/20">M</div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl tracking-tight leading-none uppercase">DGNL Master</span>
            <span className="text-[10px] text-indigo-400 font-bold tracking-[0.2em] mt-1 opacity-80 uppercase">Nền tảng học tập AI</span>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-3 font-semibold uppercase tracking-wider text-xs">
          <NavItem to="/dashboard" icon={<div className="w-2.5 h-2.5 rounded-full bg-slate-600" />} label="Tổng quan" />
          <NavItem to="/roadmap" icon={<Target className="w-5 h-5" />} label="Lộ trình học" />
          <NavItem to="/lessons" icon={<BookOpen className="w-5 h-5" />} label="Bài giảng" />
          <NavItem to="/practice" icon={<Trophy className="w-5 h-5" />} label="Luyện đề" />
          <NavItem to="/chat" icon={<MessageSquare className="w-5 h-5" />} label="Gia sư AI" />
          <NavItem to="/tutors" icon={<Users className="w-5 h-5" />} label="Sàn gia sư" active />
        </nav>

        <button 
          onClick={() => auth.signOut()}
          className="p-8 text-slate-400 hover:text-white transition-all flex items-center gap-3 text-xs font-bold uppercase tracking-widest hover:translate-x-1"
        >
          <LogOut className="w-4 h-4" />
          Đăng xuất tài khoản
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none" />

        <header className="h-24 bg-white/70 backdrop-blur-xl border-b border-slate-200/60 px-10 flex items-center justify-between shadow-sm shrink-0 relative z-10">
          <div className="flex flex-col">
            <h1 className="text-2xl font-display font-bold text-slate-900 leading-none tracking-tight">Sàn Gia sư <span className="text-indigo-600 italic">DGNL</span></h1>
            <p className="text-[11px] text-slate-500 font-bold uppercase tracking-[0.1em] mt-2">
              Kết nối trực tiếp • <span className="text-emerald-600 font-black">Phí 10% DUY NHẤT</span>
            </p>
          </div>
          
          <div className="relative w-64 md:w-[400px] group">
            <div className="absolute inset-0 bg-indigo-500/5 rounded-2xl blur-md opacity-0 group-focus-within:opacity-100 transition-opacity" />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-600 transition-colors" />
            <input 
              type="text"
              placeholder="Tìm theo tên gia sư, môn học hoặc trường đại học..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-6 py-3.5 bg-slate-100/50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all relative z-10"
            />
          </div>
        </header>

        <div className="flex-1 p-10 overflow-y-auto relative z-10">
          {/* Marketplace Stats */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              { icon: <Users className="w-6 h-6" />, label: "Gia sư tài năng", value: `${TUTORS.length}+`, color: "bg-indigo-50 text-indigo-600" },
              { icon: <DollarSign className="w-6 h-6" />, label: "Tiết kiệm tối đa", value: "10%", color: "bg-emerald-50 text-emerald-600" },
              { icon: <Star className="w-6 h-6" />, label: "Tín nhiệm cao", value: "4.9/5", color: "bg-orange-50 text-orange-600" }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-[2.5rem] border border-slate-200/60 shadow-sm flex items-center gap-6 group hover:border-indigo-100 transition-all cursor-default"
              >
                <div className={`w-16 h-16 ${stat.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  {stat.icon}
                </div>
                <div>
                  <div className="text-3xl font-display font-black text-slate-900 tracking-tight">{stat.value}</div>
                  <div className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em]">{stat.label}</div>
                </div>
              </motion.div>
            ))}
          </section>


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredTutors.map((tutor, idx) => (
              <motion.div 
                key={tutor.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + idx * 0.05 }}
                className="bg-white rounded-[3rem] border border-slate-200/80 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden flex flex-col group relative"
              >
                <div className="p-8 flex flex-col items-center text-center relative z-10">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-indigo-500/20 rounded-3xl blur-2xl group-hover:scale-125 transition-transform" />
                    <img 
                      src={tutor.avatar} 
                      alt={tutor.name} 
                      className="w-28 h-28 rounded-3xl bg-slate-50 border-4 border-white shadow-xl relative z-10 object-cover"
                    />
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white shadow-lg rounded-2xl flex items-center justify-center z-20 border border-slate-100 group-hover:rotate-12 transition-transform">
                       <Award className="w-5 h-5 text-orange-500" />
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center">
                    <h3 className="font-display font-bold text-2xl text-slate-900 leading-tight">{tutor.name}</h3>
                    <div className="flex items-center gap-2 mt-2">
                       <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                       <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{tutor.university}</span>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap justify-center gap-2">
                    <span className="text-[10px] font-black bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full border border-indigo-100 uppercase tracking-widest">{tutor.specialty}</span>
                    <span className="text-[10px] font-black bg-slate-50 text-slate-600 px-4 py-2 rounded-full border border-slate-100 uppercase tracking-widest">{tutor.age} Tuổi</span>
                  </div>
                </div>

                <div className="px-8 py-6 bg-slate-50/50 border-y border-slate-100 grid grid-cols-2 gap-4">
                   <div className="flex flex-col gap-1">
                      <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Điểm thi</span>
                      <div className="flex items-center gap-2">
                         <div className="w-2 h-2 rounded-full bg-emerald-500" />
                         <span className="text-base font-display font-bold text-slate-900">{tutor.score}</span>
                      </div>
                   </div>
                   <div className="flex flex-col gap-1 text-right border-l border-slate-200 pl-4">
                      <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Học phí</span>
                      <span className="text-base font-display font-bold text-indigo-600">{tutor.price}</span>
                   </div>
                </div>

                <div className="p-8 space-y-5">
                  <div className="flex items-center gap-3 justify-center">
                    <div className="w-8 h-8 bg-white border border-slate-200 rounded-xl flex items-center justify-center">
                       <MapPin className="w-4 h-4 text-slate-400" />
                    </div>
                    <span className="text-sm font-semibold text-slate-600">{tutor.location}</span>
                  </div>
                  <button className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] hover:bg-indigo-600 transition-all flex items-center justify-center gap-3 shadow-xl active:scale-95 group/btn">
                    <Phone className="w-4 h-4 group-hover/btn:animate-bounce" />
                    Kết nối & Thuê
                  </button>
                </div>
                
                {/* Visual accent */}
                <div className="absolute top-0 left-0 w-2 h-0 group-hover:h-full bg-indigo-500 transition-all duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </main>

    </div>
  );
}

function NavItem({ to, icon, label, active = false }: { to: string, icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <Link 
      to={to} 
      className={`p-3 rounded-xl flex items-center gap-3 transition-all cursor-pointer ${
        active 
          ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/20' 
          : 'text-slate-400 hover:bg-slate-800'
      }`}
    >
      <div className="shrink-0">{icon}</div>
      <span className="hidden md:block">{label}</span>
    </Link>
  );
}
