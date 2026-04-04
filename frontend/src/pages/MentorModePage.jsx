import { useState, useRef, useEffect } from 'react';
import {
  RiSendPlaneFill, RiPsychotherapyLine, RiSparklingFill, RiArrowRightSLine,
  RiEmotionLine, RiFeedbackLine, RiCompassLine, RiFlagLine
} from 'react-icons/ri';

const MENTOR_AI = {
  en: {
    intro: "Relax. I’m not here to judge you.\n\nTell me honestly — what is actually confusing you right now?",
    input_placeholder: "Talk to me naturally...",
    suggestion_chips: [
      { t: "I feel confused", icon: RiEmotionLine },
      { t: "What should I learn?", icon: RiCompassLine },
      { t: "Am I job ready?", icon: RiFlagLine },
      { t: "Which career suits me?", icon: RiFeedbackLine }
    ],
    responses: {
      "I feel confused": "Then your problem is not skill. It’s confidence. And confidence comes from proof, not overthinking.",
      "default": "I understand. But let's identify the core bottleneck—what exactly is preventing your progress right now?"
    }
  },
  hi: {
    intro: "Hey... relax. Koi tension nahi hai.\n\nSach-sach batao — dimaag me kya chal raha hai? Career, confusion, ya kuch aur?",
    input_placeholder: "Seedhi baat karo dost...",
    suggestion_chips: [
       { t: "Main bhatak gaya hoon", icon: RiEmotionLine },
       { t: "Mujhe kya seekhna chahiye?", icon: RiCompassLine },
       { t: "Kya main hire ho jaoonga?", icon: RiFlagLine }
    ],
    responses: {
       "Main bhatak gaya hoon": "Toh dost, ye career ka nahi, confidence ka masla hai. Aur confidence sochne se nahi, koshish karne se aata hai.",
       "default": "Main samajh raha hoon. Par thoda seedha point pe aao — asli me kya cheez hai jo tumhe peeche kheech rahi hai?"
    }
  }
};

export default function MentorModePage() {
  const [lang, setLang] = useState('en');
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const chatEndRef = useRef(null);
  const currentStrings = MENTOR_AI[lang];

  useEffect(() => {
    setChat([{ type: 'mentor', text: currentStrings.intro, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
  }, [lang]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat, isTyping]);

  const addMessage = (type, text) => {
    setChat(prev => [...prev, { type, text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
  };

  const handleSend = (textOverride) => {
    const userMsg = textOverride || input.trim();
    if (!userMsg) return;

    const t = userMsg.toLowerCase();
    let detectedLang = lang;
    if (/[\u0900-\u097F]/.test(userMsg)) detectedLang = 'hi';
    
    if (detectedLang !== lang) setLang(detectedLang);

    addMessage('user', userMsg);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = MENTOR_AI[detectedLang].responses[userMsg] || MENTOR_AI[detectedLang].responses.default;
      setIsTyping(false);
      addMessage('mentor', reply);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen bg-[#0b0f17] text-white overflow-hidden font-inter">
      {/* 🏙️ HEADER - MINIMALIST PREMIUM */}
      <div className="h-20 flex items-center justify-between px-10 border-b border-white/5 z-50">
        <div className="flex items-center gap-4">
           <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg">
              <RiPsychotherapyLine size={24} />
           </div>
           <div>
              <h1 className="text-lg font-black text-white italic uppercase tracking-tighter leading-none">Aman <span className="text-purple-400 not-italic font-sans text-xs border border-purple-500/20 px-2 py-0.5 rounded-full ml-2">MENTOR PROTOCOL</span></h1>
              <p className="text-[10px] text-[#6b7280] font-bold uppercase tracking-widest mt-1.5 opacity-60">Status: Active Intelligence Access</p>
           </div>
        </div>
        <div className="flex items-center gap-2">
           {['en', 'hi'].map(l => (
             <button key={l} onClick={() => setLang(l)} className={`px-5 py-2 rounded-full text-[10px] font-black uppercase transition-all ${lang === l ? 'bg-white text-black' : 'bg-white/5 text-[#9ca3af] hover:text-white'}`}>
               {l === 'en' ? 'English' : 'Hindi'}
             </button>
           ))}
        </div>
      </div>

      {/* 🚀 CHAT INTERFACE - PREMIUM SaaS LAYOUT */}
      <div className="flex-1 overflow-y-auto p-10 space-y-12 custom-scrollbar relative">
        {chat.map((m, i) => (
          <div key={i} className={`flex ${m.type === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[50%] flex flex-col gap-3 group`}>
              <div className={`px-10 py-7 rounded-[2.5rem] text-[15px] leading-[1.6] font-medium transition-all ${m.type === 'user' ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-tr-none shadow-xl shadow-purple-900/10 hover:shadow-purple-900/20' : 'bg-[#151d2a] text-[#f8fafc] border border-white/5 rounded-tl-none hover:bg-white/[0.07]'}`}>
                <p className="whitespace-pre-line tracking-tight">{m.text}</p>
                <div className="text-[9px] mt-6 font-black opacity-30 flex items-center justify-end gap-1 uppercase tracking-[0.2em]">
                  {m.time}
                </div>
              </div>
            </div>
          </div>
        ))}
        {isTyping && (
           <div className="flex justify-start animate-fade-in pl-10">
              <div className="bg-[#151d2a] px-8 py-5 rounded-full flex gap-2 items-center border border-white/5 shadow-lg">
                 <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce delay-0" />
                 <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce delay-150" />
                 <div className="w-1.5 h-1.5 bg-purple-500 rounded-full animate-bounce delay-300" />
              </div>
           </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* 💬 SUGGESTION CHIPS */}
      <div className="px-10 pb-6 flex flex-wrap gap-3 justify-center">
         {currentStrings.suggestion_chips.map((chip, ci) => (
            <button key={ci} onClick={() => handleSend(chip.t)} className="flex items-center gap-3 px-6 py-2.5 bg-white/5 border border-white/5 rounded-full text-[11px] font-black text-[#9ca3af] uppercase tracking-widest hover:bg-white/10 hover:text-white transition-all">
                <chip.icon /> {chip.t}
            </button>
         ))}
      </div>

      {/* 💬 PREMIUM INPUT BAR - STICKY BOTTOM */}
      <div className="p-10 border-t border-white/5 bg-[#0b0f17]">
        <div className="max-w-4xl mx-auto flex items-center gap-6 relative group">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSend(); }}
            placeholder={currentStrings.input_placeholder}
            className="w-full bg-[#111827] text-white border border-white/10 rounded-full px-10 py-5 text-[15px] font-medium focus:outline-none focus:border-purple-500/50 transition-all placeholder:text-[#4b5563] shadow-2xl group-hover:border-white/20"
          />
          <button onClick={() => handleSend()} disabled={!input.trim() || isTyping} className="absolute right-3.5 top-1/2 -translate-y-1/2 p-4 bg-gradient-to-br from-purple-500 to-blue-500 text-white rounded-full hover:scale-105 active:scale-95 disabled:opacity-40 transition-all shadow-xl shadow-purple-900/20">
             <RiSendPlaneFill size={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
