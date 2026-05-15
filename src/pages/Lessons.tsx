import React, { useState } from 'react';
import { LESSONS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { Play, FileText, CheckCircle, ChevronRight, ArrowLeft, BookOpen, Send, CheckCircle2, XCircle, LogOut, MessageSquare, Users, Sparkles, Clock, Globe, Trophy, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { auth } from '../lib/firebase';

export default function Lessons() {
  const [selectedLesson, setSelectedLesson] = useState<typeof LESSONS[0] | null>(null);
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelectLesson = (lesson: any) => {
    setSelectedLesson(lesson);
    setExerciseAnswers({});
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAnswer = (qIdx: number, oIdx: number) => {
    if (showResults) return;
    setExerciseAnswers({ ...exerciseAnswers, [qIdx]: oIdx });
  };

  const currentLessonData = selectedLesson as any;

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Sidebar - Sleek Interface Style */}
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
          <NavItem to="/lessons" icon={<BookOpen className="w-5 h-5" />} label="Bài giảng" active />
          <NavItem to="/practice" icon={<Trophy className="w-5 h-5" />} label="Luyện đề" />
          <NavItem to="/chat" icon={<MessageSquare className="w-5 h-5" />} label="Gia sư AI" />
          <NavItem to="/tutors" icon={<Users className="w-5 h-5" />} label="Sàn gia sư" />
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
          <div className="flex items-center gap-4">
            <button 
              onClick={() => selectedLesson ? setSelectedLesson(null) : undefined}
              className={`p-2.5 rounded-xl transition-all border border-slate-200 hover:bg-slate-100 ${!selectedLesson && 'md:hidden'}`}
            >
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </button>
            <div className="flex flex-col">
              <h1 className="text-2xl font-display font-bold text-slate-900 leading-none tracking-tight">
                {selectedLesson ? selectedLesson.title : 'Thư viện Tri thức'}
              </h1>
              {!selectedLesson && (
                 <p className="text-[11px] text-slate-500 font-bold uppercase tracking-[0.1em] mt-2">
                   1000+ BÀI GIẢNG VÀ TÀI LIỆU CHUYÊN SÂU
                 </p>
              )}
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-50 rounded-full border border-indigo-100">
             <Sparkles className="w-4 h-4 text-indigo-500" />
             <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Nội dung cao cấp</span>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-10 relative z-10">
          <AnimatePresence mode="wait">
            {!selectedLesson ? (
              <motion.div
                key="list"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="max-w-7xl mx-auto"
              >
                <div className="mb-12">
                  <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl shadow-slate-900/40">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent pointer-events-none" />
                    <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                      <div className="flex-1">
                        <div className="bg-white/10 text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full inline-block mb-6 backdrop-blur-md border border-white/10">
                          THƯ VIỆN HỌC THUẬT • 2024 Cấu trúc mới
                        </div>
                        <h2 className="text-4xl font-display font-bold mb-4 tracking-tight leading-tight">Nâng tầm kiến thức<br />mỗi ngày</h2>
                        <p className="text-slate-400 text-sm max-w-lg leading-relaxed font-medium">
                          Hệ thống bài giảng được tinh gọn, bám sát các nhóm năng lực chính: Logic, Xử lý số liệu, Giải quyết vấn đề và Tư duy ngôn ngữ.
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 shrink-0">
                         <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm text-center">
                            <div className="text-3xl font-display font-bold text-indigo-400">450+</div>
                            <div className="text-[9px] uppercase font-black tracking-widest opacity-40">Videos</div>
                         </div>
                         <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm text-center">
                            <div className="text-3xl font-display font-bold text-emerald-400">320+</div>
                            <div className="text-[9px] uppercase font-black tracking-widest opacity-40">Docs</div>
                         </div>
                      </div>
                    </div>
                    <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/20 rounded-full blur-[100px] -mr-40 -mt-40" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                  {LESSONS.map((lesson, idx) => (
                    <motion.div 
                      key={lesson.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => handleSelectLesson(lesson)}
                      className="group bg-white p-8 rounded-[2.5rem] border border-slate-200/80 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col relative"
                    >
                       <div className="flex items-start justify-between mb-6">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-500 group-hover:rotate-[10deg] shadow-lg ${
                          lesson.type === 'Video' ? 'bg-indigo-50 text-indigo-600 shadow-indigo-100' : 
                          lesson.type === 'Tài liệu' ? 'bg-blue-50 text-blue-600 shadow-blue-100' : 
                          'bg-emerald-50 text-emerald-600 shadow-emerald-100'
                        }`}>
                          {lesson.type === 'Video' ? <Play className="w-8 h-8 fill-current" /> : 
                           lesson.type === 'Tài liệu' ? <FileText className="w-8 h-8" /> : 
                           <CheckCircle className="w-8 h-8" />}
                        </div>
                        <div className="flex flex-col items-end">
                           <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-300 mb-1">Thời lượng</div>
                           <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                             <Clock className="w-3.5 h-3.5" />
                             {lesson.duration}
                           </div>
                        </div>
                      </div>

                      <div className="flex-1 mt-2">
                        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-500 mb-3">{lesson.type}</div>
                        <h3 className="text-xl font-display font-bold tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors leading-snug">
                          {lesson.title}
                        </h3>
                      </div>
                      
                      <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                         <div className="flex -space-x-2">
                            {[1,2,3].map(i => (
                              <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-slate-100 overflow-hidden ring-1 ring-slate-100">
                                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=User${i+idx}`} alt="user" />
                              </div>
                            ))}
                            <div className="w-7 h-7 rounded-full border-2 border-white bg-indigo-50 text-indigo-600 text-[8px] flex items-center justify-center font-bold">+12</div>
                         </div>
                         <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-1">
                           Vào bài học <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                         </div>
                      </div>
                      
                      {/* Accent line */}
                      <div className="absolute top-0 left-0 w-2 h-0 group-hover:h-full bg-indigo-600 transition-all duration-700" />
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="detail"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10"
              >
                <div className="lg:col-span-8 space-y-10">
                  <div className="bg-white p-10 rounded-[3rem] border border-slate-200/80 shadow-sm">
                    <div className="flex items-center justify-between mb-8">
                       <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shadow-sm">
                          <BookOpen className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Học phần chuyên sâu</span>
                          <h3 className="text-xl font-display font-bold text-slate-900 leading-none mt-1">Kiến thức nền tảng</h3>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center border border-slate-100">
                            <Globe className="w-4 h-4 text-slate-400" />
                         </div>
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Cập nhật hôm nay</span>
                      </div>
                    </div>

                    <div className="prose prose-slate max-w-none">
                      <p className="text-slate-600 leading-relaxed whitespace-pre-line text-lg font-medium">
                        {currentLessonData.content}
                      </p>
                    </div>
                    
                    {currentLessonData.type === 'Video' && (
                      <div className="mt-10 overflow-hidden rounded-[2.5rem] border border-slate-200 shadow-2xl relative group">
                        {currentLessonData.youtubeId ? (
                          <>
                            <div className="aspect-video relative z-10">
                              <iframe 
                                width="100%" 
                                height="100%" 
                                src={`https://www.youtube.com/embed/${currentLessonData.youtubeId}?rel=0&modestbranding=1&autoplay=0`} 
                                title="YouTube video player" 
                                frameBorder="0" 
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                                allowFullScreen
                                className="w-full h-full"
                              ></iframe>
                            </div>
                            <div className="p-6 bg-slate-50 border-t border-slate-200 flex justify-between items-center relative z-10">
                              <p className="text-xs text-slate-500 font-bold italic opacity-60">Full HD Stream • Phiên bản Master</p>
                              <a 
                                href={`https://www.youtube.com/watch?v=${currentLessonData.youtubeId}`} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="px-5 py-2 bg-white rounded-xl border border-slate-200 text-[10px] font-black text-slate-700 hover:border-indigo-600 hover:text-indigo-600 transition-all uppercase tracking-widest flex items-center gap-2"
                              >
                                Xem trên YouTube <ChevronRight className="w-3 h-3" />
                              </a>
                            </div>
                          </>
                        ) : (
                          <div className="aspect-video bg-slate-900 flex items-center justify-center group cursor-pointer relative">
                            <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/10 to-transparent" />
                            <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform relative z-10 group-hover:rotate-6">
                              <Play className="w-10 h-10 text-indigo-600 fill-current ml-1" />
                            </div>
                            <span className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 text-[10px] font-black tracking-[0.3em] uppercase">INITIATING LECTURE STREAM</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="bg-white p-10 rounded-[3rem] border border-slate-200/80 shadow-sm relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] -mr-32 -mt-32" />
                    
                    <div className="flex items-center justify-between mb-10 relative z-10">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shadow-sm">
                          <CheckCircle className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Đơn vị Đánh giá</span>
                          <h3 className="text-xl font-display font-bold text-slate-900 leading-none mt-1">Bài tập thực hành</h3>
                        </div>
                      </div>
                      {showResults && (
                        <button 
                          onClick={() => { setShowResults(false); setExerciseAnswers({}); }}
                          className="px-5 py-2 bg-indigo-50 text-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-100 transition-all"
                        >
                          Làm lại bài tập
                        </button>
                      )}
                    </div>

                    <div className="space-y-10 relative z-10">
                      {currentLessonData.exercises.map((ex: any, qIdx: number) => (
                        <div key={qIdx} className="space-y-6">
                          <div className="flex items-start gap-4">
                             <div className="w-8 h-8 shrink-0 bg-slate-900 text-white rounded-xl flex items-center justify-center font-display font-bold text-xs">
                               {qIdx + 1}
                             </div>
                             <p className="font-display font-bold text-slate-800 text-xl leading-tight pt-1">{ex.q}</p>
                          </div>
                          <div className="grid gap-3 pl-12">
                            {ex.options.map((opt: string, oIdx: number) => {
                              const isSelected = exerciseAnswers[qIdx] === oIdx;
                              const isCorrect = ex.a === oIdx;
                              const showCorrect = showResults && isCorrect;
                              const showWrong = showResults && isSelected && !isCorrect;

                              return (
                                <button
                                  key={oIdx}
                                  onClick={() => handleAnswer(qIdx, oIdx)}
                                  disabled={showResults}
                                  className={`group/opt p-5 rounded-2xl border text-left transition-all flex items-center justify-between relative overflow-hidden ${
                                    showCorrect ? 'bg-emerald-50 border-emerald-200 text-emerald-700 shadow-md shadow-emerald-500/10' :
                                    showWrong ? 'bg-red-50 border-red-200 text-red-700 shadow-md shadow-red-500/10' :
                                    isSelected ? 'bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-600/20' :
                                    'bg-white border-slate-100 text-slate-600 hover:border-indigo-100 hover:bg-indigo-50/30'
                                  }`}
                                >
                                  <span className="font-bold relative z-10">{opt}</span>
                                  <div className="relative z-10">
                                    {showCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                                    {showWrong && <XCircle className="w-5 h-5 text-red-500 shadow-lg" />}
                                    {!showResults && !isSelected && (
                                       <div className="w-5 h-5 rounded-full border-2 border-slate-200 group-hover/opt:border-indigo-400 group-hover/opt:scale-110 transition-all" />
                                    )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {!showResults && (
                      <button 
                        onClick={() => setShowResults(true)}
                        disabled={Object.keys(exerciseAnswers).length < currentLessonData.exercises.length}
                        className="w-full mt-12 p-6 bg-slate-900 text-white rounded-[2rem] font-black uppercase tracking-[0.3em] text-[10px] hover:bg-indigo-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-4 shadow-2xl relative group overflow-hidden"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <Send className="w-5 h-5 relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        <span className="relative z-10">Xác thực kết quả</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-4 space-y-8">
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-indigo-600 p-10 rounded-[3rem] shadow-2xl shadow-indigo-600/30 relative group"
                  >
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
                    <div className="relative z-10">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-xl">
                         <Sparkles className="w-6 h-6 text-indigo-600" />
                      </div>
                      <h4 className="font-display font-bold text-white text-xl mb-3">Phân tích chuyên sâu</h4>
                      <div className="bg-white/10 p-5 rounded-2xl border border-white/10 backdrop-blur-md mb-8">
                        <p className="text-indigo-50 text-sm leading-relaxed italic font-medium">
                          "Dựa trên kết quả bài test đầu vào, bài học này giúp bạn khắc phục lỗ hổng về tư duy Logic. Hãy chú ý phần suy luận ngược."
                        </p>
                      </div>
                      <Link 
                        to="/chat" 
                        className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] text-center block hover:bg-indigo-50 transition-all shadow-xl shadow-indigo-900/20 active:scale-95"
                      >
                        Hỏi Trợ lý Gemini
                      </Link>
                    </div>
                  </motion.div>

                  <div className="bg-white border border-slate-200 p-10 rounded-[3rem] shadow-sm">
                    <div className="flex items-center justify-between mb-10">
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Kiến thức liên quan</h4>
                      <Link to="/lessons" className="text-[10px] font-black uppercase text-indigo-600 hover:tracking-widest transition-all">Tất cả</Link>
                    </div>
                    <div className="space-y-4">
                      {LESSONS.filter(l => l.id !== selectedLesson.id).slice(0, 4).map((l, i) => (
                        <button
                          key={l.id}
                          onClick={() => handleSelectLesson(l)}
                          className="w-full text-left bg-slate-50 border border-slate-50 hover:border-indigo-100 hover:bg-white hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300 p-4 rounded-3xl flex items-center gap-4 group"
                        >
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border border-transparent group-hover:border-slate-100 transition-all ${
                            l.type === 'Video' ? 'bg-indigo-50/50 text-indigo-500' : 
                            l.type === 'Tài liệu' ? 'bg-blue-50/50 text-blue-500' : 
                            'bg-emerald-50/50 text-emerald-500'
                          }`}>
                            <span className="text-xs font-black">{l.id}</span>
                          </div>
                          <div>
                            <p className="text-sm font-bold text-slate-800 leading-snug mb-1 group-hover:text-indigo-600 transition-colors">{l.title}</p>
                            <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest">{l.type} • {l.duration}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
          {!selectedLesson && (
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-24 p-16 bg-slate-900 text-white rounded-[4rem] text-center relative overflow-hidden border border-slate-800 shadow-[0_40px_80px_-15px_rgba(15,23,42,0.3)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-emerald-500/10 pointer-events-none" />
              <div className="relative z-10 max-w-2xl mx-auto">
                <div className="inline-block px-6 py-2 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-10 border border-white/10 backdrop-blur-md">
                   Mô phỏng thi • Cấp độ Chuyên nghiệp
                </div>
                <h2 className="text-5xl font-display font-bold mb-6 tracking-tight leading-tight">Chinh phục điểm số<br /><span className="bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">Mơ ước cùng Exam SIM</span></h2>
                <p className="text-slate-400 text-lg mb-12 font-medium leading-relaxed italic opacity-80">
                  "Luyện tập với áp lực thời gian thực tế giúp bạn tự tin hơn 80% khi bước vào phòng thi chính thức."
                </p>
                <button className="px-12 py-6 bg-indigo-600 text-white rounded-[2rem] font-black uppercase tracking-[0.4em] text-[10px] hover:bg-white hover:text-indigo-600 transition-all shadow-2xl shadow-indigo-900/50 group">
                   BẮT ĐẦU LUYỆN THI NGAY
                </button>
              </div>
              <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-500/15 rounded-full blur-[120px] -ml-48 -mt-48" />
              <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-[100px] -mr-40 -mb-40" />
            </motion.div>
          )}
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
