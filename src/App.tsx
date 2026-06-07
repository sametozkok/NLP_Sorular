import * as React from "react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  BookOpen, 
  Award, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  ArrowRight, 
  ArrowLeft, 
  RotateCcw, 
  Clock, 
  History, 
  ChevronRight, 
  GraduationCap, 
  TrendingUp, 
  Sparkles,
  BookOpenCheck,
  Check,
  X,
  Play,
  Flame,
  Compass,
  FileSpreadsheet,
  CheckCircle,
  HelpCircle
} from "lucide-react";
import { Question, QuestionType, Chapter, QuizSession, ExamHistory } from "./types";

// Import question datasets
import { chapter1Questions } from "./data/chapters/chapter1";
import { chapter2Questions } from "./data/chapters/chapter2";
import { chapter3Questions } from "./data/chapters/chapter3";
import { chapter4Questions } from "./data/chapters/chapter4";
import { chapter5Questions } from "./data/chapters/chapter5";
import { chapter6Questions } from "./data/chapters/chapter6";
import { chapter7Questions } from "./data/chapters/chapter7";
import { chapter8Questions } from "./data/chapters/chapter8";
import { chapter9Questions } from "./data/chapters/chapter9";
import { chapter10Questions } from "./data/chapters/chapter10";

// Map chapter questions
const allQuestionsMap: { [key: number]: Question[] } = {
  1: chapter1Questions.map(q => ({ ...q, chapterId: 1 })),
  2: chapter2Questions.map(q => ({ ...q, chapterId: 2 })),
  3: chapter3Questions.map(q => ({ ...q, chapterId: 3 })),
  4: chapter4Questions.map(q => ({ ...q, chapterId: 4 })),
  5: chapter5Questions.map(q => ({ ...q, chapterId: 5 })),
  6: chapter6Questions.map(q => ({ ...q, chapterId: 6 })),
  7: chapter7Questions.map(q => ({ ...q, chapterId: 7 })),
  8: chapter8Questions.map(q => ({ ...q, chapterId: 8 })),
  9: chapter9Questions.map(q => ({ ...q, chapterId: 9 })),
  10: chapter10Questions.map(q => ({ ...q, chapterId: 10 })),
};

// Chapters list with titles & metadata matching user documents
const chaptersList: Chapter[] = [
  { id: 1, title: "Bölüm 1 Çalışma Soruları", description: "Doğal Dil İşlemeye Giriş: NLP katmanları, disiplinler arası yapısı, belirsizlik türleri ve tarihsel gelişim sistemleri.", questionsCount: allQuestionsMap[1].length },
  { id: 2, title: "Bölüm 2 Çalışma Soruları", description: "N-Gram Dil Modelleri: Önceki kelimelere göre olasılıksal sonraki kelime tahminleri, perplexity ve düzleştirme teknikleri.", questionsCount: allQuestionsMap[2].length },
  { id: 3, title: "Bölüm 3 Çalışma Soruları", description: "Sözcük Türü Etiketleme (PoS Tagging): Kelimelerin dilbilgisel sınıflara ayrılması, HMM ve Viterbi algoritmik çözümleri.", questionsCount: allQuestionsMap[3].length },
  { id: 4, title: "Bölüm 4 Çalışma Soruları", description: "Sözdizim ve Ayrıştırma (Syntax & Parsing): CFG, PCFG kuralları ve sınırlılıkları, yukarıdan aşağıya ve aşağıdan yukarıya ayrıştırma ağaçları.", questionsCount: allQuestionsMap[4].length },
  { id: 5, title: "Bölüm 5 Çalışma Soruları", description: "Anlam Temsilleri (Meaning Representation): Durum rolleri, durum çerçeveleri, seçimsel kısıtlamalar ve FOPC mantıksal gösterimi.", questionsCount: allQuestionsMap[5].length },
  { id: 6, title: "Bölüm 6 Çalışma Soruları", description: "Anlamsal Analiz (Semantic Analysis): WordNet hiyerarşisi, Resnik, Lin, Lesk algoritmaları ve kelime anlamsal benzerlik yolları.", questionsCount: allQuestionsMap[6].length },
  { id: 7, title: "Bölüm 7 Çalışma Soruları", description: "Edimbilimsel Analiz ve Söylem (Pragmatics & Discourse): Metin tutarlılığı, eşgönderim çözümlemesi, Hobbs ve Merkezleme algoritmaları.", questionsCount: allQuestionsMap[7].length },
  { id: 8, title: "Bölüm 8 Çalışma Soruları", description: "Aktarım Öğrenmesi ve Transformer Teknolojisi: RNN sınırlılıkları, LSTM ve GRU kapıları, Öz-Dikkat ve çok başlı Transformer yapısı.", questionsCount: allQuestionsMap[8].length },
  { id: 9, title: "Bölüm 9 Çalışma Soruları", description: "Başlıca Doğal Dil İşleme Uygulamaları: Bilgi erişimi, TF-IDF ve BM25 sıralama modelleri, çıkarıcı ve soyutlayıcı metin özetleme.", questionsCount: allQuestionsMap[9].length },
  { id: 10, title: "Bölüm 10 Çalışma Soruları", description: "Büyük Dil Modelleri ve Üretken Yapay Zeka: BERT ve GPT aileleri, ölçekleme yasaları, sohbet robotları, halüsinasyon riskleri.", questionsCount: allQuestionsMap[10].length }
];

// NLP-inspired text normalization for Fill-in-the-blank tolerant checking
function normalizeText(text: string): string {
  if (!text) return "";
  return text
    .toLowerCase()
    .trim()
    .replace(/ç/g, "c")
    .replace(/ğ/g, "g")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ş/g, "s")
    .replace(/ü/g, "u")
    .replace(/[^a-z0-9]/g, ""); // Strip punctuation and spaces to avoid rigid matching failures
}

export default function App() {
  // Navigation states
  const [activeTab, setActiveTab] = useState<"chapters" | "history">("chapters");
  const [selectedChapter, setSelectedChapter] = useState<Chapter | null>(null);
  
  // Custom quiz configuration
  const [isQuizConfigOpen, setIsQuizConfigOpen] = useState(false);
  const [quizMode, setQuizMode] = useState<"practice" | "exam">("practice");
  const [questionCountLimit, setQuestionCountLimit] = useState<number>(0); // 0 means all questions
  const [selectedTypes, setSelectedTypes] = useState<QuestionType[]>([
    QuestionType.TRUE_FALSE,
    QuestionType.FILL_BLANK,
    QuestionType.MULTIPLE_CHOICE,
    QuestionType.SHORT_ANSWER
  ]);
  
  // Active quiz session representation
  const [quizSession, setQuizSession] = useState<QuizSession | null>(null);
  const [currentFillAnswer, setCurrentFillAnswer] = useState("");
  const [currentShortAnswerText, setCurrentShortAnswerText] = useState("");
  const [isShortAnswerRevealed, setIsShortAnswerRevealed] = useState(false);
  const [hasSubmittedCurrent, setHasSubmittedCurrent] = useState(false);
  
  // Storage backed states
  const [examHistory, setExamHistory] = useState<ExamHistory[]>([]);
  const [streak, setStreak] = useState(0);
  const [lastPracticeDate, setLastPracticeDate] = useState<string>("");

  // Performance timer
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Load persistence details on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem("nlp_exam_history");
    if (savedHistory) {
      try {
        setExamHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error(e);
      }
    }

    const savedStreak = localStorage.getItem("nlp_study_streak");
    if (savedStreak) setStreak(Number(savedStreak));

    const savedLastDate = localStorage.getItem("nlp_last_practice_date");
    if (savedLastDate) setLastPracticeDate(savedLastDate);
    
    // Check and update streak
    const today = new Date().toDateString();
    if (savedLastDate && savedLastDate !== today) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (savedLastDate === yesterday.toDateString()) {
        // Continuous, keep streak
      } else {
        // Streak broken, reset if longer than 1 day idle
        const diffTime = Math.abs(new Date(today).getTime() - new Date(savedLastDate).getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        if (diffDays > 1) {
          setStreak(0);
          localStorage.setItem("nlp_study_streak", "0");
        }
      }
    }
  }, []);

  // Update streak when finishing any quiz
  const registerPracticeCompletion = () => {
    const today = new Date().toDateString();
    if (lastPracticeDate !== today) {
      const newStreak = streak + 1;
      setStreak(newStreak);
      setLastPracticeDate(today);
      localStorage.setItem("nlp_study_streak", String(newStreak));
      localStorage.setItem("nlp_last_practice_date", today);
    }
  };

  // Timer side-effect
  useEffect(() => {
    if (quizSession && !quizSession.isCompleted) {
      timerRef.current = setInterval(() => {
        setSecondsElapsed((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [quizSession]);

  // Launch a new session
  const handleInitiateQuiz = (chapter: Chapter) => {
    const rawQuestions = allQuestionsMap[chapter.id] || [];
    if (rawQuestions.length === 0) return;

    // Filter by selected types
    let filtered = rawQuestions.filter(q => selectedTypes.includes(q.type));
    if (filtered.length === 0) return;

    // Shuffle questions
    let shuffled = [...filtered].sort(() => Math.random() - 0.5);
    if (questionCountLimit > 0) {
      shuffled = shuffled.slice(0, questionCountLimit);
    }

    setQuizSession({
      chapterId: chapter.id,
      questions: shuffled,
      currentQuestionIndex: 0,
      userAnswers: {},
      startTime: Date.now(),
      isCompleted: false
    });
    setSecondsElapsed(0);
    setCurrentFillAnswer("");
    setCurrentShortAnswerText("");
    setIsShortAnswerRevealed(false);
    setHasSubmittedCurrent(false);
    setIsQuizConfigOpen(false);
  };

  // Reset or Back to Main Menu
  const handleTerminateSession = () => {
    setQuizSession(null);
    setSelectedChapter(null);
  };

  const handleNextQuestion = () => {
    if (!quizSession) return;
    
    // Clear answer buffers for next question
    setCurrentFillAnswer("");
    setCurrentShortAnswerText("");
    setIsShortAnswerRevealed(false);
    setHasSubmittedCurrent(false);

    if (quizSession.currentQuestionIndex < quizSession.questions.length - 1) {
      setQuizSession({
        ...quizSession,
        currentQuestionIndex: quizSession.currentQuestionIndex + 1
      });
    } else {
      // Completed, trigger scoring immediately
      handleCompileResults();
    }
  };

  const handlePrevQuestion = () => {
    if (!quizSession || quizSession.currentQuestionIndex === 0) return;
    
    const prevIndex = quizSession.currentQuestionIndex - 1;
    const prevQuestion = quizSession.questions[prevIndex];
    
    // Restore previous inputs if they exist
    const savedAns = quizSession.userAnswers[prevQuestion.id] || "";
    if (prevQuestion.type === QuestionType.FILL_BLANK) {
      setCurrentFillAnswer(savedAns);
    } else if (prevQuestion.type === QuestionType.SHORT_ANSWER) {
      setCurrentShortAnswerText(savedAns);
    }

    setHasSubmittedCurrent(true); // Since it was already answered
    setQuizSession({
      ...quizSession,
      currentQuestionIndex: prevIndex
    });
  };

  // Log user answer
  const handleAnswerSelected = (answerStr: string, autoAdvance = false) => {
    if (!quizSession) return;
    const currentQuestion = quizSession.questions[quizSession.currentQuestionIndex];
    
    const updatedAnswers = {
      ...quizSession.userAnswers,
      [currentQuestion.id]: answerStr
    };

    setQuizSession({
      ...quizSession,
      userAnswers: updatedAnswers
    });

    if (quizMode === "exam") {
      // In exam mode, we do NOT show immediate feedback.
      // Auto-advance is enabled for convenience in multiple choice / true-false
      if (autoAdvance) {
        setTimeout(() => {
          if (quizSession.currentQuestionIndex < quizSession.questions.length - 1) {
            setQuizSession((prev) => {
              if (!prev) return null;
              return {
                ...prev,
                userAnswers: updatedAnswers,
                currentQuestionIndex: prev.currentQuestionIndex + 1
              };
            });
            setCurrentFillAnswer("");
            setCurrentShortAnswerText("");
            setIsShortAnswerRevealed(false);
            setHasSubmittedCurrent(false);
          } else {
            // End of exam
            handleCompileResults(updatedAnswers);
          }
        }, 300);
      }
    } else {
      // Practice mode keeps immediate confirmation page
      setHasSubmittedCurrent(true);
    }
  };

  // Compile final grade score
  const handleCompileResults = (overrideAnswers?: { [questionId: string]: string }) => {
    if (!quizSession) return;
    const answers = overrideAnswers || quizSession.userAnswers;
    const questions = quizSession.questions;

    let correct = 0;
    let incorrect = 0;

    questions.forEach((q) => {
      const userAns = answers[q.id];
      if (!userAns) {
        incorrect++;
        return;
      }

      if (q.type === QuestionType.TRUE_FALSE || q.type === QuestionType.MULTIPLE_CHOICE) {
        if (userAns.trim().toUpperCase() === q.correctAnswer.trim().toUpperCase()) {
          correct++;
        } else {
          incorrect++;
        }
      } else if (q.type === QuestionType.FILL_BLANK) {
        if (normalizeText(userAns) === normalizeText(q.correctAnswer)) {
          correct++;
        } else {
          incorrect++;
        }
      } else if (q.type === QuestionType.SHORT_ANSWER) {
        // Self graded short responses: we expect "CORRECT_SELF" or similar flag
        if (userAns === "CORRECT_SELF") {
          correct++;
        } else {
          incorrect++;
        }
      }
    });

    const total = questions.length;
    const percentage = Math.round((correct / total) * 100);

    const updatedSession = {
      ...quizSession,
      isCompleted: true,
      score: {
        correct,
        incorrect,
        total,
        percentage
      }
    };

    setQuizSession(updatedSession);

    // Save metadata to persistent state
    const currentChapterObj = chaptersList.find(c => c.id === quizSession.chapterId);
    const newHistoryRecord: ExamHistory = {
      id: `hist_${Date.now()}`,
      chapterId: quizSession.chapterId,
      chapterTitle: currentChapterObj ? currentChapterObj.title : "Genel Sınav",
      date: new Date().toLocaleDateString("tr-TR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }),
      score: correct,
      totalQuestions: total,
      percentage: percentage,
      timeSpentSeconds: secondsElapsed
    };

    const newHistoryList = [newHistoryRecord, ...examHistory];
    setExamHistory(newHistoryList);
    localStorage.setItem("nlp_exam_history", JSON.stringify(newHistoryList));

    registerPracticeCompletion();
  };

  // Delete individual history record
  const handleDeleteHistoryItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const filtered = examHistory.filter(item => item.id !== id);
    setExamHistory(filtered);
    localStorage.setItem("nlp_exam_history", JSON.stringify(filtered));
  };

  // Clear entire history
  const handleClearAllHistory = () => {
    if (window.confirm("Bütün sınav geçmişini sıfırlamak istediğinize emin misiniz?")) {
      setExamHistory([]);
      localStorage.removeItem("nlp_exam_history");
    }
  };

  // Stats summaries
  const totalTestsTaken = examHistory.length;
  const averageAccuracy = examHistory.length > 0 
    ? Math.round(examHistory.reduce((acc, curr) => acc + curr.percentage, 0) / examHistory.length) 
    : 0;

  // Dynamic question counts for the currently selected chapter config
  const selectedChapterQuestions = selectedChapter ? (allQuestionsMap[selectedChapter.id] || []) : [];
  const mcCount = selectedChapterQuestions.filter(q => q.type === QuestionType.MULTIPLE_CHOICE).length;
  const tfCount = selectedChapterQuestions.filter(q => q.type === QuestionType.TRUE_FALSE).length;
  const fillCount = selectedChapterQuestions.filter(q => q.type === QuestionType.FILL_BLANK).length;
  const saCount = selectedChapterQuestions.filter(q => q.type === QuestionType.SHORT_ANSWER).length;
  const activeQuestionsCount = selectedChapterQuestions.filter(q => selectedTypes.includes(q.type)).length;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans flex flex-col antialiased selection:bg-slate-200">
      
      {/* Dynamic Header */}
      <header className="sticky top-0 bg-white border-b border-slate-200 z-40 backdrop-blur-md bg-opacity-95">
        <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={handleTerminateSession}>
            <div className="p-2.5 bg-slate-900 text-white rounded-lg transition-transform hover:scale-105">
              <GraduationCap id="header_icon" className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-semibold text-lg tracking-tight text-slate-900 flex items-center gap-1.5">
                NLP Sınav Çalışma Portalı
              </h1>
              <p className="text-xs text-slate-500 font-medium font-mono">Dönem Sonu Hazırlık v1.2</p>
            </div>
          </div>

          {/* Navigation Controls */}
          {!quizSession && (
            <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
              <button
                id="btn_nav_chapters"
                onClick={() => setActiveTab("chapters")}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
                  activeTab === "chapters"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Bölümler
              </button>
              <button
                id="btn_nav_history"
                onClick={() => setActiveTab("history")}
                className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all flex items-center gap-1.5 ${
                  activeTab === "history"
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Gelişim Geçmişi
                {examHistory.length > 0 && (
                  <span className="bg-slate-900 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full font-mono">
                    {examHistory.length}
                  </span>
                )}
              </button>
            </div>
          )}

          {/* Practice streak status indicator */}
          <div className="flex items-center gap-1.5 bg-orange-50 border border-orange-200 px-3 py-1.5 rounded-lg text-orange-700">
            <Flame className="w-4 h-4 fill-orange-500 text-orange-500 animate-pulse" />
            <span className="text-xs font-bold font-mono">{streak} Günlük Rekor</span>
          </div>

        </div>
      </header>

      {/* Main Body Grid */}
      <main className="flex-grow max-w-5xl w-full mx-auto p-4 flex flex-col justify-start">
        
        {/* QUIZ SESSION INTERFACE (FullScreen focus state) */}
        {quizSession ? (
          <div className="w-full max-w-4xl mx-auto py-4 flex flex-col flex-grow">
            
            {/* IN-QUIZ UPPER CONTROLS */}
            <div className="flex items-center justify-between mb-4">
              <button
                id="btn_quiz_leave"
                onClick={handleTerminateSession}
                className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 font-medium transition-colors"
                type="button"
              >
                <ArrowLeft className="w-4 h-4" />
                Sınavdan Ayrıl
              </button>
              
              <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-xs">
                {/* Active Mode */}
                <div className="flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${quizMode === "exam" ? "bg-red-500" : "bg-emerald-500 animate-pulse"}`}></span>
                  <span className="text-xs font-semibold text-slate-700 uppercase tracking-wider font-mono">
                    {quizMode === "exam" ? "Sınav Modu" : "Çalışma Modu"}
                  </span>
                </div>
                
                {/* Timer */}
                <div className="flex items-center gap-1.5 border-l border-slate-200 pl-4">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span className="text-sm font-semibold font-mono text-slate-700 w-12">
                    {Math.floor(secondsElapsed / 60).toString().padStart(2, "0")}:
                    {(secondsElapsed % 60).toString().padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>

            {/* PROGRESS BAR BAR */}
            {!quizSession.isCompleted && (
              <div className="mb-6 bg-white p-4 rounded-xl border border-slate-200 shadow-xs">
                <div className="flex justify-between text-xs font-semibold text-slate-500 mb-1.5">
                  <span>Soru {quizSession.currentQuestionIndex + 1} / {quizSession.questions.length}</span>
                  <span className="font-mono">{Math.round(((quizSession.currentQuestionIndex) / quizSession.questions.length) * 100)}% İlerleme</span>
                </div>
                <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div 
                    className="bg-slate-900 h-full transition-all duration-300 rounded-full"
                    style={{ width: `${((quizSession.currentQuestionIndex + 1) / quizSession.questions.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            )}

            {/* COMPLETED RESULTS SCREEN */}
            {quizSession.isCompleted ? (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm flex flex-col"
              >
                {/* Header Badge */}
                <div className="flex flex-col items-center text-center pb-8 border-b border-slate-100">
                  <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center mb-4">
                    <Award className="w-8 h-8 text-slate-900" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 mb-1.5">Sınav Tamamlandı!</h2>
                  <p className="text-slate-500 max-w-md text-sm leading-relaxed">
                    Bölüm sorularını bitirdiniz. Performans skorunuz ve yanlış yaptığınız soruların çözümleri aşağıda listelenmiştir.
                  </p>
                </div>

                {/* Score Chart Circle */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8">
                  
                  {/* Circle Score Graph */}
                  <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl flex flex-col items-center justify-center">
                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        <circle 
                          cx="56" 
                          cy="56" 
                          r="48" 
                          stroke="#e2e8f0" 
                          strokeWidth="8" 
                          fill="transparent" 
                        />
                        <circle 
                          cx="56" 
                          cy="56" 
                          r="48" 
                          stroke="#0f172a" 
                          strokeWidth="8" 
                          fill="transparent" 
                          strokeDasharray={2 * Math.PI * 48}
                          strokeDashoffset={2 * Math.PI * 48 * (1 - (quizSession.score?.percentage || 0) / 100)}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute text-center">
                        <span className="text-2xl font-bold font-mono text-slate-900">{quizSession.score?.percentage}%</span>
                        <p className="text-[10px] font-medium text-slate-600 uppercase tracking-wider">Doğruluk</p>
                      </div>
                    </div>
                  </div>

                  {/* Breakdown stat values */}
                  <div className="md:col-span-2 bg-slate-50 border border-slate-100 p-5 rounded-2xl flex flex-col justify-center space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      
                      <div className="p-4 bg-white rounded-xl border border-slate-100">
                        <span className="text-xs text-slate-500 font-medium">Doğru Cevap</span>
                        <p id="score_correct_count" className="text-2xl font-bold text-emerald-600 font-mono flex items-center gap-1.5 mt-1">
                          {quizSession.score?.correct} <span className="text-xs font-normal text-slate-400">soru</span>
                        </p>
                      </div>

                      <div className="p-4 bg-white rounded-xl border border-slate-100">
                        <span className="text-xs text-slate-500 font-medium">Yanlış / Boş</span>
                        <p id="score_incorrect_count" className="text-2xl font-bold text-rose-500 font-mono flex items-center gap-1.5 mt-1">
                          {quizSession.score?.incorrect} <span className="text-xs font-normal text-slate-400">soru</span>
                        </p>
                      </div>

                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-500 font-medium px-1">
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> Geçen Süre:</span>
                      <strong className="font-mono text-slate-800">
                        {Math.floor(secondsElapsed / 60)} dakika {secondsElapsed % 60} saniye
                      </strong>
                    </div>
                  </div>

                </div>

                {/* Primary Button controls */}
                <div className="flex flex-wrap gap-4 border-t border-slate-100 pt-6">
                  <button
                    id="btn_retry_quiz"
                    onClick={() => {
                      const chap = chaptersList.find(c => c.id === quizSession.chapterId);
                      if (chap) handleInitiateQuiz(chap);
                    }}
                    className="flex-1 bg-slate-900 text-white font-medium px-5 py-3 rounded-xl transition-all hover:bg-slate-800 flex items-center justify-center gap-2"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Bölümü Tekrar Çöz
                  </button>
                  <button
                    id="btn_back_to_menu"
                    onClick={handleTerminateSession}
                    className="flex-1 bg-slate-100 text-slate-700 border border-slate-200 font-medium px-5 py-3 rounded-xl transition-all hover:bg-slate-200 flex items-center justify-center gap-2"
                  >
                    Bölüm Listesine Dön
                  </button>
                </div>

                {/* DETAILED INCORRECT ANSWERS REVIEW SECTION */}
                <div className="mt-8 border-t border-slate-100 pt-6">
                  <h3 className="font-bold text-slate-800 mb-4 text-base flex items-center gap-2">
                    <History className="w-4 h-4 text-slate-500" />
                    Soru Analizi & Sınav Hataları
                  </h3>

                  <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
                    {quizSession.questions.map((q, idx) => {
                      const userAns = quizSession.userAnswers[q.id] || "";
                      let isCorrect = false;
                      
                      if (q.type === QuestionType.TRUE_FALSE || q.type === QuestionType.MULTIPLE_CHOICE) {
                        isCorrect = userAns.trim().toUpperCase() === q.correctAnswer.trim().toUpperCase();
                      } else if (q.type === QuestionType.FILL_BLANK) {
                        isCorrect = normalizeText(userAns) === normalizeText(q.correctAnswer);
                      } else if (q.type === QuestionType.SHORT_ANSWER) {
                        isCorrect = userAns === "CORRECT_SELF";
                      }

                      return (
                        <div 
                          key={q.id}
                          className={`p-4 rounded-xl border transition-all ${
                            isCorrect 
                              ? "bg-emerald-50/40 border-emerald-100" 
                              : "bg-rose-50/40 border-rose-100"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-widest font-mono">
                              Soru {idx + 1} • <span className="text-slate-600">{q.type}</span>
                            </span>
                            <span className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                              isCorrect 
                                ? "bg-emerald-100 text-emerald-800" 
                                : "bg-rose-100 text-rose-800"
                            }`}>
                              {isCorrect ? (
                                <><Check className="w-3.5 h-3.5" /> Doğru</>
                              ) : (
                                <><X className="w-3.5 h-3.5" /> Hata</>
                              )}
                            </span>
                          </div>

                          <p className="text-sm font-medium text-slate-800 mb-3">{q.questionText}</p>

                          {/* Options if MC */}
                          {q.options && q.options.length > 0 && (
                            <div className="grid grid-cols-1 gap-1.5 mb-3">
                              {q.options.map((opt, oIdx) => {
                                const isOptCorrect = opt.toUpperCase().startsWith(q.correctAnswer.toUpperCase());
                                const isOptSelected = opt.toUpperCase().startsWith(userAns.toUpperCase());
                                return (
                                  <div 
                                    key={oIdx} 
                                    className={`text-xs p-2 rounded ${
                                      isOptCorrect 
                                        ? "bg-emerald-200/50 text-emerald-900 border border-emerald-300/30 font-semibold"
                                        : isOptSelected 
                                          ? "bg-rose-200/40 text-rose-900 border border-rose-300/20"
                                          : "bg-white/50 text-slate-600"
                                    }`}
                                  >
                                    {opt}
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          <div className="text-xs space-y-1.5 border-t border-slate-200/50 pt-2.5">
                            <div>
                              <span className="text-slate-500 font-medium">Sizin Cevabınız:</span>{" "}
                              <strong className={isCorrect ? "text-emerald-700" : "text-rose-700"}>
                                {userAns === "CORRECT_SELF" ? "Bilgim Doğruydu" : userAns === "INCORRECT_SELF" ? "Bilgim Hatalıydı" : userAns || "[Boş]"}
                              </strong>
                            </div>
                            
                            {q.type !== QuestionType.SHORT_ANSWER && (
                              <div>
                                <span className="text-slate-500 font-medium">Doğru Cevap:</span>{" "}
                                <strong className="text-emerald-700">{q.correctAnswer}</strong>
                              </div>
                            )}

                            {q.expectedAnswerDetail && (
                              <div className="bg-slate-100 p-2.5 rounded-lg border border-slate-200 mt-2">
                                <span className="text-[11px] uppercase tracking-wider font-bold text-slate-500 block mb-1">Akademik Rehber / İnceleme</span>
                                <p className="text-xs text-slate-600 leading-relaxed italic">{q.expectedAnswerDetail}</p>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </motion.div>
            ) : (
              /* ACTIVE QUESTION SLIDE IN WINDOW */
              <div className="flex-grow flex flex-col justify-between">
                
                {/* Core Question Slate */}
                <motion.div
                  key={quizSession.currentQuestionIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-xs flex-grow flex flex-col justify-between"
                >
                  
                  {/* Top Meta info */}
                  <div>
                    <div className="flex flex-wrap gap-2 items-center justify-between border-b border-slate-100 pb-4 mb-4">
                      
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold font-mono tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase">
                          {quizSession.questions[quizSession.currentQuestionIndex].type.replace("_", " ")}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">• Bölüm {quizSession.chapterId}</span>
                      </div>

                      <div className="text-xs font-bold text-slate-400 font-mono">
                        {quizSession.currentQuestionIndex + 1} / {quizSession.questions.length}
                      </div>

                    </div>

                    {/* Question text */}
                    <div className="mb-6 md:mb-8">
                      <h3 className="text-lg md:text-xl font-medium tracking-tight text-slate-900 leading-snug">
                        {quizSession.questions[quizSession.currentQuestionIndex].questionText}
                      </h3>
                    </div>

                    {/* SENSITIVE INTERACTION PANEL BASED ON TYPE */}
                    <div className="mb-6">
                      
                      {/* TRUE_FALSE TYPE */}
                      {quizSession.questions[quizSession.currentQuestionIndex].type === QuestionType.TRUE_FALSE && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
                          
                          <button
                            id="btn_tf_true"
                            onClick={() => handleAnswerSelected("D", true)}
                            disabled={hasSubmittedCurrent && quizMode === "practice"}
                            className={`flex items-center justify-center gap-3 p-5 rounded-2xl border-2 font-semibold text-base transition-all ${
                              quizSession.userAnswers[quizSession.questions[quizSession.currentQuestionIndex].id] === "D"
                                ? "bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm"
                                : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                            } ${hasSubmittedCurrent && quizMode === "practice" ? "opacity-60 cursor-not-allowed" : ""}`}
                            type="button"
                          >
                            <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">D</span>
                            DOĞRU
                          </button>

                          <button
                            id="btn_tf_false"
                            onClick={() => handleAnswerSelected("Y", true)}
                            disabled={hasSubmittedCurrent && quizMode === "practice"}
                            className={`flex items-center justify-center gap-3 p-5 rounded-2xl border-2 font-semibold text-base transition-all ${
                              quizSession.userAnswers[quizSession.questions[quizSession.currentQuestionIndex].id] === "Y"
                                ? "bg-rose-50 border-rose-400 text-rose-800 shadow-sm"
                                : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                            } ${hasSubmittedCurrent && quizMode === "practice" ? "opacity-60 cursor-not-allowed" : ""}`}
                            type="button"
                          >
                            <span className="w-6 h-6 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs">Y</span>
                            YANLIŞ
                          </button>

                        </div>
                      )}

                      {/* MULTIPLE_CHOICE TYPE */}
                      {quizSession.questions[quizSession.currentQuestionIndex].type === QuestionType.MULTIPLE_CHOICE && (
                        <div className="grid grid-cols-1 gap-3 max-w-3xl mx-auto">
                          
                          {quizSession.questions[quizSession.currentQuestionIndex].options?.map((option, oIdx) => {
                            // Extract option prefix like 'A'
                            const prefix = option.trim().charAt(0).toUpperCase();
                            const isSelected = quizSession.userAnswers[quizSession.questions[quizSession.currentQuestionIndex].id] === prefix;

                            return (
                              <button
                                key={oIdx}
                                id={`btn_mc_option_${prefix}`}
                                onClick={() => handleAnswerSelected(prefix, true)}
                                disabled={hasSubmittedCurrent && quizMode === "practice"}
                                className={`w-full p-4 rounded-xl border text-left transition-all flex items-start gap-3 ${
                                  isSelected
                                    ? "bg-indigo-50 border-indigo-500 text-indigo-900 shadow-xs font-medium"
                                    : "bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50"
                                } ${hasSubmittedCurrent && quizMode === "practice" ? "opacity-60 cursor-not-allowed" : ""}`}
                                type="button"
                              >
                                <span className={`flex-shrink-0 w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center ${
                                  isSelected 
                                    ? "bg-indigo-600 text-white" 
                                    : "bg-slate-100 text-slate-500"
                                }`}>
                                  {prefix}
                                </span>
                                <span className="text-sm md:text-base leading-relaxed">{option.substring(3).trim()}</span>
                              </button>
                            );
                          })}

                        </div>
                      )}

                      {/* FILL_BLANK TYPE */}
                      {quizSession.questions[quizSession.currentQuestionIndex].type === QuestionType.FILL_BLANK && (
                        <div className="max-w-xl mx-auto flex flex-col gap-3">
                          
                          <div className="relative">
                            <input
                              id="inp_fill_blank"
                              type="text"
                              value={currentFillAnswer}
                              onChange={(e) => {
                                setCurrentFillAnswer(e.target.value);
                                // Save intermediate state
                                setQuizSession({
                                  ...quizSession,
                                  userAnswers: {
                                    ...quizSession.userAnswers,
                                    [quizSession.questions[quizSession.currentQuestionIndex].id]: e.target.value
                                  }
                                });
                              }}
                              disabled={hasSubmittedCurrent && quizMode === "practice"}
                              placeholder="Cevabınızı giriniz..."
                              className="w-full px-4 py-3.5 bg-white border border-slate-300 rounded-xl focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 text-base font-medium text-slate-800 disabled:opacity-60"
                              onKeyDown={(e) => {
                                if (e.key === "Enter" && currentFillAnswer.trim()) {
                                  handleAnswerSelected(currentFillAnswer);
                                }
                              }}
                            />
                            {currentFillAnswer && !hasSubmittedCurrent && (
                              <button 
                                onClick={() => {
                                  setCurrentFillAnswer("");
                                }}
                                className="absolute right-3.5 top-3.5 text-xs font-semibold text-slate-400 hover:text-slate-600"
                              >
                                Temizle
                              </button>
                            )}
                          </div>

                          {!hasSubmittedCurrent && (
                            <button
                              id="btn_submit_fill"
                              onClick={() => {
                                if (currentFillAnswer.trim()) {
                                  handleAnswerSelected(currentFillAnswer);
                                }
                              }}
                              disabled={!currentFillAnswer.trim()}
                              className="bg-slate-900 border border-slate-900 text-white py-3 pr-3.5 pl-4 rounded-xl font-semibold text-sm transition-all hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 align-middle self-end w-40"
                              type="button"
                            >
                              Kontrol Et <ArrowRight className="w-4 h-4" />
                            </button>
                          )}

                        </div>
                      )}

                      {/* SHORT_ANSWER TYPE (Self Graded Model) */}
                      {quizSession.questions[quizSession.currentQuestionIndex].type === QuestionType.SHORT_ANSWER && (
                        <div className="max-w-2xl mx-auto flex flex-col gap-4">
                          
                          <textarea
                            id="inp_short_ans"
                            value={currentShortAnswerText}
                            onChange={(e) => {
                              setCurrentShortAnswerText(e.target.value);
                              // Save as intermediate state
                              setQuizSession({
                                ...quizSession,
                                userAnswers: {
                                  ...quizSession.userAnswers,
                                  [quizSession.questions[quizSession.currentQuestionIndex].id]: e.target.value
                                }
                              });
                            }}
                            disabled={isShortAnswerRevealed}
                            placeholder="Zihninizdeki kısa yanıtı buraya yazınız veya kafanızda tasarlayınız. Ardından cevapları karşılaştırmak için aşağıdaki butona basın..."
                            rows={4}
                            className="w-full p-4 bg-white border border-slate-300 rounded-xl focus:ring-1 focus:ring-indigo-100 focus:border-indigo-500 text-sm md:text-base leading-relaxed text-slate-800 disabled:opacity-60"
                          />

                          {!isShortAnswerRevealed ? (
                            <button
                              id="btn_reveal_short_ans"
                              onClick={() => setIsShortAnswerRevealed(true)}
                              className="bg-slate-900 text-white py-3 px-5 rounded-xl font-semibold text-sm transition-all hover:bg-slate-800 flex items-center justify-center gap-1.5 self-end"
                              type="button"
                            >
                              Doğru Cevabı Göster
                            </button>
                          ) : (
                            <motion.div 
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="bg-slate-50 border border-slate-200 p-5 rounded-2xl mt-2"
                            >
                              <span className="text-xs uppercase tracking-wider font-bold text-slate-500 block mb-1">Akademik Doğru Kapsam</span>
                              <p className="text-sm text-slate-800 italic leading-relaxed mb-4">
                                {quizSession.questions[quizSession.currentQuestionIndex].correctAnswer || quizSession.questions[quizSession.currentQuestionIndex].expectedAnswerDetail}
                              </p>

                              {quizSession.questions[quizSession.currentQuestionIndex].correctAnswer && 
                               quizSession.questions[quizSession.currentQuestionIndex].expectedAnswerDetail && 
                               quizSession.questions[quizSession.currentQuestionIndex].correctAnswer !== quizSession.questions[quizSession.currentQuestionIndex].expectedAnswerDetail && (
                                <div className="border-t border-slate-200 pt-3 mb-4">
                                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Ek Ders Notu</span>
                                  <p className="text-xs text-slate-600 leading-relaxed">
                                    {quizSession.questions[quizSession.currentQuestionIndex].expectedAnswerDetail}
                                  </p>
                                </div>
                              )}

                              {!hasSubmittedCurrent ? (
                                <div className="flex flex-col gap-2 items-center">
                                  <span className="text-xs text-slate-500 font-semibold mb-1">Cevabınız ile doğru cevabı karşılaştırıp puanlayın:</span>
                                  <div className="flex gap-3 w-full">
                                    <button
                                      id="btn_self_correct"
                                      onClick={() => handleAnswerSelected("CORRECT_SELF")}
                                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-sm transition-all flex items-center justify-center gap-1.5"
                                      type="button"
                                    >
                                      <CheckCircle className="w-4 h-4" /> Doğru Cevapladım
                                    </button>
                                    <button
                                      id="btn_self_incorrect"
                                      onClick={() => handleAnswerSelected("INCORRECT_SELF")}
                                      className="flex-1 bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2.5 rounded-xl text-sm transition-all flex items-center justify-center gap-1.5"
                                      type="button"
                                    >
                                      <XCircle className="w-4 h-4" /> Yanlış / Farklı Cevapladım
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                <div className="text-center py-1">
                                  <span className="text-xs font-bold text-slate-500">Kendi Puanlamanızı Kaydettiniz</span>
                                </div>
                              )}

                            </motion.div>
                          )}

                        </div>
                      )}

                    </div>

                  </div>

                  {/* BOTTOM ACTION & FEEDBACK FOR STUDY/PRACTICE MODE */}
                  <div>
                    
                    {/* CONFIRMED FEEDBACK BLOCK (Study Mode only) */}
                    {hasSubmittedCurrent && quizMode === "practice" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="mb-6"
                      >
                        {(() => {
                          const question = quizSession.questions[quizSession.currentQuestionIndex];
                          const userAns = quizSession.userAnswers[question.id] || "";
                          
                          let examResult = false;
                          if (question.type === QuestionType.TRUE_FALSE || question.type === QuestionType.MULTIPLE_CHOICE) {
                            examResult = userAns.trim().toUpperCase() === question.correctAnswer.trim().toUpperCase();
                          } else if (question.type === QuestionType.FILL_BLANK) {
                            examResult = normalizeText(userAns) === normalizeText(question.correctAnswer);
                          } else if (question.type === QuestionType.SHORT_ANSWER) {
                            examResult = userAns === "CORRECT_SELF";
                          }

                          return (
                            <div className={`p-4 rounded-xl border ${
                              examResult 
                                ? "bg-emerald-50 border-emerald-200 text-emerald-900" 
                                : "bg-rose-50 border-rose-200 text-rose-900"
                            }`}>
                              
                              <div className="flex items-center gap-2 font-bold text-sm mb-1">
                                {examResult ? (
                                  <><CheckCircle2 className="w-5 h-5 text-emerald-600" /> Tebrikler, Doğru!</>
                                ) : (
                                  <><XCircle className="w-5 h-5 text-rose-600" /> Üzgünüz, Yanlış Cevap.</>
                                )}
                              </div>

                              {question.type !== QuestionType.SHORT_ANSWER && (
                                <p className="text-xs mb-2 leading-relaxed">
                                  Girdiğiniz: <strong className="font-mono">{userAns || "[Boş]"}</strong> • 
                                  Doğru Cevat: <strong className="font-mono text-emerald-700">{question.correctAnswer}</strong>
                                </p>
                              )}

                              {question.expectedAnswerDetail && (
                                <div className="bg-white bg-opacity-70 border border-slate-200/30 p-2.5 rounded-lg text-xs leading-relaxed max-w-2xl italic mt-2 text-slate-700">
                                  <strong className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold not-italic mb-1">Ayrıntılı Çözümlü İnceleme</strong>
                                  {question.expectedAnswerDetail}
                                </div>
                              )}

                            </div>
                          );
                        })()}
                      </motion.div>
                    )}

                    {/* STEER NAVIGATION BAR */}
                    <div className="flex justify-between items-center border-t border-slate-100 pt-4">
                      
                      {/* Prev Question */}
                      <button
                        id="btn_quiz_prev"
                        onClick={handlePrevQuestion}
                        disabled={quizSession.currentQuestionIndex === 0}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-slate-500 hover:text-slate-900 text-sm font-semibold transition-all hover:bg-slate-100 disabled:opacity-20 disabled:cursor-not-allowed"
                        type="button"
                      >
                        <ArrowLeft className="w-4 h-4" /> Önceki
                      </button>

                      {/* Direct skip button */}
                      {!hasSubmittedCurrent && quizMode === "practice" && (
                        <button
                          id="btn_quiz_skip"
                          onClick={() => {
                            // Save standard skipped text
                            handleAnswerSelected("[PASSED]");
                          }}
                          className="text-xs font-semibold text-slate-400 hover:text-slate-600 underline"
                          type="button"
                        >
                          Cevaplamadan Geç (Boş Bırak)
                        </button>
                      )}

                      {/* Next Question / Complete Test */}
                      <button
                        id="btn_quiz_next"
                        onClick={handleNextQuestion}
                        disabled={(!hasSubmittedCurrent && quizMode === "practice")}
                        className="bg-slate-900 border border-slate-900 text-white font-semibold py-2.5 px-5 rounded-xl text-sm transition-all hover:bg-slate-800 flex items-center justify-center gap-1.5 disabled:opacity-20 disabled:cursor-not-allowed"
                        type="button"
                      >
                        {quizSession.currentQuestionIndex === quizSession.questions.length - 1 ? (
                          <>Sınavı Bitir <Award className="w-4 h-4" /></>
                        ) : (
                          <>Sonraki <ArrowRight className="w-4 h-4" /></>
                        )}
                      </button>

                    </div>

                  </div>

                </motion.div>
              </div>
            )}

          </div>
        ) : (
          
          /* VIEW MAIN MODULE: PORTAL DASHBOARD OR HISTORIC VIEW */
          <div className="space-y-6">
            
            {/* STUDY PORTAL SUMMARY BOARD */}
            {activeTab === "chapters" && (
              <div className="bg-radial from-slate-900 to-slate-900 rounded-3xl text-white p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border border-slate-800 shadow-sm relative overflow-hidden bg-slate-950">
                
                {/* Floating decor */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 bg-opacity-5 rounded-full blur-3xl pointer-events-none"></div>

                <div className="max-w-xl space-y-2">
                  <span className="flex items-center gap-1 text-xs font-bold text-indigo-400 uppercase tracking-widest font-mono">
                    <Sparkles className="w-4 h-4" /> NLP Uzmanlık Hazırlık Alanı
                  </span>
                  <h2 className="text-xl md:text-2xl font-bold tracking-tight">Doğal Dil İşleme Sınav Provası</h2>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Uygulamada 10 farklı akademik bölüme ayrılmış toplam 260'ı aşkın sınav alıştırma sorusu bulunmaktadır. 
                    Çalışma modu ile çözümleri anında görün, ya da test modu ile puanlamanızı hemen hesaplayın.
                  </p>
                </div>

                {/* Accuracy widget */}
                <div className="flex flex-wrap gap-4 flex-shrink-0">
                  <div className="bg-slate-900 bg-opacity-70 border border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-center w-28 md:w-32">
                    <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Çözülen Test</span>
                    <strong className="text-2xl font-bold font-mono mt-1 text-white">{totalTestsTaken}</strong>
                  </div>
                  <div className="bg-slate-900 bg-opacity-70 border border-slate-800 p-4 rounded-2xl flex flex-col items-center justify-center w-28 md:w-32">
                    <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Ort. Başarı</span>
                    <strong className="text-2xl font-semibold font-mono mt-1 text-indigo-400">{averageAccuracy}%</strong>
                  </div>
                </div>

              </div>
            )}

            {/* TAB CONTEXTS GRID */}
            {activeTab === "chapters" ? (
              
              /* CHAPTERS SELECTION MODE GRID */
              <div className="space-y-4">
                <div className="flex items-center justify-between px-1">
                  <h3 className="font-bold text-slate-800 text-base tracking-tight flex items-center gap-2">
                    <BookOpenCheck className="w-4 h-4 text-slate-500" />
                    Sınav Bölümleri & Çalışma Modülleri
                  </h3>
                  <span className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">
                    {chaptersList.length} Bölüm Hazır
                  </span>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {chaptersList.map((chapter) => (
                    <div
                      key={chapter.id}
                      id={`chapter_card_${chapter.id}`}
                      className="bg-white border border-slate-200 p-5 rounded-2xl transition-all duration-200 hover:border-slate-300 hover:shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        {/* Title line */}
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <span className="bg-slate-100 border border-slate-200 text-slate-600 font-bold font-mono text-[11px] px-2 py-0.5 rounded-md">
                            Bölüm {chapter.id}
                          </span>
                          <span className="text-xs text-slate-400 font-mono font-medium flex items-center gap-1 text-right">
                            <BookOpen className="w-3 h-3" /> {chapter.questionsCount} Soru
                          </span>
                        </div>

                        <h4 className="font-bold text-slate-900 text-base md:text-md tracking-tight leading-snug mb-1">
                          {chapter.title}
                        </h4>
                        <p className="text-slate-500 text-xs leading-relaxed mb-4">
                          {chapter.description}
                        </p>
                      </div>

                      {/* Trigger Actions */}
                      <button
                        id={`btn_start_chapter_${chapter.id}`}
                        onClick={() => {
                          setSelectedChapter(chapter);
                          setQuestionCountLimit(0); // Default to all questions
                          setIsQuizConfigOpen(true);
                        }}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2.5 px-4 rounded-xl text-xs transition-all flex items-center justify-center gap-1.5 alignment-baseline shadow-xs"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Çalışmayı Başlat
                      </button>
                    </div>
                  ))}
                </div>

              </div>
            ) : (
              
              /* EXAM RETROSPECTIVE PERFORMANCE HISTORY CONTAINER */
              <div className="space-y-4">
                <div className="flex items-center justify-between px-1">
                  <div>
                    <h3 className="font-bold text-slate-800 text-base tracking-tight flex items-center gap-2">
                      <History className="w-4.5 h-4.5 text-slate-500" />
                      Yaptığınız Sınav Çalışmaları
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">Elde ettiğiniz başarı yüzdeleri ve geçen süre kayıtları.</p>
                  </div>
                  
                  {examHistory.length > 0 && (
                    <button
                      id="btn_clear_history"
                      onClick={handleClearAllHistory}
                      className="text-xs text-red-600 font-semibold hover:underline"
                    >
                      Geçmişi Temizle
                    </button>
                  )}
                </div>

                {examHistory.length === 0 ? (
                  <div className="bg-white border border-slate-200 p-12 rounded-2xl flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center mb-3">
                      <HelpCircle className="w-6 h-6" />
                    </div>
                    <h4 className="font-semibold text-slate-900 text-base mb-1">Kayıt Bulunmamaktadır</h4>
                    <p className="text-slate-500 text-xs max-w-sm leading-relaxed">
                      Henüz tamamlanan bir test performans kaydı bulunmuyor. Bir bölüm seçerek çalışma yapabilirsiniz.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {examHistory.map((item) => (
                      <div 
                        key={item.id}
                        className="bg-white border border-slate-200 hover:border-slate-300 p-4 rounded-xl transition-all flex flex-col sm:flex-row justify-between sm:items-center gap-4 shadow-2xs"
                      >
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="bg-slate-100 text-slate-600 font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                              Bölüm {item.chapterId}
                            </span>
                            <span className="text-[10px] text-slate-400 font-mono">{item.date}</span>
                          </div>
                          
                          <h4 className="font-semibold text-slate-900 text-sm leading-tight">
                            {item.chapterTitle}
                          </h4>
                          
                          <p className="text-xs text-slate-500">
                            Soru Sayısı: <strong className="font-mono text-slate-700">{item.totalQuestions}</strong> • 
                            Doğru: <span className="font-mono text-emerald-600 font-bold">{item.score}</span> •
                            Geçen Süre: <span className="font-mono">{Math.floor(item.timeSpentSeconds / 60)}dk {item.timeSpentSeconds % 60}sn</span>
                          </p>
                        </div>

                        {/* Right performance bubble */}
                        <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
                          
                          <div className="text-right">
                            <span className="text-xs text-slate-400 uppercase tracking-widest font-mono block">Doğruluk</span>
                            <strong className={`font-mono text-base md:text-lg ${
                              item.percentage >= 70 ? "text-emerald-600" : item.percentage >= 40 ? "text-amber-600" : "text-rose-500"
                            }`}>
                              {item.percentage}%
                            </strong>
                          </div>

                          <button 
                            id={`btn_delete_hist_${item.id}`}
                            onClick={(e) => handleDeleteHistoryItem(item.id, e)}
                            className="p-1.5 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                            title="Kaydı sil"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>

                        </div>

                      </div>
                    ))}
                  </div>
                )}

              </div>
            )}

          </div>
        )}

      </main>

      {/* QUIZ CONFIGURATION OVERLAY MODAL */}
      <AnimatePresence>
        {isQuizConfigOpen && selectedChapter && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center z-50 p-4">
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl max-w-lg w-full border border-slate-200 p-6 shadow-xl flex flex-col space-y-5 max-h-[90vh] overflow-y-auto"
            >
              
              {/* Header */}
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider block w-max mb-1">
                    Hızlı Ayarlar
                  </span>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {selectedChapter.title}
                  </h3>
                </div>
                
                <button
                  id="btn_close_config"
                  onClick={() => setIsQuizConfigOpen(false)}
                  className="p-1 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modes Selection */}
              <div className="space-y-3">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Çalışma Metot Seçimi</span>
                
                <div className="grid grid-cols-2 gap-3">
                  
                  {/* Practice option */}
                  <div 
                    onClick={() => setQuizMode("practice")}
                    className={`cursor-pointer p-4 rounded-xl border flex flex-col gap-1 transition-all ${
                      quizMode === "practice" 
                        ? "bg-slate-50 border-slate-900 ring-1 ring-slate-900" 
                        : "bg-white border-slate-200 text-slate-500 hover:border-slate-300"
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-800 block">Çalışma Modu</span>
                    <span className="text-[10px] leading-relaxed text-slate-500">Her soruda cevap ve ders notunu anında görün.</span>
                  </div>

                  {/* Exam option */}
                  <div 
                    onClick={() => setQuizMode("exam")}
                    className={`cursor-pointer p-4 rounded-xl border flex flex-col gap-1 transition-all ${
                      quizMode === "exam" 
                        ? "bg-slate-50 border-slate-900 ring-1 ring-slate-900" 
                        : "bg-white border-slate-200 text-slate-500 hover:border-slate-300"
                    }`}
                  >
                    <span className="text-xs font-bold text-slate-800 block">Sınav Modu</span>
                    <span className="text-[10px] leading-relaxed text-slate-500">Puanlamayı en sonda karne biçiminde görün.</span>
                  </div>

                </div>
              </div>

              {/* Question Types Selection */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Soru Türü Seçimi</span>
                  {selectedTypes.length === 0 && (
                    <span className="text-[10px] text-red-600 font-semibold animate-pulse">Lütfen en az bir tane seçin!</span>
                  )}
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { type: QuestionType.MULTIPLE_CHOICE, label: "Çoktan Seçmeli (Test)", desc: "Seçenekli, tek doğru yanıtlı klasik testler.", count: mcCount },
                    { type: QuestionType.TRUE_FALSE, label: "Doğru / Yanlış", desc: "Doğru veya yanlış önermeleri.", count: tfCount },
                    { type: QuestionType.FILL_BLANK, label: "Boşluk Doldurma", desc: "Boşluklara doğru terimi klavyeden yazma.", count: fillCount },
                    { type: QuestionType.SHORT_ANSWER, label: "Klasik Sorular (Yazılı)", desc: "Teorik sorular ve model ders yanıtları.", count: saCount },
                  ].map(({ type, label, desc, count }) => {
                    const isSelected = selectedTypes.includes(type);
                    const disabled = count === 0;
                    
                    return (
                      <div
                        key={type}
                        id={`btn_type_toggle_${type}`}
                        onClick={() => {
                          if (disabled) return;
                          if (isSelected) {
                            setSelectedTypes(selectedTypes.filter(t => t !== type));
                          } else {
                            setSelectedTypes([...selectedTypes, type]);
                          }
                        }}
                        className={`flex flex-col justify-between p-3 rounded-xl border text-left transition-all ${
                          disabled 
                            ? "bg-slate-50 border-slate-100 opacity-40 cursor-not-allowed select-none"
                            : isSelected
                              ? "bg-slate-50 border-slate-900 ring-1 ring-slate-900 cursor-pointer shadow-3xs"
                              : "bg-white border-slate-200 hover:border-slate-300 cursor-pointer"
                        }`}
                      >
                        <div className="flex gap-2.5 items-start">
                          <div className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-all ${
                            isSelected && !disabled
                              ? "bg-slate-900 border-slate-900 text-white"
                              : "border-slate-300 bg-white"
                          }`}>
                            {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                          <div>
                            <span className={`text-xs font-bold block ${disabled ? "text-slate-400" : "text-slate-800"}`}>{label}</span>
                            <span className="text-[10px] text-slate-500 leading-normal mt-0.5 block">{desc}</span>
                          </div>
                        </div>
                        <div className="mt-2.5 flex items-center justify-between border-t border-slate-100 pt-1.5">
                          <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">Durum: {disabled ? "Yok" : isSelected ? "Aktif" : "Devre Dışı"}</span>
                          <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${disabled ? "bg-slate-100 text-slate-400" : isSelected ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-500"}`}>
                            {count} Soru
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Question Length config */}
              {activeQuestionsCount > 0 && (
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">Soru Test Uzunluğu</span>
                  
                  <div className="flex gap-2 flex-wrap">
                    
                    <button
                      id="btn_len_all"
                      onClick={() => setQuestionCountLimit(0)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all border ${
                        questionCountLimit === 0 
                          ? "bg-slate-900 border-slate-900 text-white shadow-2xs" 
                          : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      Seçilenlerin Tümü ({activeQuestionsCount})
                    </button>

                    {activeQuestionsCount > 10 && (
                      <button
                        id="btn_len_10"
                        onClick={() => setQuestionCountLimit(10)}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all border ${
                          questionCountLimit === 10 
                            ? "bg-slate-900 border-slate-900 text-white shadow-2xs" 
                            : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        Hızlı Test (10 Soru)
                      </button>
                    )}

                    {activeQuestionsCount > 25 && (
                      <button
                        id="btn_len_25"
                        onClick={() => setQuestionCountLimit(25)}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all border ${
                          questionCountLimit === 25 
                            ? "bg-slate-900 border-slate-900 text-white shadow-2xs" 
                            : "bg-white border-slate-200 text-slate-600 hover:border-slate-300"
                        }`}
                      >
                        Yarı Test (25 Soru)
                      </button>
                    )}

                  </div>
                </div>
              )}

              {/* Final trigger button */}
              <button
                id="btn_confirm_start"
                disabled={activeQuestionsCount === 0}
                onClick={() => handleInitiateQuiz(selectedChapter)}
                className={`w-full font-semibold py-3 px-4 rounded-xl text-sm transition-all shadow-sm ${
                  activeQuestionsCount === 0
                    ? "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200 shadow-none"
                    : "bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
                }`}
              >
                {activeQuestionsCount === 0 
                  ? "Lütfen en az bir soru tipi seçin" 
                  : `Çalışmayı Başlat (${questionCountLimit > 0 ? Math.min(questionCountLimit, activeQuestionsCount) : activeQuestionsCount} Soru)`
                }
              </button>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-slate-400 text-xs">
        <p>© 2026 NLP Sınav Çalışma Portalı. Bütün bölümler ve sorular sisteme tam entegre edilmiştir.</p>
        <p className="mt-1 font-mono text-[10px]">Doğal Dil İşleme Çalışma Aracı • Akademik Alıştırma Serisi</p>
      </footer>

    </div>
  );
}
