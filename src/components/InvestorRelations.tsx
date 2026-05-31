import React, { useState } from 'react';
import { 
  FileText, 
  Search, 
  Users, 
  Building, 
  Sparkles, 
  TrendingUp, 
  ChevronRight, 
  Send, 
  ArrowDownToLine, 
  BookOpen, 
  ShieldAlert,
  XCircle,
  HelpCircle,
  Briefcase
} from 'lucide-react';
import { 
  groupExecutiveTeam, 
  groupGovernancePolicies, 
  GovernancePolicy, 
  ExecutiveProfile 
} from '../data/corporateData';

interface InvestorRelationsProps {
  theme: 'dark' | 'light';
  onLogMsg: (msg: string) => void;
}

export default function InvestorRelations({ theme, onLogMsg }: InvestorRelationsProps) {
  
  // Document Search states
  const [docSearchQuery, setDocSearchQuery] = useState('');
  const [selectedPolicyType, setSelectedPolicyType] = useState<string>('All');
  const [selectedPolPreview, setSelectedPolPreview] = useState<GovernancePolicy | null>(groupGovernancePolicies[0]);

  // AI assistant states
  const [assistantQuery, setAssistantQuery] = useState('');
  const [assistantLogs, setAssistantLogs] = useState<Array<{role: 'user' | 'assistant', text: string}>>([
    { role: 'assistant', text: "Hello! I am Notion VTec's Senior Corporate Investor Relations and Governance AI specialist. Ask me anything about our co-founders Thoo Chow Fah or William Choo, our financial capabilities, our 13 board policies or Bursa Malaysia regulatory filing declarations." }
  ]);
  const [assistantLoading, setAssistantLoading] = useState(false);

  // Suggested questions
  const suggestedInvFaqs = [
    "What is our co-founder William Choo's executive history?",
    "Summarize our Anti-Bribery & Corruption Policy guidelines",
    "Explain the duties of the Audit & Risk Management Committee",
    "What is the physical manufacturing capability of Notion VTec?"
  ];

  // Org Chart layout states
  const [selectedOrgLeader, setSelectedOrgLeader] = useState<ExecutiveProfile | null>(groupExecutiveTeam[0]);

  // Filter policies
  const filteredPolicies = groupGovernancePolicies.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(docSearchQuery.toLowerCase()) || 
                          p.desc.toLowerCase().includes(docSearchQuery.toLowerCase());
    const matchesCategory = selectedPolicyType === 'All' || p.category === selectedPolicyType;
    return matchesSearch && matchesCategory;
  });

  const uniqueCategories = ['All', 'Board', 'Codes', 'Committees', 'Policies', 'Audit'];

  // Handle Assistant Submit
  const handleAssistantQuerySubmit = async (queryText: string) => {
    if (!queryText.trim()) return;
    setAssistantLoading(true);
    setAssistantLogs(prev => [...prev, { role: 'user', text: queryText }]);
    setAssistantQuery('');
    onLogMsg(`API_CALL: Dispatching financial query to server via Gemini: "${queryText.substring(0, 30)}..."`);

    try {
      const response = await fetch('/api/gemini/financial-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: queryText,
          history: assistantLogs.slice(-4)
        })
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      if (data.text) {
        setAssistantLogs(prev => [...prev, { role: 'assistant', text: data.text }]);
        onLogMsg(`API_SUCCESS: Recipient of analytical financial guidance completed.`);
      }
    } catch (err: any) {
      console.error(err);
      onLogMsg(`API_ERROR: Assistant error: ${err.message}`);
      // Fallback answers
      let answer = "";
      if (queryText.toLowerCase().includes("william choo")) {
        answer = "William Choo Wing Hong is the CEO & Managing Director of Notion VTec Berhad, having co-founded the entity in 1995. He has more than 25 years of precision lathe tooling engineering history and formerly had key tenures at Fujitsu Electronics, Motorola Malaysia, TPK Engineering Singapore, and Yamazen.";
      } else if (queryText.toLowerCase().includes("condu")) {
        answer = "The Code of Conduct defines strict behavioral guides, conflict management instructions, and regulatory compliance standards across all plants to ensure absolute physical integrity of supply.";
      } else {
        answer = "Excellent question regarding Notion VTec's corporate structure. As a leading manufacturer listed on Bursa Malaysia, the Group ensures absolute adherence to its Board Charter, Whistle Blower, and Anti-Bribery frameworks under deep audit compliance schedules. For detailed sub-metrics, please download the specific governance PDFs.";
      }
      setAssistantLogs(prev => [...prev, { role: 'assistant', text: answer }]);
    } finally {
      setAssistantLoading(false);
    }
  };

  const simulateDownloadPdf = (title: string) => {
    alert(`Securely generating and downloading official certified governance policy: ${title}.pdf`);
  };

  return (
    <div className="py-8" id="investor-relations-component">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row items-baseline justify-between border-b pb-6 mb-8 gap-4 border-inherit">
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-indigo-500">Corporate Stewardship</span>
          <h2 className="text-3xl font-extrabold font-display">Investor Relations &amp; Governance</h2>
          <p className="text-sm opacity-70 mt-1 max-w-xl">
            Complete transparency across physical, operational, and financial dimensions of Notion VTec Berhad (Listed on Bursa Malaysia).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: 13 Corporate policies list with interactive PDF Preview */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className={`border p-6 rounded-2xl flex flex-col gap-4 ${
            theme === 'dark' ? 'bg-[#121215] border-white/5' : 'bg-white border-black/5 shadow-sm'
          }`}>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b pb-3 border-inherit gap-3">
              <h3 className="font-bold text-lg font-display flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-400" />
                Searchable Corporate Policies Repository
              </h3>
              <span className="text-xs font-mono font-bold text-indigo-500 bg-indigo-500/10 px-2.5 py-0.5 rounded-full">
                13 Policies
              </span>
            </div>

            {/* Document search & filters */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <input
                  id="governance-search-input"
                  type="text"
                  placeholder="Filter Board Charters, ethics..."
                  value={docSearchQuery}
                  onChange={(e) => setDocSearchQuery(e.target.value)}
                  className={`w-full pl-9 pr-3 py-2 rounded-xl text-xs outline-none border focus:ring-1 focus:ring-indigo-500 ${
                    theme === 'dark' ? 'bg-black/40 border-white/10 text-white' : 'bg-white border-black/15 text-black'
                  }`}
                />
                <Search className="w-4 h-4 absolute left-3 top-2.5 opacity-45" />
              </div>

              {/* category picker */}
              <select
                id="governance-category-select"
                value={selectedPolicyType}
                onChange={(e) => setSelectedPolicyType(e.target.value)}
                className={`text-xs p-2 rounded-xl border font-semibold outline-none ${
                  theme === 'dark' ? 'bg-neutral-800 border-white/10 text-white' : 'bg-slate-50 border-black/10 text-black'
                }`}
              >
                {uniqueCategories.map(cat => (
                  <option key={cat} value={cat}>{cat} Policies</option>
                ))}
              </select>
            </div>

            {/* policies list columns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-80 overflow-y-auto pr-1">
              {filteredPolicies.map((p) => {
                const isSelected = selectedPolPreview?.id === p.id;
                return (
                  <div
                    key={p.id}
                    id={`gov-policy-card-${p.id}`}
                    onClick={() => setSelectedPolPreview(p)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex flex-col justify-between ${
                      isSelected 
                        ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg' 
                        : theme === 'dark' 
                          ? 'bg-[#181820] border-white/5 hover:bg-neutral-800/80 text-white' 
                          : 'bg-slate-50 border-black/10 hover:bg-slate-100 text-black'
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-1 leading-tight font-extrabold text-[12px]">
                        <span>{p.title}</span>
                      </div>
                      <p className={`text-[10px] line-clamp-2 ${isSelected ? 'text-indigo-100' : 'opacity-70'}`}>
                        {p.desc}
                      </p>
                    </div>

                    <div className="flex justify-between items-center mt-3 border-t pt-1.5 border-dashed border-current/25 text-[9px] font-mono select-none">
                      <span className="opacity-75 uppercase">Type: {p.category}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active preview PDF reader widget */}
          {selectedPolPreview && (
            <div className={`border p-6 rounded-2xl flex flex-col gap-4 relative overflow-hidden ${
              theme === 'dark' ? 'bg-[#0f0f13] border-white/10' : 'bg-slate-100/50 border-black/5'
            }`} id="policy-pdf-viewer">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl -z-10"></div>
              
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-indigo-400" />
                  <div>
                    <span className="text-[9px] font-mono opacity-50 uppercase block">Certified Board Audit Document v2026</span>
                    <h4 className="font-bold text-base">{selectedPolPreview.title}</h4>
                  </div>
                </div>

                <button
                  id={`btn-download-pdf-${selectedPolPreview.id}`}
                  onClick={() => simulateDownloadPdf(selectedPolPreview.title)}
                  className="p-2 bg-indigo-500/10 hover:bg-indigo-600 hover:text-white border border-indigo-500/25 rounded-xl transition-all text-indigo-400 flex items-center gap-1.5 text-xs font-bold"
                >
                  <ArrowDownToLine className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Export PDF</span>
                </button>
              </div>

              <div className={`p-4 rounded-xl border text-xs max-h-56 overflow-y-auto leading-relaxed ${
                theme === 'dark' ? 'bg-black/50 border-white/5' : 'bg-white border-black/10'
              }`}>
                <div className="font-semibold text-indigo-400 font-mono text-[10px] mb-2 uppercase tracking-widest pb-1 border-b border-dashed border-neutral-700/35">
                  Corporate Governance Statement Analysis
                </div>
                <p className="font-bold mb-3">{selectedPolPreview.desc}</p>
                
                <h5 className="font-bold mb-1 uppercase text-indigo-400 text-[10px] tracking-wider mt-4">Clause 1.1 Structural Mandation</h5>
                <p className="opacity-80 font-mono text-[11px] mb-4">{selectedPolPreview.summary}</p>

                <h5 className="font-bold mb-1 uppercase text-indigo-400 text-[10px] tracking-wider">Clause 2.4 Integrity Vows</h5>
                <p className="opacity-70 text-[11px]">
                  All active executives, including chief officers William Choo and Thoo Chow Fah, must file conflict indices annually. Non-compliance initiates immediate recusal protocols under the Audit and Risk management terms.
                </p>
              </div>

              <div className="flex justify-between items-center text-[10px] font-mono opacity-50">
                <span>Vetted: Jan 15, 2026 • Board approved</span>
                <span>SECURE_DIGITAL_BLOCK_#992</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: AI Financial Report Assistant & Interactive Executive Directory */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* AI Financial Report Agent BOX */}
          <div className={`border p-6 rounded-2xl flex flex-col gap-4 relative overflow-hidden ${
            theme === 'dark' ? 'bg-indigo-950/15 border-indigo-500/10' : 'bg-indigo-50/30 border-indigo-150'
          }`}>
            <h3 className="font-bold text-lg font-display flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-400 animate-pulse" />
              AI Financial Report Assistant
            </h3>

            <p className="text-xs opacity-75 leading-relaxed">
              Query balance sheet items, executive board responsibilities, historical capacity stats, and listed compliance protocols directly.
            </p>

            {/* Logs Area */}
            <div className={`p-3 max-h-60 overflow-y-auto rounded-xl border text-xs flex flex-col gap-3 font-sans h-56 leading-relaxed ${
              theme === 'dark' ? 'bg-black/40 border-white/5' : 'bg-white border-black/5'
            }`}>
              {assistantLogs.map((log, idx) => (
                <div key={idx} className={`flex flex-col gap-1 ${
                  log.role === 'user' ? 'items-end' : 'items-start'
                }`}>
                  <span className="text-[9px] font-mono opacity-40 uppercase tracking-widest font-bold">
                    {log.role === 'user' ? 'Investor' : 'Governance AI Agent'}
                  </span>
                  
                  <div className={`p-3 rounded-2xl max-w-[90%] font-semibold leading-relaxed text-[11px] ${
                    log.role === 'user'
                      ? 'bg-indigo-600 text-white rounded-tr-none'
                      : theme === 'dark' ? 'bg-neutral-900 border border-white/5 text-white/95 rounded-tl-none' : 'bg-slate-150 text-neutral-900/90 rounded-tl-none'
                  }`}>
                    {log.text}
                  </div>
                </div>
              ))}
              {assistantLoading && (
                <div className="text-[10px] opacity-40 flex items-center gap-2 text-indigo-400 font-mono">
                  <span className="inline-block w-2.5 h-2.5 rounded-full border border-current border-t-transparent animate-spin"></span>
                  <span>Reviewing governance manuals...</span>
                </div>
              )}
            </div>

            {/* Suggested Tags chips select */}
            <div className="flex flex-wrap gap-1.5 py-1">
              {suggestedInvFaqs.map((faq, i) => (
                <button
                  key={i}
                  id={`faq-chip-${i}`}
                  onClick={() => handleAssistantQuerySubmit(faq)}
                  className={`text-[9px] font-bold px-2 py-1 rounded-full border transition-all text-left truncate max-w-full ${
                    theme === 'dark'
                      ? 'bg-white/5 border-white/5 text-white/70 hover:bg-indigo-600 hover:text-white'
                      : 'bg-black/5 border-black/5 text-black/70 hover:bg-indigo-600 hover:text-white'
                  }`}
                >
                  {faq}
                </button>
              ))}
            </div>

            {/* Query Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAssistantQuerySubmit(assistantQuery);
              }}
              className="flex gap-2"
            >
              <input
                id="governance-assistant-input"
                type="text"
                placeholder="Ask audit, executive stats, listing terms..."
                value={assistantQuery}
                onChange={(e) => setAssistantQuery(e.target.value)}
                className={`flex-1 px-3 py-2 text-xs rounded-xl border outline-none ${
                  theme === 'dark' ? 'bg-black/40 border-white/10 text-white' : 'bg-white border-black/10 text-black'
                }`}
              />
              <button
                id="btn-send-governance-assistant"
                type="submit"
                disabled={assistantLoading || !assistantQuery.trim()}
                className="p-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-white transition-all disabled:opacity-40"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Interactive Org Tree & Profiles BOX */}
          <div className={`border p-6 rounded-2xl flex flex-col gap-4 ${
            theme === 'dark' ? 'bg-[#121215] border-white/5' : 'bg-white border-black/5 shadow-sm'
          }`}>
            <h3 className="font-bold text-lg font-display flex items-center gap-2">
              <Users className="w-5 h-5 text-indigo-400" />
              Group Executive Org Board
            </h3>

            <p className="text-xs opacity-75">
              Click on an executive directory member below to trigger their complete qualification curriculum, historical milestones and strategic vision.
            </p>

            {/* Tree nodes */}
            <div className="flex flex-col gap-2 font-mono text-xs">
              {groupExecutiveTeam.map((leader) => {
                const isActive = selectedOrgLeader?.name === leader.name;
                return (
                  <div
                    key={leader.name}
                    id={`leader-node-${leader.name.replace(/\s+/g, '-').toLowerCase()}`}
                    onClick={() => setSelectedOrgLeader(leader)}
                    className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                      isActive 
                        ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400 shadow-sm' 
                        : theme === 'dark' ? 'bg-black/20 border-white/5 hover:bg-white/5 text-white/80' : 'bg-slate-50 border-black/5 hover:bg-black/5 text-black/80'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <div className={`w-2.5 h-2.5 rounded-full ${isActive ? 'bg-indigo-500' : 'bg-neutral-600'}`}></div>
                      <div>
                        <p className="font-bold">{leader.name}</p>
                        <p className="text-[10px] opacity-60 font-sans mt-0.5">{leader.role}</p>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${isActive ? 'rotate-90 text-indigo-500' : 'opacity-40'}`} />
                  </div>
                );
              })}
            </div>

            {/* Active Leader Bio breakdown panel */}
            {selectedOrgLeader && (
              <div className={`p-4 rounded-xl border text-xs flex flex-col gap-3 ${
                theme === 'dark' ? 'bg-black/30 border-white/5' : 'bg-slate-100/40 border-black/5'
              }`} id="executive-bio-panel">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4.5 h-4.5 text-indigo-400" />
                  <span className="font-extrabold uppercase font-sans text-xs">{selectedOrgLeader.name} Biography</span>
                </div>
                
                <p className="opacity-80 leading-relaxed font-sans">{selectedOrgLeader.bio}</p>

                <div className="space-y-1.5 border-t border-b border-dashed border-neutral-700/30 py-3">
                  <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest block font-sans">Strategic Milestones achieved</span>
                  <ul className="list-inside space-y-1 pl-1">
                    {selectedOrgLeader.achievements.map((ach, idx) => (
                      <li key={idx} className="opacity-80 leading-relaxed text-[11px]">
                        &bull; {ach}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest block font-sans">Leadership Vision Vow</span>
                  <p className="italic opacity-85 mt-1 leading-relaxed text-indigo-300 font-serif">
                    &ldquo;{selectedOrgLeader.vision}&rdquo;
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>
        
      </div>

    </div>
  );
}
