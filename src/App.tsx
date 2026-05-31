import React, { useState, useEffect } from 'react';
import { 
  Sun, 
  Moon, 
  Database, 
  Cpu, 
  Wrench, 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  MessageSquare, 
  Share2, 
  Calendar, 
  ChevronRight,
  ShieldCheck,
  Globe2,
  Terminal,
  Bot,
  Layers,
  Award,
  CheckCircle,
  Sparkles,
  ArrowRight
} from 'lucide-react';

import { companyMilestones } from './data/corporateData';
import BusinessSegments from './components/BusinessSegments';
import AiCustomerPortal from './components/AiCustomerPortal';
import InvestorRelations from './components/InvestorRelations';
import IndustryDashboard from './components/IndustryDashboard';
import AiChatAssistant from './components/AiChatAssistant';

export default function App() {
  // Theme management: Default to Premium Dark Theme
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  
  // Floating AI drawer status
  const [isChatOpen, setIsChatOpen] = useState(false);

  // Active Main Navigation tab-state or viewport anchor tracking
  const [activeSegment, setActiveSegment] = useState<'home' | 'segments' | 'services' | 'portal' | 'investor' | 'dashboard' | 'milestones' | 'contact'>('home');

  // Real-Time Action Log Ticker (Architectural Honesty & transparency)
  const [sysLogs, setSysLogs] = useState<string[]>([
    "SYS_INIT: Notion VTec Berhad AI Enterprise Portal activated in region asia-east1-a.",
    "SYS_LINK: Dynamic telemetry connected securely with Klang Precision Plant #2."
  ]);

  // Contact Form & Meeting scheduler states
  const [isScheduled, setIsScheduled] = useState(false);
  const [selectedDate, setSelectedDate] = useState("2026-06-03");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("10:00 AM (Kuala Lumpur Time)");
  const [schedulerName, setSchedulerName] = useState("");
  const [schedulerEmail, setSchedulerEmail] = useState("");
  const [schedulerTopic, setSchedulerTopic] = useState("Digital Storage Spacers High-Volume Quote");

  // Contact form submission
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactMessage, setContactMessage] = useState("");

  const handleLogMsg = (msg: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setSysLogs(prev => [`[${timestamp}] ${msg}`, ...prev.slice(0, 4)]);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSuccess(true);
    handleLogMsg(`CONTACT_FORM: Inquiry recorded for client topic "${schedulerTopic}". Redirecting to active dispatch priority.`);
    setTimeout(() => {
      setContactSuccess(false);
    }, 4500);
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schedulerName || !schedulerEmail) {
      alert("Please enter both name and email to block the meeting slot.");
      return;
    }
    setIsScheduled(true);
    handleLogMsg(`MEETING_SCHEDULER: Virtual alignment booked on ${selectedDate} at ${selectedTimeSlot} for ${schedulerEmail}.`);
    setTimeout(() => {
      setIsScheduled(false);
      setSchedulerName("");
      setSchedulerEmail("");
    }, 6000);
  };

  const simulateWhatsAppRedirect = () => {
    handleLogMsg(`WHATSAPP_REDIRECT: Rerouting client to live manufacturing managers group...`);
    window.open("https://wa.me/#", "_blank");
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${
      theme === 'dark' 
        ? 'bg-[#08080a] text-[#f4f4f7]' 
        : 'bg-[#fafafc] text-[#1a1a20]'
    }`}>
      
      {/* Decorative ambient background flares */}
      <div className="absolute top-0 left-0 w-full h-[800px] pointer-events-none overflow-hidden z-0 select-none">
        <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[160px]"></div>
        <div className="absolute top-1/2 -left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-[100%] blur-[160px] opacity-70"></div>
      </div>

      {/* FIXED FLOATING OPERATIONS LOG BAR/TICKER */}
      <div className={`fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-xl h-10 flex items-center font-mono text-[10px] uppercase px-4 overflow-hidden select-none ${
        theme === 'dark' ? 'bg-black/8 w-full border-white/5 text-indigo-400' : 'bg-white/80 w-full border-black/5 text-indigo-600'
      }`} id="system-operation-ticker-bar">
        <div className="flex items-center gap-2 font-bold flex-shrink-0 border-r pr-3 border-inherit mr-3">
          <Terminal className="w-3.5 h-3.5 animate-pulse" />
          <span>Operational Feed:</span>
        </div>
        <div className="w-full flex justify-between gap-4 items-center">
          <span className="truncate italic font-semibold">{sysLogs[0] || "Awaiting operation metrics..."}</span>
          <span className="text-[9px] opacity-55 text-right font-bold hidden sm:inline whitespace-nowrap">
            LATENCY: Klang Factory Group &bull; STABLE
          </span>
        </div>
      </div>

      {/* HEADER NAVIGATION */}
      <nav className={`sticky top-0 z-50 h-16 border-b backdrop-blur-xl transition-colors duration-200 ${
        theme === 'dark' 
          ? 'border-white/5 bg-black/50 text-white' 
          : 'border-black/5 bg-white/80 text-neutral-900'
      }`} id="main-navigation-navbar">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-505 to-indigo-600 rounded-xl flex items-center justify-center font-black text-white text-lg tracking-wider shadow-lg shadow-indigo-600/20">
              NV
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold tracking-tight text-base leading-none font-display">NOTION VTEC</span>
              <span className="text-[9px] uppercase tracking-widest text-indigo-500 font-bold mt-0.5">Berhad AI Platform</span>
            </div>
          </a>

          {/* Desktop Nav anchors */}
          <div className="hidden lg:flex items-center gap-6 text-[11px] font-bold uppercase tracking-wider opacity-90">
            <a href="#divisions" className="hover:text-indigo-400 transition-colors">Divisions</a>
            <a href="#services" className="hover:text-indigo-400 transition-colors">Services</a>
            <a href="#portal" className="hover:text-indigo-400 transition-colors">AI Portal</a>
            <a href="#investor" className="hover:text-indigo-400 transition-colors">Investors</a>
            <a href="#dashboard" className="hover:text-indigo-400 transition-colors">Factory Stream</a>
            <a href="#milestones" className="hover:text-indigo-400 transition-colors">Milestones</a>
            <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            {/* Theme switcher */}
            <button 
              id="theme-toggler-btn"
              onClick={() => {
                setTheme(theme === 'dark' ? 'light' : 'dark');
                handleLogMsg(`THEME_SWITCHED: Swapped client presentation into ${theme === 'dark' ? 'LIGHT' : 'DARK'} Mode.`);
              }}
              className={`p-2 rounded-xl border transition-colors ${
                theme === 'dark' 
                  ? 'border-white/10 hover:bg-white/5 text-yellow-400' 
                  : 'border-black/15 hover:bg-black/5 text-indigo-600'
              }`}
              title="Change appearance mode"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Quick Chat Assistant Trigger */}
            <button
              id="btn-trigger-ai-assistant-header"
              onClick={() => {
                setIsChatOpen(!isChatOpen);
                handleLogMsg(`AI_ASSISTANT: Chat console status expanded.`);
              }}
              className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-indigo-600/10 flex items-center gap-1.5"
            >
              <Bot className="w-4 h-4" />
              <span className="hidden sm:inline">Ask AI 24/7</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10" id="master-view-container">
        
        {/* HERO SECTION */}
        <section className="py-12 md:py-20 relative" id="hero-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Left Info context */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 rounded-full text-indigo-400 text-xs font-bold uppercase tracking-wider select-none">
                <Globe2 className="w-3.5 h-3.5" />
                <span>Malaysian Engineering Excellence Worldwide</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-display leading-[1.08] tracking-tight">
                High Volume Manufacturing <br/>
                <span className="bg-gradient-to-r from-indigo-400 via-indigo-500 to-indigo-600 bg-clip-text text-transparent">
                  Without Compromising Precision
                </span>
              </h1>

              <p className={`text-base leading-relaxed ${theme === 'dark' ? 'text-white/60' : 'text-black/60'} max-w-xl`}>
                Global leaders in sub-micron precision engineering, server digital storage spacers, ISO-certified automotive stable engine gears, advanced EMS components, and custom AI-integrated factory lines.
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-2 select-all">
                <a 
                  id="hero-request-quote-btn"
                  href="#portal" 
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-indigo-600/30"
                >
                  Request Quotation
                </a>
                
                <a 
                  id="hero-portal-btn"
                  href="#portal" 
                  className={`px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-widest border transition-all ${
                    theme === 'dark' 
                      ? 'bg-white/5 border-white/10 hover:bg-white/10' 
                      : 'bg-black/5 border-black/10 hover:bg-black/10'
                  }`}
                >
                  Customer Portal
                </a>

                <a 
                  id="hero-investor-btn"
                  href="#investor" 
                  className={`px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-widest border transition-all ${
                    theme === 'dark' 
                      ? 'bg-white/5 border-white/10 hover:bg-white/10' 
                      : 'bg-black/5 border-black/10 hover:bg-black/10'
                  }`}
                >
                  Investor Relations
                </a>
              </div>

              {/* Statistics strip */}
              <div className="grid grid-cols-3 gap-6 pt-8 mt-4 border-t border-inherit">
                <div>
                  <span className="text-2xl font-extrabold tracking-tight text-indigo-400">1995</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest opacity-50 block mt-1">ESTABLISHED</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold tracking-tight text-indigo-400">25M+</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest opacity-50 block mt-1">MONTHLY CAPACITY</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold tracking-tight text-indigo-400">IATF 16949</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest opacity-50 block mt-1">AUDIT CERTIFIED</span>
                </div>
              </div>

            </div>

            {/* Hero Right Visuals: Interactive Dashboard Stats Mock */}
            <div className="lg:col-span-5 relative" id="hero-quick-dashboard">
              <div className={`p-6 rounded-2xl border flex flex-col gap-4 shadow-2xl relative overflow-hidden ${
                theme === 'dark' ? 'bg-[#101014] border-white/5' : 'bg-white border-black/5'
              }`}>
                <div className="flex justify-between items-center border-b pb-3 border-inherit">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[10px] font-mono tracking-wider font-bold">Klang Plant 1 Line Stat</span>
                  </div>
                  <span className="text-[9px] uppercase tracking-wider px-2 py-0.5 bg-indigo-500/10 text-indigo-400 font-bold rounded">
                    SYS_ACTIVE
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Machine Optimization Calibration Rate</span>
                      <span className="font-mono text-indigo-400">99.88%</span>
                    </div>
                    <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 w-[99.88%]"></div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Server HDD Spacer Production Yield</span>
                      <span className="font-mono text-indigo-400">12M units/mth</span>
                    </div>
                    <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[92%]"></div>
                    </div>
                  </div>

                  {/* Micro list */}
                  <div className={`p-4 rounded-xl border space-y-1.5 font-mono text-[10px] ${
                    theme === 'dark' ? 'bg-black/40 border-white/5' : 'bg-slate-50 border-black/5'
                  }`}>
                    <div className="flex justify-between text-indigo-400 font-bold">
                      <span>[ACTIVE] CNC Core Mill 4</span>
                      <span>8,500 RPM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>[OK] Class 100 organic particle sweep</span>
                      <span>10.55.31 UTC</span>
                    </div>
                    <div className="flex justify-between text-emerald-400">
                      <span>[STABLE] Laser parallelism check</span>
                      <span>1.15um Off</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </section>

        {/* SECTION 1: BUSINESS SEGMENTS DEEP COMPONENT */}
        <section className="py-12 border-t border-inherit" id="divisions">
          <BusinessSegments theme={theme} />
        </section>

        {/* SECTION 2: SERVICES STANDARDS (PRECISION, TOOLING, QUALITY ASSURANCE) */}
        <section className="py-16 border-t border-inherit" id="services">
          <div className="flex flex-col items-center text-center gap-3 mb-12">
            <span className="text-xs uppercase tracking-widest font-extrabold text-indigo-500">Corporate Expertise</span>
            <h2 className="text-3xl font-extrabold font-display">Specialized Engineering Services</h2>
            <p className={`text-sm max-w-xl ${theme === 'dark' ? 'text-white/60' : 'text-black/60'}`}>
              Ensuring extreme mechanical durability from custom product blueprint toolings to real-time AI automated inspection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service A */}
            <div className={`p-6 rounded-2xl border flex flex-col gap-4 ${
              theme === 'dark' ? 'bg-neutral-900/40 border-white/5' : 'bg-white border-black/10'
            }`}>
              <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400">
                <Wrench className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg">Precision Machining</h3>
              <p className="text-xs opacity-80 leading-relaxed">
                Expert CNC Turning, milling, and multi-stage carbon drilling operations customized to provide high wear durability for severe storage drive alignments and server grids.
              </p>
              <ul className="text-[11px] font-mono space-y-2 pt-2 opacity-90 border-t border-inherit mt-auto">
                <li className="text-indigo-400">&bull; CNC Turning limits under &le; 1.2μm</li>
                <li className="text-indigo-400">&bull; Custom metal stampings</li>
                <li className="text-indigo-400 font-sans"> &bull; High volume casting options</li>
              </ul>
            </div>

            {/* Service B */}
            <div className={`p-6 rounded-2xl border flex flex-col gap-4 ${
              theme === 'dark' ? 'bg-neutral-900/40 border-white/5' : 'bg-white border-black/10'
            }`}>
              <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg">Tooling Development</h3>
              <p className="text-xs opacity-80 leading-relaxed">
                Dedicated in-house prototyping CAD units fabricate custom jigs of Aerospace calibrations. We construct, temper, and polish steel press-tools that maintain absolute geometry.
              </p>
              <ul className="text-[11px] font-mono space-y-2 pt-2 opacity-90 border-t border-inherit mt-auto">
                <li className="text-indigo-400">&bull; Steel die calibration</li>
                <li className="text-indigo-400">&bull; Customized physical jigs</li>
                <li className="text-indigo-400 font-sans">&bull; Rapid turnaround prototypes</li>
              </ul>
            </div>

            {/* Service C */}
            <div className={`p-6 rounded-2xl border flex flex-col gap-4 ${
              theme === 'dark' ? 'bg-neutral-900/40 border-white/5' : 'bg-white border-black/10'
            }`}>
              <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center text-indigo-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg">Quality Assurance &amp; Defect Detection</h3>
              <p className="text-xs opacity-80 leading-relaxed">
                Combining high speed lasers and 24/7 scanning lenses to flag micron anomalies on millions of active server parts, aligned strictly inside IATF 16949 parameters.
              </p>
              <ul className="text-[11px] font-mono space-y-2 pt-2 opacity-90 border-t border-inherit mt-auto">
                <li className="text-indigo-400">&bull; Intelligent defect checks</li>
                <li className="text-indigo-400">&bull; Sub-micron parallelism testing</li>
                <li className="text-indigo-400 font-sans">&bull; Dustless dust testing Class 100</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 3: AI CUSTOMER PORTAL COMPONENT WITH SIGN PAD */}
        <section className="py-12 border-t border-inherit" id="portal">
          <AiCustomerPortal theme={theme} onLogMsg={handleLogMsg} />
        </section>

        {/* SECTION 4: SMART FACTORY 4.0 REALTIME TELEMETRY SYSTEM */}
        <section className="py-12 border-t border-inherit" id="dashboard">
          <IndustryDashboard theme={theme} onLogMsg={handleLogMsg} />
        </section>

        {/* SECTION 5: INVESTOR RELATIONS COMPONENT (GOVERNANCE & DIRECTORS ASSISTANT) */}
        <section className="py-16 border-t border-inherit" id="investor">
          <InvestorRelations theme={theme} onLogMsg={handleLogMsg} />
        </section>

        {/* SECTION 6: MILESTONES INTEGRATIVE HISTORY */}
        <section className="py-16 border-t border-inherit" id="milestones">
          <div className="flex flex-col items-center text-center gap-3 mb-12">
            <span className="text-xs uppercase tracking-widest font-extrabold text-indigo-500 font-mono">Our History</span>
            <h2 className="text-3xl font-extrabold font-display">Trajectory of Growth &amp; Precision</h2>
            <p className={`text-sm max-w-xl ${theme === 'dark' ? 'text-white/60' : 'text-black/60'}`}>
              Tracing our steps from a modest 1995 Klang tooling layout into a global high-volume manufacturing force.
            </p>
          </div>

          {/* Interactive milestones timeline layout */}
          <div className="relative pl-8 sm:pl-0 sm:grid sm:grid-cols-2 gap-8 before:absolute before:left-3.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-indigo-600/30 sm:before:left-1/2 sm:before:-ml-0.25">
            {companyMilestones.map((milestone, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={milestone.year} 
                  className={`relative mb-8 sm:mb-0 flex flex-col ${
                    isEven ? 'sm:text-right sm:items-end' : 'sm:text-left sm:items-start'
                  }`}
                  id={`milestone-${milestone.year}`}
                >
                  {/* Circle locator bullet */}
                  <div className={`absolute -left-8 sm:left-auto w-4.5 h-4.5 rounded-full border-2 border-indigo-600 flex items-center justify-center transition-all ${
                    milestone.highlight 
                      ? 'bg-indigo-600 shadow shadow-indigo-600/40 text-white scale-110' 
                      : 'bg-black'
                  } ${
                    isEven ? 'sm:-right-2.2 sm:translate-x-1/2' : 'sm:-left-2.2 sm:-translate-x-1/2'
                  }`}>
                    <div className="w-1.5 h-1.5 bg-[#fafafc] rounded-full"></div>
                  </div>

                  <div className={`p-5 rounded-2xl border flex flex-col gap-1 w-full sm:max-w-md ${
                    theme === 'dark' ? 'bg-[#101015] border-white/5' : 'bg-white border-black/10 shadow-sm'
                  }`}>
                    <span className="font-mono text-xs font-black text-indigo-400 uppercase tracking-widest block">{milestone.year}</span>
                    <h4 className="font-bold text-sm tracking-tight">{milestone.title}</h4>
                    <p className={`text-xs mt-1 leading-relaxed opacity-75 ${isEven ? 'sm:text-right' : 'sm:text-left'}`}>
                      {milestone.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 7: CONTACT US (MAP, ACTIONS, MEETING SCHEDULER & WHATSAPP) */}
        <section className="py-16 border-t border-inherit" id="contact">
          <div className="flex flex-col items-center text-center gap-3 mb-12">
            <span className="text-xs uppercase tracking-widest font-extrabold text-[#6366f1] font-mono">Contact Division</span>
            <h2 className="text-3xl font-extrabold font-display">Align with our Specialists</h2>
            <p className={`text-sm max-w-xl ${theme === 'dark' ? 'text-white/60' : 'text-black/60'}`}>
              Schedule plant visits, organize virtual team audits or simulate immediate messenger integrations with our leadership group.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Contact Form Details */}
            <div className={`lg:col-span-4 border p-6 rounded-2xl flex flex-col gap-6 ${
              theme === 'dark' ? 'bg-[#121215] border-white/5' : 'bg-white border-black/5 shadow-sm'
            }`}>
              <h3 className="font-bold text-base font-display uppercase tracking-wider text-indigo-400 pb-2 border-b border-inherit">
                Direct Contact Desk
              </h3>
              
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="space-y-1.5 text-xs">
                  <label htmlFor="contact-firm" className="block uppercase opacity-55 font-bold">Client Enterprise Title</label>
                  <input
                    id="contact-firm"
                    type="text"
                    required
                    placeholder="e.g., SpaceX Components Division"
                    className={`w-full p-2.5 rounded-xl border outline-none ${
                      theme === 'dark' ? 'bg-black border-white/10 text-white' : 'bg-white border-black/10 text-neutral-800'
                    }`}
                  />
                </div>

                <div className="space-y-1.5 text-xs">
                  <label htmlFor="contact-service" className="block uppercase opacity-55 font-bold">Primary Division Interest</label>
                  <select
                    id="contact-service"
                    value={schedulerTopic}
                    onChange={(e) => setSchedulerTopic(e.target.value)}
                    className={`w-full p-2.5 rounded-xl border outline-none font-semibold ${
                      theme === 'dark' ? 'bg-neutral-800 border-white/10 text-white' : 'bg-slate-50 border-black/10 text-neutral-800'
                    }`}
                  >
                    <option value="Digital Storage Spacers High-Volume Quote">Digital Storage (HDD Spacer Ring Arrays)</option>
                    <option value="Automotive Parts Sub-micron Calibrations">Automotive Components (Engine Plungers & EV Parts)</option>
                    <option value="EMS High Accuracy Fixture Fabrication">EMS Accessories & Precision Tool Jigs</option>
                  </select>
                </div>

                <div className="space-y-1.5 text-xs">
                  <label htmlFor="contact-message" className="block uppercase opacity-55 font-bold">Technical Specifications Brief</label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="List required monthly volume, CAD alloy preferences, and expected Class 100 testing terms..."
                    className={`w-full p-2.5 rounded-xl border outline-none resize-none leading-relaxed ${
                      theme === 'dark' ? 'bg-black border-white/10 text-white' : 'bg-white border-black/10 text-neutral-800'
                    }`}
                  />
                </div>

                {contactSuccess && (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs rounded-xl flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 flex-shrink-0" />
                    <span>Technical dispatch updated. We have mapped your parameters successfully.</span>
                  </div>
                )}

                <button
                  id="btn-submit-corporate-contact-desk"
                  type="submit"
                  disabled={contactSuccess}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 font-extrabold text-white text-xs uppercase tracking-widest rounded-xl transition-all"
                >
                  Dispatch Specifications Inquiry
                </button>
              </form>

              {/* simulated social messaging */}
              <div className="border-t pt-4 border-inherit space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-50 block">Instant Chat Integration</span>
                <button
                  id="btn-whatsapp-redirect-group"
                  onClick={simulateWhatsAppRedirect}
                  className="w-full py-2 bg-emerald-500/10 hover:bg-emerald-600 hover:text-white border border-emerald-500/25 text-emerald-400 font-extrabold text-xs uppercase tracking-wide rounded-xl transition-all flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Launch WhatsApp Specialist Hotline</span>
                </button>
              </div>

            </div>

            {/* Live Meeting calendar scheduler slot blocker */}
            <div className={`lg:col-span-4 border p-6 rounded-2xl flex flex-col gap-4 ${
              theme === 'dark' ? 'bg-[#121215] border-white/5' : 'bg-white border-black/5 shadow-sm'
            }`}>
              <h3 className="font-bold text-base font-display uppercase tracking-wider text-indigo-400 pb-2 border-b border-inherit">
                Active Meeting Scheduler
              </h3>

              <p className="text-xs opacity-75 leading-relaxed">
                Block live 30-minute briefings with our Managing CEO William Choo or Technical managers to discuss custom cleanroom production.
              </p>

              <form onSubmit={handleScheduleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="schedule-date" className="block font-bold opacity-60">Meeting Date</label>
                    <input
                      id="schedule-date"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className={`w-full p-2 rounded-xl text-xs border outline-none font-sans ${
                        theme === 'dark' ? 'bg-black border-white/10 text-white' : 'bg-white border-black/10 text-neutral-800'
                      }`}
                    />
                  </div>
                  
                  <div className="space-y-1.5 text-xs">
                    <label htmlFor="schedule-slot" className="block font-bold opacity-60">Time Slot</label>
                    <select
                      id="schedule-slot"
                      value={selectedTimeSlot}
                      onChange={(e) => setSelectedTimeSlot(e.target.value)}
                      className={`w-full p-2 rounded-xl text-xs border outline-none font-sans font-semibold ${
                        theme === 'dark' ? 'bg-neutral-800 border-white/10 text-white' : 'bg-slate-50 border-black/10 text-neutral-800'
                      }`}
                    >
                      <option value="09:00 AM (Kuala Lumpur Time)">09:00 AM MYT</option>
                      <option value="10:00 AM (Kuala Lumpur Time)">10:00 AM MYT</option>
                      <option value="02:00 PM (Kuala Lumpur Time)">02:00 PM MYT</option>
                      <option value="04:00 PM (Kuala Lumpur Time)">04:00 PM MYT</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5 text-xs">
                  <label htmlFor="schedule-person" className="block font-bold opacity-60">Your Representative Name</label>
                  <input
                    id="schedule-person"
                    type="text"
                    required
                    value={schedulerName}
                    onChange={(e) => setSchedulerName(e.target.value)}
                    placeholder="e.g., Samantha Wong, Chief of procurement"
                    className={`w-full p-2 rounded-xl border outline-none ${
                      theme === 'dark' ? 'bg-black border-white/10' : 'bg-white border-black/10'
                    }`}
                  />
                </div>

                <div className="space-y-1.5 text-xs">
                  <label htmlFor="schedule-email" className="block font-bold opacity-60">Professional Corporate Email</label>
                  <input
                    id="schedule-email"
                    type="email"
                    required
                    value={schedulerEmail}
                    onChange={(e) => setSchedulerEmail(e.target.value)}
                    placeholder="e.g., s.wong@spacex.com"
                    className={`w-full p-2 rounded-xl border outline-none ${
                      theme === 'dark' ? 'bg-black border-white/10' : 'bg-white border-black/10'
                    }`}
                  />
                </div>

                {isScheduled && (
                  <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] rounded-xl leading-relaxed space-y-1">
                    <p className="font-bold">Meeting Reserved successfully!</p>
                    <p>Calendly sync confirmed on <b>{selectedDate}</b> at <b>{selectedTimeSlot}</b>. A secure invitation was drafted to {schedulerEmail}.</p>
                  </div>
                )}

                <button
                  id="btn-schedule-meeting"
                  type="submit"
                  disabled={isScheduled}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs uppercase tracking-wide rounded-xl transition-all"
                >
                  Block brief on Calendar
                </button>
              </form>
            </div>

            {/* SVG Interactive Map representation of active factories */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <div className={`p-6 rounded-2xl border flex flex-col gap-4 relative overflow-hidden h-full justify-between ${
                theme === 'dark' ? 'bg-[#121215] border-white/5' : 'bg-white border-black/5 shadow-sm'
              }`}>
                <div>
                  <h3 className="font-bold text-base font-display uppercase tracking-wider text-indigo-400 pb-2 border-b border-inherit mb-3">
                    Malaysian Plant Coordinate
                  </h3>
                  <p className="text-xs opacity-75 leading-relaxed">
                    Corporate headquarters located securely in Selangor, Malaysia with high volume plant nodes in Klang and Johor coordinating direct air transport paths.
                  </p>
                </div>

                {/* SVG Map Widget */}
                <div className="h-44 rounded-xl border border-neutral-700/20 relative overflow-hidden bg-black flex items-center justify-center p-3">
                  <svg 
                    viewBox="0 0 300 160" 
                    className="w-full h-full text-indigo-500/10"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Simplified Malaysia Grid outline */}
                    <path 
                      d="M20,120 Q50,70 120,60 Q150,50 180,90 Q220,120 280,100" 
                      fill="none" 
                      stroke="rgba(255,255,255,0.06)" 
                      strokeWidth="2.5" 
                    />
                    
                    {/* Plant indicators with pulsers */}
                    <g className="cursor-pointer" onClick={() => handleLogMsg("HQ_CLICKED: Selangor corporate headquarters telemetry steady.")}>
                      <circle cx="100" cy="80" r="4.5" fill="#6366f1" className="animate-ping" />
                      <circle cx="100" cy="80" r="3.5" fill="#6366f1" />
                      <text x="110" y="82" className="text-[7.5px] font-sans font-bold fill-white">Selangor HQ</text>
                    </g>

                    <g className="cursor-pointer" onClick={() => handleLogMsg("KLANG_PLANT_CLICKED: Klang custom casting line reporting zero anomalies.")}>
                      <circle cx="85" cy="98" r="3.5" fill="#10b981" />
                      <text x="94" y="103" className="text-[7px] font-sans font-semibold fill-emerald-400">Klang Plant nodes</text>
                    </g>

                    <g className="cursor-pointer" onClick={() => handleLogMsg("JOHOR_PLANT_CLICKED: Johor high purity EMS assemblies online.")}>
                      <circle cx="150" cy="120" r="3.5" fill="#f59e0b" />
                      <text x="158" y="123" className="text-[7px] font-sans font-semibold fill-amber-400">Johor EMS Hub</text>
                    </g>
                  </svg>
                  <span className="absolute bottom-2 left-2 text-[8px] font-mono opacity-40">Map coordinates: 3.1390&deg; N, 101.6869&deg; E</span>
                </div>

                <div className="space-y-2 text-xs font-mono pt-3 border-t border-inherit">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    <span className="opacity-80">Lot 4, Jalan Riang 21, Klang, Malaysia</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    <span className="opacity-80">+603-3343 2233</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    <span className="opacity-80">sales@notionvtec.com</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

      </main>

      {/* FLOATING 24/7 conversative chat support Drawer */}
      <AiChatAssistant 
        theme={theme} 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)} 
        onLogMsg={handleLogMsg} 
      />

      {/* FOOTER */}
      <footer className={`border-t py-12 mt-16 pb-20 justify-center text-center ${
        theme === 'dark' ? 'border-white/5 bg-black/60 text-white/50' : 'border-black/5 bg-slate-100/50 text-black/50'
      }`} id="page-footer">
        <div className="max-w-7xl mx-auto px-4 text-xs space-y-6">
          <p className="font-bold text-indigo-400">NOTION VTEC BERHAD PLATFORM &bull; ENTERPRISE VERSION 4.0</p>
          <p className="max-w-xl mx-auto opacity-75">
            &copy; 2026 Notion VTec Berhad. All physical blueprints, Spacer cad layouts, automotive plungers, and ESG corporate governance indicators are subject to strict regulatory compliance guidelines in Malaysia and EU boundaries.
          </p>
          
          {/* Developer Credit Panel */}
          <div className={`max-w-md mx-auto p-4 rounded-xl border text-left mt-4 ${
            theme === 'dark' ? 'bg-[#101015] border-white/5' : 'bg-white border-black/10 shadow-sm'
          }`} id="developer-credits-card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px]">
              <div>
                <span className="text-[9px] uppercase tracking-wider text-indigo-400 font-bold block mb-0.5">Application Engineer</span>
                <p className="font-bold text-sm text-indigo-300 font-display">Karan Singh</p>
              </div>
              <div className="space-y-1 text-right sm:text-right text-xs self-start sm:self-center">
                <a href="mailto:karan1611singh@gmail.com" className="block text-indigo-400 hover:underline">
                  karan1611singh@gmail.com
                </a>
                <a href="https://wa.me/601125591644" target="_blank" rel="noopener noreferrer" className="block text-emerald-400 hover:underline font-mono">
                  WhatsApp: +601125591644
                </a>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-4 text-indigo-500 font-semibold select-none pt-2">
            <a href="https://notionvtec.com/" target="_blank" rel="noopener noreferrer" className="hover:underline">Bursa Malaysia Listing</a>
            <span>&bull;</span>
            <a href="#investor" className="hover:underline">Governance Audit</a>
            <span>&bull;</span>
            <a href="#portal" className="hover:underline">Secure Cloud Portal</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
