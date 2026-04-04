import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';
import {
  RiUserLine, RiSaveLine, RiCheckLine, RiGithubLine, RiLinkedinBoxLine,
  RiGlobalLine, RiMapPinLine, RiBriefcaseLine, RiBookOpenLine,
  RiSparklingLine, RiFireLine, RiTimeLine, RiPsychotherapyLine,
  RiFileTextLine, RiRoadMapLine, RiPencilLine, RiCloseLine, RiAddLine,
  RiDeleteBinLine, RiCalendarLine, RiPulseLine, RiArrowRightLine, RiEmotionHappyLine,
  RiFocus2Line, RiSubtractLine, RiThunderstormsLine
} from 'react-icons/ri';

// ── CAREER JOURNAL ────────────────────────────────────────────────────────────
function CareerJournal() {
  const [entries, setEntries] = useState(() => {
    try { return JSON.parse(localStorage.getItem('career_journal') || '[]'); } catch { return []; }
  });
  const [input, setInput] = useState('');
  const [mood, setMood] = useState('motivated');

  const moods = [
    { key: 'motivated', emoji: '🔥', label: 'Motivated', icon: RiFireLine },
    { key: 'focused', emoji: '🎯', label: 'Focused', icon: RiFocus2Line },
    { key: 'confused', emoji: '🧐', label: 'Confused', icon: RiSubtractLine },
    { key: 'tired', emoji: '😴', label: 'Tired', icon: RiThunderstormsLine },
  ];

  const save = (newEntries) => {
    setEntries(newEntries);
    try { localStorage.setItem('career_journal', JSON.stringify(newEntries)); } catch {}
  };

  const addEntry = () => {
    if (!input.trim()) return;
    const entry = {
      id: Date.now(),
      text: input.trim(),
      mood,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
    };
    save([entry, ...entries]);
    setInput('');
  };

  const deleteEntry = (id) => save(entries.filter(e => e.id !== id));

  return (
    <div className="premium-card">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-10 h-10 bg-white/5 rounded-xl border border-white/5 flex items-center justify-center text-white">
          <RiPencilLine />
        </div>
        <div>
          <h3 className="text-lg font-black text-white italic uppercase tracking-tighter">Career Journal</h3>
          <p className="text-[10px] text-[#6b7280] font-bold uppercase tracking-widest mt-1">Track your daily progress & emotional timeline</p>
        </div>
      </div>

      <div className="mb-8 space-y-6">
        <div className="flex gap-2 flex-wrap">
          {moods.map(m => (
            <button key={m.key} onClick={() => setMood(m.key)}
              className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all border ${mood === m.key ? 'bg-white text-black border-white' : 'bg-white/5 text-[#9ca3af] border-white/5 hover:text-white'}`}>
              <span className="mr-2">{m.emoji}</span> {m.label}
            </button>
          ))}
        </div>
        <div className="flex gap-4">
          <textarea
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); addEntry(); } }}
            placeholder="Today's mission results..."
            className="flex-1 bg-white/[0.03] border border-white/5 rounded-2xl px-6 py-4 text-white placeholder-slate-700 focus:outline-none focus:border-white/20 transition-all resize-none text-sm"
          />
          <button onClick={addEntry} disabled={!input.trim()}
            className="w-14 h-14 flex-shrink-0 bg-white text-black rounded-2xl flex items-center justify-center disabled:opacity-40 hover:scale-105 active:scale-95 transition-all self-end">
            <RiAddLine className="text-xl" />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {entries.map(entry => (
          <div key={entry.id} className="premium-card-secondary group border-white/5 hover:border-white/10 transition-all">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-[10px] font-black px-3 py-1 rounded-full bg-white/10 text-white uppercase tracking-widest">
                  {moods.find(m => m.key === entry.mood)?.emoji} {entry.mood}
                </span>
                <span className="text-[10px] text-[#6b7280] font-bold uppercase tracking-widest">{entry.date}</span>
              </div>
              <button onClick={() => deleteEntry(entry.id)} className="opacity-0 group-hover:opacity-100 text-[#4b5563] hover:text-red-400 transition-all">
                <RiDeleteBinLine size={14} />
              </button>
            </div>
            <p className="text-sm text-[#9ca3af] leading-relaxed italic">{entry.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── MAIN PROFILE INTELLIGENCE DASHBOARD ──────────────────────────────────────
export default function ProfilePage() {
  const { user } = useAuth();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [form, setForm] = useState({ bio: '', location: '', targetRole: '', experience: '0', education: '' });
  const [stats, setStats] = useState({ devGapScore: 75, resume: null, github: null });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/profile').catch(() => ({ data: { devGapScore: 75 } })).then(res => {
      if (res.data) setForm({ ...res.data });
      setStats(s => ({ ...s, devGapScore: res.data?.devGapScore || 75 }));
    }).finally(() => setLoading(false));
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try { await axios.put('/api/profile', form); setIsEditModalOpen(false); } catch (err) { console.error(err); }
  };

  if (loading) return <div className="h-96 flex items-center justify-center"><div className="w-8 h-8 border-2 border-white/10 border-t-white rounded-full animate-spin" /></div>;

  return (
    <div className="max-w-7xl mx-auto space-y-10 fade-in pb-12 font-inter">
      {/* 🚀 HEADER ACCESS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
         <div>
            <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">Profile Intelligence</h1>
            <p className="text-[#6b7280] text-[10px] font-bold uppercase tracking-[0.3em] mt-2">Analytical baseline for user: {user?.name}</p>
         </div>
         <button onClick={() => setIsEditModalOpen(true)} className="btn-ghost flex items-center gap-2">
            <RiPencilLine /> Edit Profile Baseline
         </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* LEFT: IDENTITY CARD */}
        <div className="lg:col-span-1 space-y-6">
           <div className="premium-card text-center relative overflow-hidden group">
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-purple-500 to-blue-500" />
              <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-3xl font-black text-white shadow-2xl mx-auto mb-6 ring-4 ring-white/5 group-hover:scale-105 transition-transform">
                {user?.name?.[0].toUpperCase()}
              </div>
              <h2 className="text-xl font-black text-white uppercase italic tracking-tighter leading-none">{user?.name}</h2>
              <p className="text-[10px] text-[#6b7280] font-bold uppercase tracking-[0.3em] mt-3">{form.targetRole || 'Full-Stack Developer'}</p>
              
              <div className="mt-8 pt-8 border-t border-white/5">
                 <div className="flex justify-between items-center mb-2">
                    <span className="text-[10px] font-black text-white uppercase tracking-widest italic">DevGap Score</span>
                    <span className="text-lg font-black text-white italic">{stats.devGapScore}</span>
                 </div>
                 <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div style={{ width: `${stats.devGapScore}%` }} className="h-full bg-gradient-to-r from-purple-500 to-blue-500 shadow-[0_0_10px_rgba(139,92,246,0.3)] transition-all duration-1000" />
                 </div>
              </div>

              <div className="mt-6">
                 <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-[10px] font-black uppercase tracking-widest">
                    <RiPulseLine className="animate-pulse" /> IMPROVING
                 </span>
              </div>
           </div>
        </div>

        {/* RIGHT: 4 INTELLIGENCE CARDS */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
           {[
             { t: 'Career Identity', d: 'Frontend Engineer', i: RiBriefcaseLine, meta: 'High Ambition Baseline' },
             { t: 'Strengths', d: 'React, Design Systems', i: RiSparklingLine, meta: 'Top 5% of analyzed peers' },
             { t: 'Interview Risk', d: 'Medium Confidence', i: RiAlertLine, meta: '94.2% Prediction Accuracy' },
             { t: 'Next Best Action', d: 'System Architecture', i: RiRoadMapLine, meta: 'Roadmap Calibration Required' }
           ].map((card, i) => (
             <div key={i} className="premium-card bg-[#111827] group hover:bg-[#151d2a]">
                <div className="flex items-center gap-4 mb-6">
                   <div className="w-10 h-10 bg-white/5 border border-white/5 rounded-xl flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all">
                      <card.i size={20} />
                   </div>
                   <h3 className="text-[10px] font-black text-[#6b7280] uppercase tracking-[0.2em]">{card.t}</h3>
                </div>
                <p className="text-xl font-black text-white italic uppercase tracking-tighter mb-1">{card.d}</p>
                <p className="text-[10px] text-[#4b5563] font-bold uppercase tracking-widest">{card.meta}</p>
             </div>
           ))}
        </div>
      </div>

      {/* BOTTOM: JOURNAL SECTION */}
      <CareerJournal />

      {/* MODAL PLACEHOLDER UI */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-md bg-black/60 font-inter">
           <div className="premium-card max-w-2xl w-full bg-[#111827] border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
              <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
                 <h2 className="text-2xl font-black text-white italic uppercase tracking-tighter">Edit Baseline Details</h2>
                 <button onClick={() => setIsEditModalOpen(false)} className="text-[#6b7280] hover:text-white transition-all"><RiCloseLine size={24} /></button>
              </div>
              <form onSubmit={handleSave} className="space-y-6">
                 <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-[#6b7280] uppercase tracking-widest ml-1">Target Role</label>
                       <input value={form.targetRole} onChange={e => setForm({...form, targetRole: e.target.value})} className="w-full bg-[#0b0f17] border border-white/5 rounded-xl px-4 py-3 text-sm focus:border-white/20 outline-none" />
                    </div>
                    <div className="space-y-2">
                       <label className="text-[10px] font-black text-[#6b7280] uppercase tracking-widest ml-1">Location</label>
                       <input value={form.location} onChange={e => setForm({...form, location: e.target.value})} className="w-full bg-[#0b0f17] border border-white/5 rounded-xl px-4 py-3 text-sm focus:border-white/20 outline-none" />
                    </div>
                 </div>
                 <div className="space-y-2">
                    <label className="text-[10px] font-black text-[#6b7280] uppercase tracking-widest ml-1">Professional Bio</label>
                    <textarea rows={4} value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} className="w-full bg-[#0b0f17] border border-white/5 rounded-2xl px-4 py-3 text-sm focus:border-white/20 outline-none resize-none" />
                 </div>
                 <div className="pt-6">
                    <button type="submit" className="btn-gradient w-full py-4 text-xs uppercase tracking-widest">Update Baseline Intelligence</button>
                 </div>
              </form>
           </div>
        </div>
      )}
    </div>
  );
}
