import React from 'react';
import { Facebook, Twitter, Instagram, GraduationCap } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Column 1 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="text-amber-500 w-8 h-8" />
              <span className="text-2xl font-bold text-white">
                القوت <span className="text-amber-500">للقدرات</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-xs">
              منصتك الأولى للتحضير لاختبارات القدرات العامة. نساعدك في الوصول إلى درجة أحلامك من خلال تدريبات ذكية وشاملة.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">عن المنصة</a></li>
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">الاختبارات</a></li>
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">الأسعار والباقات</a></li>
              <li><a href="#" className="text-slate-400 hover:text-amber-500 transition-colors">سياسة الخصوصية</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-white font-bold text-lg mb-4">تواصل معنا</h3>
            <div className="flex space-x-4 space-x-reverse mb-6">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-amber-500 hover:text-slate-900 transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-amber-500 hover:text-slate-900 transition-all">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-amber-500 hover:text-slate-900 transition-all">
                <Instagram size={20} />
              </a>
            </div>
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} القوت للقدرات. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
