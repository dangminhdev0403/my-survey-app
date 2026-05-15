import React, { useState } from 'react';
import { PRACTICE_TESTS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, 
  CheckCircle2, 
  XCircle, 
  ArrowLeft, 
  Clock, 
  Award, 
  ChevronRight, 
  BookOpen, 
  MessageSquare, 
  Users, 
  LogOut, 
  Sparkles,
  Trophy,
  Activity,
  History,
  Target
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { auth } from '../lib/firebase';
import FeatureGate from '../components/FeatureGate';

export default function Practice() {
  const [selectedTest, setSelectedTest] = useState<typeof PRACTICE_TESTS[0] | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelectTest = (test: any) => {
    setSelectedTest(test);
    setAnswers({});
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswer = (qId: number, oIdx: number) => {
    if (showResults) return;
    setAnswers({ ...answers, [qId]: oIdx });
  };

  const calculateScore = () => {
    if (!selectedTest) return 0;
    return selectedTest.questions.reduce((acc, q) => {
      return acc + (answers[q.id] === q.answer ? 1 : 0);
    }, 0);
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-72 bg-slate-900 flex flex-col text-white shadow-2xl relative z-20 overflow-hidden hidden md:flex shrink-0">
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none" />
        
        <div className="p-8 flex items-center gap-3 border-b border-slate-800/50">
          <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center font-bold text-2xl italic shadow-lg shadow-indigo-500/20">M</div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl tracking-tight leading-none uppercase">DGNL Master</span>
            <span className="text-[10px] text-indigo-400 font-bold tracking-[0.2em] mt-1 opacity-80 uppercase">AI Learning Platform</span>
          </div>
        </div>

        <nav className="flex-1 p-6 space-y-3">
          <NavItem to="/dashboard" icon={<div className="w-2.5 h-2.5 rounded-full bg-slate-600" />} label="Tổng quan" />
          <NavItem to="/roadmap" icon={<Target className="w-5 h-5" />} label="Lộ trình học" />
          <NavItem to="/lessons" icon={<BookOpen className="w-5 h-5" />} label="Bài giảng" />
          <NavItem to="/practice" icon={<Trophy className="w-5 h-5" />} label="Luyện đề" active />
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
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none" />

        <header className="h-24 bg-white/70 backdrop-blur-xl border-b border-slate-200/60 px-10 flex items-center justify-between shadow-sm shrink-0 relative z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => selectedTest ? setSelectedTest(null) : undefined}
              className={`p-2.5 rounded-xl transition-all border border-slate-200 hover:bg-slate-100 ${!selectedTest && 'md:hidden'}`}
            >
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </button>
            <div className="flex flex-col">
              <h1 className="text-2xl font-display font-bold text-slate-900 leading-none tracking-tight">
                {selectedTest ? selectedTest.title : 'Trung tâm Luyện đề'}
              </h1>
              {!selectedTest && (
                 <p className="text-[11px] text-slate-500 font-bold uppercase tracking-[0.1em] mt-2">
                   BỘ ĐỀ THI THỬ SÁT CẤU TRÚC ĐHQG 2024
                 </p>
              )}
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100">
             <Trophy className="w-4 h-4 text-indigo-500" />
             <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Mô phỏng thi</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10 relative z-10">
          <AnimatePresence mode="wait">
            {!selectedTest ? (
              <motion.div
                key="list"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-7xl mx-auto space-y-12"
              >
                {/* Hero Stats */}
                <div className="grid md:grid-cols-3 gap-6">
                  <StatCard icon={<Activity className="text-indigo-500" />} label="Tổng lượt luyện" value="24" color="bg-indigo-50" />
                  <StatCard icon={<Trophy className="text-emerald-500" />} label="Điểm cao nhất" value="125/150" color="bg-emerald-50" />
                  <StatCard icon={<History className="text-purple-500" />} label="Thời gian trung bình" value="55:00" color="bg-purple-50" />
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {PRACTICE_TESTS.map((test, idx) => (
                    <React.Fragment key={test.id}>
                      <FeatureGate 
                        requiredPackage={idx < 2 ? 'FREE' : 'PRACTICE_VIP'} 
                        featureName={`Đề thi: ${test.title}`}
                        fallback="lock"
                      >
                        <motion.div 
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          onClick={() => handleSelectTest(test)}
                          className="group bg-white p-8 rounded-[2.5rem] border border-slate-200/80 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col h-full relative"
                        >
                          <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 shadow-lg shadow-indigo-100 group-hover:rotate-6 transition-transform">
                            <FileText className="w-8 h-8" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-display font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{test.title}</h3>
                            <p className="text-slate-500 text-sm leading-relaxed mb-6">{test.description}</p>
                          </div>
                          <div className="flex items-center justify-between pt-6 border-t border-slate-50 font-bold text-[10px] uppercase tracking-widest text-slate-400">
                            <div className="flex items-center gap-2">
                              <Clock className="w-3.5 h-3.5" />
                              60 Phút
                            </div>
                            <div className="flex items-center gap-1 text-indigo-600 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all">
                              Bắt đầu thi <ChevronRight className="w-3.5 h-3.5" />
                            </div>
                          </div>
                          <div className="absolute top-0 left-0 w-2 h-0 group-hover:h-full bg-indigo-600 transition-all duration-500" />
                        </motion.div>
                      </FeatureGate>
                    </React.Fragment>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="exam"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto"
              >
                {showResults && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-slate-900 rounded-[3rem] p-12 text-white mb-12 relative overflow-hidden shadow-2xl"
                  >
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-8">
                      <div>
                        <div className="bg-indigo-500 text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full inline-block mb-4">Kết quả bài thi</div>
                        <h2 className="text-4xl font-display font-bold mb-2">Hoàn thành xuất sắc!</h2>
                        <p className="text-slate-400 font-medium">Bạn đã trả lời đúng {calculateScore()}/{selectedTest.questions.length} câu hỏi.</p>
                      </div>
                      <div className="w-40 h-40 bg-white/10 rounded-[2.5rem] border border-white/20 backdrop-blur-xl flex flex-col items-center justify-center">
                        <div className="text-5xl font-black">{Math.round((calculateScore() / selectedTest.questions.length) * 100)}%</div>
                        <div className="text-[10px] font-black opacity-40 mt-1 uppercase">Chính xác</div>
                      </div>
                    </div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 rounded-full blur-[80px] -mr-32 -mt-32" />
                  </motion.div>
                )}

                <div className="space-y-8">
                  {selectedTest.questions.map((q, qIdx) => (
                    <div key={q.id} className="bg-white p-10 rounded-[2.5rem] border border-slate-200/80 shadow-sm relative overflow-hidden">
                      {showResults && (
                         <div className={`absolute top-0 right-0 w-32 h-32 flex items-center justify-center rotate-12 translate-x-12 -translate-y-12 opacity-10 ${
                            answers[q.id] === q.answer ? 'text-emerald-500' : 'text-red-500'
                         }`}>
                           {answers[q.id] === q.answer ? <CheckCircle2 className="w-40 h-40" /> : <XCircle className="w-40 h-40" />}
                         </div>
                      )}
                      
                      <div className="flex items-start gap-6 relative z-10">
                        <div className="w-10 h-10 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black shrink-0 shadow-xl">
                          {qIdx + 1}
                        </div>
                        <div className="space-y-8 flex-1">
                          <div>
                            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500 mb-2">{q.subject}</div>
                            <h3 className="text-xl font-display font-bold text-slate-800 leading-snug">{q.question}</h3>
                          </div>
                          <div className="grid gap-3">
                            {q.options.map((opt, oIdx) => {
                              const isSelected = answers[q.id] === oIdx;
                              const isCorrect = q.answer === oIdx;
                              
                              let style = "bg-slate-50 border-slate-100 text-slate-600 hover:border-indigo-200 hover:bg-white";
                              if (isSelected) style = "bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-600/20";
                              if (showResults) {
                                if (isCorrect) style = "bg-emerald-50 border-emerald-500 text-emerald-700 font-bold";
                                else if (isSelected) style = "bg-red-50 border-red-500 text-red-700 font-bold";
                                else style = "bg-slate-50 border-slate-100 text-slate-400 opacity-50";
                              }

                              return (
                                <button
                                  key={oIdx}
                                  onClick={() => handleAnswer(q.id, oIdx)}
                                  disabled={showResults}
                                  className={`p-5 rounded-2xl border text-left transition-all flex items-center justify-between group ${style}`}
                                >
                                  <span>{opt}</span>
                                  {isSelected && !showResults && <CheckCircle2 className="w-5 h-5 text-white" />}
                                  {showResults && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                                  {showResults && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-500" />}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {!showResults && (
                  <button 
                    onClick={() => {
                        setShowResults(true);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    disabled={Object.keys(answers).length < selectedTest.questions.length}
                    className="w-full mt-12 mb-20 p-8 bg-indigo-600 text-white rounded-[2.5rem] font-display font-bold text-xl hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-600/30 disabled:opacity-50 flex items-center justify-center gap-4"
                  >
                    Nộp bài và Xem kết quả
                    <Award className="w-6 h-6" />
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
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

function StatCard({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: string, color: string }) {
  return (
    <div className={`p-8 rounded-[2rem] ${color} border border-white/50 shadow-sm flex flex-col gap-4`}>
      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
        {icon}
      </div>
      <div>
        <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">{label}</div>
        <div className="text-2xl font-display font-bold text-slate-800">{value}</div>
      </div>
    </div>
  );
}
