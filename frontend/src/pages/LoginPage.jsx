import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import {
  RiSparklingLine, RiEyeLine, RiEyeOffLine, RiPsychotherapyLine,
  RiGithubLine, RiFileTextLine, RiRoadMapLine, RiArrowRightLine,
  RiShieldFlashLine, RiUserHeartLine
} from 'react-icons/ri';

const FEATURES = [
  { icon: RiPsychotherapyLine, color: 'text-indigo-400', bg: 'bg-indigo-500/5', title: 'Mentor Mode', desc: 'Emotionally intelligent career coach' },
  { icon: RiGithubLine, color: 'text-violet-400', bg: 'bg-violet-500/5', title: 'GitHub Analyzer', desc: 'Deep portfolio intelligence' },
  { icon: RiFileTextLine, color: 'text-sky-400', bg: 'bg-sky-500/5', title: 'Resume AI', desc: 'Recruiter-level feedback' },
  { icon: RiRoadMapLine, color: 'text-emerald-400', bg: 'bg-emerald-500/5', title: 'Smart Roadmap', desc: 'Personalized learning path' },
];

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#0B0F14] flex relative overflow-hidden font-inter selection:bg-indigo-500/30">
      {/* 🧊 LEFT PANEL — BRANDING & INTEL */}
      <div className="hidden lg:flex lg:w-[55%] flex-col justify-between p-16 border-r border-white/5 relative z-10 bg-[#0B0F14]">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 -left-20 w-[400px] h-[400px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        {/* Logo */}
        <div className="flex items-center gap-3 animate-premium">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <RiSparklingLine className="text-xl text-white" />
          </div>
          <div>
            <h1 className="font-black text-white text-lg tracking-tight">DevGap<span className="text-indigo-400"> AI</span></h1>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Career Intelligence</p>
          </div>
        </div>

        {/* Hero Section */}
        <div className="animate-premium delay-100">
          <h2 className="text-[64px] font-black text-white leading-[1.1] tracking-tighter mb-6">
            Know your gaps.<br />
            <span className="gradient-text">Close them.</span><br />
            Get hired.
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed mb-12 max-w-md font-medium">
            The only platform that gives you <span className="text-slate-300">brutally honest</span>, AI-powered career analysis — no fluff, no false hope.
          </p>

          {/* Features Grid */}
          <div className="grid grid-cols-2 gap-4 max-w-xl">
            {FEATURES.map(({ icon: Icon, color, bg, title, desc }) => (
              <div key={title} className={`p-6 rounded-2xl ${bg} border border-white-5 hover:border-white/10 transition-all group cursor-default`}>
                <Icon className={`${color} text-2xl mb-4 group-hover:scale-110 transition-transform`} />
                <p className="text-white font-black text-sm mb-1">{title}</p>
                <p className="text-slate-500 text-xs font-medium leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Trust Quote */}
        <div className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl max-w-md animate-premium delay-200">
          <RiUserHeartLine className="text-indigo-400 mb-3" />
          <p className="text-slate-400 text-sm leading-relaxed font-medium">
            "DevGap AI told me things no one else would — and it was exactly what I needed to hear. I went from rejected to lead in 4 months."
          </p>
          <div className="flex items-center gap-2 mt-4">
             <div className="w-6 h-6 rounded-full bg-slate-800 border border-white/10" />
             <p className="text-slate-600 text-[10px] font-black uppercase tracking-widest">Beta User • Senior Engineer</p>
          </div>
        </div>
      </div>

      {/* 🚀 RIGHT PANEL — MINIMAL AUTH FORM */}
      <div className="flex-1 flex items-center justify-center p-8 relative">
        <div className="absolute top-1/2 -right-20 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="w-full max-w-[400px] animate-premium">
          {/* Mobile Logo Only */}
          <div className="text-center mb-10 lg:hidden">
             <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/20">
               <RiSparklingLine className="text-xl text-white" />
             </div>
             <h1 className="text-2xl font-black text-white tracking-tight">DevGap AI</h1>
          </div>

          <div className="premium-card p-10 relative overflow-hidden">
            <div className="mb-8">
              <h2 className="text-2xl font-black text-white tracking-tight">Welcome back</h2>
              <p className="text-slate-500 text-sm font-medium mt-1">Sign in to your career dashboard</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-500/5 border border-red-500/20 rounded-xl text-red-400 text-xs font-bold animate-premium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="label-muted">Email Address</label>
                <input
                  id="login-email"
                  type="email" required 
                  className="w-full input-premium"
                  placeholder="you@example.com"
                  value={form.email}
                  autoComplete="email"
                  onChange={e => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div>
                <label className="label-muted">Password</label>
                <div className="relative">
                  <input
                    id="login-password"
                    type={showPwd ? 'text' : 'password'} required 
                    className="w-full input-premium pr-12"
                    placeholder="••••••••"
                    value={form.password}
                    autoComplete="current-password"
                    onChange={e => setForm({ ...form, password: e.target.value })}
                  />
                  <button type="button" onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                    {showPwd ? <RiEyeOffLine size={18} /> : <RiEyeLine size={18} />}
                  </button>
                </div>
              </div>
              <button
                id="login-submit"
                type="submit" disabled={loading}
                className="w-full btn-premium flex items-center justify-center gap-2 mt-4 font-bold h-12 group transition-all"
              >
                {loading
                  ? <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                  : <><span>Sign In</span><RiArrowRightLine className="group-hover:translate-x-1 transition-transform" /></>
                }
              </button>
            </form>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/5" />
              </div>
              <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-widest">
                <span className="bg-[#11161D] px-4 text-slate-600">Secure Access</span>
              </div>
            </div>

            <Link to="/register"
              className="w-full flex items-center justify-center gap-2 py-3 px-6 bg-white/[0.03] border border-white/10 rounded-xl text-slate-400 text-sm font-bold hover:bg-white/5 hover:text-white transition-all">
              Create free account
            </Link>
          </div>

          <div className="text-center mt-8">
             <p className="text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em] animate-pulse-subtle">
               DevGap Operating System • V1.0.4 Beta
             </p>
          </div>
        </div>
      </div>
    </div>
  );
}
