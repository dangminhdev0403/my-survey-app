import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Send, 
  User, 
  Brain, 
  ArrowLeft, 
  ChevronDown, 
  Sparkles, 
  Save, 
  Share2, 
  FileText, 
  Settings, 
  Mic, 
  Image as ImageIcon, 
  Copy, 
  Volume2, 
  RefreshCw, 
  Bookmark, 
  Flame, 
  Zap, 
  Target, 
  Activity,
  LayoutGrid,
  FileCheck,
  Search,
  CheckCircle2,
  X,
  Plus,
  Terminal,
  Clock,
  MoreVertical,
  Trophy,
  ChevronRight,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { SUBJECTS } from '../constants';
import { GoogleGenAI } from '@google/genai';
import FeatureGate from '../components/FeatureGate';

interface Message {
  role: 'user' | 'model';
  content: string;
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [loading, setLoading] = useState(false);
  const [showSubjectMenu, setShowSubjectMenu] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { profile } = useAuth();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (textOverride?: string) => {
    const userMessage = (textOverride || input).trim();
    if (!userMessage || loading) return;

    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      
      if (!apiKey || apiKey === "undefined" || apiKey === "null" || apiKey.length < 10) {
        throw new Error("Thiếu GEMINI_API_KEY. Vui lòng vào 'Settings' > 'Secrets' và thêm GEMINI_API_KEY để sử dụng Gia sư AI.");
      }

      const ai = new GoogleGenAI({ apiKey });
      
      const history = messages.map(m => ({ 
        role: m.role, 
        parts: [{ text: m.content }] 
      }));

      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          ...history,
          { role: 'user', parts: [{ text: userMessage }] }
        ],
        config: {
          systemInstruction: `Bạn là trợ lý học tập cho nền tảng DGNL Master. 
          Lĩnh vực: Luyện thi Đánh giá năng lực (ĐHQG).
          Môn học: ${subject || 'Tổng hợp'}.
          Phong cách: Thân thiện, ngắn gọn, súc tích, chính xác. 
          Giải thích bài tập từng bước nếu được yêu cầu.`,
        }
      });

      const text = result.text;
      if (!text) throw new Error("Không nhận được phản hồi từ hệ thống.");

      setMessages(prev => [...prev, { role: 'model', content: text }]);
    } catch (err: any) {
      console.error("AI Error:", err);
      const msg = err.message.includes("API Key") 
        ? err.message 
        : `Lỗi kết nối: ${err.message}. Thử lại sau nhé!`;
      setMessages(prev => [...prev, { role: 'model', content: msg }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-[#0A0F1E] flex flex-col font-sans overflow-hidden relative">
      {/* Background Effects */}
      <FloatingBackgroundEffects />

      {/* Top Navigation */}
      <header className="h-20 bg-white/5 backdrop-blur-2xl border-b border-white/10 flex items-center justify-between px-6 lg:px-10 shrink-0 relative z-50">
        <div className="flex items-center gap-6">
          <Link to="/dashboard" className="p-2 hover:bg-white/10 rounded-2xl transition-all text-slate-400 hover:text-white group">
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </Link>
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                <Sparkles className="w-6 h-6 text-white" />
             </div>
             <div className="flex flex-col">
                <div className="flex items-center gap-2">
                   <h1 className="text-sm font-black text-white uppercase tracking-wider">DGNL AI</h1>
                   <div className="px-2 py-0.5 bg-blue-500/10 border border-blue-500/20 rounded-full">
                      <span className="text-[8px] font-black text-blue-400 uppercase tracking-widest leading-none">TRỢ LÝ HỌC TẬP AI</span>
                   </div>
                </div>
                <div className="relative">
                   <button 
                     onClick={() => setShowSubjectMenu(!showSubjectMenu)}
                     className="flex items-center gap-1.5 text-[9px] uppercase font-black text-indigo-400 hover:text-white transition-colors tracking-widest mt-0.5"
                   >
                     Môn: {subject} <ChevronDown className="w-3 h-3" />
                   </button>
                   
                   <AnimatePresence>
                     {showSubjectMenu && (
                       <motion.div 
                         initial={{ opacity: 0, y: 10 }}
                         animate={{ opacity: 1, y: 0 }}
                         exit={{ opacity: 0, y: 10 }}
                         className="absolute top-full left-0 mt-3 w-56 bg-[#161B22] border border-white/10 rounded-2xl shadow-2xl p-1.5 z-50 backdrop-blur-3xl"
                       >
                         {SUBJECTS.map(s => (
                           <button 
                             key={s}
                             onClick={() => { setSubject(s); setShowSubjectMenu(false); }}
                             className={`w-full text-left px-4 py-2.5 text-[10px] uppercase font-black tracking-widest rounded-xl transition-all ${
                               subject === s ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                             }`}
                           >
                             {s}
                           </button>
                         ))}
                       </motion.div>
                     )}
                   </AnimatePresence>
                </div>
             </div>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
           <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">AI Đang trực tuyến</span>
           </div>
           <div className="flex items-center border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              <HeaderBtn icon={<Save className="w-4 h-4" />} />
              <HeaderBtn icon={<Share2 className="w-4 h-4" />} />
              <HeaderBtn icon={<FileText className="w-4 h-4" />} />
              <HeaderBtn icon={<Settings className="w-4 h-4" />} />
           </div>
        </div>
      </header>

      {/* Main Chat Content */}
      <FeatureGate requiredPackage="ADVANCED_VIP" featureName="Gia sư AI Mentor" fallback="lock" className="flex-1 overflow-hidden flex flex-col">
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-6 md:px-10 lg:px-20 py-10 space-y-10 scroll-smooth relative z-20"
        >
        {messages.length === 0 ? (
          <div className="max-w-5xl mx-auto space-y-20">
            <AIHeroSection name={profile?.name || 'bạn'} />
            <div className="space-y-4">
               <div className="flex items-center gap-3 ml-2">
                  <div className="w-8 h-[1px] bg-indigo-500/30" />
                  <span className="text-[10px] font-black uppercase text-indigo-400 tracking-[0.3em]">Hành động nhanh</span>
               </div>
               <SuggestedActionGrid onAction={handleSend} />
            </div>
            <div className="space-y-4">
               <div className="flex items-center gap-3 ml-2">
                  <div className="w-8 h-[1px] bg-indigo-500/30" />
                  <span className="text-[10px] font-black uppercase text-indigo-400 tracking-[0.3em]">Khả năng của AI</span>
               </div>
               <CapabilityBentoGrid />
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto space-y-8 pb-32">
            <AnimatePresence initial={false}>
              {messages.map((msg, i) => (
                msg.role === 'user' 
                  ? <UserMessageBubble key={i} content={msg.content} /> 
                  : <AIMessageBubble key={i} content={msg.content} />
              ))}
            </AnimatePresence>
            {loading && <AIThinkingLoader />}
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-6 lg:p-10 relative z-50 bg-gradient-to-t from-[#0A0F1E] via-[#0A0F1E]/90 to-transparent">
        <div className="max-w-5xl mx-auto">
          <SmartChatInput 
            value={input} 
            onChange={setInput} 
            onSend={() => handleSend()} 
            loading={loading} 
            placeholder={`Hỏi AI cách giải bài ${subject}...`}
          />
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-6">
             <FloatingStat icon={<Flame className="w-3 h-3 text-orange-500" />} label="Chuỗi ngày" value="12 Ngày" />
             <FloatingStat icon={<Zap className="w-3 h-3 text-blue-400" />} label="Điểm XP" value="1,240" />
             <FloatingStat icon={<Target className="w-3 h-3 text-emerald-400" />} label="Độ tin cậy AI" value="98%" />
             <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest opacity-40 ml-auto hidden sm:block">
               Gemini 1.5 Pro • Learning Engine v2.4
             </p>
          </div>
        </div>
      </div>
    </FeatureGate>
    </div>
  );
}

// Sub-components
function HeaderBtn({ icon }: { icon: React.ReactNode }) {
  return (
    <button className="p-3 bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all border-r border-white/5 last:border-r-0">
      {icon}
    </button>
  );
}

function AIHeroSection({ name }: { name: string }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center space-y-8 py-10"
    >
      <div className="relative inline-block">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-40 h-40 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-600 rounded-[3.5rem] flex items-center justify-center shadow-[0_0_80px_rgba(59,130,246,0.3)] relative z-10 border border-white/20"
        >
          <Sparkles className="w-20 h-20 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
        </motion.div>
        {/* Animated Rings */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent blur-md -z-10" />
        <motion.div 
           animate={{ rotate: -360 }}
           transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
           className="absolute -inset-8 border border-dashed border-indigo-500/20 rounded-full -z-10"
        />
        <motion.div 
           animate={{ rotate: 360 }}
           transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
           className="absolute -inset-16 border border-dashed border-blue-500/10 rounded-full -z-10"
        />
      </div>

      <div className="space-y-4">
        <h2 className="text-5xl lg:text-6xl font-display font-black text-white tracking-tighter leading-tight">
          Xin chào, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">{name}</span> 👋
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed font-medium">
          Mình là <span className="text-white font-bold">Gia sư AI DGNL</span> — trợ lý học tập thông minh giúp bạn giải bài, phân tích điểm yếu và xây dựng lộ trình tăng điểm cá nhân hóa.
        </p>
      </div>
    </motion.div>
  );
}

function SuggestedActionGrid({ onAction }: { onAction: (text: string) => void }) {
  const actions = [
    { title: 'Giải bài tập AI', desc: 'Chụp ảnh hoặc nhập đề bài để nhận giải chi tiết.', icon: <Terminal className="w-6 h-6" />, color: 'from-blue-500 to-cyan-500' },
    { title: 'Tạo lộ trình học', desc: 'AI thiết kế lộ trình 1:1 dựa trên mục tiêu điểm.', icon: <Target className="w-6 h-6" />, color: 'from-indigo-600 to-blue-500' },
    { title: 'Phân tích đề thi', desc: 'Phân tích xu hướng và mẹo giải đề HSA 2024.', icon: <Search className="w-6 h-6" />, color: 'from-purple-600 to-indigo-500' },
    { title: 'Tóm tắt kiến thức', desc: 'Cô đọng bài học thành mindmap & ghi chú.', icon: <FileText className="w-6 h-6" />, color: 'from-pink-600 to-purple-500' },
    { title: 'Ôn tập điểm yếu', desc: 'Luyện tập tập trung vào các kỹ năng đang hổng.', icon: <Activity className="w-6 h-6" />, color: 'from-orange-500 to-pink-500' },
    { title: 'Mock Test thông minh', desc: 'Đề thi thử cá nhân hóa độ khó thời gian thực.', icon: <Trophy className="w-6 h-6" />, color: 'from-emerald-500 to-teal-500' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {actions.map((action, i) => (
        <motion.button
          key={i}
          whileHover={{ y: -8, scale: 1.02 }}
          onClick={() => onAction(action.title)}
          className="group relative bg-white/5 border border-white/10 p-8 rounded-[2.5rem] text-left transition-all hover:bg-white/[0.08] hover:border-white/20 hover:shadow-2xl hover:shadow-blue-500/10"
        >
          <div className={`w-14 h-14 bg-gradient-to-br ${action.color} rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl group-hover:rotate-6 transition-transform`}>
            {action.icon}
          </div>
          <h4 className="text-white font-display font-black text-lg mb-2 tracking-tight">{action.title}</h4>
          <p className="text-slate-500 text-sm font-medium leading-relaxed">{action.desc}</p>
          <div className="absolute top-6 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
             <ChevronRight className="w-5 h-5 text-blue-400" />
          </div>
        </motion.button>
      ))}
    </div>
  );
}

function CapabilityBentoGrid() {
  const caps = [
    { label: 'Giải bài từng bước', icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" /> },
    { label: 'Phân tích lỗi sai', icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" /> },
    { label: 'Cá nhân hóa lộ trình', icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" /> },
    { label: 'Dự đoán điểm số', icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" /> },
    { label: 'Tạo đề luyện riêng', icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" /> },
    { label: 'Theo dõi tiến độ', icon: <CheckCircle2 className="w-4 h-4 text-emerald-400" /> },
  ];

  return (
    <div className="bg-[#111827] rounded-[3rem] p-10 border border-white/5 shadow-2xl relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent pointer-events-none" />
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
         <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-display font-black text-white">AI có thể giúp gì cho bạn?</h3>
            <p className="text-slate-500 text-sm">Khám phá sức mạnh của mô hình Gemini 1.5 Pro tối ưu cho HSA.</p>
         </div>
         <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 w-full lg:w-auto">
            {caps.map((cap, i) => (
              <div key={i} className="flex items-center gap-3 px-5 py-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-colors">
                 {cap.icon}
                 <span className="text-[10px] font-black text-white uppercase tracking-widest">{cap.label}</span>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}

function SmartChatInput({ value, onChange, onSend, loading, placeholder }: { value: string, onChange: (v: string) => void, onSend: () => void, loading: boolean, placeholder: string }) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <div className={`relative bg-white/5 backdrop-blur-3xl border transition-all duration-500 p-2 rounded-[2.5rem] shadow-2xl ${
      isFocused ? 'border-blue-500/40 ring-4 ring-blue-500/10' : 'border-white/10'
    }`}>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 ml-3">
          <InputTool icon={<Plus className="w-5 h-5" />} />
          <InputTool icon={<ImageIcon className="w-5 h-5" />} />
          <InputTool icon={<FileText className="w-5 h-5" />} />
        </div>
        <input 
          type="text" 
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSend()}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="flex-1 bg-transparent py-6 px-4 text-white text-base focus:outline-none placeholder:text-slate-600 font-medium"
        />
        <div className="flex items-center gap-3 pr-2">
           <InputTool icon={<Mic className="w-5 h-5" />} />
           <motion.button 
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
             onClick={onSend}
             disabled={!value.trim() || loading}
             className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-[1.5rem] flex items-center justify-center shadow-xl shadow-blue-500/20 disabled:opacity-20 disabled:grayscale transition-all"
           >
             <Send className="w-6 h-6 ml-0.5" />
           </motion.button>
        </div>
      </div>
    </div>
  );
}

function InputTool({ icon }: { icon: React.ReactNode }) {
  return (
    <button className="w-11 h-11 bg-white/5 hover:bg-white/10 rounded-2xl flex items-center justify-center text-slate-500 hover:text-white transition-all">
      {icon}
    </button>
  );
}

function UserMessageBubble({ content }: { content: string, key?: any }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex justify-end"
    >
      <div className="max-w-[85%] lg:max-w-[70%] bg-gradient-to-br from-indigo-600 to-blue-700 py-5 px-7 rounded-[2.5rem] rounded-tr-none text-white shadow-2xl relative group">
         <p className="text-sm font-medium leading-relaxed whitespace-pre-wrap">{content}</p>
         <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-60 transition-opacity">
            <User className="w-3 h-3" />
         </div>
      </div>
    </motion.div>
  );
}

function AIMessageBubble({ content }: { content: string, key?: any }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex justify-start gap-4"
    >
      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-xl border border-white/10 relative">
         <Sparkles className="w-7 h-7" />
         <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0A0F1E]" />
      </div>
      <div className="max-w-[90%] lg:max-w-[80%] space-y-3">
         <div className="bg-white/5 backdrop-blur-3xl border border-white/10 py-6 px-8 rounded-[2.5rem] rounded-tl-none text-slate-200 shadow-2xl group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-16 -mt-16" />
            <p className="relative z-10 text-[15px] font-medium leading-[1.7] whitespace-pre-wrap">{content}</p>
            
            {/* AI Utilities */}
            <div className="mt-8 pt-6 border-t border-white/5 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
               <MsgUtilBtn icon={<Copy className="w-4 h-4" />} />
               <MsgUtilBtn icon={<Volume2 className="w-4 h-4" />} />
               <MsgUtilBtn icon={<RefreshCw className="w-4 h-4" />} />
               <MsgUtilBtn icon={<Bookmark className="w-4 h-4" />} />
               <MsgUtilBtn icon={<MoreVertical className="w-4 h-4" />} />
            </div>
         </div>
      </div>
    </motion.div>
  );
}

function MsgUtilBtn({ icon }: { icon: React.ReactNode }) {
  return (
    <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl text-slate-500 hover:text-white transition-all">
      {icon}
    </button>
  );
}

function AIThinkingLoader() {
  return (
    <div className="flex justify-start gap-4">
      <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-slate-500 shrink-0 border border-white/5 animate-pulse">
         <Brain className="w-7 h-7" />
      </div>
      <div className="bg-white/5 border border-white/5 py-4 px-6 rounded-3xl flex items-center gap-4">
         <div className="flex gap-1.5">
           <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, times: [0, 0.5, 1] }} className="w-2 h-2 bg-blue-500 rounded-full" />
           <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, times: [0, 0.5, 1], delay: 0.2 }} className="w-2 h-2 bg-blue-500 rounded-full" />
           <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, times: [0, 0.5, 1], delay: 0.4 }} className="w-2 h-2 bg-blue-500 rounded-full" />
         </div>
         <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] animate-pulse">AI đang suy nghĩ...</span>
      </div>
    </div>
  );
}

function FloatingBackgroundEffects() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
       <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[150px] -mr-[400px] -mt-[400px]" />
       <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] -ml-[300px] -mb-[300px]" />
       <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-[100px] -mt-48" />
       
       {/* Animated Particles */}
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
    </div>
  );
}

function FloatingStat({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
   return (
      <div className="flex items-center gap-2 group cursor-default">
         <div className="w-7 h-7 bg-white/5 rounded-lg flex items-center justify-center border border-white/5 transition-transform group-hover:scale-110">
            {icon}
         </div>
         <div className="flex flex-col">
            <span className="text-[8px] font-black uppercase text-slate-600 tracking-widest">{label}</span>
            <span className="text-[11px] font-black text-white group-hover:text-blue-400 transition-colors">{value}</span>
         </div>
      </div>
   );
}
