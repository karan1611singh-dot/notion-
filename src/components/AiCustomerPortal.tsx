import React, { useState, useRef, useEffect } from 'react';
import { 
  FileText, 
  Upload, 
  Cpu, 
  DollarSign, 
  Calendar, 
  ShieldCheck, 
  Download, 
  PenTool, 
  ListOrdered, 
  Activity, 
  Clock, 
  CheckCircle, 
  FileSignature, 
  Trash2,
  Lock,
  ChevronDown,
  RefreshCw,
  Eye,
  AlertCircle
} from 'lucide-react';
import { smartDocumentsPreset } from '../data/corporateData';

interface AiCustomerPortalProps {
  theme: 'dark' | 'light';
  onLogMsg: (msg: string) => void;
}

export default function AiCustomerPortal({ theme, onLogMsg }: AiCustomerPortalProps) {
  // Session Simulation
  const [isLoggedIn, setIsLoggedIn] = useState(true);
  const [clientCompany, setClientCompany] = useState("SpaceX Systems Div");
  const [clientKey, setClientKey] = useState("NVB-ACC-40899");
  
  // File Upload State
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{name: string, size: string, textContent?: string} | null>({
    name: "Spacer-Rings-CAD-Spec-E88.dwg",
    size: "1.2 MB"
  });
  const [volumeRequirement, setVolumeRequirement] = useState(150000);
  const [divisionSegment, setDivisionSegment] = useState("Digital Storage");
  
  // Live quotation response states
  const [quotationLoading, setQuotationLoading] = useState(false);
  const [quotationResult, setQuotationResult] = useState<any>({
    quotationNumber: "NVQ-2026-4482",
    materialRecommendation: "High purity Alcoa Aluminum Alloy 6061-T6 (Silicon-Magnesium formulation)",
    estimatedUnitCost: 1.15,
    setupFee: 1250,
    totalCostEstimate: 173750,
    leadTimeWeeks: 4,
    technicalConsiderations: "Precision milled flat parallels specified. Class 100 dustless sonic bath required post fabrication prior to shipment to ensure zero residual organic carbon trace.",
    toleranceQualityPromise: "Tolerance check guarantees parallelism under 1.2 micron. Multi-angle optical verification deployed on live lines."
  });

  // Production Tracker Status
  const [activeOrderStep, setActiveOrderStep] = useState(2); // 0: Raw casting, 1: Tool design, 2: CNC Milling, 3: Optical Inspection, 4: Boxed & Shipped
  const productionSteps = [
    { title: "Raw Casting / Forging", date: "May 10", desc: "Aero alloy blanks received and heat tempered" },
    { title: "Tooling / Fixtures Calibrated", date: "May 14", desc: "High wear carbide tooling set up on Klang CNC Group 4" },
    { title: "CNC Precision Milling", date: "In Progress", desc: "Active milling cycle, live parallelism check 1.1μm" },
    { title: "Acoustic / Optical QA", date: "Pending", desc: "Class 100 cleanroom robotic laser measurements scanner" },
    { title: "Kanban dispatch", date: "Pending", desc: "Just-In-Time custom custom carton packing" }
  ];

  // Document states
  const [docsList, setDocsList] = useState(smartDocumentsPreset);
  const [selectedDocForSig, setSelectedDocForSig] = useState<any | null>(null);
  const [downloadHistory, setDownloadHistory] = useState<string[]>([
    "Downloaded ISO Certificate (System, May 30)",
    "Downloaded CAD Blueprint (SpaceX Acc, May 29)"
  ]);

  // Digital Signature Canvas
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [docSignedSuccess, setDocSignedSuccess] = useState(false);

  // Handle file actions
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFile({
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`
      });
      onLogMsg(`FILE_UPLOADED: Named ${file.name} successfully updated to cache.`);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile({
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`
      });
      onLogMsg(`FILE_SELECTED: ${file.name} prepared for AI Quotation System`);
    }
  };

  // Run AI Quotation Generation
  const triggerAiQuotation = async () => {
    if (!selectedFile) {
      alert("Please upload/select a CAD or specification file first.");
      return;
    }
    setQuotationLoading(true);
    setQuotationResult(null);
    onLogMsg(`API_CALL: Fetching quotation estimate from server via Gemini...`);

    try {
      const response = await fetch('/api/gemini/generate-quotation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: selectedFile.name,
          fileType: "Engineering Spec Blueprint",
          segment: divisionSegment,
          quantity: volumeRequirement,
          fileContent: `Monthly requirements of ${volumeRequirement} precision parts. Preferred alloy with ISO/AS standard alignment.`
        })
      });

      const data = await response.json();
      if (data.error) throw new Error(data.error);

      if (data.quotation) {
        setQuotationResult(data.quotation);
        onLogMsg(`API_SUCCESS: Custom quotation generated: ${data.quotation.quotationNumber}`);
      }
    } catch (err: any) {
      console.error(err);
      onLogMsg(`API_ERROR: Quotation generation failed: ${err.message}`);
      // Fallback estimate
      setQuotationResult({
        quotationNumber: `NVQ-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        materialRecommendation: "Anodized Aerospace Aluminum Alloy (Al-Si series)",
        estimatedUnitCost: 1.45,
        setupFee: 1500,
        totalCostEstimate: volumeRequirement * 1.45 + 1500,
        leadTimeWeeks: 5,
        technicalConsiderations: "Standard high precision custom tooling required. Direct multi-phase CAD feedback loop suggested.",
        toleranceQualityPromise: "Precision tolerance under 1.5 micron. Validated inside ISO Cleanrooms."
      });
    } finally {
      setQuotationLoading(false);
    }
  };

  // Signature Pad drawing
  useEffect(() => {
    if (selectedDocForSig && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = theme === 'dark' ? '#c084fc' : '#4f46e5';
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        // Clear previous drawing
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setDocSignedSuccess(false);
      }
    }
  }, [selectedDocForSig]);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    draw(e);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.beginPath();
    }
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const clearSignature = () => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.beginPath();
        setDocSignedSuccess(false);
      }
    }
  };

  const saveSignature = () => {
    if (!selectedDocForSig) return;
    setDocSignedSuccess(true);
    
    // Update document status set
    setDocsList(prev => prev.map(d => {
      if (d.id === selectedDocForSig.id) {
        return { 
          ...d, 
          status: "Legally Signed", 
          version: `v${(parseFloat(d.version.replace('v', '')) + 0.1).toFixed(1)}` 
        };
      }
      return d;
    }));

    onLogMsg(`DOCUMENT_SIGNED: ${selectedDocForSig.title} marked signed with electronic signature.`);
    setTimeout(() => {
      setSelectedDocForSig(null);
    }, 1800);
  };

  const triggerDownload = (title: string) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setDownloadHistory(prev => [
      `Downloaded ${title} (${timestamp})`,
      ...prev
    ]);
    alert(`Mock downloading highly secure document: ${title}`);
  };

  return (
    <div className="py-8" id="customer-portal-component">
      
      {/* Upper info */}
      <div className="flex flex-col md:flex-row items-start justify-between border-b pb-6 mb-8 gap-4 border-inherit">
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-indigo-500">Collaborative Cloud Services</span>
          <h2 className="text-3xl font-extrabold font-display mt-0.5">AI Customer Portal &amp; Document Center</h2>
          <p className="text-sm opacity-70 mt-1">
            Analyze CAD drawings with generative vision algorithms, track active production steps, and sign corporate contracts.
          </p>
        </div>

        {/* simulated corporate badge */}
        <div className={`p-3 rounded-xl border flex items-center gap-3 ${
          theme === 'dark' ? 'bg-[#15151b] border-white/5' : 'bg-white border-black/5'
        }`}>
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div className="text-xs">
            <div className="font-bold">{clientCompany}</div>
            <div className="opacity-50 font-mono text-[9px]">Account ID: {clientKey}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: AI Quotation system & Production Step Tracker */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          
          {/* Box 1: Drop file & Request Quotation */}
          <div className={`border p-6 rounded-2xl flex flex-col gap-4 relative overflow-hidden ${
            theme === 'dark' ? 'bg-neutral-900/30 border-white/5' : 'bg-white border-black/5 shadow-sm'
          }`}>
            <div className="flex items-center justify-between border-b pb-3 border-inherit">
              <h3 className="font-bold text-lg font-display flex items-center gap-2">
                <Cpu className="w-5 h-5 text-indigo-400" />
                Autonomous AI Quotation Creator
              </h3>
              <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-mono px-2 py-0.5 rounded">
                SECURE_CAD_SSL
              </span>
            </div>

            <p className="text-xs opacity-75">
              Drop your custom aerospace, automotive stable, or memory spacers CAD blueprint below. Our server-side neural engine estimates casting cost, recommends ideal Alloys, and creates production parameters instantly.
            </p>

            {/* Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 opacity-60">
                  Target Business Segment
                </label>
                <select
                  id="segment-select"
                  value={divisionSegment}
                  onChange={(e) => setDivisionSegment(e.target.value)}
                  className={`w-full text-xs p-2.5 rounded-xl border outline-none font-semibold ${
                    theme === 'dark' ? 'bg-neutral-800 border-white/10 text-white' : 'bg-slate-50 border-black/10 text-black'
                  }`}
                >
                  <option value="Digital Storage">Digital Storage (HDD Specs)</option>
                  <option value="Automotive">Automotive Engine/EV Units</option>
                  <option value="EMS Accessories">EMS Accessories Part</option>
                  <option value="Aerospace">Aerospace System Fixture</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider mb-1.5 opacity-60">
                  Target Monthly Volume
                </label>
                <input
                  id="volume-input"
                  type="number"
                  value={volumeRequirement}
                  onChange={(e) => setVolumeRequirement(parseInt(e.target.value) || 0)}
                  className={`w-full text-xs p-2.5 rounded-xl border outline-none font-semibold font-mono ${
                    theme === 'dark' ? 'bg-neutral-800 border-white/10 text-white' : 'bg-slate-50 border-black/10 text-black'
                  }`}
                />
              </div>
            </div>

            {/* Drag & Drop Area */}
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
                dragActive ? 'border-indigo-500 bg-indigo-500/5' : 'border-neutral-700/30'
              }`}
            >
              <Upload className="w-8 h-8 text-indigo-500 mx-auto mb-2 animate-bounce" />
              <p className="text-xs font-semibold">Drag and drop CAD/PDF specs here</p>
              <p className="text-[10px] opacity-45 mt-1">Accepts DWG, DXF, CATPart, PDF, STEP format up to 45MB</p>
              
              <label className="mt-3 inline-block cursor-pointer px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-colors">
                Browse Files
                <input 
                  type="file" 
                  className="hidden" 
                  onChange={handleFileInput} 
                  accept=".dwg,.dxf,.pdf,.step,.step,.stp"
                />
              </label>
            </div>

            {/* Selected File Display */}
            {selectedFile && (
              <div className={`p-3 rounded-xl border text-xs flex items-center justify-between ${
                theme === 'dark' ? 'bg-black/30 border-white/5' : 'bg-slate-50 border-black/5'
              }`}>
                <div className="flex items-center gap-2.5">
                  <FileText className="w-5 h-5 text-indigo-400" />
                  <div>
                    <p className="font-semibold">{selectedFile.name}</p>
                    <p className="text-[10px] opacity-50">File Size: {selectedFile.size} • Readiness: Perfect for AI processing</p>
                  </div>
                </div>
                <button
                  id="btn-remove-selected-file"
                  onClick={() => setSelectedFile(null)}
                  className="p-1 hover:text-red-500 transition-colors"
                  title="Remove Spec File"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Execute Request */}
            <button
              id="btn-trigger-ai-quotation"
              onClick={triggerAiQuotation}
              disabled={quotationLoading || !selectedFile}
              className="py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs uppercase tracking-widest font-extrabold rounded-xl transition-all disabled:opacity-40 select-none flex items-center justify-center gap-2"
            >
              {quotationLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Configuring AI Quotation Matrix...</span>
                </>
              ) : (
                <>
                  <PenTool className="w-4 h-4" />
                  <span>Instruct AI to Generate Custom Quotation</span>
                </>
              )}
            </button>

            {/* Quotation Outputs */}
            {quotationResult && (
              <div className={`mt-2 p-5 rounded-xl border ${
                theme === 'dark' ? 'bg-[#0f0f13] border-indigo-500/20' : 'bg-slate-50 border-indigo-500/20'
              } flex flex-col gap-4`}>
                <div className="flex items-center justify-between border-b border-dashed border-neutral-700/30 pb-2">
                  <span className="text-xs font-bold text-indigo-400">OFFICIAL ESTIMATE CERTIFICATION</span>
                  <span className="text-[10px] font-mono font-bold">{quotationResult.quotationNumber}</span>
                </div>

                <div className="grid grid-cols-2 gap-4 font-mono text-xs">
                  <div>
                    <span className="text-[10px] opacity-45 uppercase tracking-wider block">Recommended Material:</span>
                    <span className="font-bold text-indigo-400 block mt-0.5">{quotationResult.materialRecommendation}</span>
                  </div>
                  <div>
                    <span className="text-[10px] opacity-45 uppercase tracking-wider block">Lead Time:</span>
                    <span className="font-bold block mt-0.5">{quotationResult.leadTimeWeeks} Manufacturing Weeks</span>
                  </div>
                  <div>
                    <span className="text-[10px] opacity-45 uppercase tracking-wider block">Est. Unit Price:</span>
                    <span className="font-bold text-emerald-500 block mt-0.5">${quotationResult.estimatedUnitCost.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-[10px] opacity-45 uppercase tracking-wider block">Tooling / Set Up Fee:</span>
                    <span className="font-bold block mt-0.5">${quotationResult.setupFee}</span>
                  </div>
                </div>

                <div className="border-t border-dashed border-neutral-700/30 pt-3">
                  <span className="text-[10px] uppercase font-bold text-indigo-400 block mb-1">Total Estimated Contract Cost:</span>
                  <span className="text-2xl font-extrabold text-emerald-500 font-mono">
                    ${quotationResult.totalCostEstimate ? quotationResult.totalCostEstimate.toLocaleString() : (volumeRequirement * quotationResult.estimatedUnitCost + quotationResult.setupFee).toLocaleString()}
                  </span>
                </div>

                <div className="text-[11px] leading-relaxed opacity-75 bg-indigo-500/5 p-3 rounded-lg border border-indigo-500/10 space-y-1">
                  <p><b>Technical Considerations:</b> {quotationResult.technicalConsiderations}</p>
                  <p className="mt-1.5 text-indigo-400 text-[10px] flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 flex-shrink-0" />
                    <span><b>Fidelity Promise:</b> {quotationResult.toleranceQualityPromise}</span>
                  </p>
                </div>

                <button
                  id="btn-add-quotation-to-document-center"
                  onClick={() => {
                    const newDoc = {
                      id: `doc-${Date.now()}`,
                      title: `CAD Estimate ${quotationResult.quotationNumber}`,
                      type: "Quotation",
                      date: "Today",
                      size: "64 KB",
                      status: "Requires Signature",
                      version: "v1.0",
                      category: "Commercial"
                    };
                    setDocsList(prev => [newDoc, ...prev]);
                    onLogMsg(`DOCUMENT_ADDED: Newly compiled ${newDoc.title} added to Smart Document Vault.`);
                    alert("Quotation successfully compiled & exported into Smart Document Center! You can now digitally sign it below.");
                  }}
                  className="w-full py-2 bg-indigo-600/25 hover:bg-indigo-600 hover:text-white border border-indigo-500/30 text-indigo-400 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <PenTool className="w-3.5 h-3.5" />
                  <span>Approve &amp; Export into Secure Documents Vault</span>
                </button>
              </div>
            )}
          </div>

          {/* Box 2: Production Status Tracker */}
          <div className={`border p-6 rounded-2xl flex flex-col gap-4 ${
            theme === 'dark' ? 'bg-[#121215] border-white/5' : 'bg-white border-black/5 shadow-sm'
          }`}>
            <h3 className="font-bold text-lg font-display flex items-center gap-2">
              <Activity className="w-5 h-5 text-indigo-400" />
              Real-Time Production &amp; Defect Tracker
            </h3>

            <p className="text-xs opacity-75 leading-relaxed">
              Below represents the active milling, casting and calibration stages monitored directly on physical lines in our Selangor facilities. 
              Live computer-vision metrics feeds are synchronized.
            </p>

            {/* Stepper tracker */}
            <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-neutral-800">
              {productionSteps.map((step, idx) => {
                const isActive = idx === activeOrderStep;
                const isCompleted = idx < activeOrderStep;
                
                return (
                  <div key={idx} className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 text-xs">
                    {/* Circle bulb */}
                    <div className={`absolute -left-6 w-4.5 h-4.5 rounded-full flex items-center justify-center border transition-all ${
                      isActive 
                        ? 'bg-indigo-600 border-indigo-600 shadow shadow-indigo-600/40 scale-110' 
                        : isCompleted 
                          ? 'bg-emerald-600 border-emerald-600 text-white' 
                          : 'bg-[#1a1a24] border-neutral-800'
                    }`}>
                      {isCompleted ? <CheckCircle className="w-3.5 h-3.5 text-white" /> : <div className="w-1.5 h-1.5 bg-current rounded-full"></div>}
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${isActive ? 'text-indigo-400 text-sm' : 'text-inherit font-semibold'}`}>{step.title}</span>
                        {isActive && <span className="text-[9px] bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold px-1.5 py-0.2 rounded uppercase tracking-wider animate-pulse">Live monitored</span>}
                      </div>
                      <p className="text-[11px] opacity-70 mt-0.5">{step.desc}</p>
                    </div>

                    <span className="font-mono text-[10px] opacity-45 italic mt-1 sm:mt-0">{step.date}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Smart Document Center & Electronic Signing Pad */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          
          {/* Smart Document Center list */}
          <div className={`border p-6 rounded-2xl flex flex-col gap-4 ${
            theme === 'dark' ? 'bg-[#121215] border-white/5' : 'bg-white border-black/5 shadow-sm'
          }`}>
            <div className="flex items-center justify-between border-b pb-3 border-inherit">
              <h3 className="font-bold text-lg font-display flex items-center gap-2">
                <Lock className="w-4.5 h-4.5 text-indigo-400" />
                Smart Document Center
              </h3>
              <span className="text-[9px] uppercase tracking-wider font-bold text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded">
                Version Control
              </span>
            </div>

            <p className="text-xs opacity-70 mb-2 leading-relaxed">
              Secure, localized cloud storage containing active commercial quotes, engineering blueprints, packing delivery lists, and certifications.
            </p>

            <div className="space-y-3 max-h-80 overflow-y-auto">
              {docsList.map((doc) => (
                <div
                  key={doc.id}
                  id={`doc-row-${doc.id}`}
                  className={`p-3 rounded-xl border flex flex-col gap-2 transition-all ${
                    theme === 'dark' ? 'bg-black/20 border-white/5 hover:bg-black/40' : 'bg-slate-50 border-black/5 hover:bg-slate-100/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 text-xs">
                    <div className="flex items-start gap-2">
                      <FileText className="w-4.5 h-4.5 text-indigo-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <h5 className="font-bold line-clamp-1">{doc.title}</h5>
                        <p className="text-[10px] opacity-50 font-mono mt-0.5">
                          {doc.type} • {doc.date} | {doc.size}
                        </p>
                      </div>
                    </div>

                    <span className={`text-[9px] uppercase font-bold tracking-wider font-mono px-1.5 py-0.2 rounded-full ${
                      doc.status === 'Approved' || doc.status === 'Legally Signed' || doc.status === 'Validated'
                        ? 'bg-emerald-600/10 text-emerald-400'
                        : 'bg-amber-600/10 text-amber-400'
                    }`}>
                      {doc.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-dashed border-neutral-700/20 text-[10px]">
                    <span className="opacity-50">Rev. {doc.version} | Category: {doc.category}</span>
                    
                    <div className="flex items-center gap-2">
                      <button
                        id={`btn-download-${doc.id}`}
                        onClick={() => triggerDownload(doc.title)}
                        className="hover:text-indigo-400 transition-colors py-0.5 px-1 bg-indigo-500/5 rounded hover:bg-indigo-500/15"
                        title="Mock Secure Download file"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                      
                      {doc.status !== 'Legally Signed' && doc.status !== 'Approved' && (
                        <button
                          id={`btn-sign-${doc.id}`}
                          onClick={() => setSelectedDocForSig(doc)}
                          className="text-indigo-400 hover:text-indigo-300 transition-colors font-bold flex items-center gap-1"
                        >
                          <PenTool className="w-3 h-3" />
                          <span>E-Sign</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Download Logs Area */}
            <div className="border-t border-inherit pt-3">
              <span className="text-[10px] uppercase tracking-wider font-bold opacity-60 block mb-2">Secure Download &amp; Sign Audit History</span>
              <div className="space-y-1 text-[9px] font-mono opacity-80 max-h-24 overflow-y-auto">
                {downloadHistory.map((h, i) => (
                  <p key={i} className="flex items-center gap-1.5 text-indigo-400">
                    <span className="text-[8px] opacity-50">&bull;</span>
                    <span>{h}</span>
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Secure Sign-Pad Drawing Area */}
          {selectedDocForSig && (
            <div className={`border p-6 rounded-2xl flex flex-col gap-4 border-indigo-500/30 ${
              theme === 'dark' ? 'bg-[#0b0c10]' : 'bg-indigo-50/20'
            }`} id="signature-pad-container">
              <div className="flex items-center justify-between border-b pb-2 border-dashed border-neutral-700/30">
                <div>
                  <span className="text-[10px] bg-indigo-500/10 text-indigo-400 font-mono font-bold px-1.5 py-0.2 rounded">
                    E-SIGN ENCRYPTED API
                  </span>
                  <h4 className="font-bold text-sm font-display mt-1">E-Sign: {selectedDocForSig.title}</h4>
                </div>
                <button
                  id="btn-cancel-sign"
                  onClick={() => setSelectedDocForSig(null)}
                  className="text-xs hover:underline opacity-80"
                >
                  Cancel
                </button>
              </div>

              <p className="text-[11px] opacity-75">
                Using your cursor or touch-interface, draw your legal corporate signature below inside the perimeter to attach to **Revision {selectedDocForSig.version}** under secure ISO parameters.
              </p>

              {/* Signature Canvas */}
              <div className="relative border border-neutral-800 rounded-xl overflow-hidden bg-black/60">
                <canvas
                  id="e-signature-canvas"
                  ref={canvasRef}
                  width={340}
                  height={150}
                  onMouseDown={startDrawing}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onMouseMove={draw}
                  className="w-full h-[150px] cursor-crosshair block touch-none"
                />

                {docSignedSuccess && (
                  <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-2 text-center text-xs">
                    <CheckCircle className="w-10 h-10 text-emerald-400 animate-bounce" />
                    <div>
                      <p className="font-bold text-white">Signature Cryptographically Anchored</p>
                      <p className="text-[10px] text-emerald-400 font-mono">ENCRYPTED_MD5_CHECK_OK</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center text-xs select-none">
                <button
                  id="btn-clear-signature"
                  onClick={clearSignature}
                  disabled={docSignedSuccess}
                  className="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 rounded-lg text-[10px] font-bold"
                >
                  Clear Signature Pad
                </button>
                
                <button
                  id="btn-save-signature"
                  onClick={saveSignature}
                  disabled={docSignedSuccess}
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-[10px] font-bold"
                >
                  Save &amp; Seal Agreement
                </button>
              </div>
            </div>
          )}

          {/* Micro FAQ widget */}
          <div className={`p-4 rounded-xl border flex gap-3 text-xs ${
            theme === 'dark' ? 'bg-indigo-950/10 border-indigo-500/10' : 'bg-indigo-50/50 border-indigo-150'
          }`}>
            <AlertCircle className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h5 className="font-bold">Need physical shipment updates?</h5>
              <p className="opacity-75 leading-relaxed">
                Logistics invoices and packaging lists generate on raw casting weight verification automatically. Contact our sales department to align with Kanban or Just-In-Time schedules.
              </p>
            </div>
          </div>

        </div>
        
      </div>

    </div>
  );
}
