import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { RiSparklingLine, RiEyeLine, RiEyeOffLine, RiArrowRightLine } from 'react-icons/ri';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-[#0B0F14] flex items-center justify-center p-6 relative overflow-hidden font-inter selection:bg-indigo-500/30">
      {/* 🧊 AMBIENT BACKGROUND */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-[800px] max-h-[800px] bg-indigo-600/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div className="w-full max-w-[420px] animate-premium">
        {/* Logo Section */}
        <div className="text-center mb-10">
          <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/20">
            <RiSparklingLine className="text-xl text-white" />
          </div>
          <h1 className="text-2xl font-black text-white tracking-tight italic">DevGap<span className="text-indigo-400 font-sans not-italic"> AI</span></h1>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">Operating System Baseline</p>
        </div>

        <div className="premium-card p-10 relative overflow-hidden">
          <div className="mb-8">
            <h2 className="text-2xl font-black text-white tracking-tight">Create account</h2>
            <p className="text-slate-500 text-sm font-medium mt-1">Enter your details to initiate intelligence</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/5 border border-red-500/20 rounded-xl text-red-400 text-xs font-bold animate-premium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="label-muted">System Username</label>
              <input 
                type="text" required 
                className="w-full input-premium" 
                placeholder="Full Name"
                value={form.name} 
                onChange={e => setForm({ ...form, name: e.target.value })} 
              />
            </div>
            <div>
              <label className="label-muted">Access Email</label>
              <input 
                type="email" required 
                className="w-full input-premium" 
                placeholder="you@example.com"
                value={form.email} 
                onChange={e => setForm({ ...form, email: e.target.value })} 
              />
            </div>
            <div>
              <label className="label-muted">Authentication Token</label>
              <div className="relative">
                <input 
                  type={showPwd ? 'text' : 'password'} required 
                  className="w-full input-premium pr-12"
                  placeholder="Min. 6 characters"
                  value={form.password} 
                  onChange={e => setForm({ ...form, password: e.target.value })} 
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                  {showPwd ? <RiEyeOffLine size={18} /> : <RiEyeLine size={18} />}
                </button>
              </div>
            </div>
            <button 
              type="submit" disabled={loading} 
              className="w-full btn-premium flex items-center justify-center gap-2 mt-4 font-bold h-12 group transition-all"
            >
              {loading 
                ? <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" /> 
                : <><span>Initialize Access</span><RiArrowRightLine className="group-hover:translate-x-1 transition-transform" /></>
              }
            </button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5" />
            </div>
            <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-widest">
              <span className="bg-[#11161D] px-4 text-slate-600">Secure Initialization</span>
            </div>
          </div>

          <p className="text-center text-slate-500 text-sm font-medium">
            Already registered?{' '}
            <Link to="/login" className="text-indigo-400 font-bold hover:text-indigo-300 transition-colors">Sign in →</Link>
          </p>
        </div>

        <div className="text-center mt-8">
           <p className="text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em] animate-pulse-subtle">
             DevGap Operating System • Protocol V1.0
           </p>
        </div>
      </div>
    </div>
  );
}
