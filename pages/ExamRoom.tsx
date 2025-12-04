import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { mockExams } from '../data';
import { Button } from '../components/Button';
import { Clock, ChevronRight, ChevronLeft, AlertCircle } from 'lucide-react';

export const ExamRoom: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const exam = mockExams.find(e => e.id === Number(id));

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(0);

  // Initialize timer
  useEffect(() => {
    if (exam) {
      setTimeLeft(exam.timeInMinutes * 60);
    }
  }, [exam]);

  // Timer countdown
  useEffect(() => {
    if (!timeLeft) return;

    const intervalId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalId);
          handleFinish();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeLeft]);

  if (!exam) return <div className="text-white text-center mt-20">الاختبار غير موجود</div>;

  const currentQuestion = exam.questions[currentQuestionIndex];
  const progress = ((Object.keys(answers).length) / exam.questionCount) * 100;

  const handleOptionSelect = (optionIndex: number) => {
    setAnswers({
      ...answers,
      [currentQuestion.id]: optionIndex
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < exam.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleFinish = () => {
    // Calculate Score
    let correctCount = 0;
    exam.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const resultData = {
      examId: exam.id,
      examTitle: exam.title,
      totalQuestions: exam.questions.length,
      correctCount,
      answers, // Pass answers to review later
      timeSpent: (exam.timeInMinutes * 60) - timeLeft
    };

    // Navigate to results with state
    navigate('/results', { state: resultData });
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 min-h-screen flex flex-col">
      {/* Header */}
      <div className="bg-slate-800 p-4 rounded-xl mb-6 border border-slate-700 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="text-white font-bold">{exam.title}</h2>
          <div className="text-slate-400 text-sm mt-1">
            سؤال {currentQuestionIndex + 1} من {exam.questionCount}
          </div>
        </div>
        
        <div className={`flex items-center gap-2 text-lg font-mono font-bold px-4 py-2 rounded-lg ${timeLeft < 60 ? 'bg-red-500/20 text-red-500' : 'bg-slate-900 text-amber-500'}`}>
          <Clock size={20} />
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 rounded-full h-2.5 mb-8">
        <div 
          className="bg-amber-500 h-2.5 rounded-full transition-all duration-300" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Question Card */}
      <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 md:p-10 flex-1 mb-8">
        <h3 className="text-xl md:text-2xl font-bold text-white mb-8 leading-relaxed">
          {currentQuestion.text}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuestion.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleOptionSelect(idx)}
              className={`p-4 rounded-xl text-right border-2 transition-all flex items-center
                ${answers[currentQuestion.id] === idx 
                  ? 'border-amber-500 bg-amber-500/10 text-white' 
                  : 'border-slate-700 hover:border-slate-600 text-slate-300 hover:bg-slate-700/50'
                }`}
            >
              <span className={`w-8 h-8 rounded-full flex items-center justify-center ml-3 font-bold text-sm
                ${answers[currentQuestion.id] === idx ? 'bg-amber-500 text-slate-900' : 'bg-slate-700 text-slate-400'}`}>
                {String.fromCharCode(65 + idx)}
              </span>
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center mt-auto">
        <Button 
          variant="secondary" 
          onClick={handlePrev}
          disabled={currentQuestionIndex === 0}
        >
          <ChevronRight className="ml-2 w-4 h-4" />
          السابق
        </Button>

        {currentQuestionIndex === exam.questions.length - 1 ? (
          <Button variant="primary" onClick={handleFinish} className="bg-green-600 hover:bg-green-700 text-white">
            إنهاء الاختبار
          </Button>
        ) : (
          <Button variant="primary" onClick={handleNext}>
            التالي
            <ChevronLeft className="mr-2 w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );
};
