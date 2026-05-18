import React from 'react';
import { 
  Users, 
  Crown, 
  TrendingUp, 
  AlertTriangle, 
  Zap, 
  Search,
  ChevronRight,
  ArrowUpRight,
  MessageCircle,
  Award,
  MoreVertical,
  Activity
} from 'lucide-react';
import { BN } from '../constants';
import { db, auth } from '../firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const Team = () => {
  const [activeTab, setActiveTab] = React.useState<'active' | 'inactive' | 'leaders'>('active');

  const teamData = [
    { id: 1, name: 'আব্দুল করিম', rank: 'Star Ruby', activity: 95, growth: '+12%', isConsistent: true, points: 4200 },
    { id: 2, name: 'রাহিদুল ইসলাম', rank: 'Star Agent', activity: 88, growth: '+15%', isConsistent: true, points: 3200 },
    { id: 3, name: 'মেহেদী হাসান', rank: 'Distributor', activity: 42, growth: '-5%', isConsistent: false, points: 1200 },
    { id: 4, name: 'ফাতেমা খাতুন', rank: 'Star Diamond', activity: 98, growth: '+20%', isConsistent: true, points: 5800 },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{BN.team}</h1>
          <p className="text-gray-400 text-sm">আপনার ডাউনলাইন লিডারদের পারফরম্যান্স পর্যবেক্ষণ করুন।</p>
        </div>
        <div className="flex gap-3">
           <button className="glass px-6 py-2 rounded-xl flex items-center gap-2 hover:bg-white/5 transition-all text-sm font-bold">
              <Activity className="w-4 h-4" />
              টিম অ্যানালিটিক্স
           </button>
           <button className="bg-gold text-black px-6 py-2 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-gold/20">
              <Zap className="w-5 h-5 fill-current" />
              চ্যালেঞ্জ সেট করুন
           </button>
        </div>
      </div>

      {/* Team Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         <div className="glass p-6 rounded-3xl border border-gold/10">
            <div className="flex items-center justify-between mb-4">
               <div className="p-3 rounded-xl bg-gold/10 text-gold">
                  <Users className="w-5 h-5" />
               </div>
               <span className="text-xs text-dxn-green font-bold">+৪ এই মাসে</span>
            </div>
            <p className="text-xs font-bold text-gray-500 uppercase">মোট মেম্বার</p>
            <p className="text-3xl font-bold">১৫৬</p>
         </div>
         <div className="glass p-6 rounded-3xl border border-dxn-green/10">
            <div className="flex items-center justify-between mb-4">
               <div className="p-3 rounded-xl bg-dxn-green/10 text-dxn-green">
                  <TrendingUp className="w-5 h-5" />
               </div>
               <span className="text-xs text-dxn-green font-bold">+২১%</span>
            </div>
            <p className="text-xs font-bold text-gray-500 uppercase">টিম প্রোডাক্টিভিটি</p>
            <p className="text-3xl font-bold">৭৮%</p>
         </div>
         <div className="glass p-6 rounded-3xl border border-dxn-red/10">
            <div className="flex items-center justify-between mb-4">
               <div className="p-3 rounded-xl bg-dxn-red/10 text-dxn-red">
                  <AlertTriangle className="w-5 h-5" />
               </div>
               <span className="text-xs text-dxn-red font-bold">১২ জন</span>
            </div>
            <p className="text-xs font-bold text-gray-500 uppercase">ইনঅ্যাক্টিভ মেম্বার</p>
            <p className="text-3xl font-bold text-dxn-red">২৩%</p>
         </div>
         <div className="glass p-6 rounded-3xl border border-blue-500/10">
            <div className="flex items-center justify-between mb-4">
               <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                  <Award className="w-5 h-5" />
               </div>
               <span className="text-xs text-blue-500 font-bold">২ জন</span>
            </div>
            <p className="text-xs font-bold text-gray-500 uppercase">নতুন র‍্যাঙ্ক অ্যাচিভার</p>
            <p className="text-3xl font-bold">১৫</p>
         </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-white/5 pb-1">
         {[
           { id: 'active', label: 'সক্রিয় মেম্বার', count: 120 },
           { id: 'inactive', label: 'ইনঅ্যাক্টিভ', count: 36 },
           { id: 'leaders', label: 'টপ লিডারস', count: 8 }
         ].map(tab => (
           <button 
             key={tab.id}
             onClick={() => setActiveTab(tab.id as any)}
             className={cn(
               "pb-4 px-2 text-sm font-bold transition-all relative",
               activeTab === tab.id ? "text-gold" : "text-gray-500 hover:text-white"
             )}
           >
              {tab.label}
              <span className="ml-2 text-[10px] bg-white/5 px-1.5 py-0.5 rounded-full">{tab.count}</span>
              {activeTab === tab.id && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold" />
              )}
           </button>
         ))}
      </div>

      {/* Team List */}
      <div className="space-y-4">
         <div className="glass p-3 rounded-2xl flex items-center gap-4">
            <Search className="w-5 h-5 text-gray-500 ml-4" />
            <input 
              type="text" 
              placeholder="টিম মেম্বার খুঁজুন..." 
              className="flex-1 bg-transparent border-none outline-none text-sm py-2 font-sans"
            />
         </div>

         <div className="grid grid-cols-1 gap-4">
            {teamData.map((member, i) => (
              <motion.div 
                key={member.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass p-6 rounded-[2rem] flex flex-col md:flex-row items-center gap-6 group hover:border-white/20 transition-all"
              >
                 <div className="flex items-center gap-6 flex-1 w-full">
                    <div className="relative">
                       <img src={`https://ui-avatars.com/api/?name=${member.name}&background=random`} className="w-16 h-16 rounded-2xl border-2 border-white/5 object-cover" />
                       <div className={cn(
                         "absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-premium-black flex items-center justify-center",
                         member.isConsistent ? "bg-dxn-green" : "bg-dxn-red"
                       )}>
                          {member.isConsistent ? <Zap className="w-3 h-3 text-black fill-current" /> : <AlertTriangle className="w-3 h-3 text-white" />}
                       </div>
                    </div>
                    <div className="flex-1 min-w-0">
                       <div className="flex items-center gap-2">
                          <h4 className="font-bold text-lg truncate">{member.name}</h4>
                          {member.rank === 'Star Diamond' && <Crown className="w-4 h-4 text-gold mb-1" />}
                       </div>
                       <p className="text-xs text-gold uppercase font-bold tracking-widest">{member.rank}</p>
                       <div className="flex items-center gap-3 mt-2">
                          <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden max-w-[150px]">
                             <motion.div 
                               initial={{ width: 0 }}
                               animate={{ width: `${member.activity}%` }}
                               className={cn("h-full rounded-full", member.activity > 70 ? "bg-dxn-green" : "bg-gold")}
                             />
                          </div>
                          <span className="text-[10px] font-bold opacity-40 uppercase">স্কোর: {member.activity}%</span>
                       </div>
                    </div>
                 </div>

                 <div className="flex items-center gap-12 text-center w-full md:w-auto">
                    <div>
                       <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">এই মাসের গ্রোথ</p>
                       <p className={cn("font-bold", member.growth.startsWith('+') ? "text-dxn-green" : "text-dxn-red")}>
                          {member.growth}
                       </p>
                    </div>
                    <div className="hidden lg:block">
                       <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">বিজনেস পয়েন্ট</p>
                       <p className="font-bold">{member.points}</p>
                    </div>
                    <div className="flex gap-2 ml-auto">
                       <button className="p-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all">
                          <MessageCircle className="w-5 h-5" />
                       </button>
                       <button className="p-3 rounded-xl bg-white/5 hover:bg-white/10">
                          <MoreVertical className="w-5 h-5" />
                       </button>
                    </div>
                 </div>
              </motion.div>
            ))}
         </div>
      </div>
      
      {/* Team Recognition Banner */}
      <div className="glass p-10 rounded-[3rem] text-center space-y-6 bg-gradient-to-t from-gold/10 to-transparent border-gold/20 relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20 pointer-events-none" />
         <div className="relative z-10 space-y-4">
            <div className="w-20 h-20 gold-gradient rounded-full flex items-center justify-center mx-auto shadow-2xl shadow-gold/30">
               <Crown className="w-10 h-10 text-black fill-black" />
            </div>
            <h3 className="text-3xl font-bold uppercase tracking-tight gold-text">টিম অফ দ্য মান্থ অ্যাওয়ার্ড</h3>
            <p className="text-gray-400 max-w-xl mx-auto">চলতি মাসে আপনার ডিরেক্ট টিম থেকে ফাতেমা খাতুন গত সপ্তাহের সেরা পারফর্মার হিসেবে নির্বাচিত হয়েছেন। তাকে অভিনন্দন জানান!</p>
            <button className="gold-gradient text-black px-10 py-4 rounded-2xl font-bold uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-gold/20 flex items-center gap-3 mx-auto">
               শুভেচ্ছা জানান
               <ArrowUpRight className="w-5 h-5" />
            </button>
         </div>
      </div>
    </div>
  );
};
