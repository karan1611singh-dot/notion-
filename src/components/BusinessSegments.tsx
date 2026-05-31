import React, { useState } from 'react';
import { 
  Database, 
  Cpu, 
  Wrench, 
  Award, 
  ChevronRight, 
  ShieldCheck, 
  Layers, 
  Sparkles,
  Search,
  CheckCircle,
  FileCheck
} from 'lucide-react';
import { ProductItem, productsCatalog } from '../data/corporateData';

interface BusinessSegmentsProps {
  theme: 'dark' | 'light';
}

export default function BusinessSegments({ theme }: BusinessSegmentsProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'Digital Storage' | 'Automotive' | 'EMS Accessories'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const filteredProducts = productsCatalog.filter(p => {
    const matchesTab = activeTab === 'all' || p.category === activeTab;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.spec.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const categories = [
    { name: 'all', label: 'All Segments', count: productsCatalog.length, icon: <Layers className="w-4 h-4" /> },
    { name: 'Digital Storage', label: 'Digital Storage', count: 3, icon: <Database className="w-4 h-4" /> },
    { name: 'Automotive', label: 'Automotive Systems', count: 3, icon: <Cpu className="w-4 h-4" /> },
    { name: 'EMS Accessories', label: 'EMS Accessories', count: 2, icon: <Wrench className="w-4 h-4" /> }
  ];

  return (
    <div className="py-12" id="business-segments-component">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-indigo-500">Global Divisions</span>
          <h2 className="text-3xl font-extrabold font-display mt-1">Our Core Business Segments</h2>
          <p className="text-sm opacity-70 mt-2 max-w-xl">
            Delivering millions of micron-accurate machined parts monthly for critical server storage arrays, electric vehicles, and state-of-the-art consumer systems.
          </p>
        </div>

        {/* Search tool */}
        <div className="relative w-full md:w-80">
          <input
            id="product-search-input"
            type="text"
            placeholder="Search parts, alloy parameters..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-9 pr-4 py-2.5 rounded-xl border text-xs focus:ring-1 focus:ring-indigo-500 outline-none transition-all ${
              theme === 'dark' 
                ? 'bg-neutral-900/60 border-white/10 text-white placeholder-white/30' 
                : 'bg-white border-black/10 text-black placeholder-black/30'
            }`}
          />
          <Search className="w-4 h-4 absolute left-3 top-3 opacity-45" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-inherit pb-4">
        {categories.map((cat) => (
          <button
            key={cat.name}
            id={`tab-btn-${cat.name.replace(/\s+/g, '-').toLowerCase()}`}
            onClick={() => setActiveTab(cat.name as any)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all border ${
              activeTab === cat.name
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-600/10'
                : theme === 'dark'
                  ? 'bg-white/[0.02] border-white/5 text-white/70 hover:text-white hover:bg-white/[0.06]'
                  : 'bg-black/[0.01] border-black/5 text-black/70 hover:text-black hover:bg-black/[0.04]'
            }`}
          >
            {cat.icon}
            <span>{cat.label}</span>
            <span className={`px-1.5 py-0.5 rounded-full text-[10px] ${
              activeTab === cat.name 
                ? 'bg-white/20 text-white' 
                : theme === 'dark' ? 'bg-white/5 text-white/40' : 'bg-black/5 text-black/40'
            }`}>{cat.count}</span>
          </button>
        ))}
      </div>

      {/* Interactive Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((p) => (
          <div
            key={p.id}
            id={`product-card-${p.id}`}
            className={`group rounded-2xl border flex flex-col overflow-hidden transition-all duration-300 ${
              theme === 'dark'
                ? 'bg-neutral-900/40 border-white/5 hover:border-indigo-500/30'
                : 'bg-white border-black/10 hover:border-indigo-500/35 hover:shadow-xl'
            }`}
          >
            {/* Img Placeholder / Micro SVG Display */}
            <div className={`h-48 flex flex-col items-center justify-center p-6 relative transition-colors ${
              theme === 'dark' ? 'bg-black/40' : 'bg-slate-100/40'
            }`}>
              <div className="w-16 h-16 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:scale-110 transition-transform mb-3">
                {p.category === 'Digital Storage' && <Database className="w-8 h-8" />}
                {p.category === 'Automotive' && <Cpu className="w-8 h-8" />}
                {p.category === 'EMS Accessories' && <Wrench className="w-8 h-8" />}
              </div>
              
              <div className="text-center">
                <span className="text-[10px] tracking-widest font-bold uppercase opacity-50 block mb-1">
                  {p.category}
                </span>
                <span className="text-[11px] italic font-mono px-3 py-1 opacity-75 line-clamp-2">
                  &ldquo;{p.imgPlaceholder}&rdquo;
                </span>
              </div>

              <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-[9px] font-bold uppercase tracking-wider">
                <Award className="w-3 h-3" />
                <span>Certified</span>
              </div>
            </div>

            {/* Meta details */}
            <div className="p-5 flex flex-col flex-1 gap-3">
              <h4 className="font-bold text-base tracking-tight">{p.name}</h4>
              <p className="text-xs opacity-75 min-h-[3rem] leading-relaxed">
                {p.spec}
              </p>

              <div className="space-y-1.5 py-3 border-t border-b border-inherit select-none font-mono text-[11px]">
                <div className="flex justify-between items-center">
                  <span className="opacity-50">Volume Capacity:</span>
                  <span className="font-bold text-indigo-400">{p.capacity}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="opacity-50">Testing Compliance:</span>
                  <span className="font-bold text-emerald-500">{p.certification}</span>
                </div>
              </div>

              <button
                id={`btn-query-tech-specs-${p.id}`}
                onClick={() => setSelectedProduct(p)}
                className={`w-full py-2 bg-indigo-500/10 hover:bg-indigo-600 hover:text-white border border-indigo-500/20 text-indigo-400 font-bold rounded-xl text-xs transition-colors mt-2 flex items-center justify-center gap-1.5`}
              >
                <span>View Full Technical Specs</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Product Spec Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div 
            className={`w-full max-w-xl rounded-2xl border p-6 shadow-2xl relative flex flex-col gap-5 ${
              theme === 'dark' ? 'bg-[#0f0f13] border-white/10 text-white' : 'bg-white border-black/10 text-black'
            }`}
            id="product-spec-modal"
          >
            <div className="flex justify-between items-start border-b border-inherit pb-3">
              <div>
                <span className="text-[10px] tracking-widest font-extrabold text-indigo-400 uppercase">
                  {selectedProduct.category} Catalog Entry
                </span>
                <h3 className="text-xl font-bold font-display">{selectedProduct.name}</h3>
              </div>
              <button
                id="close-spec-modal"
                onClick={() => setSelectedProduct(null)}
                className={`p-1.5 rounded-lg border transition-all ${
                  theme === 'dark' ? 'border-white/10 hover:bg-white/5' : 'border-black/10 hover:bg-black/5'
                }`}
              >
                ✕
              </button>
            </div>

            {/* Spec breakdown table */}
            <div className="space-y-4">
              <div className="p-4 bg-indigo-500/5 rounded-xl border border-indigo-500/10 flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-indigo-400 flex-shrink-0" />
                <p className="text-xs leading-relaxed">
                  Every customized shipment of this part undergoes real-time AI computer vision scanning and strict metallurgical composition testing to comply with international aerospace limits.
                </p>
              </div>

              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between py-1.5 border-b border-dashed border-neutral-700/30">
                  <span className="opacity-50">Tolerances Limit:</span>
                  <span className="font-bold text-indigo-400">Under &le; 1.2μm (Micron parallel)</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-dashed border-neutral-700/30">
                  <span className="opacity-50">Material Standard:</span>
                  <span className="font-bold text-indigo-400">ASTM-B209 / JIS-H4000 Grade Aluminum / Copper Alloy</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-dashed border-neutral-700/30">
                  <span className="opacity-50">Production Facility:</span>
                  <span className="font-bold text-indigo-400">Klang Plant 2, Cleanroom Class 100</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-dashed border-neutral-700/30">
                  <span className="opacity-50">Certifications:</span>
                  <span className="font-bold text-emerald-400">IATF 16949, AS9100D, ISO 14001</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="opacity-50">Shipment Cadence:</span>
                  <span className="font-bold text-indigo-400">Just-In-Time (JIT) Kanban Scheduled Logistics</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 justify-end pt-3 border-t border-inherit">
              <button
                id="modal-request-quote-direct"
                onClick={() => {
                  setSelectedProduct(null);
                  window.location.hash = "#demo-center";
                }}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all"
              >
                Request Quotation for this material
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Services summary */}
      <div className={`mt-16 p-6 rounded-2xl border ${
        theme === 'dark' ? 'bg-indigo-950/10 border-indigo-500/15' : 'bg-indigo-50/50 border-indigo-150'
      }`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex flex-col gap-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-2 mx-auto md:mx-0">
              <CheckCircle className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm">Industrial Grade Tooling</h4>
            <p className="text-xs opacity-75">
              Custom die fabricating, rapid prototyping, and tool calibration directly controlled by our R&D group in Malaysian plants.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-2 mx-auto md:mx-0">
              <FileCheck className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm">Sovereign Compliance Assurance</h4>
            <p className="text-xs opacity-75">
              Approved and licensed under IATF 16949 & ISO 14001, verifying high level planetary protection and eco compliance.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 mb-2 mx-auto md:mx-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm">Automated Laser Measurement</h4>
            <p className="text-xs opacity-75">
              Sub-micron defect resolution via computer vision on multi-million part runs prevents supply variances.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
