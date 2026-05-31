export interface ExecutiveProfile {
  name: string;
  role: string;
  bio: string;
  achievements: string[];
  vision: string;
}

export interface Milestone {
  year: string;
  title: string;
  desc: string;
  highlight?: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  spec: string;
  capacity: string;
  certification: string;
  imgPlaceholder: string;
}

export interface GovernancePolicy {
  id: string;
  title: string;
  category: "Board" | "Codes" | "Committees" | "Policies" | "Audit";
  desc: string;
  summary: string;
}

export const groupExecutiveTeam: ExecutiveProfile[] = [
  {
    name: "Thoo Chow Fah",
    role: "Executive Chairman & Co-Founder",
    bio: "Co-founded the Notion VTec Group in 1995. Under his guidance, the Group expanded into a world-class listed enterprise. With key expertise in financial modeling, investor relations, and capital allocation, he drives strategic partnerships globally.",
    achievements: [
      "Co-founded Notion VTec and achieved listing on Bursa Malaysia.",
      "Successfully diversified the group into high-growth electric vehicles (EV) and EMS component lines.",
      "Previously spent key tenures refining operations at Sime Darby Plantations and Sinar Mas Group."
    ],
    vision: "To establish a sustainable, technology-led manufacturing ecosystem that scales organically while delivering stellar quality standards to partners worldwide."
  },
  {
    name: "William Choo Wing Hong",
    role: "Managing Director & CEO",
    bio: "Co-founder of Notion VTec in 1995. He directly oversees all design operations, CNC high-precision engineering development, tooling mechanics, and Research & Development activities. An absolute vanguard of Industry 4.0 integration.",
    achievements: [
      "Over 25 years of hands-on mechanical tooling & CNC manufacturing experience.",
      " Spearheaded the integration of digital vision defect diagnostics across all factory cleanrooms.",
      "Notable technical tenures at Fujitsu Electronics, Motorola Malaysia, TPK Engineering Singapore, and Yamazen."
    ],
    vision: "To push the boundaries of mechanical machining tolerances using automated AI verification structures, delivering volume with perfect fidelity."
  },
  {
    name: "Lee Tian Yoke",
    role: "Executive Director (Sales & Marketing)",
    bio: "Heads global business development, international logistics coordination, and customer-specific account satisfaction. Leads key client collaborations with global HDD integrators and European automotive Tier-1 suppliers.",
    achievements: [
      "Expanded client reach into North America, Germany, and Japan.",
      "Developed custom aerospace component supply streams."
    ],
    vision: "Continuous integration of client feedback into active factories to provide automated, agile responses to changing market demand."
  },
  {
    name: "John Choo Wing Onn",
    role: "Executive Director (Operations)",
    bio: "Directly oversees group-wide manufacturing facilities, robotics calibration lines, safety policies, and raw supply procurement structures.",
    achievements: [
      "Optimized CNC tool wear diagnostics, reducing latency workflows by 34%.",
      "Maintained zero-incident cleanroom high purity parameters for fifteen consecutive quarters."
    ],
    vision: "Strict adherence to Lean manufacturing principles, combining physical craftsmanship with intelligent digital safeguards."
  },
  {
    name: "Choo Wing Yew",
    role: "Executive Director (Finance)",
    bio: "Controls corporate accounting structures, treasury holdings, cash management, and compliance audits across the entire group's active international subsidies.",
    achievements: [
      "Maintained strong corporate financial liquidity and balance sheet health through multiple macroeconomic shifts.",
      "Managed capital investment matching schedules for modern automated tooling suites."
    ],
    vision: "Ethical reporting standards and accurate strategic budget assignments that maximize capital ROI for our shareholders."
  }
];

export const companyMilestones: Milestone[] = [
  {
    year: "1995",
    title: "The Inception of Notion Venture",
    desc: "Established as a modest precision engineering workshop in Klang Valley, Malaysia with a focus on high-precision turned metal fixtures.",
    highlight: true
  },
  {
    year: "2001",
    title: "Digital Storage Breakout",
    desc: "Secured major multinational contracts to fabricate spacer rings and drive shaft components for global Hard Disk Drive (HDD) tier-1 suppliers."
  },
  {
    year: "2005",
    title: "Bursa Malaysia Public Listing",
    desc: "Successfully debuted on the Exchange, reflecting massive growth in volume capabilities and technical reputability.",
    highlight: true
  },
  {
    year: "2010",
    title: "Automotive Diagnostics & Quality Upgrades",
    desc: "Obtained coveted ISO/TS 16949 automotive certification, moving into high-value engine sensors, safety units, and braking plunger systems."
  },
  {
    year: "2018",
    title: "EMS and Advanced Fixtures expansion",
    desc: "Inaugurated dedicated pristine cleanrooms to construct high automated Electronic Manufacturing Services assemblies and specialized consumer device modules."
  },
  {
    year: "2023",
    title: "AI & Industry 4.0 Transformation",
    desc: "Integrated smart IoT nodes across 12 unique CNC milling configurations, introducing automated sensor analytics, live yield metrics, and real-time alerts.",
    highlight: true
  },
  {
    year: "2026",
    title: "NotionVTech AI 4.0 Platform Integration",
    desc: "Pioneered server-side Gemini decision agents to assist clients with automated quotations, instant CAD/PDF spec analysis, and searchable corporate audit protocols.",
    highlight: true
  }
];

export const productsCatalog: ProductItem[] = [
  // Digital Storage
  {
    id: "ds-1",
    name: "Premium HDD Spacer Ring",
    category: "Digital Storage",
    spec: "Precision flat parallelism ≤ 1.5μm, ultra-clean pure aluminum structure.",
    capacity: "12,000,000 units per month",
    certification: "ISO 9001, Cleanroom Class 100",
    imgPlaceholder: "Clean, flat circular silver ring with high reflective chamfered borders."
  },
  {
    id: "ds-2",
    name: "Precision HDD Hub Shaft",
    category: "Digital Storage",
    spec: "Sub-micron cylindrical tolerance, high acoustic response damping alloy.",
    capacity: "4,000,000 units per month",
    certification: "ISO 9001, Ultra-Clean Particle Tested",
    imgPlaceholder: "Cylindrical micro-grooved metallic pin showing mirror reflectiveness."
  },
  {
    id: "ds-3",
    name: "Solid State Drive Enclosure Plate",
    category: "Digital Storage",
    spec: "Precision flat surface indexing, anodized wear protective surface finish.",
    capacity: "5,000,000 units per month",
    certification: "ISO 14001 Compliant Production",
    imgPlaceholder: "Anodized charcoal grey rectangular aluminum base with smart alignment guides."
  },
  
  // Automotive
  {
    id: "aut-1",
    name: "Brake Plunger Bracket",
    category: "Automotive",
    spec: "High pressure ductile core casting, custom threaded lock pins.",
    capacity: "2,500,000 units per month",
    certification: "IATF 16949 Certified Production Lines",
    imgPlaceholder: "Sturdy black-coated steel bracket with complex multi-angle drillings."
  },
  {
    id: "aut-2",
    name: "EV Battery System Terminal Pin",
    category: "Automotive",
    spec: "High electric conductive alloy base, submillimeter spacing tolerance, heat fatigue stable.",
    capacity: "3,000,000 units per month",
    certification: "IATF 16949, EV High-Power System validated",
    imgPlaceholder: "Gleaming golden copper pins paired on an insulated ceramic layer."
  },
  {
    id: "aut-3",
    name: "Electronic Stability Control Valving Shaft",
    category: "Automotive",
    spec: "Ultra accurate circularity tolerance of 0.8μm, high-cycle wear resistance.",
    capacity: "1,500,000 units per month",
    certification: "IATF 16949 Quality assured batching",
    imgPlaceholder: "Extremely shiny micro-shaft with helical fluid transport guides."
  },

  // EMS Accessories
  {
    id: "ems-1",
    name: "High Precision Sensor Base Cover",
    category: "EMS Accessories",
    spec: "Ultra lightweight thin-walled die casting, micro EMI shielding paint coat.",
    capacity: "6,000,000 units per month",
    certification: "ISO 9001 & REACH Green Standard",
    imgPlaceholder: "Miniature thin metal protective shell with delicate clasp slots."
  },
  {
    id: "ems-2",
    name: "Component Custom Fixture Jig",
    category: "EMS Accessories",
    spec: "Highly durable non-deforming tool-grade alloy structure, CAD-aligned.",
    capacity: "20,000 units per year",
    certification: "Aero-Grade Calibrated",
    imgPlaceholder: "Heavy industrial fixture plate with customized guides and toggle locks."
  }
];

export const groupGovernancePolicies: GovernancePolicy[] = [
  {
    id: "gov-1",
    title: "Board Charter",
    category: "Board",
    desc: "Delineates key roles and responsibilities assigned to members of the Notion VTec Board of Directors, ensuring clear corporate division.",
    summary: "Sets guidance for corporate objectives, board composition, and meeting guidelines. Ensures physical precision of corporate strategy mirrors engineering accuracy."
  },
  {
    id: "gov-2",
    title: "Code of Conduct",
    category: "Codes",
    desc: "Establishes standard rules of behavioral ethics, professional responsibility, and group-wide legal compliance for all active executives.",
    summary: "Outlines fair trading, conflict handling, and asset safety guidelines. Demands zero deviation from integrity in corporate interactions under all conditions."
  },
  {
    id: "gov-3",
    title: "Whistle Blower Policy",
    category: "Policies",
    desc: "Provides a safe, highly confidential avenue for staff and external contributors to report non-compliant behavior without fear of retaliation.",
    summary: "Secures protected channels of disclosure under independent executive review, ensuring transparency is maintained actively across every factory floor."
  },
  {
    id: "gov-4",
    title: "Nomination Committee Term Sheet",
    category: "Committees",
    desc: "Rules of engagement regarding candidate selection processes for the Board, ensuring diverse, highly qualified candidate placement.",
    summary: "Sets out qualitative metric guides for appointing Directors, emphasizing professional track record and structural capability additions."
  },
  {
    id: "gov-5",
    title: "Code of Ethics",
    category: "Codes",
    desc: "Core ethical values governing financial reporting, transparent communications, and workplace equality policies.",
    summary: "Guides action across executive tiers, prioritizing environmental responsibility, safety, and community balance alongside profitability."
  },
  {
    id: "gov-6",
    title: "Remuneration Committee Policy",
    category: "Committees",
    desc: "Establishes transparent frameworks for setting executive salaries, performance incentives, and benefits aligned to stakeholder success.",
    summary: "Connects executive reward structures directly with company performance, group metrics, and transparent quarterly productivity outcomes."
  },
  {
    id: "gov-7",
    title: "Audit & Risk Management Committee",
    category: "Committees",
    desc: "Oversees financial verification transparency, regulatory compliance checks, internal database controls, and industrial risks.",
    summary: "Independent audit oversight targeting asset protection, system security, compliance, quality assurance, and operational risk mitigation."
  },
  {
    id: "gov-8",
    title: "Corporate Disclosure Policy",
    category: "Policies",
    desc: "Defines strict timelines and accurate reporting of material facts to Bursa Malaysia, preventing unfair market advantages.",
    summary: "Governs public statements, press releases, and investor briefing protocols. Guarantees prompt dissemination of accurate financial metrics."
  },
  {
    id: "gov-9",
    title: "Directors' Remuneration Policy",
    category: "Policies",
    desc: "Specific rules outlining compensation models for Non-Executive and Executive Board Officers to avoid conflicts of interest.",
    summary: "Balances competitive attraction of top global manufacturing minds with financial sustainability and accountability standards."
  },
  {
    id: "gov-10",
    title: "Anti-Bribery & Corruption Policy",
    category: "Policies",
    desc: "Explicit zero-tolerance protocol against any form of kickbacks, bribes, or unfair business operations across countries.",
    summary: "Sets comprehensive boundaries with gifts, hospitality, political donations, and supplier relations. Demands absolute transparency."
  },
  {
    id: "gov-11",
    title: "Directors Fit & Proper Policy",
    category: "Policies",
    desc: "Pre-appointment vetting instructions reviewing candidate integrity, expertise, financial status, and moral status.",
    summary: "Guarantees that every active leader possesses the required character, capacity, and dedicated focus to guide the group responsibly."
  },
  {
    id: "gov-12",
    title: "External Auditors Assessment Policy",
    category: "Audit",
    desc: "Annual metric guidelines used by the Audit Committee to assess the independence, performance quality, and competence of external audit partners.",
    summary: "Tracks auditor tenure, rotational requirements, non-audit service clearances, and professional objectivity criteria."
  },
  {
    id: "gov-13",
    title: "Conflict of Interest Policy",
    category: "Policies",
    desc: "Outlines active tracking mechanics, reporting obligations, and voting recusa guides for Directors with external personal investments.",
    summary: "Avoids divided loyalties, requiring swift, complete disclosure of any relevant transaction containing potential personal benefits."
  }
];

export const smartDocumentsPreset = [
  { id: "doc-1", title: "Automated Quotation Estimate #NVQ-2026-885", type: "Quotation", date: "May 28, 2026", size: "48 KB", status: "Approved", version: "v1.2", category: "Commercial" },
  { id: "doc-2", title: "Precision Manufacturing Supply Master Contract", type: "Contract", date: "April 15, 2026", size: "240 KB", status: "Requires Signature", version: "v2.0", category: "Legal" },
  { id: "doc-3", title: "HDD Spacer Ring CAD Blueprint Spec-D-99", type: "Technical Drawing", date: "May 10, 2026", size: "1.8 MB", status: "Active", version: "v4.1", category: "Engineering" },
  { id: "doc-4", title: "Automotive Sensor Stability Micro-Defect Report", type: "Quality Report", date: "May 29, 2026", size: "620 KB", status: "Published", version: "v1.0", category: "QA" },
  { id: "doc-5", title: "Delivery Waybill & Packing Ledger #NV-WAY-3011", type: "Delivery Note", date: "May 30, 2026", size: "115 KB", status: "Shipped", version: "v1.1", category: "Logistics" },
  { id: "doc-6", title: "ISO 14001:2015 Environmental Green Certification", type: "Certificate", date: "Jan 12, 2026", size: "1.4 MB", status: "Validated", version: "v2026", category: "Compliance" }
];
