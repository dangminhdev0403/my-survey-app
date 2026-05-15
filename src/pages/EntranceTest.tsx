import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { saveEntranceTestRecord } from '../data/localData';
import { ENTRANCE_TEST_QUESTIONS } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ChevronRight, Loader2, Brain, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenAI, Type } from '@google/genai';

export default function EntranceTest() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isFinishing, setIsFinishing] = useState(false);
  const { user, profile, setProfile } = useAuth();
  const navigate = useNavigate();

  const currentQuestion = ENTRANCE_TEST_QUESTIONS[currentIdx];

  const handleSelect = (optionIdx: number) => {
    const newAnswers = [...answers];
    newAnswers[currentIdx] = optionIdx;
    setAnswers(newAnswers);
  };

  const handleNext = async () => {
    if (currentIdx < ENTRANCE_TEST_QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      await finishTest();
    }
  };

  const finishTest = async () => {
    const answeredCount = answers.filter(a => a !== undefined).length;
    if (answeredCount < ENTRANCE_TEST_QUESTIONS.length) {
      alert(`Vui lòng trả lời đủ ${ENTRANCE_TEST_QUESTIONS.length} câu hỏi. Hiện mới trả lời ${answeredCount} câu.`);
      return;
    }

    setIsFinishing(true);
    try {
      const results = ENTRANCE_TEST_QUESTIONS.map((q, idx) => ({
        id: q.id,
        subject: q.subject,
        isCorrect: answers[idx] === q.answer
      }));

      const userInfo = profile || {
        name: "Học sinh",
        targetUni: "Mục tiêu chung",
        targetScore: "800+"
      };

      let roadmap = {};
      try {
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) throw new Error("API key missing");

        const ai = new GoogleGenAI({ apiKey });
        
        const prompt = `Phân tích kết quả bài kiểm tra đầu vào của học sinh:
        Học sinh: ${userInfo.name}
        Mục tiêu: Trường ${userInfo.targetUni}, Điểm ${userInfo.targetScore}
        Kết quả 10 câu hỏi (trúng/sai): ${JSON.stringify(results)}
        
        Hãy đưa ra:
        1. Nhận xét điểm mạnh, điểm yếu dựa trên môn học.
        2. Lộ trình học tập chi tiết trong 3 tháng tới để đạt mục tiêu.
        3. Các chủ đề cần tập trung ngay lập tức.`;

        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: prompt,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                analysis: { type: Type.STRING },
                strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
                roadmap: { 
                  type: Type.ARRAY, 
                  items: { 
                    type: Type.OBJECT,
                    properties: {
                      month: { type: Type.STRING },
                      focus: { type: Type.STRING },
                      tasks: { type: Type.ARRAY, items: { type: Type.STRING } }
                    }
                  }
                }
              }
            }
          }
        });

        if (response.text) {
          roadmap = JSON.parse(response.text);
        } else {
          throw new Error("No response text");
        }
      } catch (aiErr) {
        console.warn("AI Analysis failed, using fallback:", aiErr);
        // Fallback roadmap
        roadmap = {
          analysis: "Kết quả của bạn cho thấy tiềm năng lớn. Hãy tập trung ôn tập kỹ kiến thức nền tảng.",
          strengths: ["Cần cù", "Ham học hỏi"],
          weaknesses: ["Cần rèn luyện thêm tốc độ"],
          roadmap: [
            { month: "Tháng 1", focus: "Kiến thức cơ bản", tasks: ["Ôn tập SGK", "Làm bài tập nhận biết"] },
            { month: "Tháng 2", focus: "Kỹ năng giải bài", tasks: ["Luyện đề mức độ thông hiểu", "Học mẹo giải nhanh"] },
            { month: "Tháng 3", focus: "Luyện đề tổng hợp", tasks: ["Giải đề thi thử 120 phút", "Kiểm soát áp lực phòng thi"] }
          ]
        };
      }

      if (user) {
        const savedRecord = saveEntranceTestRecord(user.uid, {
          hasCompletedTest: true,
          testResults: results,
          roadmap
        });

        const currentProfile = profile || {
          name: userInfo.name,
          targetUni: userInfo.targetUni,
          targetScore: userInfo.targetScore,
          hasCompletedTest: false,
          email: user.email || '',
          packageType: 'FREE',
          packageStatus: 'PENDING'
        };

        setProfile({
          ...currentProfile,
          hasCompletedTest: true,
          roadmap: savedRecord.roadmap
        });

        setTimeout(() => {
          navigate('/dashboard', { replace: true });
        }, 1000);
      }
    } catch (err: any) {
      console.error("Submission error details:", err);
      alert(`Lỗi: ${err.message}. Vui lòng thử lại.`);
      setIsFinishing(false);
    }
  };

  if (isFinishing) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <div className="relative w-32 h-32 mx-auto mb-10">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
              className="absolute inset-0 rounded-full border-t-4 border-r-4 border-indigo-600 shadow-xl shadow-indigo-100"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Brain className="w-12 h-12 text-indigo-600" />
            </div>
          </div>
          <h2 className="text-3xl font-bold tracking-tight mb-4">Đang phân tích năng lực...</h2>
          <p className="text-slate-500 text-sm mb-8 font-medium leading-relaxed italic">"AI đang xem xét các câu trả lời của bạn để xây dựng lộ trình cá nhân hóa hướng tới mục tiêu {profile?.targetUni}."</p>
          <div className="flex items-center justify-center gap-3 text-indigo-600/30">
            <Sparkles className="w-5 h-5 animate-pulse" />
            <span className="text-[10px] uppercase tracking-widest font-black">DGNL Master AI Core</span>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 overflow-hidden font-sans">
      <nav className="h-20 px-8 flex items-center justify-between border-b border-slate-200 bg-white/50 backdrop-blur-md sticky top-0 z-10 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold italic text-lg shadow-lg shadow-indigo-100">M</div>
          <span className="font-bold text-xl tracking-tight uppercase">DGNL Master</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">Tiến trình</span>
          <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${((currentIdx + 1) / ENTRANCE_TEST_QUESTIONS.length) * 100}%` }}
              className="h-full bg-indigo-600 shadow-sm"
            />
          </div>
          <span className="text-xs font-bold text-indigo-600 ml-2">{currentIdx + 1}/{ENTRANCE_TEST_QUESTIONS.length}</span>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20 lg:py-32">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentIdx}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            className="bg-white p-8 md:p-12 rounded-[48px] shadow-2xl shadow-indigo-900/5 border border-slate-200 relative overflow-hidden"
          >
            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full blur-3xl -mr-16 -mt-16 opacity-50" />
            
            <div className="mb-10 relative">
              <span className="px-4 py-1.5 bg-indigo-50 rounded-full text-[10px] uppercase font-black tracking-widest text-indigo-600 border border-indigo-100">
                {currentQuestion.subject}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 mt-6 leading-tight">
                {currentQuestion.question}
              </h2>
            </div>

            <div className="grid gap-4">
              {currentQuestion.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  className={`group relative flex items-center p-6 rounded-3xl border transition-all text-left ${
                    answers[currentIdx] === idx 
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-xl shadow-indigo-100' 
                      : 'border-slate-100 bg-slate-50/50 hover:border-indigo-200 hover:bg-white text-slate-700'
                  }`}
                >
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black mr-5 transition-colors ${
                    answers[currentIdx] === idx ? 'bg-white/20' : 'bg-white border border-slate-200 shadow-sm'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-lg font-bold">{option}</span>
                  {answers[currentIdx] === idx && (
                    <motion.div 
                      initial={{ scale: 0 }} 
                      animate={{ scale: 1 }}
                      className="absolute right-8"
                    >
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    </motion.div>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-12 flex justify-end">
              <button
                disabled={answers[currentIdx] === undefined}
                onClick={handleNext}
                className="px-12 py-5 bg-indigo-600 text-white rounded-2xl flex items-center gap-2 hover:bg-indigo-700 transition-all font-bold uppercase tracking-widest text-xs disabled:opacity-20 disabled:grayscale shadow-2xl shadow-indigo-200"
              >
                {currentIdx === ENTRANCE_TEST_QUESTIONS.length - 1 ? 'Hoàn thành bài thi' : 'Câu tiếp theo'}
                <ChevronRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
