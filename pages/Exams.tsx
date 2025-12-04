import React from 'react';
import { Link } from 'react-router-dom';
import { mockExams } from '../data';
import { Button } from '../components/Button';
import { Clock, HelpCircle, BarChart } from 'lucide-react';

export const Exams: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">الاختبارات المتاحة</h1>
          <p className="text-slate-400">اختر الاختبار المناسب لمستواك وابدأ التدريب</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockExams.map((exam) => (
          <div key={exam.id} className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden hover:border-amber-500 transition-colors flex flex-col">
            <div className="p-6 flex-1">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-2 py-1 rounded text-xs font-bold 
                  ${exam.section === 'كمي' ? 'bg-blue-500/10 text-blue-400' : 
                    exam.section === 'لفظي' ? 'bg-purple-500/10 text-purple-400' : 
                    'bg-green-500/10 text-green-400'}`}>
                  {exam.section}
                </span>
                <span className={`px-2 py-1 rounded text-xs font-bold 
                  ${exam.difficulty === 'سهل' ? 'bg-emerald-500/10 text-emerald-400' : 
                    exam.difficulty === 'متوسط' ? 'bg-yellow-500/10 text-yellow-400' : 
                    'bg-red-500/10 text-red-400'}`}>
                  {exam.difficulty}
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-white mb-4 line-clamp-1">{exam.title}</h3>
              
              <div className="space-y-3 text-slate-400 text-sm">
                <div className="flex items-center gap-2">
                  <HelpCircle size={16} />
                  <span>{exam.questionCount} سؤال</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>{exam.timeInMinutes} دقيقة</span>
                </div>
              </div>
            </div>
            
            <div className="p-6 pt-0 mt-auto">
              <Link to={`/exam/${exam.id}`}>
                <Button fullWidth>ابدأ الآن</Button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
