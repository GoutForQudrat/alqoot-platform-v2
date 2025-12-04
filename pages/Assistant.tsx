import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../components/Button';
import { Send, Bot, User as UserIcon } from 'lucide-react';
import { ChatMessage } from '../types';

export const Assistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, sender: 'ai', text: 'أهلاً بك! أنا مساعد القوت الذكي. كيف يمكنني مساعدتك في استعدادك لاختبار القدرات اليوم؟' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg: ChatMessage = { id: Date.now(), sender: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Simulated AI delay
    setTimeout(() => {
      const responses = [
        "سؤال ممتاز! في القسم الكمي، ركز دائماً على استراتيجية استبعاد الخيارات الخاطئة لتوفير الوقت.",
        "بالنسبة للتناظر اللفظي، حاول بناء جملة تربط الكلمتين ببعضهما لاكتشاف العلاقة الصحيحة.",
        "هل تريد مني شرحاً لقانون مساحة الدائرة أو المثلث؟",
        "لا تنسى أن العامل النفسي مهم جداً. حاول النوم جيداً قبل الاختبار.",
        "يمكنني توليد مسائل تدريبية لك إذا أردت، فقط أخبرني بالقسم المطلوب."
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      const aiMsg: ChatMessage = { id: Date.now() + 1, sender: 'ai', text: randomResponse };
      setMessages(prev => [...prev, aiMsg]);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 h-[calc(100vh-5rem)] flex flex-col">
      <div className="bg-slate-800 rounded-t-2xl p-4 border-b border-slate-700 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
          <Bot className="text-amber-500 w-6 h-6" />
        </div>
        <div>
          <h2 className="text-white font-bold">المساعد الذكي</h2>
          <p className="text-slate-400 text-xs flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
            متصل الآن
          </p>
        </div>
      </div>

      <div className="flex-1 bg-slate-900 border border-slate-800 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex max-w-[80%] md:max-w-[70%] gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-1
                ${msg.sender === 'user' ? 'bg-slate-700' : 'bg-amber-500/20'}`}>
                {msg.sender === 'user' ? <UserIcon size={16} className="text-slate-300" /> : <Bot size={16} className="text-amber-500" />}
              </div>
              <div className={`p-4 rounded-2xl text-sm leading-relaxed
                ${msg.sender === 'user' 
                  ? 'bg-amber-600 text-white rounded-tr-none' 
                  : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'}`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="flex gap-3 bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-700">
               <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce"></div>
               <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-75"></div>
               <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce delay-150"></div>
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="bg-slate-800 p-4 rounded-b-2xl border-t border-slate-700">
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اكتب سؤالك هنا..."
            className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-amber-500 placeholder-slate-500"
          />
          <Button type="submit" disabled={isLoading || !input.trim()} className="px-4">
            <Send size={20} className={document.dir === 'rtl' ? 'rotate-180' : ''} />
          </Button>
        </form>
      </div>
    </div>
  );
};
