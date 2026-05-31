import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Bot, 
  X, 
  HelpCircle, 
  Sparkles, 
  Languages, 
  Cpu, 
  Wrench 
} from 'lucide-react';
import { Message } from '../types';

interface AiChatAssistantProps {
  theme: 'dark' | 'light';
  isOpen: boolean;
  onClose: () => void;
  onLogMsg: (msg: string) => void;
}

export default function AiChatAssistant({ theme, isOpen, onClose, onLogMsg }: AiChatAssistantProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "wel-1",
      role: "assistant",
      text: "Welcome to Notion VTec Berhad. I am your 24/7 AI Support and Technical Advisor. Ask me anything about our precision parts, engineering tolerances, ISO certifications, or business divisions.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || userInput;
    if (!textToSend.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: `usr-${Date.now()}`,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    if (!customText) setUserInput('');
    setLoading(true);
    onLogMsg(`API_CALL: Fetching chatbot feedback via Gemini for query: "${textToSend.substring(0, 30)}..."`);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage]
        })
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      if (data.text) {
        setMessages(prev => [...prev, {
          id: `ast-${Date.now()}`,
          role: "assistant",
          text: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
        onLogMsg(`API_SUCCESS: AI Chatbot responded successfully.`);
      }
    } catch (err: any) {
      console.error(err);
      onLogMsg(`API_ERROR: Chatbot communication error: ${err.message}`);
      
      // Fallback response builder to satisfy offline states gracefully
      let fallbackText = "I apologize, our localized AI controller is currently processing high-priority CNC line diagnostics. ";
      if (textToSend.toLowerCase().includes("h") || textToSend.toLowerCase().includes("spacer")) {
        fallbackText += "For spacer rings, Notion VTec guarantees sub-1.5 micron parallelism flat tolerances, producing millions of units monthly within cleanroom Class 100 environments.";
      } else if (textToSend.toLowerCase().includes("auto") || textToSend.toLowerCase().includes("ev")) {
        fallbackText += "Our automotive factory group complies with high-value IATF 16949 structures, manufacturing braking stability shafts and EV structural connection elements.";
      } else {
        fallbackText += "Please ask about our 'Digital Storage', 'Automotive Systems', 'EMS Accessories', or use our AI Quotation builder inside the Client Portal to generate direct estimations.";
      }

      setMessages(prev => [...prev, {
        id: `ast-fb-${Date.now()}`,
        role: "assistant",
        text: fallbackText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setLoading(false);
    }
  };

  const presetFaqs = [
    { label: "What tolerances do our CNC mills support?", q: "What specific mechanical tolerances do Notion VTec CNC turning and milling cleanrooms support?" },
    { label: "Is Notion VTec listed publicly?", q: "Is Notion VTec listed publicly? Which stock exchange?" },
    { label: "What components do you make for EVs?", q: "What custom components does the Group fabricate for EV battery pack terminals and ESC stables?" }
  ];

  if (!isOpen) return null;

  return (
    <div className={`fixed bottom-6 right-6 w-96 max-w-[calc(100vw-3rem)] h-[550px] rounded-2xl border flex flex-col shadow-2xl z-50 overflow-hidden ${
      theme === 'dark' 
        ? 'bg-[#0f0f13] border-indigo-500/30 text-white' 
        : 'bg-white border-black/10 text-neutral-900'
    }`} id="ai-chat-drawer-drawer">
      
      {/* Header */}
      <div className="p-4 bg-indigo-600 text-white flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Bot className="w-5 h-5 animate-bounce" />
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider font-display">Notion VTec Technical AI</h4>
            <span className="text-[9px] opacity-75 font-mono">24/7 Operations Assistant</span>
          </div>
        </div>
        
        <button
          id="btn-close-ai-chat-drawer"
          onClick={onClose}
          className="p-1 hover:bg-white/10 rounded-lg transition-colors"
          title="Close Chat Drawer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages list */}
      <div 
        ref={scrollRef}
        className={`flex-1 p-4 overflow-y-auto space-y-4 flex flex-col text-xs leading-relaxed ${
          theme === 'dark' ? 'bg-[#0a0a0d]' : 'bg-slate-50'
        }`}
      >
        {messages.map((m) => {
          const isUser = m.role === "user";
          return (
            <div key={m.id} className={`flex flex-col gap-1 ${isUser ? 'items-end' : 'items-start'}`}>
              <span className="text-[9px] font-mono opacity-30 px-1 uppercase tracking-widest leading-none font-bold">
                {isUser ? 'Client User' : 'Technical AI'}
              </span>
              <div className={`p-3 rounded-2xl max-w-[85%] font-medium whitespace-pre-wrap leading-relaxed ${
                isUser 
                  ? 'bg-indigo-600 text-white rounded-tr-none'
                  : theme === 'dark' 
                    ? 'bg-neutral-900 border border-white/5 text-slate-100 rounded-tl-none' 
                    : 'bg-white border border-black/5 text-neutral-800 rounded-tl-none'
              }`}>
                {m.text}
              </div>
              <span className="text-[8px] font-mono opacity-40 px-1 mt-0.5">{m.timestamp}</span>
            </div>
          );
        })}
        {loading && (
          <div className="text-[10px] text-indigo-400 font-mono flex items-center gap-1.5 animate-pulse">
            <span className="inline-block w-2.5 h-2.5 rounded-full border border-current border-t-transparent animate-spin"></span>
            <span>Consulting metallurgical index catalogs...</span>
          </div>
        )}
      </div>

      {/* Preset faq quick clickers */}
      <div className={`p-3 border-t border-b border-inherit space-y-1.5 ${
        theme === 'dark' ? 'bg-[#0f0f12]' : 'bg-slate-100/50'
      }`}>
        <p className="text-[9px] uppercase tracking-wider opacity-50 font-bold flex items-center gap-1 leading-none select-none">
          <HelpCircle className="w-3 h-3 text-indigo-400" />
          <span>Quick operations questions</span>
        </p>

        <div className="flex flex-col gap-1">
          {presetFaqs.map((faq, idx) => (
            <button
              key={idx}
              id={`quick-chat-faq-${idx}`}
              onClick={() => handleSendMessage(faq.q)}
              className={`text-[9.5px] font-semibold text-left underline px-2 py-1 rounded transition-colors truncate hover:text-indigo-400 ${
                theme === 'dark' ? 'bg-white/5 hover:bg-white/10' : 'bg-black/5 hover:bg-black/10'
              }`}
            >
              {faq.label}
            </button>
          ))}
        </div>
      </div>

      {/* Query Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className={`p-3 border-t border-inherit flex gap-2 ${
          theme === 'dark' ? 'bg-[#0d0d10]' : 'bg-white'
        }`}
      >
        <input
          id="chat-user-input"
          type="text"
          placeholder="Ask manufacturing capacities, ISO certificates..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          className={`flex-1 text-xs px-3 py-2.5 rounded-xl border outline-none font-medium focus:ring-1 focus:ring-indigo-500 ${
            theme === 'dark' ? 'bg-black border-white/10 text-white' : 'bg-slate-50 border-black/10 text-neutral-800'
          }`}
        />
        
        <button
          id="btn-submit-chat-msg"
          type="submit"
          disabled={loading || !userInput.trim()}
          className="p-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all disabled:opacity-40"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

    </div>
  );
}
