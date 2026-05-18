import React, { useState } from 'react';
import { 
  Megaphone, 
  Facebook, 
  Send, 
  Copy, 
  Sparkles, 
  Image as ImageIcon, 
  Calendar,
  Layers,
  Zap,
  MessageSquare,
  Share2,
  Video
} from 'lucide-react';
import { BN } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Marketing = () => {
  const [topic, setTopic] = useState('');
  const [generatedContent, setGeneratedContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [contentType, setContentType] = useState<'caption' | 'whatsapp' | 'story'>('caption');

  const handleGenerate = async () => {
    if (!topic) return;
    setIsGenerating(true);
    try {
      const res = await fetch('/api/ai/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: contentType, topic }),
      });
      const data = await res.json();
      setGeneratedContent(data.content);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const templates = [
    { title: 'বিজনেস অপরচুনিটি', topic: 'কিভাবে পার্ট-টাইম ইনকাম করা সম্ভব' },
    { title: 'প্রোডাক্ট রিভিয়ু', topic: 'DXN গ্যানোডার্মা কফি এর উপকারিতা' },
    { title: 'টিম মোটিভেশন', topic: 'একসাথে বড় হওয়ার স্বপ্ন' },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{BN.marketing}</h1>
          <p className="text-gray-400 text-sm">এআই ব্যবহার করে আকর্ষণীয় মার্কেটিং কন্টেন্ট তৈরি করুন।</p>
        </div>
        <div className="flex gap-2 p-1 glass rounded-2xl w-fit">
           {(['caption', 'whatsapp', 'story'] as const).map(type => (
             <button
               key={type}
               onClick={() => setContentType(type)}
               className={cn(
                 "px-4 py-2 rounded-xl text-xs font-bold uppercase transition-all",
                 contentType === type ? "bg-gold text-black" : "text-gray-500 hover:text-white"
               )}
             >
                {type}
             </button>
           ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Input and Templates */}
        <div className="lg:col-span-1 space-y-6">
           <div className="glass p-8 rounded-[2rem] space-y-6">
              <div className="space-y-2">
                 <label className="text-sm font-bold text-gray-400 uppercase tracking-widest ml-1">টপিক (কি নিয়ে লিখতে চান?)</label>
                 <textarea 
                   value={topic}
                   onChange={(e) => setTopic(e.target.value)}
                   placeholder="যেমন: লিডারশিপ, কফি এর উপকারিতা, নতুন টিমে যোগদান..."
                   className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 h-32 outline-none focus:border-gold/50 transition-all font-sans text-sm resize-none"
                 />
              </div>

              <button 
                onClick={handleGenerate}
                disabled={isGenerating || !topic}
                className="w-full py-4 rounded-2xl gold-gradient text-black font-bold flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-gold/20"
              >
                {isGenerating ? (
                  <div className="w-5 h-5 border-3 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    ম্যাজিক কন্টেন্ট জেনারেট করুন
                  </>
                )}
              </button>
           </div>

           <div className="glass p-8 rounded-[2rem]">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                 <Layers className="w-5 h-5 text-gold" />
                 কুইক টেমপ্লেটস
              </h3>
              <div className="space-y-3">
                 {templates.map((t, i) => (
                   <button 
                     key={i}
                     onClick={() => setTopic(t.topic)}
                     className="w-full p-4 rounded-2xl bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-all group"
                   >
                      <p className="text-xs font-bold text-gold uppercase mb-1">{t.title}</p>
                      <p className="text-sm text-gray-400 group-hover:text-white truncate">{t.topic}</p>
                   </button>
                 ))}
              </div>
           </div>
        </div>

        {/* Right Column: Result and Marketing Calendar */}
        <div className="lg:col-span-2 space-y-8">
           <AnimatePresence mode="wait">
             {generatedContent ? (
               <motion.div 
                 key="result"
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="glass p-8 rounded-[2rem] border-gold/20 bg-gradient-to-br from-gold/5 to-transparent relative"
               >
                  <div className="flex items-center justify-between mb-6">
                     <span className="flex items-center gap-2 text-gold font-bold">
                        <Zap className="w-5 h-5 fill-current" />
                        আপনার জেনারেটেড কন্টেন্ট
                     </span>
                     <button 
                       onClick={() => {
                         navigator.clipboard.writeText(generatedContent);
                         alert('কপি করা হয়েছে!');
                       }}
                       className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-gold transition-all"
                     >
                        <Copy className="w-5 h-5" />
                     </button>
                  </div>
                  <div className="bg-premium-black/40 p-6 rounded-2xl border border-white/5 leading-relaxed font-sans whitespace-pre-wrap min-h-[200px]">
                     {generatedContent}
                  </div>
                  <div className="mt-8 flex items-center gap-4">
                     <button className="flex-1 py-3 rounded-xl bg-blue-600 text-white font-bold flex items-center justify-center gap-2">
                        <Facebook className="w-5 h-5" />
                        ফেসবুকে দিন
                     </button>
                     <button className="flex-1 py-3 rounded-xl bg-dxn-green text-black font-bold flex items-center justify-center gap-2">
                        <Send className="w-5 h-5" />
                        হোয়াটসঅ্যাপে পাঠান
                     </button>
                  </div>
               </motion.div>
             ) : (
               <motion.div 
                 key="placeholder"
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="glass p-12 rounded-[2rem] flex flex-col items-center justify-center text-center space-y-4 border-dashed"
               >
                  <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center">
                     <Megaphone className="w-10 h-10 text-gray-700" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-500">বাম পাশের টপিক লিখে ম্যাজিক দেখুন!</h3>
                  <p className="text-gray-600 max-w-xs">আপনার প্রোফাইল এবং টিমের জন্য প্রিমিয়াম মানের পোস্ট তৈরি করে দিবে আমাদের এআই।</p>
               </motion.div>
             )}
           </AnimatePresence>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass p-8 rounded-[2rem] space-y-6">
                 <h3 className="text-lg font-bold flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-blue-500" />
                    স্টোরি আইডিয়া
                 </h3>
                 <div className="space-y-4">
                    <div className="flex items-center gap-4 p-3 rounded-xl bg-white/5">
                       <Video className="w-5 h-5 text-dxn-red" />
                       <span className="text-sm font-medium">আজকের টিফিন সেশন এর কফি মেকিং ভিডিও।</span>
                    </div>
                    <div className="flex items-center gap-4 p-3 rounded-xl bg-white/5">
                       <Share2 className="w-5 h-5 text-blue-500" />
                       <span className="text-sm font-medium">নতুন মেম্বার জয়েনিং সেলিব্রেশন স্টোরি।</span>
                    </div>
                 </div>
              </div>
              <div className="glass p-8 rounded-[2rem] space-y-6">
                 <h3 className="text-lg font-bold flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-dxn-green" />
                    পোস্ট ক্যালেন্ডার
                 </h3>
                 <div className="p-4 rounded-xl bg-dxn-green/10 border border-dxn-green/20">
                    <p className="text-xs font-bold text-dxn-green uppercase mb-1">পরবর্তী শিডিউল</p>
                    <p className="font-bold">আজ রাত ৮:০০ টায়</p>
                    <p className="text-xs text-gray-400 mt-1">প্রোডাক্ট ডেমোন্সট্রেশন লাইভ সেশন</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
