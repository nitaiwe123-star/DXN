import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Target, 
  CheckCircle2, 
  Megaphone, 
  BarChart3, 
  Settings,
  LogOut,
  Menu,
  X,
  Zap
} from 'lucide-react';
import { BN } from '../constants';
import { View } from '../types';
import { auth } from '../firebase';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  setView: (view: View) => void;
  user: any;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, setView, user }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: BN.dashboard },
    { id: 'success', icon: Zap, label: BN.morningGoals },
    { id: 'crm', icon: Users, label: BN.crm },
    { id: 'team', icon: Target, label: BN.team },
    { id: 'habits', icon: CheckCircle2, label: BN.habits },
    { id: 'marketing', icon: Megaphone, label: BN.marketing },
    { id: 'analytics', icon: BarChart3, label: BN.aiAnalytics },
  ];

  return (
    <div className="min-h-screen bg-premium-black flex text-white overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside 
        className={cn(
          "fixed inset-y-0 left-0 w-72 glass z-50 transform lg:relative lg:translate-x-0 transition-transform duration-300 ease-in-out",
          !isSidebarOpen && "-translate-x-full"
        )}
      >
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-xl gold-gradient flex items-center justify-center">
              <Zap className="text-black" />
            </div>
            <h1 className="text-xl font-bold gold-text">{BN.appName}</h1>
            <button 
              className="lg:hidden ml-auto p-2"
              onClick={() => setIsSidebarOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <nav className="flex-1 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id as View);
                  setIsSidebarOpen(false);
                }}
                className={cn(
                  "w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200",
                  currentView === item.id 
                    ? "bg-gold text-black shadow-lg shadow-gold/20" 
                    : "hover:bg-white/5 text-gray-400 hover:text-white"
                )}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-auto space-y-4 pt-6 border-t border-white/5">
            <div className="flex items-center gap-3 px-2">
              <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} className="w-10 h-10 rounded-full border border-gold/50" />
              <div className="overflow-hidden">
                <p className="font-semibold truncate">{user.displayName}</p>
                <p className="text-xs text-gray-400 capitalize">{user.rank || 'Leader'}</p>
              </div>
            </div>
            <button 
              onClick={() => auth.signOut()}
              className="w-full flex items-center gap-4 px-4 py-3 rounded-xl hover:bg-dxn-red/10 text-gray-400 hover:text-dxn-red transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">লগ আউট</span>
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 relative overflow-y-auto">
        {/* Header */}
        <header className="fixed top-0 right-0 left-0 lg:left-72 glass z-30 px-6 py-4 flex items-center justify-between lg:static lg:bg-transparent lg:backdrop-blur-none lg:border-none">
          <button 
            className="lg:hidden p-2 hover:bg-white/5 rounded-lg"
            onClick={() => setIsSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex-1 lg:flex hidden">
             <h2 className="text-xl font-semibold opacity-80">{BN[currentView] || BN.dashboard}</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="px-4 py-1.5 rounded-full bg-dxn-green/20 border border-dxn-green/30 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-dxn-green animate-pulse" />
              <span className="text-xs font-semibold text-dxn-green">লাইভ</span>
            </div>
            <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} className="w-8 h-8 rounded-full lg:hidden" />
          </div>
        </header>

        <div className="p-6 pt-24 lg:pt-6 max-w-7xl mx-auto min-h-screen">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
};
