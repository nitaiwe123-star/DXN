import React, { useState, useEffect } from 'react';
import { auth, db } from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { CRM } from './components/CRM';
import { Team } from './components/Team';
import { Habits } from './components/Habits';
import { Marketing } from './components/Marketing';
import { Analytics } from './components/Analytics';
import { Auth } from './components/Auth';
import { SuccessSystem } from './components/SuccessSystem';
import { BN } from './constants';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { View } from './types';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          // Ensure user doc exists
          const userRef = doc(db, 'users', user.uid);
          const userDoc = await getDoc(userRef);
          if (!userDoc.exists()) {
            await setDoc(userRef, {
              uid: user.uid,
              displayName: user.displayName,
              email: user.email,
              photoURL: user.photoURL,
              rank: 'Distributor',
              xp: 0,
              level: 1,
              streakCount: 0,
              createdAt: new Date().toISOString()
            });
          }
        } catch (error: any) {
          if (error.code === 'unavailable' || error.message?.includes('offline')) {
            console.warn("Firestore entry: working offline.");
          } else {
            console.error("Firestore error:", error);
          }
          // If offline, we can still set the user so they see the UI
          // Firestore will sync data once back online
        }
        setUser(user);
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => {
      unsubscribe();
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-premium-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-gold"></div>
      </div>
    );
  }

  if (!user) {
    return <Auth />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'crm': return <CRM />;
      case 'team': return <Team />;
      case 'habits': return <Habits />;
      case 'marketing': return <Marketing />;
      case 'analytics': return <Analytics />;
      case 'success': return <SuccessSystem />;
      default: return <Dashboard />;
    }
  };

  return (
    <>
      {isOffline && (
        <div className="fixed top-0 left-0 right-0 bg-dxn-red text-white py-1 px-4 text-center text-xs font-bold z-[100] animate-pulse">
          আপনি বর্তমানে অফলাইনে আছেন। কিছু ফিচার কাজ নাও করতে পারে।
        </div>
      )}
      <Layout currentView={currentView} setView={setCurrentView} user={user}>
        {renderView()}
      </Layout>
    </>
  );
}
