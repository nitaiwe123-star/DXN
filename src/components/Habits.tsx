import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Plus, 
  Trophy, 
  Star, 
  TrendingUp, 
  CheckCircle2,
  Calendar,
  Zap,
  Target,
  X
} from 'lucide-react';
import { BN } from '../constants';
import { db, auth } from '../firebase';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  orderBy, 
  addDoc, 
  updateDoc, 
  doc, 
  Timestamp 
} from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const Habits = () => {
  const [habits, setHabits] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newHabit, setNewHabit] = useState({ name: '', goal: 'Daily' });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(
      collection(db, 'habits'),
      where('userId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setHabits(data);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleAddHabit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser || !newHabit.name) return;
    setIsSaving(true);
    try {
      await addDoc(collection(db, 'habits'), {
        name: newHabit.name,
        goal: newHabit.goal,
        streak: 0,
        completed: false,
        lastCompleted: null,
        userId: auth.currentUser.uid,
        createdAt: Timestamp.now(),
      });
      setNewHabit({ name: '', goal: 'Daily' });
      setIsAddModalOpen(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const toggleHabit = async (habit: any) => {
    const habitRef = doc(db, 'habits', habit.id);
    const newStatus = !habit.completed;
    try {
      await updateDoc(habitRef, {
        completed: newStatus,
        streak: newStatus ? habit.streak + 1 : Math.max(0, habit.streak - 1),
        lastCompleted: newStatus ? Timestamp.now() : habit.lastCompleted
      });
    } catch (err) {
      console.error(err);
    }
  };

  const completedCount = habits.filter(h => h.completed).length;
  const progressPercent = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0;

  const stats = [
    { label: 'আজকের হ্যাবিট স্কোর', value: `${progressPercent}%`, icon: Target, color: 'gold' },
    { label: 'মোট স্ট্রীক দিন', value: habits.reduce((acc, h) => acc + (h.streak || 0), 0), icon: Flame, color: 'orange' },
    { label: 'সক্রিয় অভ্যাস', value: habits.length, icon: Zap, color: 'blue' },
  ];

  return (
    <div className="space-y-8 pb-20">
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-md glass p-8 rounded-[2.5rem] border-gold/20"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold gold-text">অভ্যাস যোগ করুন</h2>
                <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-white/5 rounded-full">
                  <X className="w-6 h-6" />
                </button>
              </div>
              <form onSubmit={handleAddHabit} className="space-y-6">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase ml-1">অভ্যাসের নাম</label>
                  <input 
                    required
                    value={newHabit.name}
                    onChange={e => setNewHabit({...newHabit, name: e.target.value})}
                    placeholder="যেমন: বই পড়া, ব্যায়াম..." 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-gold/50 transition-all font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase ml-1">সময়কাল</label>
                  <select 
                    value={newHabit.goal}
                    onChange={e => setNewHabit({...newHabit, goal: e.target.value})}
                    className="w-full bg-premium-black border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-gold/50 transition-all font-sans"
                  >
                    <option value="Daily">প্রতিদিন</option>
                    <option value="Weekly">সাপ্তাহিক</option>
                  </select>
                </div>
                <button 
                  type="submit" 
                  disabled={isSaving}
                  className="w-full py-4 rounded-xl gold-gradient text-black font-bold shadow-xl shadow-gold/20 transition-all disabled:opacity-50"
                >
                  {isSaving ? 'সেভ হচ্ছে...' : 'সেভ করুন'}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{BN.habits}</h1>
          <p className="text-gray-400 text-sm">সাফল্যের জন্য প্রতিদিনের অভ্যাসগুলো ট্র্যাকিং করুন।</p>
        </div>
        <div className="flex gap-4">
           <button className="glass px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-white/5 transition-all text-sm">
              <Calendar className="w-4 h-4 text-gold" />
              হিস্ট্রি
           </button>
           <button 
             onClick={() => setIsAddModalOpen(true)}
             className="bg-gold text-black px-6 py-2 rounded-xl font-bold flex items-center gap-2 hover:bg-gold-hover transition-all"
           >
              <Plus className="w-5 h-5" />
              নতুন অভ্যাস
           </button>
        </div>
      </div>

      {/* Habits Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         {stats.map((stat, i) => (
           <div key={i} className="glass p-6 rounded-3xl flex items-center gap-4">
              <div className={cn("p-3 rounded-2xl bg-white/5", `text-${stat.color}`)}>
                 <stat.icon className="w-6 h-6 text-gold" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
           </div>
         ))}
      </div>

      {/* Habit Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {habits.length === 0 && !loading ? (
          <div className="col-span-full py-20 glass rounded-[2.5rem] text-center space-y-4">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto">
              <Zap className="w-10 h-10 text-gray-600" />
            </div>
            <p className="text-gray-500">এখনো কোনো অভ্যাস যোগ করা হয়নি।</p>
          </div>
        ) : (
          habits.map((habit, i) => (
            <motion.div 
              key={habit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "glass p-8 rounded-[2rem] group relative overflow-hidden transition-all",
                habit.completed ? "border-dxn-green/30" : "hover:border-gold/30"
              )}
            >
              <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => toggleHabit(habit)}
                      className={cn(
                        "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                        habit.completed ? "bg-dxn-green text-black" : "bg-white/5 text-gray-400 group-hover:bg-gold group-hover:text-black"
                      )}
                    >
                        <CheckCircle2 className="w-6 h-6" />
                    </button>
                    <div>
                        <h4 className="font-bold text-xl">{habit.name}</h4>
                        <p className="text-xs text-gray-500 uppercase tracking-widest">{habit.goal}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-1 text-orange-500">
                        <Flame className="w-5 h-5 fill-orange-500" />
                        <span className="font-bold text-lg">{habit.streak}</span>
                    </div>
                    <span className="text-[10px] font-bold text-gray-600 uppercase tracking-tighter text-right">দিন স্ট্রীক</span>
                  </div>
              </div>

              <div className="space-y-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500 font-bold">সাপ্তাহিক প্রগ্রেস</span>
                    <span className="font-bold text-dxn-green">৫/৭ দিন</span>
                  </div>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5, 6, 7].map((day) => (
                      <div 
                        key={day} 
                        className={cn(
                          "h-2 flex-1 rounded-full",
                          day <= 5 ? "bg-dxn-green" : "bg-white/5"
                        )}
                      />
                    ))}
                  </div>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-6">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-6 h-6 rounded-full bg-white/10 border border-premium-black flex items-center justify-center">
                          <Star className="w-3 h-3 text-gold" />
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => toggleHabit(habit)}
                    className={cn(
                    "px-6 py-2 rounded-xl font-bold text-sm transition-all shadow-lg active:scale-95",
                    habit.completed ? "bg-dxn-green/10 text-dxn-green hover:bg-dxn-red/10 hover:text-dxn-red" : "bg-gold text-black hover:bg-gold-hover hover:scale-105"
                  )}>
                    {habit.completed ? 'আজকের জন্য শেষ (Undo)' : 'সম্পন্ন করুন'}
                  </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Gamification Reward Card */}
      <div className="glass p-8 rounded-[2.5rem] bg-gradient-to-r from-dxn-green/10 to-transparent border-dxn-green/20 flex flex-col md:flex-row items-center gap-8">
         <div className="w-24 h-24 rounded-full bg-dxn-green/20 flex items-center justify-center border-2 border-dxn-green/30 relative">
            <Trophy className="w-12 h-12 text-dxn-green" />
            <div className="absolute inset-0 border-4 border-dxn-green border-t-transparent rounded-full animate-spin duration-[3s]" />
         </div>
         <div className="flex-1 text-center md:text-left space-y-2">
            <h3 className="text-2xl font-bold uppercase tracking-tight">সুপার সাকসেস চ্যালেঞ্জ! 🏆</h3>
            <p className="text-gray-400">টানা ১০ দিন সব হ্যাবিট সম্পন্ন করলে একটি "হ্যাবিট মাস্টার" মেডেল জিতুন।</p>
         </div>
         <div className="text-center">
            <p className="text-3xl font-bold gold-text">৭/১০</p>
            <p className="text-xs uppercase font-bold text-gray-500">বাকি দিন</p>
         </div>
      </div>
    </div>
  );
};
