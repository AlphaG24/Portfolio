export const PROFILE = {
  firstName: 'RAGHAV',
  fullName: 'Raghav Singh Rathour',
  roleSerif: 'Software Engineer & AI Systems Architect',
  heroBlurb:
    'Turning ambitious ideas into reliable, production-ready AI workflows, data engines, and security systems with detail-oriented execution.',
  email: 'raghav00424@gmail.com',
  phone: '+91 9452045499',
  location: 'Kanpur, India',
  brand: 'TRINETRA / VAAKRITI',
  socials: [
    { label: 'GitHub', href: 'https://github.com/AlphaG24' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/raghav-thakur24/' },
    { label: 'Email', href: 'https://mail.google.com/mail/?view=cm&to=raghav00424@gmail.com' },
    { label: 'Builds', href: '#projects' },
  ],
};

export const MARQUEE_SKILLS = [
  { id: 'agentic', name: 'AGENTIC AI', sub: 'LangChain · Ollama', icon: 'bot', layout: 'side' },
  { id: 'etl', name: 'DATA ENGINES', sub: 'ETL Pipelines', icon: 'table', layout: 'stacked' },
  { id: 'sec', name: 'NET RECON', sub: 'Scapy · Nmap', icon: 'radar', layout: 'below' },
  { id: 'fastapi', name: 'FASTAPI', sub: 'AsyncIO · Python', icon: 'cpu', layout: 'side' },
  { id: 'vision', name: 'COMPUTER VISION', sub: 'OpenCV · MediaPipe', icon: 'scan', layout: 'stacked' },
  { id: 'nlp', name: 'NLP THREAT', sub: 'Transformers', icon: 'shield', layout: 'below' },
  { id: 'voice', name: 'VOICE AGENTS', sub: 'Real-Time Calls', icon: 'mic', layout: 'side' },
  { id: 'react', name: '3D WEB UI', sub: 'React · Three.js', icon: 'pen', layout: 'stacked' },
  { id: 'docker', name: 'LINUX & OPS', sub: 'Kali · Docker · Git', icon: 'compass', layout: 'below' },
];

export const TOOL_CATEGORIES = [
  {
    id: 'languages',
    label: 'Languages & Backend',
    tools: [
      { name: 'Python', note: 'Core AI, ETL & security scripting' },
      { name: 'C++', note: 'Performance-critical logic & DSA' },
      { name: 'FastAPI', note: 'High-throughput async APIs' },
      { name: 'Flask', note: 'Lightweight microservices' },
      { name: 'React.js', note: 'Interactive 3D & SaaS frontends' },
      { name: 'SQLAlchemy', note: 'Typed ORM & relational schemas' },
      { name: 'AsyncIO', note: 'Concurrent network & agent I/O' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Machine Learning',
    tools: [
      { name: 'LangChain', note: 'Multi-agent orchestration' },
      { name: 'Ollama', note: 'Local offline LLM inference' },
      { name: 'PyTorch', note: 'Deep learning & vision models' },
      { name: 'TensorFlow', note: 'Neural network training' },
      { name: 'Scikit-learn', note: 'Classical ML & phishing NLP' },
      { name: 'MediaPipe', note: 'Real-time hand gesture tracking' },
      { name: 'OpenCV', note: 'Computer vision pipelines' },
    ],
  },
  {
    id: 'security',
    label: 'Cybersecurity',
    tools: [
      { name: 'Nmap', note: 'Port & service discovery' },
      { name: 'Scapy', note: 'Custom packet crafting & recon' },
      { name: 'Metasploit', note: 'Vulnerability validation' },
      { name: 'Kali Linux', note: 'Security auditing environment' },
      { name: 'Socket Programming', note: 'Low-level network scanners' },
    ],
  },
  {
    id: 'design',
    label: 'Design & Workflow',
    tools: [
      { name: 'Figma', note: 'UI systems & interactive prototypes' },
      { name: 'Canva', note: 'Rapid visual & brand assets' },
      { name: 'Docker', note: 'Reproducible deployments' },
      { name: 'Git', note: 'Version control & collaboration' },
      { name: 'WSL', note: 'Hybrid Windows-Linux dev setup' },
      { name: 'SQLite', note: 'Embedded local persistence' },
      { name: 'Obsidian', note: 'Architecture & knowledge graphs' },
    ],
  },
];

export const CAPABILITIES = [
  {
    num: '01',
    title: 'AI VOICE & AGENTIC AUTOMATION',
    serifTag: 'Conversational Systems',
    description:
      'Custom voice-enabled AI agents and WhatsApp business bots that handle customer calls, remember returning clients, verify phone KYC, and collect payments autonomously.',
  },
  {
    num: '02',
    title: 'CUSTOM SAAS & DATA ETL ENGINES',
    serifTag: 'Full-Stack Platforms',
    description:
      'Production React + FastAPI web applications paired with automated ETL pipelines that turn messy PDFs, spreadsheets, and documents into structured, reliable databases.',
  },
  {
    num: '03',
    title: 'CYBERSECURITY & THREAT AUDITING',
    serifTag: 'Offensive & Defensive',
    description:
      'Custom network reconnaissance and port scanners, CVE/NVD vulnerability mapping, AI phishing & deepfake detection pipelines, and automated login security checks.',
  },
  {
    num: '04',
    title: 'COMPUTER VISION & GESTURE SYSTEMS',
    serifTag: 'Real-Time Intelligence',
    description:
      'Low-latency MediaPipe and OpenCV pipelines for touchless gesture interfaces, media forensics, and automated visual document extraction.',
  },
  {
    num: '05',
    title: 'UI/UX & INTERACTIVE 3D WEB',
    serifTag: 'Design & Motion',
    description:
      'High-conversion Figma product interfaces, bespoke brand systems, and 60fps Three.js / GSAP interactive web experiences built for clarity.',
  },
  {
    num: '06',
    title: 'TRADING BOTS & MEDIA PIPELINES',
    serifTag: 'Quant & Video Workflows',
    description:
      'Systematic algorithmic trading bots and automated video-editing workflows engineered for repeatable execution.',
  },
];

export const PROJECTS = [
  {
    id: 'vaakriti',
    num: '01',
    title: 'VAAKRITI',
    serifSubtitle: 'Voice Agentic Business Platform',
    status: 'FLAGSHIP',
    year: '2026',
    accent: '#FF4D6D',
    summary:
      'Person-focused business automation powered by a conversational voice brain. Owners feed business docs by typing or talking, while the agent remembers returning callers, verifies numbers via inbuilt KYC, collects payments mid-call, and tracks paid vs. earned revenue.',
    highlights: [
      'Conversational voice brain with live document ingestion',
      'Persistent caller memory & inbuilt phone KYC',
      'In-call payment links, SMS confirmations & revenue ledger',
    ],
    tech: ['Voice AI', 'FastAPI', 'KYC Engine', 'Payments', 'React'],
    gradient: 'from-[#FF4D6D]/15 via-transparent to-black/40',
  },
  {
    id: 'aura-os',
    num: '02',
    title: 'AURA OS',
    serifSubtitle: 'Hybrid Agentic AI Assistant',
    status: 'AGENT OS',
    year: '2026',
    accent: '#A855F7',
    summary:
      'A hybrid desktop-and-cloud assistant that reasons independently to control system functions safely—blending cloud models with local Ollama inference for privacy and offline resilience.',
    highlights: [
      'Dual-mode reasoning: cloud intelligence + local Ollama fallback',
      'Permission-gated system control & task execution',
      'React.js command surface backed by FastAPI & LangChain',
    ],
    tech: ['Python', 'FastAPI', 'LangChain', 'Ollama', 'React.js'],
    gradient: 'from-[#A855F7]/15 via-transparent to-black/40',
  },
  {
    id: 'trinetra-structurer',
    num: '03',
    title: 'TRINETRA STRUCTURER',
    serifSubtitle: 'Proprietary SaaS ETL Engine',
    status: 'PROPRIETARY SAAS',
    year: '2025',
    accent: '#06B6D4',
    summary:
      'Heavy-duty data processing engine built for commercial software—cleaning, normalizing, and structuring messy PDFs, images, and raw records into dependable Excel and SQL pipelines.',
    highlights: [
      'Automated schema normalization from unstructured inputs',
      'Commercial-grade ETL throughput with validation checks',
      'Eliminated manual data-entry bottlenecks for institutions',
    ],
    tech: ['Python', 'ETL', 'OCR', 'SQLAlchemy', 'Excel'],
    gradient: 'from-[#06B6D4]/15 via-transparent to-black/40',
  },
  {
    id: 'nrvs',
    num: '04',
    title: 'NRVS',
    serifSubtitle: 'Network Reconnaissance & Vulnerability Scanner',
    status: 'SECURITY',
    year: '2025',
    accent: '#F59E0B',
    summary:
      'Custom-built asynchronous network scanner engineered with Scapy and AsyncIO to fingerprint open ports, services, and OS signatures while mapping weaknesses directly to NVD and Exploit-DB.',
    highlights: [
      'High-speed AsyncIO + Scapy port & service enumeration',
      'Automated CVE correlation via NVD & Exploit-DB',
      'Built from scratch for Kali Linux security workflows',
    ],
    tech: ['Python', 'Scapy', 'AsyncIO', 'Kali Linux', 'NVD'],
    gradient: 'from-[#F59E0B]/15 via-transparent to-black/40',
  },
  {
    id: 'ai-phishing',
    num: '05',
    title: 'AI PHISHING DETECTOR',
    serifSubtitle: 'NLP Threat Intelligence Dashboard',
    status: 'NLP SECURITY',
    year: '2024',
    accent: '#10B981',
    summary:
      'Practical email security engine combining Sentence Transformers and Scikit-learn to spot social-engineering lures and suspicious payloads, surfaced through a clean FastAPI threat dashboard.',
    highlights: [
      'Semantic scam detection with Sentence Transformers',
      'Sender & payload risk scoring via FastAPI',
      'Clear, human-readable threat reports',
    ],
    tech: ['Python', 'FastAPI', 'Scikit-learn', 'Sentence Transformers'],
    gradient: 'from-[#10B981]/15 via-transparent to-black/40',
  },
  {
    id: 'gesture-voice',
    num: '06',
    title: 'GESTURE & VOICE OS',
    serifSubtitle: 'Touchless Computer Control',
    status: 'COMPUTER VISION',
    year: '2024',
    accent: '#EC4899',
    summary:
      'Real-time computer-vision interface using MediaPipe and OpenCV that lets users steer their mouse cursor and adjust system volume smoothly using natural hand gestures and voice commands.',
    highlights: [
      'Low-latency MediaPipe hand-landmark tracking',
      'Voice-command fusion for hands-free desktop control',
      'Smoothed cursor interpolation for jitter-free UX',
    ],
    tech: ['Python', 'MediaPipe', 'OpenCV', 'Speech'],
    gradient: 'from-[#EC4899]/15 via-transparent to-black/40',
  },
  {
    id: 'munshi-ji',
    num: '07',
    title: 'MUNSHI JI',
    serifSubtitle: 'WhatsApp Ledger & Stock Agent',
    status: 'LIVE AGENT',
    year: '2025',
    accent: '#10B981',
    summary:
      'Conversational WhatsApp bookkeeper tailored for local shopkeepers and coaching centers to track daily collections, inventory levels, and customer udhaar balances via simple chat.',
    highlights: [
      'Natural-language udhaar & credit tracking',
      'Instant low-stock alerts & daily cash summaries',
      'Zero-training WhatsApp interface',
    ],
    tech: ['WhatsApp API', 'LLM Agents', 'Node.js', 'SQLite'],
    gradient: 'from-[#10B981]/15 via-transparent to-black/40',
  },
  {
    id: 'msme-navigator',
    num: '08',
    title: 'MSME SCHEME NAVIGATOR',
    serifSubtitle: 'Autonomous Founder Assistant',
    status: 'IN PROGRESS',
    year: '2026',
    accent: '#FF4D6D',
    summary:
      'In active development—matches early-stage Indian founders to eligible government MSME schemes and guides them step-by-step through application paperwork.',
    highlights: [
      'Policy-aware eligibility matching for founders',
      'Guided application & document-checklist assistant',
      'Designed to cut weeks of bureaucratic friction',
    ],
    tech: ['RAG', 'Autonomous Agents', 'React', 'FastAPI'],
    gradient: 'from-[#FF4D6D]/15 via-transparent to-black/40',
  },
];

export const IMPACT_CARDS = [
  {
    tag: 'FOUNDER & ARCHITECT',
    accent: '#FF4D8D',
    quote:
      'Leading product strategy and technical execution for agentic AI systems—turning complex multi-step workflows into reliable software.',
    author: 'TRINETRA / VAAKRITI',
    role: 'Proprietary SaaS & Voice AI',
  },
  {
    tag: 'GOOGLE KAGGLE',
    accent: '#9B6BFF',
    quote:
      'Built an autonomous AI Gatekeeper Agent during the Google Kaggle Hackathon to verify website login authenticity before users expose credentials.',
    author: 'KAGGLE HACKATHON',
    role: 'Autonomous Security Agent',
  },
  {
    tag: 'COMMERCIAL ETL',
    accent: '#2EC5FF',
    quote:
      'Engineered Trinetra Structurer to transform messy institutional PDFs and spreadsheets into clean, schema-validated pipelines at scale.',
    author: 'TRINETRA STRUCTURER',
    role: 'Production Data Engine',
  },
];
