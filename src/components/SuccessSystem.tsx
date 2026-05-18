import React, { useState, useEffect } from 'react';
import { 
  Moon, 
  Sun, 
  Zap, 
  CheckCircle2, 
  Circle, 
  Award, 
  Calendar,
  ChevronRight,
  Sparkles,
  BookOpen,
  Coffee,
  Heart,
  Target
} from 'lucide-react';
import { BN } from '../constants';
import { db, auth } from '../firebase';
import { doc, getDoc, setDoc, onSnapshot, Timestamp } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const SuccessSystem = () => {
  const [activeTab, setActiveTab] = useState<'morning' | 'night'>('morning');
  const [dailyData, setDailyData] = useState<any>({
    morning: [],
    business: [],
    night: []
  });
  const [loading, setLoading] = useState(true);

  const todayId = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!auth.currentUser) return;
    const docRef = doc(db, 'success_logs', `${auth.currentUser.uid}_${todayId}`);
    
    const unsubscribe = onSnapshot(docRef, (docSnap) => {
      if (docSnap.exists()) {
        setDailyData(docSnap.data());
      } else {
        // Initial state for the day
        setDailyData({
          morning: morningTasks.map(t => ({ ...t, completed: false })),
          business: businessTasks.map(t => ({ ...t, completed: false })),
          night: nightTasks.map(t => ({ ...t, completed: false })),
          lastUpdated: Timestamp.now()
        });
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const toggleTask = async (section: string, index: number) => {
    if (!auth.currentUser) return;
    const newData = { ...dailyData };
    newData[section][index].completed = !newData[section][index].completed;
    newData.lastUpdated = Timestamp.now();
    
    await setDoc(doc(db, 'success_logs', `${auth.currentUser.uid}_${todayId}`), newData);
  };

  const morningTasks = [
    { title: 'সকালের ধ্যান/প্রার্থনা', desc: 'মাইন্ডসেট ক্লিয়ার করুন', icon: 'Heart', time: '৫-১০ মি.' },
    { title: 'আজকের লক্ষ্য নির্ধারণ', desc: '৩টি গুরুত্বপূর্ণ কাজ ঠিক করুন', icon: 'Target', time: '৫ মি.' },
    { title: 'লার্নিং সেশন', desc: 'বই পড়া বা ট্রেনিং ভিডিও', icon: 'BookOpen', time: '১৫ মি.' },
    { title: 'সকালের কফি/চা এবং প্ল্যানিং', desc: 'শান্ত মাথায় দিন শুরু করুন', icon: 'Coffee', time: '১০ মি.' },
  ];

  const nightTasks = [
    { title: 'দিনের কৃতজ্ঞতা লিখে রাখা', desc: '৩টি ভালো লাগার মুহূর্ত', icon: 'Sparkles', time: '৫ মি.' },
    { title: 'আগামীকালের টু-ডু লিস্ট', desc: 'আগাম প্রস্তুতি নিন', icon: 'Calendar', time: '৫ মি.' },
    { title: 'টিম মোটিভেশন', desc: 'গ্রুপে পজিটিভ বার্তা দিন', icon: 'Zap', time: '৫ মি.' },
  ];

  const businessTasks = [
    { label: '১০ জন নতুন মানুষের সাথে যোগাযোগ', points: 50 },
    { label: '৫টি ফলো-আপ কল করা', points: 30 },
    { label: 'পণ্য সম্পর্কে ১টি পোস্ট বা ভিডিও দেওয়া', points: 20 },
    { label: 'টিম মেম্বারদের সাথে আপডেট শেয়ার করা', points: 20 },
  ];

  const getIcon = (name: string) => {
    switch (name) {
      case 'Heart': return Heart;
      case 'Target': return Target;
      case 'BookOpen': return BookOpen;
      case 'Coffee': return Coffee;
      case 'Sparkles': return Sparkles;
      case 'Calendar': return Calendar;
      case 'Zap': return Zap;
      default: return Circle;
    }
  };

  const calculateProgress = () => {
    const total = (dailyData.morning?.length || 0) + (dailyData.business?.length || 0) + (dailyData.night?.length || 0);
    if (total === 0) return 0;
    const completed = 
      (dailyData.morning?.filter((t: any) => t.completed).length || 0) + 
      (dailyData.business?.filter((t: any) => t.completed).length || 0) + 
      (dailyData.night?.filter((t: any) => t.completed).length || 0);
    return Math.round((completed / total) * 100);
  };

  if (loading) return <div className="py-20 text-center">লোড হচ্ছে...</div>;

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-20">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold gold-text uppercase tracking-tight">ডেইলি সাকসেস সিস্টেম</h1>
        <p className="text-gray-400">প্রতিটি দিনকে সাফল্যের সাথে সাজান।</p>
      </div>

      <div className="flex glass p-1 rounded-2xl max-w-sm mx-auto">
        <button 
          onClick={() => setActiveTab('morning')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all",
            activeTab === 'morning' ? "gold-gradient text-black" : "text-gray-400 hover:text-white"
          )}
        >
          <Sun className="w-5 h-5" />
          সকাল
        </button>
        <button 
          onClick={() => setActiveTab('night')}
          className={cn(
            "flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all",
            activeTab === 'night' ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/30" : "text-gray-400 hover:text-white"
          )}
        >
          <Moon className="w-5 h-5" />
          রাত
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Routine Section */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-3 text-gold">
             {activeTab === 'morning' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
             {activeTab === 'morning' ? 'মরনিং রুটিন' : 'নাইট রিভিউ'}
          </h3>
          <div className="space-y-4">
            {(activeTab === 'morning' ? dailyData.morning : dailyData.night).map((task: any, i: number) => {
              const Icon = getIcon(task.icon);
              return (
                <motion.div 
                  key={i}
                  layout
                  onClick={() => toggleTask(activeTab, i)}
                  className={cn(
                    "glass p-5 rounded-2xl flex items-center gap-4 group cursor-pointer transition-all",
                    task.completed ? "opacity-50 border-dxn-green/30" : "hover:border-gold/30"
                  )}
                >
                  <div className={cn(
                    "p-3 rounded-xl transition-all",
                    task.completed ? "bg-dxn-green text-black" : "bg-white/5 text-gold group-hover:bg-gold group-hover:text-black"
                  )}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className={cn("font-bold text-sm", task.completed && "line-through")}>{task.title}</h4>
                    <p className="text-xs text-gray-500">{task.desc}</p>
                  </div>
                  <div className="text-[10px] font-bold opacity-40 px-2 py-1 border border-white/10 rounded-lg">
                    {task.time}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Business Checklist */}
        <div className="glass p-8 rounded-[2rem] h-fit">
          <div className="flex items-center justify-between mb-8">
             <h3 className="text-xl font-bold">আজকের বিজনেস টাস্ক</h3>
             <div className="text-xs font-bold text-dxn-green bg-dxn-green/10 px-3 py-1 rounded-full border border-dxn-green/20">
                লাইভ ট্র্যাকিং
             </div>
          </div>
          
          <div className="space-y-6">
            {dailyData.business?.map((task: any, index: number) => (
              <div 
                key={index} 
                onClick={() => toggleTask('business', index)}
                className="flex items-start gap-4 group cursor-pointer"
              >
                <div className={cn(
                  "mt-1 w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all",
                  task.completed ? "bg-dxn-green border-dxn-green" : "border-white/20 group-hover:border-gold"
                )}>
                  {task.completed && <CheckCircle2 className="w-4 h-4 text-black" />}
                </div>
                <div className="flex-1">
                  <p className={cn("text-sm transition-all font-medium", task.completed ? "text-gray-500 line-through" : "text-white")}>
                    {task.label}
                  </p>
                  <p className="text-[10px] text-gold font-bold mt-1 uppercase tracking-widest">+{task.points} XP</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
             <div className="flex justify-between text-sm">
                <span className="text-gray-400">ব্যক্তিগত প্রগ্রেস</span>
                <span className="font-bold">{calculateProgress()}%</span>
             </div>
             <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${calculateProgress()}%` }}
                  className="h-full gold-gradient rounded-full" 
                />
             </div>
             <p className="text-[10px] text-center text-gray-500 italic mt-4">
               "প্রতিদিনের ছোট ছোট জয়গুলোই বড় সাফল্যের মূল।"
             </p>
          </div>
        </div>
      </div>
      
      {/* AI Success Motivation */}
      <div className="glass p-8 rounded-[2.5rem] border-gold/20 bg-gradient-to-br from-gold/5 to-transparent relative overflow-hidden text-center">
         <Sparkles className="w-10 h-10 text-gold mx-auto mb-4 animate-bounce" />
         <h3 className="text-2xl font-bold mb-3 italic">"লিডাররা প্রতিদিনের পরিকল্পনা নিয়ে যুদ্ধক্ষেত্রে নামে।"</h3>
         <p className="text-gray-400 text-sm italic">- DXN এআই কোচ</p>
         <div className="mt-8 grid grid-cols-2 gap-4 max-w-sm mx-auto">
            <div className="p-4 rounded-3xl bg-white/5 border border-white/10">
               <p className="text-2xl font-bold text-gold">৭</p>
               <p className="text-[10px] uppercase font-bold text-gray-500">দিন স্ট্রীক</p>
            </div>
            <div className="p-4 rounded-3xl bg-white/5 border border-white/10">
               <p className="text-2xl font-bold text-dxn-green">১২৫০</p>
               <p className="text-[10px] uppercase font-bold text-gray-500">মোট XP</p>
            </div>
         </div>
      </div>
    </div>
  );
};
