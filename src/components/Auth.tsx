import React, { useState } from 'react';
import { 
  LogIn, 
  ShieldCheck, 
  TrendingUp, 
  Globe, 
  ChevronRight,
  Users,
  Award,
  Zap,
  Globe2
} from 'lucide-react';
import { BN } from '../constants';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../firebase';
import { motion } from 'motion/react';

export const Auth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/popup-blocked') {
        setError('পপ-আপ ব্লক করা হয়েছে। দয়া করে ব্রাউজারের পপ-আপ এলাউ করুন অথবা অ্যাপটি নতুন ট্যাবে ওপেন করুন।');
      } else if (err.code === 'auth/unauthorized-domain') {
        setError('এই ডোমেইনটি অথরাইজড নয়। দয়া করে ফায়ারবেস কনসোলে এই ডোমেইনটি অ্যাড করুন।');
      } else {
        setError('লগইন করতে সমস্যা হয়েছে। আবার চেষ্টা করুন। (' + err.message + ')');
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
          className="glass p-10 lg:p-14 rounded-[3rem] border-white/10 relative shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        >
          <div className="absolute top-0 right-0 p-8">
             <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-lg border border-white/10">
                <ShieldCheck className="w-3 h-3 text-dxn-green" />
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">সেকিউর এক্সেস</span>
             </div>
          </div>

          <div className="space-y-10 text-center">
            <div className="space-y-3">
              <h3 className="text-3xl font-bold leading-tight">অপারেটিং সিস্টেমে <br />প্রবেশ করুন</h3>
              <p className="text-gray-400">আপনার গেম-চেঞ্জিং জার্নি এখন শুরু।</p>
            </div>

            <div className="space-y-4">
              <button 
                onClick={handleLogin}
                disabled={loading}
                className="w-full group bg-white text-black py-5 rounded-[2rem] font-bold text-lg flex items-center justify-center gap-4 hover:bg-gold hover:shadow-[0_20px_40px_rgba(212,175,55,0.2)] transition-all relative overflow-hidden"
              >
                {loading ? (
                  <div className="w-6 h-6 border-4 border-black border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <img src="https://www.google.com/favicon.ico" className="w-6 h-6" />
                    গুগল দিয়ে শুরু করুন
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              {error && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-2xl bg-dxn-red/10 border border-dxn-red/20 text-dxn-red text-sm font-medium"
                >
                  {error}
                  <p className="text-[10px] mt-2 opacity-70">টিপস: অ্যাপটি নতুন ট্যাবে ওপেন করে ট্রাই করুন।</p>
                </motion.div>
              )}
            </div>

            <div className="space-y-8 pt-6">
               <div className="flex items-center gap-4 text-gray-600">
                  <div className="h-[1px] flex-1 bg-white/10" />
                  <span className="text-xs font-bold uppercase tracking-widest">বৈশিষ্ট্যসমূহ</span>
                  <div className="h-[1px] flex-1 bg-white/10" />
               </div>

               <div className="space-y-4">
                  {[
                    { icon: TrendingUp, label: 'রিয়েল-টাইম বিজনেস অ্যানালিটিক্স' },
                    { icon: Users, label: 'অ্যাডভান্সড টিম ম্যানেজমেন্ট' },
                    { icon: Zap, label: 'এআই-পাওয়ার্ড মেন্টরশিপ' },
                  ].map((feat, i) => (
                    <div key={i} className="flex items-center gap-4 text-left">
                       <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center text-gold">
                          <feat.icon className="w-4 h-4" />
                       </div>
                       <span className="text-sm font-medium text-gray-300">{feat.label}</span>
                    </div>
                  ))}
               </div>
            </div>

            <p className="text-[10px] text-gray-500 uppercase tracking-widest pt-6">
               © ২০২৪ {BN.appName} • সকল স্বত্ব সংরক্ষিত
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
