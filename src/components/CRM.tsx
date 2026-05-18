import React, { useState, useEffect } from 'react';
import { 
  History, 
  Plus, 
  Search, 
  UserPlus, 
  MessageCircle, 
  Phone, 
  MoreVertical,
  Filter,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { BN } from '../constants';
import { db, auth } from '../firebase';
import { collection, query, where, onSnapshot, addDoc, orderBy, Timestamp } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const CRM = () => {
  const [prospects, setProspects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newProspect, setNewProspect] = useState({ name: '', phone: '', status: 'New Lead', notes: '' });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!auth.currentUser) return;
    const q = query(
      collection(db, 'prospects'),
      where('ownerId', '==', auth.currentUser.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setProspects(data);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleAddProspect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser || !newProspect.name) return;
    setIsSaving(true);
    try {
      await addDoc(collection(db, 'prospects'), {
        ...newProspect,
        ownerId: auth.currentUser.uid,
        createdAt: Timestamp.now(),
        lastFollowUp: null,
      });
      setNewProspect({ name: '', phone: '', status: 'New Lead', notes: '' });
      setIsAddModalOpen(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSaving(false);
    }
  };

  const statusOptions = [
    { value: 'New Lead', label: BN.newLead },
    { value: 'Interested', label: BN.interested },
    { value: 'Follow-up Needed', label: BN.followUpNeeded },
    { value: 'Ready to Join', label: BN.readyToJoin },
    { value: 'Customer', label: BN.customer },
    { value: 'Team Member', label: BN.teamMember },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New Lead': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'Interested': return 'bg-dxn-green/10 text-dxn-green border-dxn-green/20';
      case 'Follow-up Needed': return 'bg-gold/10 text-gold border-gold/20';
      case 'Ready to Join': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'Team Member': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const filteredProspects = prospects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.phone?.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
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
              className="relative w-full max-w-lg glass p-8 rounded-[2.5rem] border-gold/20"
            >
              <h2 className="text-2xl font-bold mb-6 gold-text text-center">নতুন প্রসপেক্ট যুক্ত করুন</h2>
              <form onSubmit={handleAddProspect} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase ml-1">নাম *</label>
                  <input 
                    required
                    value={newProspect.name}
                    onChange={e => setNewProspect({...newProspect, name: e.target.value})}
                    type="text" 
                    placeholder="পুরো নাম লিখুন" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-gold/50 transition-all font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase ml-1">ফোন নাম্বার</label>
                  <input 
                    value={newProspect.phone}
                    onChange={e => setNewProspect({...newProspect, phone: e.target.value})}
                    type="tel" 
                    placeholder="০১xxxxxxxxx" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-gold/50 transition-all font-sans"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase ml-1">স্ট্যাটাস</label>
                  <select 
                    value={newProspect.status}
                    onChange={e => setNewProspect({...newProspect, status: e.target.value})}
                    className="w-full bg-premium-black border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-gold/50 transition-all font-sans"
                  >
                    {statusOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase ml-1">নোটস</label>
                  <textarea 
                    value={newProspect.notes}
                    onChange={e => setNewProspect({...newProspect, notes: e.target.value})}
                    placeholder="কিছু কথা লিখে রাখুন..." 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 h-24 outline-none focus:border-gold/50 transition-all font-sans resize-none"
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button 
                    type="button" 
                    onClick={() => setIsAddModalOpen(false)}
                    className="flex-1 py-3 rounded-xl bg-white/5 font-bold hover:bg-white/10 transition-all"
                  >
                    বাতিল
                  </button>
                  <button 
                    type="submit" 
                    disabled={isSaving}
                    className="flex-1 py-3 rounded-xl gold-gradient text-black font-bold hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {isSaving ? 'সেভ হচ্ছে...' : 'সেভ করুন'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{BN.crm}</h1>
          <p className="text-gray-400 text-sm">আপনার সম্ভাব্য পার্টনারদের তালিকা ম্যানেজ করুন।</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-gold hover:bg-gold-hover text-black px-6 py-3 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
        >
          <UserPlus className="w-5 h-5" />
          নতুন অ্যাড করুন
        </button>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         <div className="glass p-4 rounded-2xl">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-1">মোট প্রসপেক্ট</p>
            <p className="text-2xl font-bold">{prospects.length}</p>
         </div>
         <div className="glass p-4 rounded-2xl">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-1">ফলো-আপ দরকার</p>
            <p className="text-2xl font-bold text-gold">১২</p>
         </div>
         <div className="glass p-4 rounded-2xl">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-1">ক্লোজিং পেন্ডিং</p>
            <p className="text-2xl font-bold text-dxn-green">৫</p>
         </div>
         <div className="glass p-4 rounded-2xl">
            <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-1">নতুন লিড</p>
            <p className="text-2xl font-bold text-blue-500">৮</p>
         </div>
      </div>

      {/* Filter Bar */}
      <div className="glass p-3 rounded-2xl flex items-center gap-4">
         <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="নাম বা ফোন নাম্বার দিয়ে খুঁজুন..." 
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2 outline-none focus:border-gold/50 transition-all font-sans"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
         <button className="p-2 hover:bg-white/5 rounded-xl border border-white/10">
            <Filter className="w-5 h-5" />
         </button>
      </div>

      {/* Prospect List */}
      <div className="space-y-4">
        {loading ? (
           <div className="py-10 text-center text-gray-500">লোড হচ্ছে...</div>
        ) : filteredProspects.length === 0 ? (
           <div className="py-20 glass rounded-[2rem] text-center space-y-4">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                 <Search className="w-8 h-8 text-gray-600" />
              </div>
              <p className="text-gray-400">কোনো প্রসপেক্ট পাওয়া যায়নি।</p>
           </div>
        ) : (
          filteredProspects.map((p) => (
            <motion.div 
              layout
              key={p.id}
              className="glass p-6 rounded-[2rem] flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-gold/30 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center text-gold text-xl font-bold">
                  {p.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-lg">{p.name}</h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-gray-400">
                    <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {p.phone || 'N/A'}</span>
                    <span className={cn("px-2 py-0.5 rounded-lg text-[10px] uppercase font-bold border", getStatusColor(p.status))}>
                      {BN[p.status.toLowerCase().replace(/\s+/g, '')] || p.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                 <div className="hidden md:block text-right mr-4">
                    <p className="text-xs text-gray-500 mb-1">পরবর্তী ফলো-আপ</p>
                    <div className="flex items-center gap-2 text-sm text-gold font-medium">
                       <Calendar className="w-4 h-4" />
                       মে ২০, ২০২৪
                    </div>
                 </div>
                 <div className="flex gap-2">
                    <button className="p-3 rounded-xl bg-dxn-green/20 text-dxn-green hover:bg-dxn-green hover:text-black transition-all">
                      <MessageCircle className="w-5 h-5" />
                    </button>
                    <button className="p-3 rounded-xl bg-blue-500/20 text-blue-500 hover:bg-blue-500 hover:text-black transition-all">
                      <Phone className="w-5 h-5" />
                    </button>
                    <button className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10">
                       <History className="w-5 h-5" />
                    </button>
                 </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};
