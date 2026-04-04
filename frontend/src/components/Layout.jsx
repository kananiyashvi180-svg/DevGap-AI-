import { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import axios from 'axios';
import {
  RiDashboardLine, RiDashboardFill, RiPsychotherapyLine, RiPsychotherapyFill,
  RiBrainLine, RiBrainFill, RiShieldFlashLine, RiShieldFlashFill,
  RiGithubLine, RiGithubFill, RiFileTextLine, RiFileTextFill,
  RiRoadMapLine, RiRoadMapFill, RiLineChartLine, RiBarChartFill,
  RiUserLine, RiUserFill, RiLogoutBoxFill, RiSparklingLine, RiSparklingFill
} from 'react-icons/ri';

const icons = {
  '/dashboard': { icon: RiDashboardLine, active: RiDashboardFill, label: 'Dashboard' },
  '/mentor-mode': { icon: RiPsychotherapyLine, active: RiPsychotherapyFill, label: 'Mentor Mode', badge: 'NEW' },
  '/career-intent': { icon: RiBrainLine, active: RiBrainFill, label: 'Intent Engine' },
  '/career-decision': { icon: RiShieldFlashLine, active: RiShieldFlashFill, label: 'Career Decision' },
  '/github': { icon: RiGithubLine, active: RiGithubFill, label: 'GitHub Analyzer' },
  '/resume': { icon: RiFileTextLine, active: RiFileTextFill, label: 'Resume Upload' },
  '/roadmap': { icon: RiRoadMapLine, active: RiRoadMapFill, label: 'Elite Roadmap', badge: 'NEW' },
  '/trends': { icon: RiLineChartLine, active: RiBarChartFill, label: 'Job Trends' },
  '/profile': { icon: RiUserLine, active: RiUserFill, label: 'Profile' }
};

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { path: '/dashboard' },
    { path: '/mentor-mode' },
    { path: '/career-intent' },
    { path: '/career-decision' },
    { path: '/github' },
    { path: '/resume' },
    { path: '/roadmap' },
    { path: '/trends' },
    { path: '/profile' }
  ];

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div className="flex h-screen bg-[#0b0f17] text-white font-inter overflow-hidden">
      {/* 🚀 SLIM PREMIUM SIDEBAR - SAAS STANDARD */}
      <aside className="w-72 bg-[#090c12] border-r border-white/5 flex flex-col h-full flex-shrink-0 z-50">
        <div className="h-24 flex items-center px-10">
          <Link to="/dashboard" className="flex items-center gap-3 group">
             <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] flex items-center justify-center shadow-lg shadow-purple-900/20 group-hover:scale-105 transition-transform">
                <RiSparklingFill className="text-white text-xl" />
             </div>
             <div className="flex flex-col">
               <span className="text-[15px] font-black tracking-tight text-white leading-none">DevGap AI</span>
               <span className="text-[10px] text-[#6b7280] font-bold uppercase tracking-[0.2em] mt-1.5 opacity-60">Career Intelligence</span>
             </div>
          </Link>
        </div>

        <nav className="flex-1 px-5 py-4 space-y-1.5 overflow-y-auto custom-scrollbar">
          {navItems.map((item) => {
            const config = icons[item.path];
            if (!config) return null;
            const isActive = location.pathname === item.path;
            const Icon = isActive ? config.active : config.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3.5 px-5 py-3 rounded-xl text-[13px] transition-all duration-250 group relative ${
                  isActive 
                    ? 'bg-purple-500/10 text-white font-bold border border-purple-500/10 shadow-[0_4px_12px_rgba(139,92,246,0.1)]' 
                    : 'text-[#9ca3af] hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={20} className={`${isActive ? 'text-purple-400' : 'text-[#4b5563] group-hover:text-purple-400'} transition-colors`} />
                <span className="tracking-tight">{config.label}</span>
                {config.badge && (
                  <span className={`ml-auto text-[8px] font-black tracking-widest px-1.5 py-0.5 rounded-md ${isActive ? 'bg-purple-600 text-white' : 'bg-white/10 text-purple-400'}`}>
                    {config.badge}
                  </span>
                )}
                {/* Subtle active glow indicator */}
                {isActive && <div className="absolute left-0 w-1 h-5 bg-purple-500 rounded-r-full shadow-[0_0_10px_rgba(139,92,246,0.8)]" />}
              </Link>
            );
          })}
        </nav>

        {/* 👤 BOTTOM USER CARD - SCREENSHOT SYNC */}
        <div className="p-6 border-t border-white/5 bg-[#090c12]/20">
          <div className="p-4 bg-white/5 rounded-2xl flex items-center gap-4 group hover:bg-white/10 transition-all cursor-pointer">
             <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center font-black text-sm text-white shadow-lg ring-1 ring-white/10">
                  {user?.name?.[0].toUpperCase() || 'G'}
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-[#090c12] rounded-full" />
             </div>
             <div className="flex-1 min-w-0">
                <p className="text-[13px] font-black text-white truncate leading-none">{user?.name || 'Guest User'}</p>
                <p className="text-[10px] text-[#6b7280] truncate mt-1.5 font-medium">{user?.email || 'admin@devgap.ai'}</p>
             </div>
             <button onClick={handleLogout} className="text-[#4b5563] group-hover:text-red-400 p-2 hover:bg-red-500/10 rounded-lg transition-all ml-1">
                <RiLogoutBoxFill size={18} />
             </button>
          </div>
        </div>
      </aside>

      {/* 🏙️ MAIN VIEWPORT */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <main className="flex-1 overflow-y-auto p-10 md:p-14 custom-scrollbar fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
