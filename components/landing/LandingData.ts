export const SUPPORT_PORTAL_URL = "http://support.techative.in:1762";
export const BROCHURE_URL = "/Techative-Brochure.pdf";
export const OFFICE_ADDRESS =
  "11/6, MKN Rd, Ramapuram, Alandur, Chennai 600016";
export const OFFICE_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Techative+Solutions+Private+Limited,+11%2F6,+MKN+Rd,+Ramapuram,+Thiruvalluvar+Nagar,+Alandur,+Chennai,+Tamil+Nadu+600016";

export const CLIENT_LOGOS: [string, string][] = [
  ["digi1-logo.png", "Digi1 Electronics"],
  ["Naiduhall.png", "Naidu Hall"],
  ["Nandilath.png", "Nandilath G-Mart"],
  ["Pai.png", "Pai International"],
  ["Malabar-Group-1.webp", "Malabar Group"],
  ["Sathya.png", "Sathya"],
  ["Kitser.png", "Kitser"],
  ["KICLLogo.png", "KICL"],
  ["Valli.png", "Valli"],
  ["A1-Steels-Logo.png", "A1 Steels"],
  ["Angelform.png", "Angelform"],
  ["krea.png", "Krea University"],
  ["IMRF.jpeg", "IFMR"],
  [
    "Maharashtra-Electronics-Corporation.png",
    "Maharashtra Electronics Corporation",
  ],
  ["Giri-Trading-Agency-Private-Limited-Chennai.png", "Giri Trading Agency"],
  ["NRE-Electronics-_-Manjeri.png", "NRE Electronics"],
  ["kwalitycoil-logo.webp", "Kwality Coil"],
  ["VSL-India.png", "VSL India"],
  ["Within-Logo.avif", "Within"],
  ["Naachiyars.png", "Naachiyars"],
  ["Bondwell.png", "Bondwell"],
  ["Patel-Retail.png", "Patel Retail"],
  ["Megatrade.png", "Megatrade"],
  ["Kalinga.png", "Kalinga"],
  ["KCP.png", "KCP"],
];

export const CLIENT_SECTORS: Record<string, string> = {
  "digi1-logo.png": "Electronics Retail",
  "Naiduhall.png": "Apparel & Retail",
  "Nandilath.png": "Appliance Chain",
  "Pai.png": "Consumer Durables",
  "Malabar-Group-1.webp": "Enterprise Retail",
  "Sathya.png": "Electronics & Home",
  "Kitser.png": "Modular Kitchens",
  "KICLLogo.png": "Industrial Group",
  "Valli.png": "Steel Manufacturing",
  "A1-Steels-Logo.png": "Steel & Building",
  "Angelform.png": "Apparel & Comfort",
  "krea.png": "Education & Campus",
  "IMRF.jpeg": "Research Institute",
  "Maharashtra-Electronics-Corporation.png": "Electronics Distribution",
  "Giri-Trading-Agency-Private-Limited-Chennai.png": "Speciality Trade",
  "NRE-Electronics-_-Manjeri.png": "Retail Electronics",
  "kwalitycoil-logo.webp": "Coil Manufacturing",
  "VSL-India.png": "Logistics & Trade",
  "Within-Logo.avif": "Consumer Goods",
  "Naachiyars.png": "Apparel Retail",
  "Bondwell.png": "Industrial Adhesives",
  "Patel-Retail.png": "Multi-Store Retail",
  "Megatrade.png": "Trade & Distribution",
  "Kalinga.png": "Consumer Brand",
  "KCP.png": "Engineering & Infra",
};

export type GuideVideo = {
  k: string;
  tab: string;
  url: string;
  img: string | null;
  video?: string;
  kick: string;
  h: string;
  p: string;
  pts: string[];
  link: [string, string];
};

export const GUIDE_VIDEOS: GuideVideo[] = [
  {
    k: "retail",
    tab: "Retail",
    url: "retail-erp",
    img: "retail.jpg",
    kick: "Retail ERP & hybrid POS",
    h: "One retail chain, one live system",
    p: "Unify multi-store POS billing, central warehouse WMS, dynamic promotions and real-time profitability across your retail chain.",
    pts: [
      "Online and hybrid POS billing synced to SAP B1",
      "Unified multi-branch sync across 400+ stores",
      "Instant supplier scheme and rebate claims",
    ],
    link: ["/industries/retail-erp", "Explore SAP B1 for retail"],
  },
  {
    k: "apparel",
    tab: "Apparel",
    url: "apparel-erp",
    img: "Textile.jpg",
    kick: "Apparel ERP",
    h: "From fabric roll to finished garment",
    p: "Unify style, colour and size matrices, cut-to-pack WIP, job work and warehouse WMS for garment exporters and fashion brands.",
    pts: [
      "Style / colour / size matrix across purchase, production and sales",
      "Job work and subcontract control",
      "Carton and roll tracking with lot traceability",
    ],
    link: ["/industries/apparel-erp", "Explore SAP B1 for apparel"],
  },
  {
    k: "mfg",
    tab: "Manufacturing",
    url: "manufacturing-erp",
    img: "Manufacturing.jpg",
    kick: "Manufacturing ERP",
    h: "Full visibility from gate entry to dispatch",
    p: "Centralise BOMs, MRP, subcontracting, quality control and warehouse WMS on SAP Business One to cut downtime and protect margins.",
    pts: [
      "Multi-level BOMs linked to production orders",
      "MRP and capacity sync",
      "QC sign-offs before intake or shipment",
    ],
    link: ["/industries/manufacturing-erp", "Explore SAP B1 for manufacturing"],
  },
  {
    k: "wms",
    tab: "WMS",
    url: "wms-integration",
    img: null,
    kick: "WMS integration",
    h: "Every scan updates SAP in real time",
    p: "Bidirectional SAP B1 ↔ WMS sync, so every GRN, putaway, transfer, pick and dispatch updates SAP inventory and accounting as it happens.",
    pts: [
      "GRN and barcode bin putaway",
      "Wave picking, FIFO and serial compliance",
      "Live bin-level visibility across locations",
    ],
    link: ["/services/wms-integration", "Explore WMS integration for SAP"],
  },
  // Commented out SAP Chatbot platform guide video per request
  // {
  //   k: "bot",
  //   tab: "SAP Chatbot",
  //   url: "chatbot-development",
  //   img: "chatbot-development.jpg",
  //   video: "/landing/media/sap-chatbot.mp4",
  //   kick: "AI chatbot for SAP",
  //   h: "Your SAP data, one message away",
  //   p: "A conversational copilot on WhatsApp, Web and Teams for live SAP stock, invoices, orders and approvals.",
  //   pts: [
  //     "Live stock, pricing and pending POs in plain language",
  //     "Approve requests from WhatsApp or Teams",
  //     "Mapped to SAP user permissions with audit logs",
  //   ],
  //   link: ["/services/chatbot-development", "Explore the AI chatbot for SAP"],
  // },
];

export const BEFORE_AFTER: [string, string, string, string][] = [
  [
    "Fragmented POS & ERP data",
    "Manual end-of-day uploads from every store.",
    "Live billing sync",
    "Billing flows straight into SAP Business One as it happens.",
  ],
  [
    "Stockouts & overstocking",
    "No branch-wise view of what is selling where.",
    "Live branch visibility",
    "Automated reorder levels keep fast-moving SKUs in stock.",
  ],
  [
    "Missed vendor rebates",
    "Brand schemes tracked in spreadsheets.",
    "Rebates tracked automatically",
    "Supplier schemes and target payouts tracked with no manual sheets.",
  ],
  [
    "Shrinkage & pilferage",
    "Gaps between what was billed and what left the shelf.",
    "Zero-pilferage controls",
    "Serial / barcode validation and role-based POS controls.",
  ],
];

export type IndustrySuite = {
  k: string;
  name: string;
  img: string;
  d: string;
  kick: string;
  h: string;
  pp: [string, string][];
  mods: string[];
  link: string;
  v: number;
};

export const INDUSTRY_SUITES: IndustrySuite[] = [
  {
    k: "retail",
    name: "Retail",
    img: "retail.jpg",
    d: "Real-time POS billing, multi-store inventory, finance, dynamic promotions and vendor rebate operations.",
    kick: "Retail ERP",
    h: "End-to-end retail automation",
    pp: [
      [
        "Fragmented POS & ERP data",
        "Live billing synced straight to SAP Business One.",
      ],
      [
        "Promotional pricing errors",
        "Central rules for combos, happy hours and seasonal schemes.",
      ],
      [
        "Slow inter-store transfers",
        "Branch requests and barcode dispatch balance stock across outlets.",
      ],
    ],
    mods: [
      "Online POS",
      "Hybrid POS",
      "WMS Integration",
      "Dynamic Promotions",
      "Vendor Rebate Automation",
      "ROL & Inventory",
      // "SAP AI Chatbot",
    ],
    link: "/industries/retail-erp",
    v: 0,
  },
  {
    k: "mfg",
    name: "Manufacturing",
    img: "Manufacturing.jpg",
    d: "BOMs, MRP, subcontracting, quality control and warehouse WMS integration on SAP Business One.",
    kick: "Manufacturing ERP",
    h: "Precision-driven manufacturing",
    pp: [
      [
        "Disconnected BOM & job tracking",
        "Multi-level BOMs linked directly to production orders.",
      ],
      [
        "Untracked subcontractor work",
        "End-to-end visibility of job work, vendor stock and turnaround.",
      ],
      [
        "Unclear production costing",
        "Planned vs actual overhead, labour and material per batch.",
      ],
    ],
    mods: [
      "BOM & Production",
      "MRP & Capacity",
      "Subcontracting",
      "Batch & Bin Traceability",
      "QC Gates",
      "Production Costing",
      // "Live Plant Alerts (AI)",
      "Live Plant Alerts",
    ],
    link: "/industries/manufacturing-erp",
    v: 2,
  },
  {
    k: "app",
    name: "Apparel",
    img: "Textile.jpg",
    d: "Style, colour and size matrices, cut-to-pack WIP, job work and WMS for exporters and fashion brands.",
    kick: "Apparel ERP",
    h: "Apparel manufacturing accuracy",
    pp: [
      [
        "Size / colour matrix complexity",
        "Hundreds of style-colour-size SKUs across purchase, production and sales.",
      ],
      [
        "Delayed job-work tracking",
        "Live visibility over knitting, dyeing, stitching and finishing.",
      ],
      [
        "Defect & return blind spots",
        "Lot traceability links garment defects back to fabric rolls.",
      ],
    ],
    mods: [
      "Style / Colour / Size Matrix",
      "Job Work Control",
      "Carton & Roll Tracking",
      "Lot Traceability",
      "Buyer Order Costing",
      // "Merchandiser Updates (AI)",
      "Merchandiser Updates",
    ],
    link: "/industries/apparel-erp",
    v: 1,
  },
  {
    k: "others",
    name: "Others",
    img: "retail.jpg",
    d: "Speciality trade, multi-channel distribution & heritage chains like Giri Trading Agency unified on SAP Business One.",
    kick: "Speciality Trade · Giri Trading",
    h: "Unified specialty trade & distribution",
    pp: [
      [
        "Multi-branch catalogue & store complexity",
        "Thousands of speciality SKUs synced across temples, retail outlets and e-commerce.",
      ],
      [
        "Disjointed wholesale & retail billing",
        "One SAP B1 core unifies B2B agency orders, retail POS counters and festival demand.",
      ],
      [
        "Manual inter-warehouse replenishment",
        "Automated hub-to-branch allocation and GST-ready distribution across regions.",
      ],
    ],
    mods: [
      "SAP B1 Core ERP",
      "WMS & Bin Sync",
      "B2B Dealer Orders",
      "GST & E-Way Automation",
      "Giri Trading Reference",
    ],
    link: "/industries/retail-erp",
    v: 0,
  },
];

export type ClientStory = {
  c: string;
  logo: string;
  name: string;
  role: string;
  kpi: string;
  q: string | null;
  res?: [string, string, number][];
  cs?: { t?: string; href: string };
};

export const CLIENT_STORIES: ClientStory[] = [
  {
    c: "#1e40af",
    logo: "Naiduhall.png",
    name: "Naidu Hall Family Store",
    role: "Legacy apparel retailer & manufacturer · 20 branches, 2 factories, 1 warehouse",
    kpi: "86-year legacy",
    q: "Implementing SAP Business One HANA with Techative has been a game-changer. Inventory visibility, financial processes, and decision-making across our stores, warehouse, and back-office have improved significantly.",
    res: [
      ["15–20%", "Lower inventory levels", 17.5],
      ["30%", "Higher fill-rate efficiency in sales order processing", 30],
      ["10%", "Saving on the purchase budget through MRP", 10],
    ],
    cs: {
      t: "Faster billing for festive sales with real-time inventory sync using Techative POS",
      href: "/insights/case-studies",
    },
  },
  {
    c: "#0284c7",
    logo: "Pai.png",
    name: "Pai International",
    role: "Retail electronics giant in Karnataka · 200+ stores",
    kpi: "200+ stores live",
    q: "Working with Techative across 200+ stores has been extremely smooth. Their industry knowledge and third-party API integrations helped us continuously improve our business processes.",
    res: [["20%", "Lower operational and inventory cost", 20]],
    cs: { href: "/insights/case-studies" },
  },
  {
    c: "#b91c1c",
    logo: "Sathya.png",
    name: "Sathya Agencies",
    role: "Electronics retailer · 100+ stores",
    kpi: "100+ stores",
    q: null,
    res: [
      ["20%", "Increase in sales", 20],
      ["20%", "Lower operational and inventory cost", 20],
    ],
    cs: { href: "/insights/case-studies" },
  },
  {
    c: "#1d4ed8",
    logo: "digi1-logo.png",
    name: "Digi1 Electronics",
    role: "Leading electronics retailer in Maharashtra & Gujarat",
    kpi: "Zero pilferage",
    q: "We are extremely pleased with the way Techative has implemented SAP in our organization. The real-time reports and seamless third-party integrations have made the solution extremely useful. Our profitability has increased, and our pilferage is now zero.",
  },
  {
    c: "#0369a1",
    logo: "Nandilath.png",
    name: "Nandilath G-Mart",
    role: "Leading retail electronics giant in Kerala",
    kpi: "Multi-store sync",
    q: "Techative stood out because of their strong command over SAP Business One and multi-store retail environments. Post go-live, their support has been prompt and data flow across outlets, warehouse, and head office is completely reliable.",
  },
];

export const DEFAULT_FAQS: { question: string; answer: string }[] = [
  {
    question: "What does Techative do?",
    answer:
      "Techative Solutions is an SAP Business One partner in Chennai. We implement SAP B1 and integrate it with warehouse WMS and POS for retail, manufacturing and apparel businesses across India.",
  },
  {
    question: "Do you provide custom SAP B1 solutions?",
    answer:
      "Yes. We configure and customise workflows, add-ons and dashboards based on your industry and growth goals.",
  },
  {
    question: "Can you migrate data from our existing systems?",
    answer:
      "Absolutely. We handle structured, validated data migration with minimal downtime and full data integrity.",
  },
  {
    question: "How does your WMS integration connect with SAP Business One?",
    answer:
      "We build resilient, bidirectional connectors using SAP Service Layer and validated queue/retry pipelines, so every GRN, putaway, transfer, pick and dispatch updates SAP Business One inventory and accounting in real time.",
  },
  {
    question:
      "Can you integrate third-party WMS platforms or custom warehouse apps?",
    answer:
      "Yes. Whether you run an existing third-party WMS, RF/Android barcode scanners or bespoke warehouse workflows, we unify them with your SAP Business One SQL or HANA landscape.",
  },
  // Commented out SAP Chatbot FAQ items per request
  // {
  //   question: "What can an AI chatbot do inside SAP Business One?",
  //   answer:
  //     "Authorised staff, field reps or dealers can ask for live stock across warehouses, check overdue invoices, place repeat orders, or approve documents via WhatsApp, Web or Teams, synced live with SAP B1.",
  // },
  // {
  //   question: "Does the chatbot connect securely to live SAP B1 / HANA data?",
  //   answer:
  //     "Yes. Every query runs through authenticated, role-scoped SAP Service Layer endpoints with strict access control, so users only see data permitted for their role.",
  // },
  // {
  //   question: "Which channels does the chatbot support?",
  //   answer:
  //     "WhatsApp Business, company websites, Microsoft Teams, Slack and custom internal portals.",
  // },
];

export const HOW_STEPS = [
  {
    num: "01",
    title: "Consultation",
    free: true,
    desc: "We study your operations and pain points with you.",
    icon: "i-target",
  },
  {
    num: "02",
    title: "Demo",
    free: true,
    desc: "See SAP Business One working on scenarios from your business.",
    icon: "i-play",
  },
  {
    num: "03",
    title: "Blueprint",
    free: false,
    desc: "We design the processes and the solution around how you work.",
    icon: "i-layers",
  },
  {
    num: "04",
    title: "Implementation",
    free: false,
    desc: "We configure, build the extensions you need, including mobile, and go live.",
    icon: "i-erp",
  },
  {
    num: "05",
    title: "Support and optimisation",
    free: false,
    desc: "Managed support after go-live, with ongoing improvements.",
    icon: "i-loop",
    loop: true,
  },
];
