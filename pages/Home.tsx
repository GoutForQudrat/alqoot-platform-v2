import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { ArrowLeft, CheckCircle, Brain, Target, Award, Users, Clock } from 'lucide-react';

export const Home: React.FC = () => {
  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-sm font-medium mb-6 border border-amber-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            منصة التدريب الأذكى في المملكة
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white tracking-tight mb-6">
            القوت للقدرات <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-600">
              طريقك للتفوق
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-slate-400 mb-10">
            استعد لاختبار القدرات العامة بأحدث الطرق الذكية. تدرب على آلاف الأسئلة، واحصل على تحليلات دقيقة لمستواك.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button size="lg" className="w-full sm:w-auto">
                ابدأ التجربة المجانية
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" onClick={scrollToFeatures} className="w-full sm:w-auto">
              شاهد كيف يعمل
            </Button>
          </div>
        </div>
        
        {/* Background gradient blob */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-800/50 border-y border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'فترة تجربة', value: '14 يوم' },
              { label: 'طالب وطالبة', value: '+5000' },
              { label: 'سؤال ومسألة', value: '+10000' },
              { label: 'اختبارات دورية', value: '5 دوريات' },
            ].map((stat, i) => (
              <div key={i} className="p-4">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-slate-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">مميزات المنصة</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">كل ما تحتاجه لتحقيق الدرجة الكاملة في مكان واحد</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Brain, title: 'مساعد ذكي AI', desc: 'اشرح لي أي سؤال يصعب عليك في أي وقت.' },
              { icon: CheckCircle, title: 'بنك أسئلة ضخم', desc: 'أكثر من 10,000 سؤال محدث باستمرار.' },
              { icon: Target, title: 'تقارير دقيقة', desc: 'تعرف على نقاط ضعفك وقوتك بدقة متناهية.' },
              { icon: Award, title: 'نظام Gamification', desc: 'تنافس مع أصدقائك واجمع النقاط والأوسمة.' },
              { icon: Users, title: 'دعم فوري', desc: 'فريق من المعلمين جاهز للإجابة على استفساراتك.' },
              { icon: Clock, title: 'محاكاة حقيقية', desc: 'اختبارات تحاكي الاختبار الفعلي في الوقت والأسلوب.' },
            ].map((feature, i) => (
              <div key={i} className="bg-slate-800 p-8 rounded-2xl border border-slate-700 hover:border-amber-500/50 transition-all hover:-translate-y-1">
                <div className="w-12 h-12 bg-amber-500/10 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="text-amber-500 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 lg:py-28 bg-slate-800/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">خطط الأسعار</h2>
            <p className="text-slate-400">اختر الخطة التي تناسب احتياجاتك</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'مجانية', price: '0', period: 'للأبد', features: ['وصول محدود للأسئلة', 'اختبار تجريبي واحد', 'بدون مساعد ذكي'] },
              { name: 'شهرية', price: '99', period: 'ريال / شهر', highlight: true, features: ['وصول كامل لبنك الأسئلة', 'اختبارات غير محدودة', 'المساعد الذكي AI', 'تقارير أداء مفصلة'] },
              { name: 'سنوية', price: '599', period: 'ريال / سنة', features: ['جميع مميزات الباقة الشهرية', 'توفير 40%', 'أولوية في الدعم الفني', 'جلسة استشارية مجانية'] },
            ].map((plan, i) => (
              <div key={i} className={`relative flex flex-col p-8 rounded-2xl border ${plan.highlight ? 'bg-slate-800 border-amber-500 shadow-2xl shadow-amber-900/20' : 'bg-slate-900 border-slate-800'}`}>
                {plan.highlight && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-amber-500 text-slate-900 px-4 py-1 rounded-full text-sm font-bold">
                    الأكثر شيوعاً
                  </div>
                )}
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-extrabold text-white">{plan.price}</span>
                  <span className="text-slate-400 mr-2">{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-center text-slate-300 text-sm">
                      <CheckCircle className={`w-5 h-5 ml-3 ${plan.highlight ? 'text-amber-500' : 'text-slate-500'}`} />
                      {feat}
                    </li>
                  ))}
                </ul>
                <Button variant={plan.highlight ? 'primary' : 'outline'} fullWidth>
                  اشترك الآن
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl font-bold text-white mb-12 text-center">ماذا يقول طلابنا؟</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { name: "سعود القحطاني", score: "98%", text: "بفضل الله ثم منصة القوت، ارتفعت درجتي من 75 إلى 98. الشرح والذكاء الاصطناعي كانوا فارقين جداً." },
               { name: "نورة العمري", score: "95%", text: "الاختبارات المحاكية ساعدتني اتخلص من رهبة الاختبار الحقيقي. أنصح كل طالب فيها." },
               { name: "فهد الدوسري", score: "92%", text: "واجهة سهلة وتصميم مريح، والأهم الأسئلة اللي جت في الاختبار كانت مشابهة جداً للمنصة." }
             ].map((t, i) => (
               <div key={i} className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                  <div className="flex items-center justify-between mb-4">
                    <div className="font-bold text-white">{t.name}</div>
                    <span className="bg-green-500/10 text-green-500 px-2 py-1 rounded text-sm font-bold">{t.score}</span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">"{t.text}"</p>
               </div>
             ))}
           </div>
        </div>
      </section>
    </div>
  );
};
