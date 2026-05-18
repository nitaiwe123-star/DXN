import React, { useState } from 'react';
import { 
  BarChart3, 
  Sparkles, 
  Zap, 
  TrendingUp, 
  TrendingDown, 
  Target, 
  ArrowUpRight,
  RefreshCw,
  FileText,
  Download,
  Calendar,
  Layers,
  PieChart as PieChartIcon
} from 'lucide-react';
import { BN } from '../constants';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  Tooltip
} from 'recharts';

const radarData = [
  { subject: 'আমন্ত্রণ (Invites)', A: 120, fullMark: 150 },
  { subject: 'ফলো-আপ (Follow-up)', A: 98, fullMark: 150 },
  { subject: 'পণ্য সেলস (Sales)', A: 86, fullMark: 150 },
  { subject: 'লার্নিং (Learning)', A: 130, fullMark: 150 },
  { subject: 'টিম মেম্বারশিপ', A: 110, fullMark: 150 },
  { subject: 'ধারাবাহিকতা', A: 140, fullMark: 150 },
];

const pieData = [
  { name: 'সক্রিয়', value: 400 },
  { name: 'অপেক্ষমাণ', value: 300 },
  { name: 'নিষ্ক্রিয়', value: 300 },
];

const COLORS = ['#008D36', '#D4AF37', '#E21F26'];

export const Analytics = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState('');

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          data: { invites: 45, followUps: 20, sales: 5000, teamActivity: 75, streak: 12 },
          goal: "Diamond Level achieving in 3 months"
        }),
      });
      const data = await res.json();
      setAnalysis(data.analysis);
    } catch (error) {
      console.error(error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{BN.aiAnalytics}</h1>
          <p className="text-gray-400 text-sm">আপনার বিজনেসের গভীর বিশ্লেষণ এবং এআই এর মতামত।</p>
        </div>
        <div className="flex gap-3">
           <button className="glass px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-white/5 transition-all text-sm">
              <Download className="w-4 h-4" />
              পিডিএফ রিপোর্ট
           </button>
           <button 
             onClick={handleRunAnalysis}
             disabled={isAnalyzing}
             className="bg-gold text-black px-6 py-2 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-gold/20"
           >
              {isAnalyzing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              এআই বিশ্লেষণ রান করুন
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
         {/* Radar Performance Chart */}
         <div className="glass p-8 rounded-[2.5rem] space-y-6">
            <h3 className="text-xl font-bold flex items-center gap-3">
               <Layers className="w-5 h-5 text-gold" />
               সার্বিক স্কিল ম্যাট্রিক্স
            </h3>
            <div className="h-[350px] w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                    <PolarGrid stroke="#ffffff10" />
                    <PolarAngleAxis dataKey="subject" stroke="#ffffff60" fontSize={10} />
                    <Radar
                      name="Skills"
                      dataKey="A"
                      stroke="#D4AF37"
                      fill="#D4AF37"
                      fillOpacity={0.6}
                    />
                  </RadarChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* AI Analysis Result */}
         <div className="glass p-8 rounded-[2.5rem] relative overflow-hidden bg-gradient-to-br from-gold/5 to-transparent border-gold/10">
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-xl font-bold flex items-center gap-3">
                  <Sparkles className="w-6 h-6 text-gold animate-pulse" />
                  এআই বিজনেস রিভিউ
               </h3>
               <div className="text-[10px] font-bold text-gray-500 uppercase tracking-widest bg-white/5 px-2 py-1 rounded">
                  আপডেটেড: ৫ মিনিট আগে
               </div>
            </div>

            <div className="space-y-6">
               {isAnalyzing ? (
                  <div className="space-y-4 animate-pulse">
                     <div className="h-4 bg-white/5 rounded w-3/4" />
                     <div className="h-4 bg-white/5 rounded w-full" />
                     <div className="h-4 bg-white/5 rounded w-5/6" />
                     <div className="h-4 bg-white/5 rounded w-2/3" />
                  </div>
               ) : analysis ? (
                  <div className="prose prose-invert max-w-none text-sm leading-relaxed text-gray-300 font-sans whitespace-pre-wrap">
                     {analysis}
                  </div>
               ) : (
                  <div className="py-12 text-center space-y-4 opacity-40">
                     <FileText className="w-12 h-12 mx-auto" />
                     <p className="text-sm italic">বিশ্লেষণ শুরু করতে উপরের বাটনে ক্লিক করুন।</p>
                  </div>
               )}
            </div>

            {analysis && (
              <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
                 <div className="p-4 rounded-2xl bg-dxn-green/10 border border-dxn-green/20">
                    <p className="text-[10px] uppercase font-bold text-dxn-green mb-1">সবচেয়ে শক্তিশালী দিক</p>
                    <p className="text-xs font-bold font-sans">ধারাবাহিকতা (Streak: ১২ দিন)</p>
                 </div>
                 <div className="p-4 rounded-2xl bg-dxn-red/10 border border-dxn-red/20">
                    <p className="text-[10px] uppercase font-bold text-dxn-red mb-1">উন্নতি প্রয়োজন</p>
                    <p className="text-xs font-bold font-sans">ফলো-আপ কনভার্সন রেট</p>
                 </div>
              </div>
            )}
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="glass p-8 rounded-[2rem] space-y-6">
            <h3 className="text-lg font-bold flex items-center gap-3">
               <PieChartIcon className="w-5 h-5 text-blue-500" />
               টিম ডিস্ট্রিবিউশন
            </h3>
            <div className="h-[200px]">
               <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
               </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-2 text-[10px] font-bold text-center">
               <div className="text-dxn-green">সক্রিয় ৪০%</div>
               <div className="text-gold">ওয়েটিং ৩০%</div>
               <div className="text-dxn-red">স্টপ ৩০%</div>
            </div>
         </div>

         <div className="md:col-span-2 glass p-8 rounded-[2rem] space-y-6 relative overflow-hidden bg-gradient-to-r from-blue-500/5 to-transparent">
            <h3 className="text-lg font-bold flex items-center gap-3">
               <Target className="w-5 h-5 text-blue-500" />
               ফিউচার প্রেডিকশন (Income)
            </h3>
            <div className="space-y-8 py-4">
               <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 uppercase font-bold">পরবর্তী ৩ মাসের লক্ষ্য</p>
                    <p className="text-3xl font-bold gold-text leading-tight mt-1">৳ ৮০,০০০ - ১,২০,০০০</p>
                  </div>
                  <div className="p-4 rounded-3xl gold-gradient text-black flex flex-col items-center">
                     <TrendingUp className="w-6 h-6" />
                     <span className="text-[10px] font-bold">+৪৫%</span>
                  </div>
               </div>
               
               <div className="space-y-4">
                  <div className="flex justify-between text-xs">
                     <span className="text-gray-400">স্বপ্নপূরণের পথে...</span>
                     <span className="font-bold text-gold">৬৫%</span>
                  </div>
                  <div className="h-3 w-full bg-white/5 rounded-full overflow-hidden p-0.5 border border-white/10">
                     <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '65%' }}
                        className="h-full rounded-full gold-gradient shadow-[0_0_10px_rgba(212,175,55,0.5)]" 
                     />
                  </div>
                  <p className="text-xs text-right text-gray-500 italic">"টিমের মেম্বার ডাবলিং রেশিও ঠিক থাকলে এই ইনকাম নিশ্চিত।"</p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};
