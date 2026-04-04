import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useDropzone } from 'react-dropzone';
import { Link } from 'react-router-dom';
import { 
  RiFileTextLine, RiUploadCloud2Line, RiCheckLine, RiTimeLine, 
  RiPsychotherapyLine, RiErrorWarningLine, RiStarLine, RiCodeLine, 
  RiRoadMapLine, RiShieldUserLine, RiToggleLine, RiToggleFill, RiBookOpenLine, RiCloseLine
} from 'react-icons/ri';

export default function ResumePage() {
  const [resume, setResume] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  
  // UI States
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  const fetchResume = async () => {
    try {
      const { data } = await axios.get('/api/resume');
      setResume(data);
    } catch (e) {
      console.error("Fetch error:", e);
    } finally {
      setFetching(false);
    }
  };

  const fetchHistory = async () => {
    try {
      const { data } = await axios.get('/api/resume/all');
      setHistory(data);
    } catch (e) {}
  };

  useEffect(() => {
    fetchResume();
    fetchHistory();
  }, []);

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    setLoading(true);
    setError('');
    setSuccess(false);

    const formData = new FormData();
    formData.append('resume', file);

    try {
      const { data } = await axios.post('/api/resume/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      const rid = data.resume_id;
      // Step 7: Immediate return handled, now poll for completion
      let pollCount = 0;
      const poll = async () => {
        try {
          const res = await axios.get(`/api/resume/${rid}`);
          if (res.data && res.data.status === 'completed') {
            setResume(res.data);
            fetchHistory();
            setSuccess(true);
            setLoading(false);
          } else if (pollCount < 20) { // Max 20s
            pollCount++;
            setTimeout(poll, 1000);
          } else {
            setError('Analysis timed out. Please refresh.');
            setLoading(false);
          }
        } catch (e) {
          setError('Polling failed');
          setLoading(false);
        }
      };
      poll();

    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
      setLoading(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1,
  });

  if (fetching) {
    return (
      <div className="p-6 flex items-center justify-center min-h-64">
        <div className="w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 max-w-6xl mx-auto animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-gold-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg shadow-gold-500/20 group">
            <RiFileTextLine className="text-2xl text-obsidian-900 group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight">Resume Intelligence <span className="text-gold-500">AI</span></h1>
            <p className="text-slate-400 text-sm italic">Analyze. Optimize. Get Hired.</p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-2">
           <button 
             onClick={() => setShowGuide(true)}
             className="flex items-center gap-2 px-4 py-2 bg-obsidian-800 text-slate-300 border border-white/10 rounded-xl text-sm font-bold hover:bg-obsidian-700 transition-all"
           >
             <RiBookOpenLine /> Guidelines
           </button>

           {resume && (
             <button 
               onClick={() => setRecruiterMode(!recruiterMode)}
               className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all border ${recruiterMode ? 'bg-red-500/10 text-red-400 border-red-500/30' : 'bg-obsidian-800 text-slate-400 border-white/10 hover:border-white/20'}`}
             >
               {recruiterMode ? <><RiToggleFill className="text-xl" /> Brute Verdict</> : <><RiToggleLine className="text-xl" /> Recruiter Mode</>}
             </button>
           )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left: Upload Section */}
        <div className="lg:col-span-1 space-y-6">
          <div
            {...getRootProps()}
            className={`glass-card p-8 text-center cursor-pointer border-2 border-dashed transition-all duration-500 group ${
              isDragActive ? 'border-gold-500/60 bg-gold-500/5' : 'border-white/10 hover:border-gold-500/30 hover:bg-white/5'
            }`}
          >
            <input {...getInputProps()} />
            {loading ? (
              <div className="flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-gold-500 border-t-transparent rounded-full animate-spin" />
                <p className="text-white font-bold animate-pulse">Processing Resume...</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <div className={`w-16 h-16 rounded-3xl flex items-center justify-center transition-all ${isDragActive ? 'bg-gold-500/20 text-gold-400' : 'bg-obsidian-700 text-slate-400 group-hover:bg-gold-500/10 group-hover:text-gold-500'}`}>
                  <RiUploadCloud2Line className="text-3xl" />
                </div>
                <div>
                  <p className="text-white font-black text-lg">{isDragActive ? 'Release Now' : 'Click or Drag Resume'}</p>
                  <p className="text-slate-500 text-xs mt-1">PDF format supported (Max 5MB)</p>
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-2xl text-red-400 text-xs flex items-center gap-2 animate-shake">
              <RiErrorWarningLine size={18} /> {error}
            </div>
          )}

          {success && (
            <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400 text-xs flex items-center gap-2 animate-bounce-subtle">
              <RiCheckLine size={18} /> Analysis Ready!
            </div>
          )}

          {resume && (
            <div className="glass-card p-6 bg-gradient-to-br from-obsidian-900 to-obsidian-950">
               <div className="flex items-center justify-between mb-4">
                  <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Profile</p>
                  <RiFileTextLine className="text-gold-500" />
               </div>
               <h3 className="text-white font-bold truncate mb-1">{resume.originalName}</h3>
               <p className="text-slate-500 text-[10px] uppercase font-mono tracking-tighter">Processed: {new Date(resume.uploadedAt).toLocaleString()}</p>
            </div>
          )}

          {history.length > 1 && (
            <div className="space-y-3">
               <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Previous Profiles</p>
               <div className="space-y-2 max-h-[300px] overflow-y-auto custom-scrollbar px-1">
                  {history.map((h, i) => (
                    <div 
                      key={i} 
                      onClick={() => setResume(h)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer group ${h._id === resume?._id ? 'bg-gold-500/10 border-gold-500/30' : 'bg-obsidian-900/40 border-white/5 hover:border-white/10'}`}
                    >
                       <div className="flex items-center justify-between">
                          <p className={`text-xs font-bold truncate ${h._id === resume?._id ? 'text-gold-400' : 'text-slate-400 group-hover:text-white'}`}>{h.originalName}</p>
                          <RiTimeLine size={12} className="text-slate-600" />
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          )}
        </div>

        {/* Right: Analysis Results */}
        <div className="lg:col-span-2 space-y-6">
          {resume ? (
            <div className="space-y-6 animate-slide-up">
              
              {/* Recruiter Banner if mode is active */}
              {recruiterMode && (
                <div className={`glass-card p-6 border-l-4 animate-slide-in ${resume.recruiterVerdict?.hire ? 'bg-emerald-900/20 border-l-emerald-500' : 'bg-red-900/20 border-l-red-500'}`}>
                   <h3 className="text-lg font-black text-white flex items-center gap-2 mb-2">
                     <RiShieldUserLine className={resume.recruiterVerdict?.hire ? 'text-emerald-500' : 'text-red-500'} />
                     The Recruiter Verdict: <span className={resume.recruiterVerdict?.hire ? 'text-emerald-400' : 'text-red-400'}>{resume.recruiterVerdict?.hire ? 'HIRE' : 'DO NOT HIRE'}</span>
                   </h3>
                   <p className="text-slate-300 text-sm italic">"{resume.recruiterVerdict?.reason}"</p>
                </div>
              )}

              {/* Top Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="glass-card p-6 flex flex-col items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Readiness Status</p>
                    <div className={`text-4xl font-black transition-all ${resume.jobReadiness === 'Ready for Junior Roles' ? 'text-emerald-400 blur-[0.5px]' : 'text-red-500'}`}>
                       {resume.jobReadiness.toUpperCase()}
                    </div>
                    <div className="mt-4 w-full h-1 bg-obsidian-900 rounded-full overflow-hidden">
                       <div 
                         className="h-full bg-gold-500 transition-all duration-1000" 
                         style={{ width: `${resume.resumeScore}%` }} 
                       />
                    </div>
                    <p className="text-[10px] text-slate-500 mt-2 font-bold tracking-widest uppercase">Score: {resume.resumeScore}%</p>
                 </div>

                 <div className="glass-card p-6 overflow-hidden">
                    <div className="flex items-center justify-between mb-4">
                       <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Missing Skills</p>
                       <RiErrorWarningLine className="text-red-500 text-lg animate-pulse" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {resume.missingSkills?.map((s, i) => (
                        <span key={i} className="px-3 py-1 bg-red-950/30 text-red-300 border border-red-500/20 rounded-lg text-[10px] font-black uppercase tracking-tighter">
                          {s}
                        </span>
                      ))}
                    </div>
                 </div>
              </div>

              {/* Skill Matrix */}
              <div className="glass-card p-8 group">
                 <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-black text-white flex items-center gap-3">
                      <RiCodeLine className="text-blue-400 group-hover:rotate-12 transition-transform" /> Skill Extraction Matrix
                    </h3>
                    <div className="text-[10px] font-bold text-slate-600 bg-obsidian-900 px-3 py-1 rounded border border-white/5 uppercase">Auto-Extracted</div>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div>
                       <p className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest">Frontend</p>
                       <div className="flex flex-wrap gap-2">
                          {resume.groupedSkills?.frontend.map(s => (
                             <span key={s} className="px-3 py-1.5 bg-blue-500/5 text-blue-300 border border-blue-500/10 rounded-xl text-xs font-bold hover:bg-blue-500/10 transition-colors uppercase">{s}</span>
                          ))}
                       </div>
                    </div>
                    <div>
                       <p className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest">Backend & Database</p>
                       <div className="flex flex-wrap gap-2">
                          {[...(resume.groupedSkills?.backend || []), ...(resume.groupedSkills?.database || [])].map(s => (
                             <span key={s} className="px-3 py-1.5 bg-emerald-500/5 text-emerald-300 border border-emerald-500/10 rounded-xl text-xs font-bold hover:bg-emerald-500/10 transition-colors uppercase">{s}</span>
                          ))}
                       </div>
                    </div>
                 </div>
              </div>

              {/* Reality Check & Projects */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="glass-card p-6 border-l-4 border-l-orange-500/50">
                    <h3 className="text-sm font-black text-white flex items-center gap-2 mb-5 uppercase tracking-wider">
                      <RiErrorWarningLine className="text-orange-400" /> Reality Check
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed font-medium mb-6 italic opacity-80 backdrop-blur-sm p-4 bg-obsidian-950/50 rounded-xl border border-white/5 tracking-wide">
                      "{resume.realityCheck}"
                    </p>
                    <div className="space-y-3">
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Project Issues</p>
                       {resume.projectQuality?.issues.map((issue, i) => (
                          <div key={i} className="flex gap-3 p-3 bg-obsidian-950 rounded-xl border border-white/5 group/issue hover:bg-orange-950/20 transition-colors">
                             <div className="w-1.5 h-1.5 bg-orange-500/50 group-hover/issue:bg-orange-500 rounded-full mt-1.5 flex-shrink-0" />
                             <p className="text-xs text-slate-300 font-bold leading-tight uppercase tracking-tighter">{issue}</p>
                          </div>
                       ))}
                    </div>
                 </div>

                 <div className="glass-card p-6 bg-gradient-to-br from-gold-500/5 to-transparent border border-gold-500/20">
                    <h3 className="text-sm font-black text-white flex items-center gap-3 mb-5 uppercase tracking-wider">
                      <RiStarLine className="text-gold-400 animate-spin-slow" /> Improvements Needed
                    </h3>
                    <div className="space-y-4">
                      {resume.improvements?.map((imp, i) => (
                        <div key={i} className="flex gap-4 group/rec">
                          <div className="w-6 h-6 bg-gold-500/10 rounded-lg flex items-center justify-center border border-gold-500/20 shrink-0 group-hover/rec:bg-gold-500 group-hover/rec:text-obsidian-900 transition-all text-gold-400">
                             <RiCheckLine className="text-xs" />
                          </div>
                          <p className="text-sm text-slate-300 font-medium leading-relaxed tracking-wide">{imp}</p>
                        </div>
                      ))}
                    </div>
                    <Link to="/mentor?action=roadmap" className="mt-8 flex items-center justify-center gap-2 w-full py-4 bg-gradient-to-r from-gold-600 to-orange-600 text-obsidian-900 font-white text-sm font-black rounded-2xl shadow-xl shadow-gold-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                      <RiRoadMapLine className="text-lg" /> GENERATE FIX ROUTE
                    </Link>
                 </div>
              </div>

            </div>
          ) : (
            <div className="glass-card p-20 text-center flex flex-col items-center justify-center border-dashed border-2 bg-white/2">
               <div className="w-20 h-20 bg-obsidian-800 rounded-3xl flex items-center justify-center mb-6 animate-pulse">
                  <RiFileTextLine className="text-3xl text-slate-600" />
               </div>
               <h3 className="text-xl font-black text-white mb-2">No Profile Found</h3>
               <p className="text-slate-500 text-sm max-w-xs mx-auto">Upload your developer resume to get a brutally honest AI-powered analysis.</p>
            </div>
          )}
        </div>
      </div>

      {/* Guide Modal */}
      {showGuide && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian-950/80 backdrop-blur-sm animate-fade-in" onClick={() => setShowGuide(false)}>
          <div className="bg-obsidian-900 border border-white/10 rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b border-white/10 bg-obsidian-800/50">
              <h2 className="text-xl font-black text-white flex items-center gap-2">
                <RiBookOpenLine className="text-gold-400" /> The DevGap Success Guide
              </h2>
              <button 
                onClick={() => setShowGuide(false)}
                className="text-slate-400 hover:text-white transition-colors bg-obsidian-800 p-2 rounded-lg"
              >
                <RiCloseLine size={24} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-6 text-slate-300 custom-scrollbar">
              <section className="bg-gold-500/10 p-5 rounded-xl border border-gold-500/20">
                <h3 className="text-gold-400 font-black text-lg mb-3 uppercase tracking-tighter">🚀 Recruiter Pro Tips</h3>
                <ul className="space-y-4 text-sm font-bold">
                  <li className="flex gap-4">
                    <span className="text-gold-500 font-black">1.</span>
                    <span>Keep it 1 page only. No recruiter reads page 2. Focus on high-impact projects.</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-gold-500 font-black">2.</span>
                    <span>Action-Results Method. Don't say "I used React". Say "Built React dashboard that reduced load by 30%".</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-gold-500 font-black">3.</span>
                    <span>Live Links. If your projects aren't live, they don't exist. Always provide GitHub + Hosting URL.</span>
                  </li>
                </ul>
              </section>
              
              <div className="space-y-4">
                <h4 className="text-white font-black uppercase tracking-widest text-xs">Standard Template Breakdown</h4>
                <div className="p-4 bg-obsidian-950 rounded-xl border border-white/5 space-y-3">
                  <p className="text-xs leading-relaxed"><strong className="text-gold-400">CONTACT:</strong> Only Github, LinkedIn, Email, Phone. No address.</p>
                  <p className="text-xs leading-relaxed"><strong className="text-gold-400">SUMMARY:</strong> 2 Lines max. Mention years of experience and domain.</p>
                  <p className="text-xs leading-relaxed"><strong className="text-gold-400">PROJECTS:</strong> Technical Stack, Issue Solved, My Role, Outcome.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
