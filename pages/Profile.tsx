import React from 'react';
import { mockUser } from '../data';
import { User, Mail, Award, TrendingUp } from 'lucide-react';

export const Profile: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Profile Header */}
      <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 mb-8 flex flex-col md:flex-row items-center md:items-start gap-6">
        <div className="w-24 h-24 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-lg shadow-amber-900/30">
          <span className="text-3xl font-bold text-slate-900">{mockUser.name.charAt(0)}</span>
        </div>
        <div className="flex-1 text-center md:text-right">
          <h1 className="text-2xl font-bold text-white mb-2">{mockUser.name}</h1>
          <div className="flex items-center justify-center md:justify-start gap-2 text-slate-400 mb-6">
            <Mail size={16} />
            <span>{mockUser.email}</span>
          </div>
          
          <div className="bg-slate-900/50 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-slate-400">التقدم العام</span>
              <span className="text-sm font-bold text-amber-500">{mockUser.progress}%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-amber-500 h-2 rounded-full" style={{ width: `${mockUser.progress}%` }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
         <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col items-center">
            <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mb-3">
              <Award className="text-blue-500 w-6 h-6" />
            </div>
            <span className="text-3xl font-bold text-white">3</span>
            <span className="text-slate-400 text-sm">اختبارات مكتملة</span>
         </div>
         <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col items-center">
            <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mb-3">
              <TrendingUp className="text-green-500 w-6 h-6" />
            </div>
            <span className="text-3xl font-bold text-white">84%</span>
            <span className="text-slate-400 text-sm">متوسط الدرجات</span>
         </div>
         <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col items-center">
            <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center mb-3">
              <User className="text-purple-500 w-6 h-6" />
            </div>
            <span className="text-3xl font-bold text-white">طالب</span>
            <span className="text-slate-400 text-sm">نوع الحساب</span>
         </div>
      </div>

      <h2 className="text-xl font-bold text-white mb-4">آخر النشاطات</h2>
      <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
        {mockUser.completedExams.map((exam, i) => (
          <div key={i} className="p-4 border-b border-slate-700 last:border-0 flex items-center justify-between hover:bg-slate-700/30 transition-colors">
            <div>
              <div className="text-white font-medium mb-1">{exam.title}</div>
              <div className="text-xs text-slate-500">{exam.date}</div>
            </div>
            <div className={`text-lg font-bold ${exam.score >= 80 ? 'text-green-500' : exam.score >= 60 ? 'text-amber-500' : 'text-red-500'}`}>
              {exam.score}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
