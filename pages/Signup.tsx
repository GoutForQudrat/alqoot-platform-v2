import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { GraduationCap } from 'lucide-react';

export const Signup: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-160px)] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full bg-slate-800 rounded-2xl border border-slate-700 p-8 shadow-xl">
        <div className="text-center mb-8">
          <div className="mx-auto w-12 h-12 bg-amber-500 rounded-lg flex items-center justify-center mb-4 transform -rotate-3">
            <GraduationCap className="text-slate-900 w-7 h-7" />
          </div>
          <h2 className="text-2xl font-bold text-white">إنشاء حساب جديد</h2>
          <p className="text-slate-400 mt-2">ابدأ رحلة التفوق معنا اليوم</p>
        </div>

        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">الاسم الكامل</label>
            <input 
              type="text" 
              className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">البريد الإلكتروني</label>
            <input 
              type="email" 
              className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">كلمة المرور</label>
            <input 
              type="password" 
              className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">تأكيد كلمة المرور</label>
            <input 
              type="password" 
              className="w-full bg-slate-900 border border-slate-600 rounded-lg px-4 py-3 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 outline-none transition-colors"
            />
          </div>
          
          <div className="pt-2">
            <Button fullWidth size="lg">إنشاء حساب</Button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-slate-400">لديك حساب بالفعل؟ </span>
          <Link to="/login" className="text-amber-500 hover:text-amber-400 font-bold">تسجيل الدخول</Link>
        </div>
      </div>
    </div>
  );
};
