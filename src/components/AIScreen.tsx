import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, AlertCircle, ShieldAlert, Heart, RefreshCw } from 'lucide-react';

interface AIScreenProps {
  onTriggerSOS: () => void;
  elderMode: boolean;
}

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
}

export default function AIScreen({ onTriggerSOS, elderMode }: AIScreenProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "ai-welcome",
      sender: 'ai',
      text: "### Welcome to HealthDoor AI Assistant!\nI can help you analyze symptoms, explain medical report values, and suggest specialist types.\n\n*⚠️ Disclaimer: I am an AI assistant and NOT a replacement for a clinical diagnosis. If you are experiencing chest pain, severe breathlessness, or severe injuries, please press the **SOS Emergency** button immediately.*"
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const quickPrompts = [
    { title: "Check Symptoms: Severe Cough", text: "I have had a severe dry cough for 3 days and some chest tightness. What specialist should I consult?" },
    { title: "Explain Report: HbA1c 6.8%", text: "Please explain my blood report: Fasting blood glucose is 134 mg/dL and my HbA1c is 6.8%. What does this mean?" },
    { title: "Diet Guide: High BP", text: "What is a healthy diet plan for managing mild hypertension and checking my daily sodium limits?" }
  ];

  // Auto-scroll chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setLoading(true);

    try {
      const response = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: textToSend })
      });
      const data = await response.json();

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: data.text || "I was unable to analyze that request. Please try rephrasing."
      };

      setMessages(prev => [...prev, aiMsg]);
    } catch (err) {
      console.error("AI Assistant network error:", err);
      // Fallback
      const aiErrorMsg: ChatMessage = {
        id: `ai-err-${Date.now()}`,
        sender: 'ai',
        text: "I am having trouble connecting to my healthcare logic core. Please check your network or try again. In the meantime, consult a General Physician for clinical evaluations."
      };
      setMessages(prev => [...prev, aiErrorMsg]);
    } finally {
      setLoading(false);
    }
  };

  // Check if response has trigger keywords to highlight the SOS alert
  const hasSOSKeywords = (text: string) => {
    const kw = ['sos', 'emergency', 'chest pain', 'breathlessness', 'severe bleeding', 'heart attack'];
    return kw.some(k => text.toLowerCase().includes(k));
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-100 overflow-hidden">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-4 flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-2.5">
          <Bot className="w-5.5 h-5.5 text-emerald-400" />
          <div>
            <h3 className="font-display font-bold text-sm tracking-wide">HealthDoor AI Assistant</h3>
            <span className="text-[10px] text-indigo-100 flex items-center space-x-1">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping"></span>
              <span>Gemini 3.5 Active</span>
            </span>
          </div>
        </div>
        <Sparkles className="w-5 h-5 text-emerald-400" />
      </div>

      {/* Messages Scroll Panel */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar" ref={scrollRef}>
        
        {messages.map(msg => (
          <div 
            key={msg.id}
            className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div className={`flex items-start space-x-2 max-w-[85%] ${msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`p-2 rounded-xl flex-shrink-0 ${msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-100'}`}>
                {msg.sender === 'user' ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
              </div>

              <div className={`rounded-2xl p-3 text-xs leading-relaxed ${
                msg.sender === 'user' 
                  ? 'bg-blue-600/10 border border-blue-500/30 text-slate-200' 
                  : 'bg-slate-850 border border-slate-800 text-slate-300'
              }`}>
                {/* Parse simple markdown lines for readability */}
                <div className="space-y-1.5 whitespace-pre-wrap font-sans">
                  {msg.text.split('\n').map((line, idx) => {
                    if (line.startsWith('### ')) {
                      return <h4 key={idx} className="font-display font-bold text-slate-100 mt-1">{line.replace('### ', '')}</h4>;
                    }
                    if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ') || line.startsWith('4. ')) {
                      return <p key={idx} className="font-medium text-slate-200 pl-1">{line}</p>;
                    }
                    if (line.startsWith('*Disclaimer:') || line.startsWith('Disclaimer:')) {
                      return <p key={idx} className="text-[10px] text-slate-400 border-t border-slate-800/80 pt-1.5 mt-1.5 italic">{line}</p>;
                    }
                    return <p key={idx}>{line}</p>;
                  })}
                </div>

                {/* Inline SOS button helper if AI suggested emergency check */}
                {msg.sender === 'ai' && hasSOSKeywords(msg.text) && (
                  <div className="mt-3 p-2 bg-red-950/40 border border-red-500/20 rounded-xl flex items-center justify-between">
                    <div className="flex items-center space-x-1.5 text-red-400">
                      <ShieldAlert className="w-4 h-4 animate-bounce" />
                      <span className="text-[10px] font-bold">Chest or breathing crisis?</span>
                    </div>
                    <button 
                      onClick={onTriggerSOS}
                      className="bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg animate-emergency-pulse"
                    >
                      TRIGGER SOS
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Loading Bubble */}
        {loading && (
          <div className="flex items-start space-x-2">
            <div className="p-2 rounded-xl bg-slate-800 text-slate-400">
              <Bot className="w-3.5 h-3.5 animate-spin" />
            </div>
            <div className="bg-slate-850 border border-slate-800 rounded-2xl p-3 text-xs text-slate-400 font-mono flex items-center space-x-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-400" />
              <span>Analyzing symptoms & matching specialists...</span>
            </div>
          </div>
        )}

        {/* Quick Suggestion Prompts */}
        {messages.length === 1 && !loading && (
          <div className="space-y-2 pt-2">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">Suggested Queries</span>
            <div className="space-y-2">
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(p.text)}
                  className="w-full text-left bg-slate-850 hover:bg-slate-800 border border-slate-800 rounded-xl p-2.5 transition-all text-xs text-slate-300 font-medium"
                >
                  <p className="text-emerald-400 font-bold font-display text-[11px] mb-0.5">{p.title}</p>
                  <p className="truncate text-slate-400">{p.text}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input panel */}
      <div className="p-3 bg-slate-950 border-t border-slate-800/80">
        <form 
          onSubmit={(e) => { e.preventDefault(); handleSendMessage(inputValue); }}
          className="flex space-x-2"
        >
          <input 
            type="text" 
            placeholder="Describe symptoms, e.g., severe joint pain..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
            disabled={loading}
          />
          <button 
            type="submit" 
            disabled={!inputValue.trim() || loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white p-2.5 rounded-xl transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </div>
  );
}
