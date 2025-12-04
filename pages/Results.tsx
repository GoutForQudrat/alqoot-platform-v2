import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { CheckCircle, XCircle, RefreshCw, List, Clock } from 'lucide-react';

export const Results: React.FC = () => {
  const location = useLocation();
  const resultData = location.state as any;

  if (!resultData) {
    return <Navigate to="/exams" />;
  }

  const { examTitle, totalQuestions, correctCount, timeSpent } = resultData;
  const percentage = Math.round((correctCount / totalQuestions) * 100);
  const wrongCount = totalQuestions - correctCount;

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}د ${s}ث`;
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="bg-slate-800 rounded-3xl border border-slate-700 p-8 text-center relative overflow-hidden">
        {/* Glow Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-50"></div>
        
        <h1 className="text-2xl text-slate-300 mb-8">نتائج {examTitle}</h1>

        {/* Score Circle */}
        <div className="relative w-48 h-48 mx-auto mb-10 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke="#1e293b"
              strokeWidth="12"
              fill="transparent"
            />
            <circle
              cx="96"
              cy="96"
              r="88"
              stroke={percentage >= 80 ? '#10b981' : percentage >= 50 ? '#f59e0b' : '#ef4444'}
              strokeWidth="12"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 88}
              strokeDashoffset={2 * Math.PI * 88 * (1 - percentage / 100)}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-5xl font-extrabold text-white">{percentage}%</span>
            <span className="text-slate-400 text-sm mt-1">{percentage >= 80 ? 'ممتاز!' : percentage >= 50 ? 'جيد' : 'حاول مرة أخرى'}</span>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="bg-slate-900/50 p-4 rounded-xl">
            <div className="flex justify-center mb-2">
              <CheckCircle className="text-green-500 w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-white">{correctCount}</div>
            <div className="text-xs text-slate-500">إجابة صحيحة</div>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl">
            <div className="flex justify-center mb-2">
              <XCircle className="text-red-500 w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-white">{wrongCount}</div>
            <div className="text-xs text-slate-500">إجابة خاطئة</div>
          </div>
          <div className="bg-slate-900/50 p-4 rounded-xl">
             <div className="flex justify-center mb-2">
              <Clock className="text-blue-500 w-6 h-6" />
            </div>
            <div className="text-2xl font-bold text-white">{formatTime(timeSpent)}</div>
            <div className="text-xs text-slate-500">الوقت المستغرق</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/exams">
            <Button variant="primary" size="lg" className="w-full sm:w-auto">
              <RefreshCw className="ml-2 w-5 h-5" />
              اختبار جديد
            </Button>
          </Link>
           <Button variant="secondary" size="lg" className="w-full sm:w-auto cursor-not-allowed opacity-50">
              <List className="ml-2 w-5 h-5" />
              مراجعة الأخطاء (قريباً)
            </Button>
        </div>
      </div>
    </div>
  );
};
