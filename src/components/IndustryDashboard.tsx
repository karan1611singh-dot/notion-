import React, { useState, useEffect } from 'react';
import { 
  Activity, 
  Settings, 
  BarChart3, 
  Cpu, 
  Wrench, 
  Sparkles, 
  AlertTriangle,
  Play,
  RotateCcw,
  Gauge
} from 'lucide-react';

interface IndustryDashboardProps {
  theme: 'dark' | 'light';
  onLogMsg: (msg: string) => void;
}

export default function IndustryDashboard({ theme, onLogMsg }: IndustryDashboardProps) {
  // Configurable sliders
  const [cncSpeed, setCncSpeed] = useState(8500); // RPM
  const [isFactoryRunning, setIsFactoryRunning] = useState(true);
  const [defectThreshold, setDefectThreshold] = useState(0.04); // mm
  const [activeArea, setActiveArea] = useState<string | null>("milling-bay");

  // Dynamic Telemetry State
  const [machineYield, setMachineYield] = useState(99.88);
  const [parallelismUm, setParallelismUm] = useState(1.15);
  const [dailyQuantity, setDailyQuantity] = useState(148000);
  const [temperatureCelsius, setTemperatureCelsius] = useState(21.4);
  const [vibrationHz, setVibrationHz] = useState(4.2);

  // Simulated machine logs terminal
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "INIT: Klang High-Precision CNC controller loaded. Version 4.0-COGNITIVE.",
    "SCAN: Optical particle sweep complete. Cleanroom Class 100 validated successfully.",
    "CALIBRATE: Axis 3 micron alignment calibrated at 1.15um parallelism offset.",
    "METRICS: Standard HDD Spacer Rings run running at peak mechanical feed: 82 units/min."
  ]);

  // Periodic simulated changes
  useEffect(() => {
    if (!isFactoryRunning) return;

    const interval = setInterval(() => {
      // Simulate slight numeric waves
      setParallelismUm(v => Math.max(0.85, Math.min(1.45, +(v + (Math.random() * 0.1 - 0.05)).toFixed(2))));
      setTemperatureCelsius(t => Math.max(20.5, Math.min(22.8, +(t + (Math.random() * 0.2 - 0.1)).toFixed(1))));
      setVibrationHz(v => Math.max(3.8, Math.min(4.8, +(v + (Math.random() * 0.3 - 0.15)).toFixed(1))));
      setDailyQuantity(q => q + Math.floor(Math.random() * 3 + 1));
      
      // Slight correlation with manual RPM
      const speedMultiplier = cncSpeed / 8500;
      const calculatedYield = +(100 - (defectThreshold * 1.5) - (0.05 * speedMultiplier)).toFixed(2);
      setMachineYield(calculatedYield);

      // occasionally append a cognitive log
      const logs = [
        `SCAN: Laser interferometer parallelism verification checked &le; ${parallelismUm}μm. Clean pass.`,
        `TELEMETRY: Fluid cooling thermal standard stabilized at ${temperatureCelsius}°C.`,
        `LEAN: Vibration harmonics registered at ${vibrationHz}Hz. No carbide wear detected.`
      ];
      const randomLog = logs[Math.floor(Math.random() * logs.length)];
      setTerminalLogs(prev => [randomLog, ...prev.slice(0, 5)]);

    }, 3500);

    return () => clearInterval(interval);
  }, [isFactoryRunning, cncSpeed, defectThreshold, parallelismUm, temperatureCelsius, vibrationHz]);

  const toggleFactoryPower = () => {
    setIsFactoryRunning(!isFactoryRunning);
    onLogMsg(`FACTORY_POWER: Switched CNC line power status to ${!isFactoryRunning ? 'ACTIVE' : 'SUSPENDED'}`);
    setTerminalLogs(prev => [
      `POWER: Main control loop flagged ${!isFactoryRunning ? 'ACTIVE' : 'STANDBY (Power save mode)'}`,
      ...prev
    ]);
  };

  const handleCncReset = () => {
    setCncSpeed(8500);
    setDefectThreshold(0.04);
    onLogMsg(`FACTORY_RESET: Re-calibrated Klang CNC group parameters to default values.`);
    setTerminalLogs(prev => [
      "RESET: Micro-calibration files reloaded. Feed parameters reset to default 8500 RPM / 0.04mm standard.",
      ...prev
    ]);
  };

  return (
    <div className="py-8" id="industry-dashboard-component">
      
      {/* Title */}
      <div className="flex flex-col md:flex-row items-baseline justify-between border-b pb-6 mb-8 gap-4 border-inherit">
        <div>
          <span className="text-xs uppercase tracking-widest font-bold text-indigo-500">Industry 4.0 IoT Stream</span>
          <h2 className="text-3xl font-extrabold font-display">AI Intelligent Factory Dashboard</h2>
          <p className="text-sm opacity-70 mt-1 max-w-xl">
            Real-time telemetry feeds direct from Notion VTec precision manufacturing cleanrooms in Klang and Johor, Malaysia.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Interactive Side: Controls, Sliders and Telemetry Panels */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          {/* Box 1: Live CNC Parameters (Configuration Controllers) */}
          <div className={`border p-6 rounded-2xl flex flex-col gap-4 ${
            theme === 'dark' ? 'bg-[#121215] border-white/5' : 'bg-white border-black/5 shadow-sm'
          }`}>
            <div className="flex items-center justify-between border-b pb-3 border-inherit">
              <h3 className="font-bold text-sm font-display uppercase tracking-wider flex items-center gap-2">
                <Settings className="w-4 h-4 text-indigo-400" />
                Line Calibration Controls
              </h3>
              
              <button
                id="btn-cnc-reset"
                onClick={handleCncReset}
                title="Reset calibrator"
                className="hover:text-indigo-400 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Slider 1: Speed */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="opacity-60 font-semibold">Carbide Spindle Velocity:</span>
                <span className="font-mono font-bold text-indigo-400">{cncSpeed} RPM</span>
              </div>
              <input
                id="spindle-speed-slider"
                type="range"
                min={2000}
                max={15000}
                step={500}
                value={cncSpeed}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setCncSpeed(val);
                  onLogMsg(`CNC_VELOCITY_ADJUSTED: Spindle increased to ${val} RPM`);
                }}
                className="w-full accent-indigo-500 h-1 bg-neutral-800 rounded-lg cursor-pointer"
              />
              <p className="text-[10px] opacity-45 leading-normal">
                Higher velocities accelerate cycle times but require thermal adjustments to avoid carbide tip fatigue.
              </p>
            </div>

            {/* Slider 2: laser defect bounds */}
            <div className="space-y-1.5 mt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="opacity-60 font-semibold">Laser Defect Swell Tolerance:</span>
                <span className="font-mono font-bold text-emerald-500">&plusmn;{defectThreshold} mm</span>
              </div>
              <input
                id="defect-swell-slider"
                type="range"
                min={0.01}
                max={0.12}
                step={0.01}
                value={defectThreshold}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setDefectThreshold(val);
                }}
                className="w-full accent-indigo-500 h-1 bg-neutral-800 rounded-lg cursor-pointer"
              />
              <p className="text-[10px] opacity-45 leading-normal">
                Strict limits safeguard sub-micron parallel alignment but decelerate volume throughput parameters.
              </p>
            </div>

            {/* Power Switch slider */}
            <button
              id="btn-toggle-factory-power"
              onClick={toggleFactoryPower}
              className={`w-full py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all border flex items-center justify-center gap-2 ${
                isFactoryRunning 
                  ? 'bg-emerald-600/10 border-emerald-500/20 text-emerald-400 hover:bg-emerald-600 hover:text-white' 
                  : 'bg-amber-600/10 border-amber-500/20 text-amber-400 hover:bg-amber-600 hover:text-white'
              }`}
            >
              <Play className={`w-3.5 h-3.5 ${isFactoryRunning ? 'animate-spin' : ''}`} />
              <span>{isFactoryRunning ? 'Milling Lines: Running' : 'Milling Lines: Idle'}</span>
            </button>

          </div>

          {/* Box 2: Numerical Status Indicators (Interactive gauges) */}
          <div className="grid grid-cols-2 gap-4">
            
            <div className={`border p-4 rounded-2xl ${
              theme === 'dark' ? 'bg-[#121215] border-white/5' : 'bg-white border-black/5'
            }`}>
              <div className="flex items-center gap-1.5 text-indigo-400 mb-1.5">
                <Gauge className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Quality Yield</span>
              </div>
              <p className="text-2xl font-extrabold font-mono text-emerald-400">{machineYield}%</p>
              <span className="text-[10px] opacity-55">Daily batch average</span>
            </div>

            <div className={`border p-4 rounded-2xl ${
              theme === 'dark' ? 'bg-[#121215] border-white/5' : 'bg-white border-black/5'
            }`}>
              <div className="flex items-center gap-1.5 text-indigo-400 mb-1.5">
                <Cpu className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Parallelism</span>
              </div>
              <p className="text-2xl font-extrabold font-mono text-indigo-400">{parallelismUm} &mu;m</p>
              <span className="text-[10px] opacity-55">Optically scanned</span>
            </div>

            <div className={`border p-4 rounded-2xl ${
              theme === 'dark' ? 'bg-[#121215] border-white/5' : 'bg-white border-black/5'
            }`}>
              <div className="flex items-center gap-1.5 text-indigo-400 mb-1.5">
                <BarChart3 className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Thermal Heat</span>
              </div>
              <p className="text-2xl font-extrabold font-mono">{temperatureCelsius}°C</p>
              <span className="text-[10px] opacity-55">Cleanroom stable</span>
            </div>

            <div className={`border p-4 rounded-2xl ${
              theme === 'dark' ? 'bg-[#121215] border-white/5' : 'bg-white border-black/5'
            }`}>
              <div className="flex items-center gap-1.5 text-indigo-400 mb-1.5">
                <Activity className="w-4 h-4" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Vibrations</span>
              </div>
              <p className="text-2xl font-extrabold font-mono">{vibrationHz} Hz</p>
              <span className="text-[10px] opacity-55">Tool wear damp</span>
            </div>

          </div>

        </div>

        {/* Right Dynamic side: Factory layout blueprint & live terminal logs */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          
          {/* Interactive Industrial Blueprint SVG Layout */}
          <div className={`border p-6 rounded-2xl flex flex-col gap-4 relative overflow-hidden ${
            theme === 'dark' ? 'bg-[#101115] border-white/5' : 'bg-slate-100/50 border-black/5'
          }`} id="factory-blueprint-map">
            
            <div className="flex justify-between items-center border-b pb-3 border-inherit">
              <div>
                <span className="text-[9px] font-mono opacity-50 uppercase block">Notion VTec Plant #2 Engineering Map</span>
                <h3 className="font-bold text-sm uppercase tracking-wider">Cleanroom Group Floor Layout</h3>
              </div>

              {/* Status flag */}
              {isFactoryRunning ? (
                <span className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono font-bold">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                  <span>ONLINE FEED</span>
                </span>
              ) : (
                <span className="flex items-center gap-1.5 text-amber-400 text-xs font-mono font-bold">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                  <span>IDLE / PAUSED</span>
                </span>
              )}
            </div>

            {/* Interactive SVG blueprint map */}
            <div className="h-64 rounded-xl relative border border-neutral-700/20 overflow-hidden bg-[#0a0a0f] flex items-center justify-center p-4">
              <svg 
                viewBox="0 0 600 240" 
                className="w-full h-full text-white/10"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Background Grid */}
                <defs>
                  <pattern id="factory-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#factory-grid)" />

                {/* Bay A: Materials Preparation */}
                <g 
                  id="bay-prep"
                  onClick={() => setActiveArea("prep-bay")}
                  className="cursor-pointer group"
                >
                  <rect 
                    x="20" 
                    y="20" 
                    width="140" 
                    height="100" 
                    rx="6" 
                    fill={activeArea === "prep-bay" ? "rgba(99, 102, 241, 0.15)" : "rgba(255,255,255,0.01)"} 
                    stroke={activeArea === "prep-bay" ? "#6366f1" : "rgba(255,255,255,0.08)"}
                    className="transition-all group-hover:stroke-indigo-400"
                  />
                  <text x="30" y="40" className="text-[10px] font-sans font-bold fill-white/80">Bay A: Raw Stocks</text>
                  <text x="30" y="55" className="text-[8px] font-mono fill-white/40">Alu Coils &amp; Blanks</text>
                  <circle cx="50" cy="85" r="12" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" />
                  <circle cx="110" cy="85" r="16" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.2)" />
                </g>

                {/* Bay B: CNC Milling Cleanroom. Highly interactive linked with RPM */}
                <g 
                  id="bay-milling"
                  onClick={() => setActiveArea("milling-bay")}
                  className="cursor-pointer group"
                >
                  <rect 
                    x="180" 
                    y="20" 
                    width="220" 
                    height="200" 
                    rx="8" 
                    fill={activeArea === "milling-bay" ? "rgba(99, 102, 241, 0.18)" : "rgba(255,255,255,0.01)"} 
                    stroke={activeArea === "milling-bay" ? "#6366f1" : "rgba(255,255,255,0.08)"}
                    className="transition-all group-hover:stroke-indigo-400"
                  />
                  <text x="195" y="40" className="text-[11px] font-sans font-bold fill-white/90">Bay B: Precision CNC Cleanroom</text>
                  <text x="195" y="55" className="text-[8px] font-mono fill-white/40">Class 100 Dust-Free Zone</text>
                  
                  {/* Spindle markers */}
                  <g className="transition-all">
                    {/* Machine 1 */}
                    <rect x="200" y="75" width="45" height="35" rx="4" fill="rgba(255,255,255,0.03)" stroke={isFactoryRunning ? "#10b981" : "rgba(255,255,255,0.1)"} />
                    <text x="205" y="95" className="text-[8px] font-mono fill-white/60">CNC_1</text>
                    {isFactoryRunning && (
                      <circle cx="235" cy="92" r="3" fill="#10b981" className="animate-ping" />
                    )}

                    {/* Machine 2 */}
                    <rect x="255" y="75" width="45" height="35" rx="4" fill="rgba(255,255,255,0.03)" stroke={isFactoryRunning ? "#10b981" : "rgba(255,255,255,0.1)"} />
                    <text x="260" y="95" className="text-[8px] font-mono fill-white/60">CNC_2</text>
                    {isFactoryRunning && (
                      <circle cx="290" cy="92" r="3" fill="#10b981" />
                    )}

                    {/* Laser verification area */}
                    <rect x="200" y="130" width="100" height="40" rx="4" fill="rgba(99, 102, 241, 0.05)" stroke="rgba(99,102,241,0.2)" />
                    <text x="205" y="145" className="text-[7px] font-mono fill-indigo-400">LASER_SCANNER_3</text>
                    <line x1="205" y1="155" x2="295" y2="155" stroke="rgba(239, 68, 68, 0.6)" strokeWidth="1" className={isFactoryRunning ? 'animate-pulse' : ''} />
                  </g>
                </g>

                {/* Bay C: Acoustic QA & Box dispatch */}
                <g 
                  id="bay-shipping"
                  onClick={() => setActiveArea("shipping-bay")}
                  className="cursor-pointer group"
                >
                  <rect 
                    x="420" 
                    y="20" 
                    width="160" 
                    height="150" 
                    rx="6" 
                    fill={activeArea === "shipping-bay" ? "rgba(99, 102, 241, 0.15)" : "rgba(255,255,255,0.01)"} 
                    stroke={activeArea === "shipping-bay" ? "#6366f1" : "rgba(255,255,255,0.08)"}
                    className="transition-all group-hover:stroke-indigo-400"
                  />
                  <text x="430" y="40" className="text-[10px] font-sans font-bold fill-white/80">Bay C: QA &amp; Packaging</text>
                  <text x="430" y="55" className="text-[8px] font-mono fill-white/40">Visual Verification</text>
                  
                  {/* Conveyor belts representation */}
                  <line x1="430" y1="85" x2="550" y2="85" stroke="rgba(255,255,255,0.2)" strokeWidth="2" strokeDasharray="5,5" className={isFactoryRunning ? 'animate-marquee' : ''} />
                  <rect x="450" y="105" width="25" height="15" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" />
                  <rect x="490" y="105" width="25" height="15" fill="rgba(255,255,255,0.1)" stroke="rgba(255,255,255,0.2)" />
                </g>
              </svg>

              {/* Click instruction floating tag */}
              <div className="absolute top-2 left-2 text-[8px] uppercase tracking-wider font-mono opacity-50">
                &lsaquo; Click any department shape to read telemetry &rsaquo;
              </div>
            </div>

            {/* active segment summary text box */}
            <div className={`p-4 rounded-xl border text-xs leading-relaxed transition-all ${
              theme === 'dark' ? 'bg-[#0a0a0d] border-white/5' : 'bg-white border-black/5'
            }`}>
              {activeArea === "prep-bay" && (
                <div>
                  <h4 className="font-bold text-indigo-400">Active telemetry: Raw Materials Warehouse</h4>
                  <p className="opacity-80 mt-1">
                    Supplying aerospace grade Aluminum alloy series 6061-T6 and conductive copper coils. Standard inventory checks trace block metal batch listings automatically. Current structural stability: 100%.
                  </p>
                </div>
              )}
              {activeArea === "milling-bay" && (
                <div>
                  <h4 className="font-bold text-indigo-400">Active telemetry: Precision CNC Cleanroom Group B</h4>
                  <p className="opacity-80 mt-1">
                    Direct spindle calibration running at <b className="font-mono text-indigo-400">{cncSpeed} RPM</b> with carbon tips. Dust sensors reporting cleanroom particles under acceptable Class 100 triggers. Live parallelism: <b className="font-mono text-emerald-400">{parallelismUm} microns</b>.
                  </p>
                </div>
              )}
              {activeArea === "shipping-bay" && (
                <div>
                  <h4 className="font-bold text-indigo-400">Active telemetry: Quality Assurance and Dispatches Area</h4>
                  <p className="opacity-80 mt-1">
                    Daily shipping schedules: 148,000 components bound for global hard drive servers and electric vehicle battery arrays. Interfaced with multi-angle digital diagnostics to eliminate residual defects.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Machine Logs Live Terminal console */}
          <div className="rounded-2xl border border-neutral-800 bg-[#060609] p-5 font-mono text-xs text-neutral-300">
            <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
              <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-widest">Klang Facility Live Controller Console</span>
              <span className="text-[8px] bg-red-600/10 text-red-500 border border-red-500/15 rounded-full px-2 py-0.2 uppercase tracking-wide">
                SECURE SYS_TCP_STREAM_ACTIVE
              </span>
            </div>

            <div className="space-y-1.5 h-32 overflow-y-auto font-mono text-[11px] leading-relaxed select-all">
              {terminalLogs.map((log, index) => {
                let colorClass = "text-white/75";
                if (log.startsWith("SCAN:")) colorClass = "text-indigo-400";
                if (log.startsWith("INIT:") || log.startsWith("POWER:") || log.startsWith("RESET:")) colorClass = "text-amber-400";
                if (log.startsWith("CALIBRATE:")) colorClass = "text-emerald-400";
                
                return (
                  <p key={index} className={colorClass}>
                    <span className="opacity-30 mr-1.5">&gt;</span>
                    {log}
                  </p>
                );
              })}
            </div>
          </div>

          {/* warning note */}
          <div className="flex items-center gap-2 text-xs opacity-75">
            <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 animate-pulse" />
            <p>
              Warning: Modifying carbine spindle velocities above 14,000 RPM increases structural temperature thresholds rapidly. Cleanroom thermal regulators will self-correct automatically.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
