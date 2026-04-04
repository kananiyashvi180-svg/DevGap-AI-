import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext.jsx';
import { 
  RiCloseCircleFill, RiCheckboxCircleFill, RiArrowRightLine,
  RiAlertFill, RiTerminalBoxLine, RiTimerLine, RiBrainLine
} from 'react-icons/ri';
import { useNavigate } from 'react-router-dom';

const SkillRow = ({ skill, time, status }) => {
  const pillStyle = status === 'HIGH' ? 'pill-high' : status === 'MEDIUM' ? 'pill-medium' : 'pill-low';
  return (
    <div className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl transition-all hover:bg-white/10 group">
      <div>
        <p className="text-[15px] font-black text-white italic tracking-tighter">{skill}</p>
        <p className="text-[10px] text-[#6b7280] font-bold uppercase tracking-widest mt-1.5">{time}</p>
      </div>
      <span className={pillStyle}>{status}</span>
    </div>
  );
};

export default function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    axios.get('/api/profile').catch(() => ({ data: { devGapScore: 75 } })).then(res => setProfile(res.data));
  }, []);

  return (
    <div className="max-w-7xl mx-auto space-y-12 fade-in pb-12 font-inter">
      {/* 🚀 TWO-COLUMN DASHBOARD */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* CARD 1: REGRET PREDICTION */}
        <div className="premium-card flex flex-col h-full">
           <div className="mb-8">
              <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">Regret Prediction</h1>
              <p className="text-[#9ca3af] text-sm font-medium mt-2">AI analysis of the wrong vs right career path</p>
           </div>

           <div className="space-y-6 flex-1">
              {/* WRONG PATH */}
              <div className="p-8 bg-red-500/5 border border-red-500/10 rounded-[20px]">
                 <div className="flex items-center gap-4 mb-6">
                    <RiCloseCircleFill className="text-red-500 text-2xl" />
                    <h3 className="text-sm font-black text-red-400 uppercase tracking-widest italic">Wrong Path Consequences</h3>
                 </div>
                 <ul className="space-y-3">
                    {[
                      'Choosing DevOps Engineer would waste 6–18 months',
                      'Misalignment with your strengths may cause frustration',
                      'Lower salary growth due to interest mismatch',
                      'Higher chance of burnout and career switching'
                    ].map((bullet, i) => (
                      <li key={i} className="flex items-center gap-4 p-3 bg-red-500/5 rounded-xl border border-red-500/10 text-xs font-bold text-red-300 italic tracking-tight">
                        <div className="w-1.5 h-1.5 bg-red-500/40 rounded-full" /> {bullet}
                      </li>
                    ))}
                 </ul>
              </div>

              {/* RIGHT PATH */}
              <div className="p-8 bg-emerald-500/5 border border-emerald-500/10 rounded-[20px]">
                 <div className="flex items-center gap-4 mb-6">
                    <RiCheckboxCircleFill className="text-emerald-500 text-2xl" />
                    <h3 className="text-sm font-black text-emerald-400 uppercase tracking-widest italic">Right Path Outcomes</h3>
                 </div>
                 <ul className="space-y-3">
                    {[
                      'UI / Frontend Engineer matches your strongest skills',
                      'Can reach mid-level role in 1–2 years',
                      'High hiring demand and faster growth',
                      'Better long-term confidence and job satisfaction'
                    ].map((bullet, i) => (
                      <li key={i} className="flex items-center gap-4 p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10 text-xs font-bold text-emerald-300 italic tracking-tight">
                        <div className="w-1.5 h-1.5 bg-emerald-500/40 rounded-full" /> {bullet}
                      </li>
                    ))}
                 </ul>
              </div>
           </div>
        </div>

        {/* CARD 2: SKILL GAP ANALYSIS */}
        <div className="premium-card flex flex-col h-full bg-[#111827]">
           <div className="mb-8">
              <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">Skill Gap Analysis</h1>
              <p className="text-[#9ca3af] text-sm font-medium mt-2">Core dependencies identified in technical baseline</p>
           </div>

           <div className="space-y-3 flex-1 overflow-y-auto pr-2 custom-scrollbar">
              <SkillRow skill="JavaScript" time="2–3 weeks to learn" status="HIGH" />
              <SkillRow skill="React" time="2–3 weeks to learn" status="HIGH" />
              <SkillRow skill="Node.js" time="2–3 weeks to learn" status="MEDIUM" />
              <SkillRow skill="MongoDB" time="2–3 weeks to learn" status="LOW" />
              <SkillRow skill="Express" time="2–3 weeks to learn" status="MEDIUM" />
           </div>

           <div className="mt-8 p-8 bg-red-500/5 border border-red-500/10 rounded-[20px]">
              <h3 className="text-xs font-black text-red-400 uppercase tracking-widest mb-6 italic">Paths To Avoid</h3>
              <div className="space-y-3">
                 {[
                   'DevOps Engineer',
                   'Generic IT Support',
                   'Non-technical Operations Roles'
                 ].map((path, i) => (
                    <div key={i} className="flex items-center gap-4 text-xs font-bold text-red-300/80 italic">
                       <RiAlertFill className="text-red-500/50" /> {path}
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      {/* 🚀 BOTTOM CALL TO ACTION PANEL */}
      <div className="premium-card bg-gradient-to-br from-[#111827] to-[#151d2a] border-white/10 p-16 text-center group">
         <div className="max-w-3xl mx-auto space-y-8 relative z-10">
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter uppercase italic">Ready to take action?</h1>
            <p className="text-[#9ca3af] text-sm md:text-base leading-relaxed font-medium">
               Generate your personalized roadmap with tasks, projects, videos, and milestones based on your career fit.
            </p>
            <div className="pt-6">
               <button onClick={() => navigate('/roadmap')} className="btn-gradient px-12 py-5 text-sm uppercase tracking-widest mx-auto flex items-center gap-4">
                  Generate My Roadmap <RiArrowRightLine className="text-xl" />
               </button>
            </div>
         </div>
         {/* Sublte active background aura */}
         <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
      </div>
    </div>
  );
}
