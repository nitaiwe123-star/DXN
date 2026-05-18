import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Award, 
  Flame, 
  Target, 
  ArrowUpRight,
  Sparkles,
  Zap,
  CheckCircle,
  MessageSquare
} from 'lucide-react';
import { BN } from '../constants';
import { motion } from 'motion/react';

const statsData = [
  { name: 'Sat', invites: 40, sales: 24, team: 12 },
  { name: 'Sun', invites: 30, sales: 13, team: 8 },
  { name: 'Mon', invites: 20, sales: 38, team: 15 },
  { name: 'Tue', invites: 27, sales: 39, team: 20 },
  { name: 'Wed', invites: 58, sales: 48, team: 25 },
  { name: 'Thu', invites: 23, sales: 38, team: 18 },
  { name: 'Fri', invites: 34, sales: 43, team: 22 },
];

const StatCard = ({ label, value, trend, icon: Icon, color }: any) => (
  <motion.div 
    whileHover={{ scale: 1.02 }}
    className="glass p-6 rounded-3xl relative overflow-hidden group"
  >
    <div className={`absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full blur-3xl opacity-10 bg-${color}`} />
    <div className="flex items-start justify-between">
      <div>
        <p className="text-gray-400 text-sm mb-1">{label}</p>
        <h3 className="text-3xl font-bold">{value}</h3>
        <div className="flex items-center gap-1 mt-2 text-dxn-green text-xs font-semibold">
          <ArrowUpRight className="w-3 h-3" />
          <span>{trend}</span>
          <span className="text-gray-500 font-normal">অতীতের তুলনায়</span>
        </div>
      </div>
      <div className={`p-3 rounded-2xl bg-${color}/10 border border-${color}/20 text-${color}`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  </motion.div>
);

export const Dashboard = () => {
  return (
    <div className="space-y-8 pb-10">
      {/* Hero Welcome */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold gold-text mb-2">স্বাগতম, লিডার! 🚀</h1>
          <p className="text-gray-400">আপনার আজকের বিজনেস সামারি এবং অ্যাকশন প্ল্যান এখানে।</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="glass px-6 py-4 rounded-3xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-full border-4 border-gold border-t-transparent animate-spin" />
              <div>
                <p className="text-xs text-gray-400">ধারাবাহিকতা স্কোর</p>
                <div className="flex items-center gap-2">
                   <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                   <span className="text-xl font-bold">৯২%</span>
                </div>
              </div>
           </div>
        </div>
      </div>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label={BN.activeLeads} value="২৪৮" trend="+১২%" icon={Users} color="gold" />
        <StatCard label={BN.momentum} value="৮.৫" trend="+৫%" icon={Zap} color="dxn-green" />
        <StatCard label={BN.rankProgress} value="৭৫%" trend="+২%" icon={Award} color="dxn-red" />
        <StatCard label="ডেইলি সেলস" value="৳ ৪,৫০০" trend="+১৮%" icon={TrendingUp} color="blue-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Growth Chart */}
        <div className="lg:col-span-2 glass p-8 rounded-[2rem] space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-gold" />
              বিজনেস গ্রোথ অ্যানালিটিক্স
            </h3>
            <select className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm">
              <option>এই সপ্তাহে</option>
              <option>এই মাসে</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={statsData}>
                <defs>
                  <linearGradient id="colorInvites" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#008D36" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#008D36" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="invites" stroke="#D4AF37" fillOpacity={1} fill="url(#colorInvites)" strokeWidth={3} />
                <Area type="monotone" dataKey="sales" stroke="#008D36" fillOpacity={1} fill="url(#colorSales)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Recommendations & Quick Actions */}
        <div className="space-y-8">
           <div className="glass p-8 rounded-[2rem] relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-gold shadow-[0_0_15px_rgba(212,175,55,0.5)]" />
              <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                <Sparkles className="w-6 h-6 text-gold animate-pulse" />
                স্মার্ট এআই টিপস
              </h3>
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-sm leading-relaxed">
                   "আপনার <span className="text-gold font-bold">ফলো-আপ</span> গত ৩ দিনে একটু কম। আজ ৩-৫ জনকে কল করলে টিমের মোমেন্টাম ফিরে আসবে।"
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-sm leading-relaxed">
                   "বিকেলে আপনার প্রোডাক্টিভিটি বেশি দেখা যাচ্ছে। এই সময় <span className="text-dxn-green font-bold">নতুন আমন্ত্রণ</span> করুন।"
                </div>
              </div>
              <button className="w-full mt-6 py-3 rounded-2xl bg-gold text-black font-bold flex items-center justify-center gap-2 hover:bg-gold-hover transition-all">
                ডিটেইল অ্যানালিটিক্স দেখুন
                <ArrowUpRight className="w-4 h-4" />
              </button>
           </div>

           <div className="glass p-8 rounded-[2rem]">
              <h3 className="text-xl font-bold mb-6">কুইক অ্যাকশন</h3>
              <div className="grid grid-cols-2 gap-4">
                 {[
                   { label: 'নতুন প্রস্পেক্ট', icon: Users, color: 'blue' },
                   { label: 'ডেইলি রিপোর্ট', icon: CheckCircle, color: 'green' },
                   { label: 'টিম মিটিং', icon: MessageSquare, color: 'purple' },
                   { label: 'গোল ট্র্যাকার', icon: Target, color: 'orange' },
                 ].map((action, i) => (
                   <button key={i} className="flex flex-col items-center gap-3 p-4 rounded-[1.5rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all group">
                      <div className={`p-3 rounded-xl bg-${action.color}-500/10 text-${action.color}-500 group-hover:scale-110 transition-transform`}>
                        <action.icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] uppercase tracking-wider font-bold opacity-60">{action.label}</span>
                   </button>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};
