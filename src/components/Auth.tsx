import React, { useState } from 'react';
import { 
  ShieldCheck, 
  TrendingUp, 
  ChevronRight,
  Users,
  Award,
  Zap,
  Globe2,
  Lock,
  Phone,
  User as UserIcon,
  ArrowLeft
} from 'lucide-react';
import { BN } from '../constants';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  updateProfile 
} from 'firebase/auth';
import { auth } from '../firebase';
import { motion, AnimatePresence } from 'motion/react';

export const Auth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSignup, setIsSignup] = useState(false);
  
  // Form States
  const [formData, setFormData] = useState({
    name: '',
    identifier: '', // Mobile or Email
    password: '',
    confirmPassword: ''
  });

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const { name, identifier, password, confirmPassword } = formData;

    // Basic Validation
    if (isSignup) {
      if (!name || !identifier || !password) {
        setError('সবগুলো ঘর পূরণ করুন।');
        setLoading(false);
        return;
      }
      if (password !== confirmPassword) {
        setError('পাসওয়ার্ড মেলেনি।');
        setLoading(false);
        return;
      }
      if (password.length < 6) {
        setError('পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।');
        setLoading(false);
        return;
      }
    } else {
      if (!identifier || !password) {
        setError('মোবাইল/ইমেইল এবং পাসওয়ার্ড দিন।');
        setLoading(false);
        return;
      }
    }

    // Process identifier: if it looks like a phone number, map it to a dummy email
    const emailIdentifier = identifier.includes('@') 
      ? identifier 
      : `${identifier.replace(/\s+/g, '')}@dxnos.com`;

    try {
      if (isSignup) {
        const userCredential = await createUserWithEmailAndPassword(auth, emailIdentifier, password);
        await updateProfile(userCredential.user, { displayName: name });
      } else {
        await signInWithEmailAndPassword(auth, emailIdentifier, password);
      }
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/user-not-found') {
        setError('এই অ্যাকাউন্টটি পাওয়া যায়নি।');
      } else if (err.code === 'auth/wrong-password') {
        setError('ভুল পাসওয়ার্ড।');
      } else if (err.code === 'auth/email-already-in-use') {
        setError('এই মোবাইল/ইমেইল দিয়ে ইতিমধ্যে অ্যাকাউন্ট খোলা হয়েছে।');
      } else if (err.code === 'auth/invalid-email') {
        setError('সঠিক মোবাইল নাম্বার বা ইমেইল দিন।');
      } else if (err.code === 'auth/too-many-requests') {
        setError('অনেকবার চেষ্টা করা হয়েছে। কিছুক্ষণ পর চেষ্টা করুন।');
      } else {
        setError('পাসওয়ার্ড বা তথ্য ভুল। আবার চেষ্টা করুন।');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-premium-black flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Cinematic Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full">
         <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-dxn-green/10 blur-[120px]" />
         <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-gold/10 blur-[120px]" />
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
      </div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Side: Branding */}
        <div className="space-y-8 text-center lg:text-left">
           <motion.div 
             initial={{ opacity: 0, y: -20 }}
             animate={{ opacity: 1, y: 0 }}
             className="flex items-center justify-center lg:justify-start gap-4"
           >
              <div className="w-16 h-16 rounded-[2rem] gold-gradient flex items-center justify-center shadow-2xl shadow-gold/20">
                 <Zap className="w-10 h-10 text-black fill-black" />
              </div>
              <div>
                <h1 className="text-4xl font-bold gold-text tracking-tight uppercase">{BN.appName}</h1>
                <div className="h-1 w-24 gold-gradient rounded-full mt-1 hidden lg:block" />
              </div>
           </motion.div>

           <motion.div 
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.2 }}
             className="space-y-6"
           >
              <h2 className="text-5xl lg:text-7xl font-extrabold leading-tight">
                আপনার বিজনেসের <br />
                <span className="gold-text">নতুন দিগন্ত</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-lg mx-auto lg:mx-0 leading-relaxed">
                 এলিট লিডারদের জন্য তৈরি এআই-পাওয়ার্ড অপারেটিং সিস্টেম। নিজের ধারাবাহিকতা বজায় রাখুন এবং টিমকে নিয়ে যান অনন্য উচ্চতায়।
              </p>
           </motion.div>

           <div className="grid grid-cols-2 gap-6 pt-4">
              {[
                { icon: Globe2, label: 'গ্লোবাল নেটওয়ার্ক', val: '১৮০+ দেশ' },
                { icon: Award, label: 'টপ র‍্যাঙ্ক গোল', val: 'সিএ (CA)' },
              ].map((item, i) => (
                <div key={i} className="glass p-4 rounded-2xl border-white/5 space-y-1">
                   <item.icon className="w-5 h-5 text-gold mb-2" />
                   <p className="text-xs text-gray-500 font-bold uppercase">{item.label}</p>
                   <p className="font-bold text-lg">{item.val}</p>
                </div>
              ))}
           </div>
        </div>

        {/* Right Side: Auth Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="glass p-8 lg:p-12 rounded-[3.5rem] border-white/10 relative shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden"
        >
          {/* Decorative gradients inside card */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 blur-3xl -mr-16 -mt-16" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-dxn-green/10 blur-3xl -ml-16 -mb-16" />

          <div className="relative z-10 space-y-8">
            <div className="text-center space-y-2">
              <h3 className="text-3xl font-bold tracking-tight">
                {isSignup ? 'অ্যাকাউন্ট তৈরি করুন' : 'লগইন করুন'}
              </h3>
              <p className="text-gray-400 text-sm">
                {isSignup ? 'আপনার নতুন যাত্রা শুরু করার জন্য তথ্য দিন।' : 'আপনার অ্যাকাউন্টে প্রবেশ করতে তথ্য দিন।'}
              </p>
            </div>

            <form onSubmit={handleAuth} className="space-y-4">
              <AnimatePresence mode="wait">
                {isSignup && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-1 overflow-hidden"
                  >
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-2 tracking-widest">পুরো নাম</label>
                    <div className="relative group">
                      <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-gold transition-colors" />
                      <input 
                        required={isSignup}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        type="text" 
                        placeholder="নাম লিখুন"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-sans"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-2 tracking-widest">মোবাইল নাম্বার বা ইমেইল</label>
                <div className="relative group">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-gold transition-colors" />
                  <input 
                    required
                    value={formData.identifier}
                    onChange={(e) => setFormData({ ...formData, identifier: e.target.value })}
                    type="text" 
                    placeholder="০১xxxxxxxxx"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-sans"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase ml-2 tracking-widest">পাসওয়ার্ড</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-gold transition-colors" />
                  <input 
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    type="password" 
                    placeholder="••••••••"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-sans"
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                {isSignup && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-1 overflow-hidden"
                  >
                    <label className="text-[10px] font-bold text-gray-400 uppercase ml-2 tracking-widest">পাসওয়ার্ড নিশ্চিত করুন</label>
                    <div className="relative group">
                      <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-gold transition-colors" />
                      <input 
                        required={isSignup}
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        type="password" 
                        placeholder="••••••••"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-gold/50 focus:bg-white/10 transition-all font-sans"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl bg-dxn-red/10 border border-dxn-red/20 text-dxn-red text-xs font-medium text-center"
                >
                  {error}
                </motion.div>
              )}

              <button 
                type="submit"
                disabled={loading}
                className="w-full py-5 rounded-2xl gold-gradient text-black font-extrabold text-lg shadow-2xl shadow-gold/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <div className="w-6 h-6 border-4 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    {isSignup ? 'অ্যাকাউন্ট তৈরি করুন' : 'লগইন করুন'}
                    <ChevronRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>

            <div className="text-center space-y-4">
              <button 
                onClick={() => {
                  setIsSignup(!isSignup);
                  setError(null);
                }}
                className="text-gray-400 text-sm hover:text-gold transition-colors"
                type="button"
              >
                {isSignup ? (
                  <span className="flex items-center gap-2 justify-center">
                    <ArrowLeft className="w-4 h-4" /> ইতিমধ্যে অ্যাকাউন্ট আছে? লগইন করুন
                  </span>
                ) : (
                  'নতুন ইউজার? অ্যাকাউন্ট তৈরি করুন'
                )}
              </button>
            </div>

            <div className="flex items-center gap-4 text-gray-600 pt-4">
              <div className="h-[1px] flex-1 bg-white/5" />
              <ShieldCheck className="w-4 h-4" />
              <div className="h-[1px] flex-1 bg-white/5" />
            </div>

            <div className="space-y-4">
              {[
                { icon: TrendingUp, label: 'রিয়েল-টাইম বিজনেস অ্যানালিটিক্স' },
                { icon: Users, label: 'অ্যাডভান্সড টিম ম্যানেজমেন্ট' },
                { icon: Zap, label: 'এআই-পাওয়ার্ড মেন্টরশিপ' },
              ].map((feat, i) => (
                <div key={i} className="flex items-center gap-3 text-left">
                  <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center text-gold">
                    <feat.icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">{feat.label}</span>
                </div>
              ))}
            </div>

            <p className="text-[10px] text-gray-500 uppercase tracking-widest text-center mt-6">
               © ২০২৪ {BN.appName} • সকল স্বত্ব সংরক্ষিত
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
