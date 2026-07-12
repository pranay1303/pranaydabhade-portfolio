import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Menu, X, Download, ArrowRight, Github, Linkedin, Mail, Phone,
  MapPin, ExternalLink, Code2, Cpu, BarChart3, Globe, ChevronUp,
  Zap, Shield, Star, Award, Trophy, Cloud, Server, Search,
  Command, Send, Briefcase, Layers, Smartphone, ChevronLeft,
  ChevronRight, BookOpen, CheckCircle, Calendar, Instagram,
  MessageSquare, GraduationCap, Filter,
  Eye, Clock, Activity, Monitor
} from "lucide-react";
import profilepic from "./images/self_photo.jpeg";

// ─── KEYFRAMES & GLOBAL STYLES ───────────────────────────────────────────────
const STYLES = `
  @keyframes floatY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
  @keyframes twinkle { 0%,100%{opacity:.1;transform:scale(.8)} 50%{opacity:.9;transform:scale(1.2)} }
  @keyframes blobDrift {
    0%,100%{transform:translate(0,0) scale(1);opacity:.18}
    33%{transform:translate(50px,-40px) scale(1.15);opacity:.28}
    66%{transform:translate(-30px,45px) scale(.88);opacity:.12}
  }
  @keyframes gradX { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
  @keyframes spinCw { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
  @keyframes spinCcw { from{transform:rotate(360deg)} to{transform:rotate(0deg)} }
  @keyframes cursorBlink { 0%,100%{opacity:1} 50%{opacity:0} }
  @keyframes progressGlow {
    0%,100%{box-shadow:0 0 6px #3B82F6}
    50%{box-shadow:0 0 20px #8B5CF6,0 0 40px #06B6D4}
  }

  .float { animation: floatY 5s ease-in-out infinite; }
  .blob { animation: blobDrift 9s ease-in-out infinite; }
  .grad-anim { background-size:200% 200%; animation:gradX 4s ease infinite; }
  .spin-slow { animation: spinCw 28s linear infinite; }
  .spin-rev  { animation: spinCcw 20s linear infinite; }
  .cursor-blink { animation: cursorBlink 1s step-end infinite; }
  .progress-glow { animation: progressGlow 2s ease-in-out infinite; }

  .glass {
    background: rgba(15,23,42,0.80);
    backdrop-filter: blur(24px);
    -webkit-backdrop-filter: blur(24px);
    border: 1px solid rgba(255,255,255,0.08);
  }
  .glass-sm {
    background: rgba(15,23,42,0.55);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255,255,255,0.06);
  }
  .gtext {
    background: linear-gradient(135deg,#60A5FA,#A78BFA,#22D3EE);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .gtext-warm {
    background: linear-gradient(90deg,#3B82F6,#8B5CF6,#06B6D4);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  .gbg { background: linear-gradient(135deg,#3B82F6,#8B5CF6,#06B6D4); }
  .gbg-anim { background: linear-gradient(270deg,#3B82F6,#8B5CF6,#06B6D4,#3B82F6); background-size:300%; animation:gradX 5s ease infinite; }

  .hover-lift { transition: transform .3s cubic-bezier(.34,1.56,.64,1), box-shadow .3s ease; }
  .hover-lift:hover { transform: translateY(-6px); box-shadow: 0 24px 64px rgba(59,130,246,.18); }

  html { scroll-behavior: smooth; font-family: 'Inter', sans-serif; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #050816; }
  ::-webkit-scrollbar-thumb { background: linear-gradient(#3B82F6,#8B5CF6); border-radius: 4px; }
  ::selection { background: rgba(59,130,246,.3); }

  .gradient-border {
    position:relative;
    background:linear-gradient(135deg,#3B82F6,#8B5CF6,#06B6D4);
    padding:1.5px;
  }
  .gradient-border-inner {
    background:#0F172A;
    width:100%;
    height:100%;
  }
  .orbit-ring {
    position:absolute;
    border-radius:50%;
    border:1px solid rgba(59,130,246,.18);
    top:50%;left:50%;
    transform:translate(-50%,-50%);
  }
`;

// ─── NAV ──────────────────────────────────────────────────────────────────────
const NAV_ITEMS = ['About','Tech Stack','Education','Experience','Projects','Credentials','Milestones','Contact'];
const NAV_ID: Record<string,string> = {
  'About':'about','Tech Stack':'techstack','Education':'education',
  'Experience':'experience','Projects':'projects','Credentials':'credentials',
  'Milestones':'milestones','Contact':'contact',
};

const TYPING_TEXTS = [
  'MERN Stack Developer','React Developer','AI Engineer','Python Developer',
  'Power BI Developer','Data Analyst','Software Engineer','Freelancer',
];

// ─── HIGHLIGHTS ───────────────────────────────────────────────────────────────
const HIGHLIGHTS = [
  { icon:'🚀', value:20, suffix:'+', label:'Projects Completed',        color:'#3B82F6' },
  { icon:'🛠', value:25, suffix:'+', label:'Technologies Mastered',      color:'#8B5CF6' },
  { icon:'💼', value:3,  suffix:'',  label:'Professional Experiences',   color:'#06B6D4' },
  { icon:'🎓', value:10, suffix:'+', label:'Certifications & Courses',   color:'#10B981' },
];

// ─── TECH CATEGORIES ─────────────────────────────────────────────────────────
const TECH_CATS = [
  { name:'Languages',     color:'#F7C830', skills:['Python','JavaScript','Java','C','SQL'] },
  { name:'Frontend',      color:'#61DAFB', skills:['React.js','HTML5','CSS3','Tailwind CSS','Bootstrap'] },
  { name:'Backend',       color:'#68A063', skills:['Node.js','Express.js','FastAPI','REST APIs'] },
  { name:'Database',      color:'#47A248', skills:['MongoDB Atlas','MySQL','Firebase','Supabase'] },
  { name:'AI / ML',       color:'#FF6B6B', skills:['Machine Learning','CNN','NLP','Gemini API','Pandas','NumPy','Scikit-Learn'] },
  { name:'Data Analytics',color:'#F2C811', skills:['Power BI','Tableau','Excel','EDA'] },
  { name:'Cloud & Deploy',color:'#FF9900', skills:['AWS','Vercel','Netlify','GitHub'] },
  { name:'Tools',         color:'#007ACC', skills:['VS Code','Git','GitHub','Postman','Figma'] },
];

// ─── EDUCATION ────────────────────────────────────────────────────────────────
const EDUCATION = [
  {
    degree:'Bachelor of Technology',
    field:'Artificial Intelligence & Data Science',
    school:'Vishwakarma Institute of Information Technology (VIIT), Pune, Maharashtra',
    period:'2023 – 2026', score:'CGPA: 9.03 / 10', color:'#3B82F6', icon:'🎓',
    highlight:'Focused on AI, Machine Learning, Data Science, Web Development, Cloud Computing, and Software Engineering.',
  },
  {
    degree:'Diploma in Computer Engineering',
    field:'Computer Engineering',
    school:'Pillai HOC Polytechnic, Navi Mumbai, Maharashtra',
    period:'2020 – 2023', score:'Percentage: 89.83%', color:'#8B5CF6', icon:'📚',
    highlight:'Developed a strong foundation in programming, networking, databases, operating systems, and software development.',
  },
  {
    degree:'SSC (Secondary School Certificate)',
    field:'General Education',
    school:'KES English Medium School, Karjat, Maharashtra',
    period:'2019 – 2020', score:'Percentage: 89.80%', color:'#06B6D4', icon:'🏫',
    highlight:'Completed secondary education with excellent academic performance and a strong foundation in Mathematics and Science.',
  },
];

// ─── EXPERIENCE ───────────────────────────────────────────────────────────────
const EXPERIENCES = [
  {
    id:1, company:'SkillCrunch Pvt. Ltd.', role:'Web Developer Intern',
    period:'Jul 2025 – Jan 2026', location:'Pune, Maharashtra', type:'Internship',
    highlights:[
      'Developed full-stack web applications using React and Node.js',
      'Built responsive user interfaces with modern CSS frameworks',
      'Integrated REST APIs and third-party services',
      'Improved website performance through code optimization',
      'Used Git & GitHub for version control and collaboration',
      'Worked with modern JavaScript technologies and best practices',
    ],
    tech:['React','Node.js','Express.js','MongoDB','REST API','Git'], color:'#3B82F6',
  },
  {
    id:2, company:'AISA VIIT', role:'Technical Lead',
    period:'2023 – 2026', location:'Pune, Maharashtra', type:'Leadership',
    highlights:[
      'Led technical initiatives and managed web development projects',
      'Organized Vizathon — a data visualization hackathon with 100+ participants',
      'Conducted technical workshops and training sessions',
      'Collaborated with 15+ student team members across departments',
      'Managed social media and technical content strategy',
    ],
    tech:['Leadership','Event Management','Public Speaking','Team Management'], color:'#8B5CF6',
  },
  {
    id:3, company:'PELRC', role:'Software Development Intern',
    period:'Jun 2023 – Aug 2023', location:'Navi Mumbai, Maharashtra', type:'Blockchain',
    highlights:[
      'Developed Ethereum Smart Contracts using Solidity',
      'Worked on Blockchain-based decentralized applications (DApps)',
      'Improved DApp functionality and user experience',
      'Collaborated on secure software development practices',
    ],
    tech:['Ethereum','Solidity','Blockchain','DApp','Web3.js'], color:'#06B6D4',
  },
  {
  id: 4,
  company: 'UEF EdTech Pvt. Ltd.',
  role: 'Android Development Intern',
  period: 'Jun 2022 – July 2022',
  location: 'Remote',
  type: 'Android Development',
  highlights: [
    'Developed Android applications using Java and Android Studio',
    'Implemented user-friendly UI components following Material Design principles',
    'Integrated application features and resolved bugs to improve performance',
    'Collaborated with the development team and gained hands-on experience in the Android application development lifecycle',
  ],
  tech: ['Java', 'Android Studio', 'Android SDK', 'XML', 'Git'],
  color: '#22C55E',
},
];

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
const PROJECTS = [
  { id:1, title:'Bapuji Real Estate', cat:['Web','Freelance'],
    desc:'Premium full-stack real estate platform with secure authentication, property management, brochure downloads, lead generation, and an admin dashboard.',
    tech:['React','Node.js','MongoDB Atlas','Express','JWT','OTP Authentication'],
    featured:true, color:'#3B82F6', live:'https://bapujirealestate.vercel.app', git:'https://github.com/pranayd603',
    img:'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=380&fit=crop&auto=format',
    overview:'Full-stack real estate platform for a premium property developer in Navi Mumbai.',
    problem:'Client lacked digital presence, losing leads to competitors with modern websites.',
    solution:'Built a complete platform with dynamic listings, OTP auth, WhatsApp lead integration, and admin dashboard.',
    features:['JWT + OTP Authentication','Property Management System','Lead Generation Dashboard','Brochure Downloads','Admin Portal'],
  },
  { id:2, title:'Medicinal Plant Analysis System', cat:['AI'],
    desc:'An AI-powered medicinal plant identification system capable of predicting plant species and providing detailed medicinal information using CNN and Gemini API.',
    tech:['React','FastAPI','CNN','Gemini API','Python','TensorFlow'],
    featured:true, color:'#10B981', live:'#', git:'https://github.com/pranayd603',
    img:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=380&fit=crop&auto=format',
    overview:'AI-powered plant identification and medicinal information system.',
    problem:'Healthcare workers in rural areas lack tools to accurately identify medicinal plants.',
    solution:'Trained a CNN model with Gemini API integration for plant identification and medicinal insights.',
    features:['CNN-based Plant Identification','Gemini API Integration','Medicinal Info Retrieval','FastAPI Backend','React Frontend'],
  },
  { id:3, title:'Retail Sales Dashboard', cat:['Analytics'],
    desc:'Interactive business intelligence dashboard analyzing sales, profit, customer behavior, regional performance, and trends using Power BI and Python EDA.',
    tech:['Power BI','Python','EDA','DAX','SQL'],
    featured:true, color:'#F59E0B', live:'#', git:'https://github.com/pranayd603',
    img:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=380&fit=crop&auto=format',
    overview:'Business intelligence dashboard for a multi-city retail chain.',
    problem:'Management lacked real-time visibility into cross-regional sales performance.',
    solution:'Built Power BI dashboard with Python EDA, drill-through reports, and automated refresh.',
    features:['15+ KPIs','Regional Performance Maps','Python EDA Pipeline','Drill-through Reports','Automated Refresh'],
  },
  { id:4, title:'LawScribe', cat:['Web','AI'],
    desc:'An intelligent legal document summarization platform generating concise summaries from lengthy legal documents using NLP and Gemini API.',
    tech:['Gemini API','NLP','Streamlit','Python','LangChain'],
    featured:true, color:'#8B5CF6', live:'#', git:'https://github.com/pranayd603',
    img:'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=380&fit=crop&auto=format',
    overview:'AI-powered legal document summarization platform.',
    problem:'Legal professionals waste hours manually summarizing lengthy legal documents.',
    solution:'Integrated Gemini API + LangChain with Streamlit frontend to auto-summarize contracts in seconds.',
    features:['Legal Document Summarization','Gemini API + LangChain','NLP Clause Extraction','Streamlit Interface','Multi-format Support'],
  },
  { id:5, title:'Krisha Villa', cat:['Web','Freelance'],
    desc:'Luxury resort website with room booking, gallery, virtual tour, and integrated payment gateway.',
    tech:['React','Node.js','MongoDB','Stripe','Tailwind CSS'],
    featured:false, color:'#06B6D4', live:'#', git:'https://github.com/pranayd603',
    img:'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&h=380&fit=crop&auto=format',
  },
  { id:6, title:'Calorie Burn Predictor', cat:['AI'],
    desc:'ML model predicting calorie burn from biometric and exercise data with 91% accuracy using ensemble methods.',
    tech:['Python','Scikit-learn','Pandas','Flask','React'],
    featured:false, color:'#EF4444', live:'#', git:'https://github.com/pranayd603',
    img:'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=380&fit=crop&auto=format',
  },
  { id:7, title:'TMT Ecommerce Platform', cat:['Web'],
    desc:'Full-stack ecommerce with product catalog, cart, order management, and admin dashboard.',
    tech:['MERN Stack','Redux','Stripe','Tailwind CSS'],
    featured:false, color:'#F97316', live:'#', git:'https://github.com/pranayd603',
    img:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=380&fit=crop&auto=format',
  },
  { id:8, title:'Looper Analytics', cat:['Analytics','Web'],
    desc:'SaaS analytics dashboard with real-time metrics, user behavior funnels, and conversion tracking.',
    tech:['React','Recharts','Node.js','MongoDB','Tailwind CSS'],
    featured:false, color:'#EC4899', live:'#', git:'https://github.com/pranayd603',
    img:'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=380&fit=crop&auto=format',
  },
];

// ─── CERTIFICATIONS + COURSES ─────────────────────────────────────────────────
const CERTS = [
  { title:'Microsoft Power BI Data Analyst', issuer:'Microsoft',           year:'2024', color:'#F2C811', icon:'📊' },
  { title:'MERN Stack Certification',         issuer:'FutureSkill Prime',               year:'2023', color:'#3B82F6', icon:'⚛️' },
  { title:'OpenAI AgentKit Development',         issuer:'Udemy',              year:'2024', color:'#10B981', icon:'🤖' },
  { title:'AWS Cloud Computing',              issuer:'Udemy', year:'2023', color:'#FF9900', icon:'☁️' },
  { title:'React Development',               issuer:'Udemy',                year:'2023', color:'#61DAFB', icon:'💙' },
  { title:'Web Development Bootcamp',        issuer:'Udemy',               year:'2022', color:'#8B5CF6', icon:'🌐' },
];
const COURSES = [
  { name:'Introduction to Blockchain Technology',        platform:'Coursera',    color:'#61DAFB' },
  { name:'JavaScript — The Complete Guide', platform:'Udemy',    color:'#F7C830' },
  { name:'Python for Data Science',         platform:'Coursera', color:'#F7C830' },
  { name:'Artificial Intelligence A–Z',     platform:'Udemy',    color:'#FF6B6B' },
  { name:'Machine Learning Specialization', platform:'Coursera', color:'#FF6B6B' },
  { name:'Web Development Concepts & Operations',    platform:'Skillsoft', color:'#F2C811' },
  { name:'Cloud Computing Fundamentals',    platform:'Udemy',      color:'#FF9900' },
  { name:'REST API Development with Node',  platform:'Udemy',    color:'#68A063' },
];

// ─── MILESTONES ───────────────────────────────────────────────────────────────
const MILESTONES = [
  { icon:'🏆', title:'Technical Lead — AISA VIIT',    year:'2023–2026', color:'#F59E0B',
    desc:'Leading a 7 member technical team organizing hackathons, workshops, and tech events at VIIT Pune.' },
  { icon:'⚡', title:'Vizathon Organizer',             year:'2024',         color:'#8B5CF6',
    desc:'Organized a Data Visualization Hackathon attracting 100+ participants from 20+ colleges across Maharashtra.' },
  { icon:'⭐', title:'Academic Excellence — CGPA 9.03',year:'2023–2026', color:'#10B981',
    desc:'Maintaining a 9.03/10 CGPA in B.Tech Artificial Intelligence & Data Science at VIIT Pune.' },
  { icon:'👥', title:'Leadership Roles',               year:'2022–2026', color:'#3B82F6',
    desc:'Holding key leadership positions in technical clubs, managing teams and delivering impactful results.' },
  { icon:'💼', title:'Professional Internships',       year:'2023–2026',    color:'#06B6D4',
    desc:'Completed internships at SkillCrunch Pvt. Ltd. and PELRC, gaining hands-on industry experience.' },
  { icon:'🚀', title:'Freelance Projects Delivered',  year:'2025–Present', color:'#EF4444',
    desc:'Successfully delivered multiple freelance projects for real estate, hospitality, and tech businesses.' },
  { icon:'🎯', title:'Hackathon Participation',        year:'2022–2026', color:'#EC4899',
    desc:'Participated in multiple national-level hackathons, reaching finals with AI and web development solutions.' },
  { icon:'📖', title:'Rank Holder in Diploma', year:'2020–2023', color:'#F97316',
    desc:'Secured the second position in the diploma examination with a percentage of 89.83%.' },
];

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
// const TESTIMONIALS = [
//   { name:'Rajesh Sharma',  role:'CEO, Bapuji Properties',
//     avatar:'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&auto=format', rating:5,
//     text:"Pranay delivered an outstanding real estate platform that exceeded every expectation. His attention to detail, clean code, and timely delivery made the process seamless. Our online inquiries increased by 200% after launch." },
//   { name:'Priya Mehta',    role:'Founder, TechStartup Mumbai',
//     avatar:'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format', rating:5,
//     text:"We hired Pranay for our AI integration project — the best decision we made. His expertise in Gemini API helped us ship a product our users love. Professional, skilled, and highly communicative throughout." },
//   { name:'Sneha Patil',    role:'Manager, Swapnapurti Resort',
//     avatar:'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format', rating:5,
//     text:"Pranay built our resort website from scratch and it looks absolutely stunning. Online bookings increased by 60% within the first month. His understanding of our business requirements was truly remarkable." },
// ];

// ─── STARS ────────────────────────────────────────────────────────────────────
const STARS = Array.from({ length: 130 }, (_, i) => ({
  id:i, x:((i*17+7)*11)%100, y:((i*13+3)*7)%100,
  size:(i%3)+1, delay:(i*0.31)%5, dur:2+(i%4),
}));

const FLOAT_ICONS = [
  { label: 'React',         e: '⚛️', c: '#61DAFB' },
  { label: 'Tailwind',          e: '🎨', c: '#1572B6' },
  { label: 'JavaScript',    e: 'JS', c: '#F7DF1E' },
  { label: 'MongoDB',       e: '🍃', c: '#47A248' },
  { label: 'Python',        e: '🐍', c: '#3776AB' },
  { label: 'Java',          e: '☕', c: '#F89820' },
  { label: 'FastAPI',       e: '⚡', c: '#009688' },
  { label: 'ML-DL-NLP',    e: 'AI', c: '#FF6F00' },
  { label: 'MySQL',         e: '🛢', c: '#4479A1' },
  { label: 'Supabase',      e: '⚡', c: '#3ECF8E' },
  { label: 'AWS',           e: '☁', c: '#FF9900' },
  { label: 'Google Cloud',  e: 'G',  c: '#4285F4' },
  { label: 'GitHub',        e: '🐙', c: '#FFFFFF' },
  { label: 'Postman',       e: '📮', c: '#FF6C37' },
  { label: 'Power BI',      e: '📊', c: '#F2C811' },
  { label: 'Docker',        e: '🐳', c: '#2496ED' },
];

// ─── UTILITIES ────────────────────────────────────────────────────────────────
function CursorGlow() {
  const [pos, setPos] = useState({ x:-400, y:-400 });
  useEffect(() => {
    const h = (e: MouseEvent) => setPos({ x:e.clientX, y:e.clientY });
    window.addEventListener('mousemove', h);
    return () => window.removeEventListener('mousemove', h);
  }, []);
  return (
    <div className="pointer-events-none fixed z-30 transition-all duration-150"
      style={{ left:pos.x-250, top:pos.y-250, width:500, height:500, borderRadius:'50%',
        background:'radial-gradient(circle,rgba(59,130,246,0.11) 0%,transparent 70%)' }} />
  );
}

function ScrollProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const h = () => {
      const d = document.documentElement;
      setPct((window.scrollY/(d.scrollHeight-d.clientHeight))*100);
    };
    window.addEventListener('scroll', h, { passive:true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <div className="fixed top-0 left-0 right-0 z-[60] h-[3px]" style={{ background:'rgba(255,255,255,.04)' }}>
      <div className="h-full progress-glow transition-all duration-100"
        style={{ width:`${pct}%`, background:'linear-gradient(90deg,#3B82F6,#8B5CF6,#06B6D4)' }} />
    </div>
  );
}

function StarField() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {STARS.map(s => (
        <div key={s.id} className="absolute rounded-full bg-white"
          style={{ left:`${s.x}%`, top:`${s.y}%`, width:s.size, height:s.size, opacity:.4,
            animation:`twinkle ${s.dur}s ${s.delay}s ease-in-out infinite` }} />
      ))}
    </div>
  );
}

function AnimatedBlobs() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="blob absolute rounded-full" style={{ width:600,height:600,left:'8%',top:'3%',background:'radial-gradient(circle,rgba(59,130,246,0.22),transparent 70%)',filter:'blur(70px)' }} />
      <div className="blob absolute rounded-full" style={{ width:500,height:500,right:'4%',top:'35%',background:'radial-gradient(circle,rgba(139,92,246,0.2),transparent 70%)',filter:'blur(60px)',animationDelay:'3s' }} />
      <div className="blob absolute rounded-full" style={{ width:400,height:400,left:'28%',bottom:'4%',background:'radial-gradient(circle,rgba(6,182,212,0.18),transparent 70%)',filter:'blur(55px)',animationDelay:'6s' }} />
    </div>
  );
}

function SectionHeader({ badge, title, sub }: { badge:string; title:string; sub?:string }) {
  return (
    <div className="text-center mb-16 md:mb-20">
      <motion.span initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
        className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-5"
        style={{ background:'rgba(59,130,246,0.1)', border:'1px solid rgba(59,130,246,0.3)', color:'#60A5FA', fontFamily:"'Space Grotesk',sans-serif" }}>
        {badge}
      </motion.span>
      <motion.h2 initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:.1 }}
        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-5 gtext leading-tight" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
        {title}
      </motion.h2>
      {sub && (
        <motion.p initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:.2 }}
          className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">{sub}</motion.p>
      )}
    </div>
  );
}

// ─── ANIMATED COUNTER ─────────────────────────────────────────────────────────
function Counter({ target, suffix }: { target:number; suffix:string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        const steps = 50; let cur = 0;
        const inc = target / steps;
        const t = setInterval(() => {
          cur += inc;
          if (cur >= target) { setN(target); clearInterval(t); }
          else setN(Math.floor(cur));
        }, 40);
      }
    }, { threshold:.5 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);
  return <span ref={ref}>{n}{suffix}</span>;
}

// ─── LOADER ───────────────────────────────────────────────────────────────────
function Loader({ onDone }: { onDone:()=>void }) {
  useEffect(() => { const t = setTimeout(onDone, 2000); return () => clearTimeout(t); }, [onDone]);
  return (
    <motion.div className="fixed inset-0 z-[200] flex flex-col items-center justify-center" style={{ background:'#050816' }}
      exit={{ opacity:0, scale:.97 }} transition={{ duration:.6 }}>
      <StarField />
      <motion.div initial={{ scale:.4, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ duration:.6, ease:[.34,1.56,.64,1] }}>
        <div className="relative">
          <motion.div className="absolute inset-0 rounded-3xl"
            style={{ background:'radial-gradient(circle,rgba(59,130,246,0.45),transparent)', transform:'scale(2.5)' }}
            animate={{ opacity:[.4,.9,.4] }} transition={{ duration:1.8, repeat:Infinity }} />
          <div className="relative w-24 h-24 rounded-3xl flex items-center justify-center gbg">
            <span className="text-4xl font-bold text-white" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>PD</span>
          </div>
        </div>
      </motion.div>
      <motion.p initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:.4 }}
        className="mt-7 text-white text-xl font-semibold tracking-wide" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
        Pranay Dabhade
      </motion.p>
      <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.6 }}
        className="mt-1 text-slate-500 text-sm tracking-widest uppercase">
        Full Stack · AI Engineer · Freelancer
      </motion.p>
      <motion.div className="mt-9 w-52 h-[3px] rounded-full overflow-hidden" style={{ background:'rgba(255,255,255,0.07)' }}
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:.5 }}>
        <motion.div className="h-full rounded-full" style={{ background:'linear-gradient(90deg,#3B82F6,#8B5CF6,#06B6D4)' }}
          initial={{ width:'0%' }} animate={{ width:'100%' }} transition={{ duration:1.5, delay:.4, ease:'easeInOut' }} />
      </motion.div>
    </motion.div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ onContact }: { onContact:()=>void }) {
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const h = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setVisible(y < 100 || y < lastY.current);
      lastY.current = y;
    };
    window.addEventListener('scroll', h, { passive:true });
    return () => window.removeEventListener('scroll', h);
  }, []);

  const go = (item: string) => {
    document.getElementById(NAV_ID[item] ?? item.toLowerCase())?.scrollIntoView({ behavior:'smooth' });
    setOpen(false);
  };

  return (
    <>
      <motion.header animate={{ y:visible?0:-120, opacity:visible?1:0 }} transition={{ duration:.3 }}
        className="fixed top-3 left-0 right-0 z-50 flex justify-center px-4">
        <div className={`flex items-center gap-2 px-5 py-3 rounded-2xl transition-all duration-300 ${scrolled?'glass':'glass-sm'}`}
          style={{ maxWidth:1020, width:'100%' }}>
          <button onClick={() => go('Home')} className="font-bold text-xl gtext shrink-0" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>PD</button>
          <nav className="hidden xl:flex items-center gap-0.5 flex-1 justify-center">
            {NAV_ITEMS.map(n => (
              <button key={n} onClick={() => go(n)}
                className="px-2.5 py-1.5 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-all duration-150 whitespace-nowrap">
                {n}
              </button>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-2 ml-auto">
            <motion.button whileHover={{ scale:1.05 }} whileTap={{ scale:.97 }} onClick={onContact}
              className="px-5 py-2 rounded-xl text-sm font-semibold text-white gbg-anim">Hire Me</motion.button>
            <motion.a href="#" whileHover={{ scale:1.05 }} whileTap={{ scale:.97 }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium border border-white/20 text-slate-200 hover:bg-white/10 transition-all">
              <Download size={13}/> Resume
            </motion.a>
          </div>
          <button className="xl:hidden ml-auto text-white p-1" onClick={() => setOpen(v => !v)}>
            {open ? <X size={22}/> : <Menu size={22}/>}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm xl:hidden" onClick={() => setOpen(false)} />
            <motion.div initial={{ x:'100%' }} animate={{ x:0 }} exit={{ x:'100%' }}
              transition={{ type:'spring', damping:26, stiffness:220 }}
              className="fixed inset-y-0 right-0 z-50 w-72 glass px-7 py-10 flex flex-col xl:hidden">
              <div className="flex items-center justify-between mb-8">
                <span className="font-bold text-2xl gtext" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>PD</span>
                <button onClick={() => setOpen(false)}><X className="text-white" size={22}/></button>
              </div>
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map(n => (
                  <button key={n} onClick={() => go(n)}
                    className="text-left px-4 py-3 rounded-xl text-sm text-slate-200 hover:text-white hover:bg-white/8 transition-all border-b border-white/5 last:border-0">
                    {n}
                  </button>
                ))}
              </div>
              <button onClick={onContact} className="mt-6 w-full py-3 rounded-xl font-semibold text-white gbg-anim">Hire Me</button>
              <a href="#" className="mt-2 w-full py-3 rounded-xl font-medium text-slate-200 glass-sm border border-white/10 flex items-center justify-center gap-2">
                <Download size={15}/> Download Resume
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function HeroSection() {
  const [typed, setTyped] = useState('');
  const [tIdx, setTIdx] = useState(0);
  const [cIdx, setCIdx] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const word = TYPING_TEXTS[tIdx];
    const delay = del ? 45 : 90;
    const t = setTimeout(() => {
      if (!del && cIdx < word.length) { setTyped(word.slice(0,cIdx+1)); setCIdx(c=>c+1); }
      else if (!del && cIdx===word.length) { setTimeout(()=>setDel(true),1600); }
      else if (del && cIdx>0) { setTyped(word.slice(0,cIdx-1)); setCIdx(c=>c-1); }
      else { setDel(false); setTIdx(i=>(i+1)%TYPING_TEXTS.length); }
    }, delay);
    return () => clearTimeout(t);
  }, [cIdx, del, tIdx]);

  const INNER_RADIUS = 220;
const OUTER_RADIUS = 280;

const iconPos = FLOAT_ICONS.map((icon, i) => {
  const angle =
    (i / FLOAT_ICONS.length) * 2 * Math.PI - Math.PI / 2;

  const inner = i % 2 === 0;
  let radius = inner ? INNER_RADIUS : OUTER_RADIUS;

  // Smooth expansion near the top (-90°)
  const topBoost = Math.pow(Math.max(0, -Math.sin(angle)), 2) * 22;
  radius += topBoost;

  let x = Math.cos(angle) * radius;
  let y = Math.sin(angle) * radius;

  // Compress only the bottom half
  if (y > 0) {
    y *= 0.82;
  }

  return { ...icon, x, y };
});
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-28 pb-16 px-6 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div className="space-y-6 z-10">
          <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:.7 }}
            className="flex items-center gap-3">
            <span className="text-2xl">👋</span>
            <span className="px-4 py-1.5 rounded-full text-sm font-medium"
              style={{ background:'rgba(59,130,246,0.12)', border:'1px solid rgba(59,130,246,0.3)', color:'#60A5FA', fontFamily:"'Space Grotesk',sans-serif" }}>
              Hello, I&apos;m
            </span>
          </motion.div>
          <motion.h1 initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:.7, delay:.1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
            <span className="gtext">Pranay</span><br/><span className="text-white">Dabhade</span>
          </motion.h1>
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:.7, delay:.15 }}
            className="flex flex-wrap gap-2">
            {['Full Stack Software Developer','AI Engineer','Data Analytics Enthusiast'].map(t => (
              <span key={t} className="px-3 py-1 rounded-full text-xs font-medium text-slate-300"
                style={{ background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)' }}>{t}</span>
            ))}
          </motion.div>
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:.7, delay:.2 }}
            className="text-lg md:text-xl font-semibold text-slate-300 h-8" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
            <span className="gtext-warm">{typed}</span>
            <span className="cursor-blink text-blue-400 ml-0.5">|</span>
          </motion.div>
          <motion.p initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:.7, delay:.3 }}
            className="text-slate-400 text-lg leading-relaxed max-w-lg">
            I build scalable web applications, AI-powered software, intelligent business dashboards, and modern digital experiences that solve real-world business challenges.
          </motion.p>
          <motion.div initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ duration:.7, delay:.4 }}
            className="flex flex-wrap gap-3">
            <motion.button whileHover={{ scale:1.05, boxShadow:'0 0 30px rgba(59,130,246,0.45)' }} whileTap={{ scale:.97 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior:'smooth' })}
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white gbg-anim">
              <MessageSquare size={17}/> Contact Me
            </motion.button>
            <motion.button whileHover={{ scale:1.05 }} whileTap={{ scale:.97 }}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior:'smooth' })}
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-white border border-white/20 hover:bg-white/8 transition-all">
              <Eye size={17}/> View Projects
            </motion.button>
            <motion.a href="#" whileHover={{ scale:1.05 }} whileTap={{ scale:.97 }}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-slate-300 border border-white/15 hover:bg-white/6 transition-all">
              <Download size={16}/> Download Resume
            </motion.a>
          </motion.div>
        </div>

        <motion.div
  initial={{ opacity:0, scale:.85 }}
  animate={{ opacity:1, scale:1 }}
  transition={{ duration:.9, delay:.3, ease:[.34,1.56,.64,1] }}
  className="relative flex items-center justify-center z-10 mt-8"
>
          <div
  className="relative"
  style={{
    width: 420,
    height: 420,
    transform: "translateY(8px)",
  }}
>
            {[180,222,264].map((r,i) => (
              <div key={i} className="orbit-ring" style={{ width:r*2, height:r*2, opacity:.12+i*.04 }}/>
            ))}
            <div className="spin-slow absolute rounded-full border border-dashed border-blue-500/18" style={{ inset:-55 }} />
            <div className="spin-rev absolute rounded-full border border-dashed border-purple-500/12" style={{ inset:-88 }} />
            {iconPos.map((ic,i) => (
              <motion.div key={ic.label}
                className="absolute glass-sm rounded-xl flex flex-col items-center justify-center"
                style={{ width:58, height:58, left:`calc(50% + ${ic.x}px - 29px)`, top:`calc(50% + ${ic.y}px - 29px)` }}
                animate={{ y:[0,-8,0] }} transition={{ duration:3+i*0.4, repeat:Infinity, ease:'easeInOut', delay:i*0.3 }}
                whileHover={{ scale:1.18 }}>
                <span className="text-xl">{ic.e}</span>
                <span className="text-[9px] text-slate-400 mt-0.5 font-medium">{ic.label}</span>
              </motion.div>
            ))}
            <div className="gradient-border absolute inset-0 m-auto" style={{ width:238, height:298, borderRadius:24 }}>
              <div className="gradient-border-inner overflow-hidden" style={{ borderRadius:23 }}>
                <img src={profilepic}
                  alt="Pranay Dabhade — Full Stack Developer & AI Engineer" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="absolute inset-0 m-auto rounded-full" style={{ width:200,height:200,background:'radial-gradient(circle,rgba(59,130,246,0.28),transparent)',filter:'blur(40px)' }} />
          </div>
        </motion.div>
      </div>
      <motion.div animate={{ y:[0,10,0] }} transition={{ duration:2, repeat:Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-600 text-xs">
        <span>Scroll to explore</span>
        <ChevronRight className="rotate-90" size={16}/>
      </motion.div>
    </section>
  );
}

// ─── HIGHLIGHTS ───────────────────────────────────────────────────────────────
function HighlightsSection() {
  return (
    <section className="relative z-10 py-12 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {HIGHLIGHTS.map((h,i) => (
            <motion.div key={h.label}
              initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay:i*.1 }}
              whileHover={{ scale:1.05, y:-5, boxShadow:`0 20px 50px ${h.color}20` }}
              className="glass-sm rounded-2xl p-6 text-center hover-lift"
              style={{ borderTop:`2px solid ${h.color}50` }}>
              <div className="text-3xl mb-3">{h.icon}</div>
              <div className="text-3xl font-bold mb-1" style={{ fontFamily:"'Space Grotesk',sans-serif", color:h.color }}>
                <Counter target={h.value} suffix={h.suffix} />
              </div>
              <div className="text-xs text-slate-400 leading-snug">{h.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
function AboutSection() {
  const strengths = ['Problem Solving','Team Leadership','Fast Learner','Communication','Creativity','Adaptability','Collaboration','Freelancing'];
  return (
    <section id="about" className="relative z-10 py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader badge="✦ About Me" title="The Developer Behind the Work" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
          <div className="space-y-5">
            <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
              className="glass-sm rounded-3xl p-7 flex flex-col items-center text-center">
              <div className="gradient-border mb-5" style={{ width:112, height:112, borderRadius:'50%' }}>
                <div className="gradient-border-inner overflow-hidden" style={{ borderRadius:'50%', width:109, height:109 }}>
                  <img src={profilepic}
                    alt="Pranay Dabhade" className="w-full h-full object-cover" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Pranay Dabhade</h3>
              <div className="text-sm text-slate-400 mb-0.5">Full Stack Software Developer</div>
              <div className="text-sm text-slate-400 mb-0.5">AI Engineer · Data Analytics Enthusiast</div>
              <div className="flex items-center gap-1.5 text-sm text-slate-400 mb-4"><MapPin size={13}/> Navi Mumbai, Maharashtra, India</div>
              <div className="flex flex-col gap-2 w-full">
                {['🟢 Open to Work at Mumbai & Pune locations','🟢 Available for Freelancing'].map(s => (
                  <span key={s} className="px-4 py-2 rounded-xl text-sm font-medium text-green-400 text-center"
                    style={{ background:'rgba(74,222,128,0.08)', border:'1px solid rgba(74,222,128,0.2)' }}>{s}</span>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:.15 }}
              className="glass-sm rounded-2xl p-6">
              <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4">Quick Info</h4>
              {[
                { label:'Experience',   val:'3 Professional Roles',          icon:'💼' },
                { label:'Projects',     val:'20+ Completed',                 icon:'🚀' },
                { label:'Technologies', val:'15+ Technologies',              icon:'🛠' },
                { label:'Credentials',  val:'10+ Certifications & Courses',  icon:'🏆' },
                { label:'Leadership',   val:'Technical Lead — AISA VIIT',    icon:'👥' },
              ].map(({ label,val,icon }) => (
                <div key={label} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
                  <span className="text-slate-400 text-sm flex items-center gap-2"><span>{icon}</span>{label}</span>
                  <span className="text-slate-200 text-sm font-medium">{val}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:.7 }}
            className="space-y-7">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>About Me</h3>
              <p className="text-slate-400 leading-relaxed">
                I&apos;m a passionate Full Stack Software Developer specializing in building scalable web applications, AI-powered solutions, and modern digital products. I enjoy solving real-world problems through technology and continuously learning new tools and frameworks to create impactful software.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { label:'Mission',   icon:'🎯', text:'Build modern, scalable, user-centric software that combines clean design with powerful functionality.' },
                { label:'Vision',    icon:'🔭', text:'Become a software engineer creating products that positively impact businesses and lives.' },
                { label:'Objective', icon:'🚀', text:'Contribute as a Software Engineer while continuously learning, growing, and solving technical challenges.' },
              ].map(({ label,icon,text }) => (
                <div key={label} className="glass-sm rounded-2xl p-5">
                  <div className="text-xl mb-2">{icon}</div>
                  <div className="font-semibold text-white text-sm mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{label}</div>
                  <p className="text-slate-400 text-xs leading-relaxed">{text}</p>
                </div>
              ))}
            </div>
            <div>
              <h4 className="font-semibold text-white text-xs uppercase tracking-wider mb-4">Core Strengths</h4>
              <div className="flex flex-wrap gap-2">
                {strengths.map(s => (
                  <motion.span key={s} whileHover={{ scale:1.05 }}
                    className="px-4 py-2 rounded-xl text-sm font-medium text-blue-300 cursor-default"
                    style={{ background:'rgba(59,130,246,0.1)', border:'1px solid rgba(59,130,246,0.2)' }}>{s}</motion.span>
                ))}
              </div>
            </div>
            <div className="flex gap-4">
              <motion.a href="https://github.com/pranayd603" target="_blank" rel="noopener noreferrer"
                whileHover={{ scale:1.05 }} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white gbg-anim">
                <Github size={15}/> GitHub
              </motion.a>
              <motion.a href="https://www.linkedin.com/in/pranaydabhade" target="_blank" rel="noopener noreferrer"
                whileHover={{ scale:1.05 }} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-slate-200 glass-sm border border-white/10 hover:bg-white/10 transition-all">
                <Award size={15}/> LinkedIn
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── TECH STACK ───────────────────────────────────────────────────────────────
function TechStackSection() {
  const [active, setActive] = useState('Languages');
  const cat = TECH_CATS.find(c => c.name===active)!;
  return (
    <section id="techstack" className="relative z-10 py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader badge="✦ Tech Stack" title="Technologies I Use"
          sub="Technologies and tools I use to design, develop, deploy, and scale modern applications." />
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {TECH_CATS.map(c => (
            <button key={c.name} onClick={() => setActive(c.name)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${active===c.name?'text-white scale-105':'text-slate-400 glass-sm hover:text-white'}`}
              style={active===c.name?{ background:`linear-gradient(135deg,${c.color}28,${c.color}18)`, border:`1px solid ${c.color}50` }:{}}>
              {c.name}
            </button>
          ))}
        </div>
        <motion.div key={active} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {cat.skills.map((skill,i) => (
            <motion.div key={skill} initial={{ opacity:0, scale:.9 }} animate={{ opacity:1, scale:1 }} transition={{ delay:i*.06 }}
              whileHover={{ scale:1.06, boxShadow:`0 0 30px ${cat.color}28` }}
              className="glass-sm rounded-2xl p-4 flex items-center gap-3 cursor-default hover-lift"
              style={{ border:`1px solid ${cat.color}18` }}>
              <div className="w-3 h-3 rounded-full shrink-0" style={{ background:cat.color, boxShadow:`0 0 8px ${cat.color}` }}/>
              <span className="text-sm font-medium text-slate-200">{skill}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ─── EDUCATION ────────────────────────────────────────────────────────────────
function EducationSection() {
  return (
    <section id="education" className="relative z-10 py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <SectionHeader badge="✦ Education" title="Academic Journey"
          sub="My academic journey that built the foundation of my technical career." />
        <div className="relative">
          <div className="absolute left-8 md:left-10 top-0 bottom-0 w-px"
            style={{ background:'linear-gradient(to bottom,transparent,#3B82F6 8%,#8B5CF6 50%,#06B6D4 92%,transparent)' }} />
          <div className="space-y-8">
            {EDUCATION.map((ed,i) => (
              <motion.div key={ed.degree} initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
                viewport={{ once:true }} transition={{ delay:i*.15 }} className="flex gap-7 md:gap-10">
                <div className="relative shrink-0 z-10 mt-5">
                  <div className="w-5 h-5 rounded-full border-2 border-white flex items-center justify-center"
                    style={{ background:ed.color, boxShadow:`0 0 14px ${ed.color}` }}>
                    <div className="w-2 h-2 rounded-full bg-white"/>
                  </div>
                </div>
                <motion.div whileHover={{ scale:1.01, y:-2 }}
                  className="flex-1 glass-sm rounded-2xl p-6 hover-lift" style={{ borderLeft:`2px solid ${ed.color}35` }}>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-3">
                    <div>
                      <span className="text-2xl mr-2">{ed.icon}</span>
                      <span className="font-bold text-white text-lg" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{ed.degree}</span>
                      <div className="font-semibold mt-1 text-sm" style={{ color:ed.color }}>{ed.field}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm text-slate-300 flex items-center gap-1.5"><Clock size={13}/>{ed.period}</div>
                      <div className="text-sm font-bold mt-1" style={{ color:ed.color }}>{ed.score}</div>
                    </div>
                  </div>
                  <div className="text-xs text-slate-400 flex items-center gap-1.5 mb-3"><MapPin size={11}/>{ed.school}</div>
                  <p className="text-slate-400 text-sm leading-relaxed">{ed.highlight}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── EXPERIENCE ───────────────────────────────────────────────────────────────
function ExperienceSection() {
  return (
    <section id="experience" className="relative z-10 py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <SectionHeader badge="✦ Experience" title="Professional Experience"
          sub="My journey of gaining real-world software development experience." />
        <div className="relative">
          <div className="absolute left-8 md:left-10 top-0 bottom-0 w-px"
            style={{ background:'linear-gradient(to bottom,transparent,#3B82F6 8%,#8B5CF6 50%,#06B6D4 92%,transparent)' }} />
          <div className="space-y-8">
            {EXPERIENCES.map((exp,i) => (
              <motion.div key={exp.id} initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
                viewport={{ once:true }} transition={{ delay:i*.15 }} className="flex gap-7 md:gap-10">
                <div className="relative shrink-0 z-10 mt-5">
                  <div className="w-5 h-5 rounded-full border-2 border-white"
                    style={{ background:exp.color, boxShadow:`0 0 14px ${exp.color}` }} />
                </div>
                <motion.div whileHover={{ scale:1.01, y:-2 }}
                  className="flex-1 glass-sm rounded-2xl p-6 hover-lift" style={{ borderLeft:`2px solid ${exp.color}35` }}>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                    <div>
                      <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold text-white mb-2 inline-block"
                        style={{ background:`${exp.color}25`, border:`1px solid ${exp.color}40` }}>{exp.type}</span>
                      <h3 className="font-bold text-white text-lg" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{exp.role}</h3>
                      <div className="font-semibold text-sm mt-0.5" style={{ color:exp.color }}>{exp.company}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-sm text-slate-300 flex items-center gap-1.5 justify-end"><Clock size={13}/>{exp.period}</div>
                      <div className="text-xs text-slate-500 flex items-center gap-1 mt-1 justify-end"><MapPin size={11}/>{exp.location}</div>
                    </div>
                  </div>
                  <ul className="space-y-1.5 mb-4">
                    {exp.highlights.map(h => (
                      <li key={h} className="flex items-start gap-2 text-sm text-slate-400">
                        <CheckCircle size={13} className="text-green-400 mt-0.5 shrink-0"/>{h}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map(t => (
                      <span key={t} className="px-2.5 py-1 rounded-lg text-xs font-medium text-slate-300"
                        style={{ background:`${exp.color}15`, border:`1px solid ${exp.color}25` }}>{t}</span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PROJECTS ─────────────────────────────────────────────────────────────────
function ProjectsSection() {
  const [filter, setFilter] = useState('All');
  const [sel, setSel] = useState<typeof PROJECTS[number]|null>(null);
  const filters = ['All','Web','AI','Analytics','Freelance'];
  const visible = filter==='All' ? PROJECTS : PROJECTS.filter(p => p.cat.includes(filter));

  return (
    <section id="projects" className="relative z-10 py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader badge="✦ Featured Projects" title="Projects That Define Me"
          sub="A selection of projects that demonstrate my technical expertise, creativity, and problem-solving abilities." />
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${filter===f?'text-white gbg':'glass-sm text-slate-400 hover:text-white'}`}>
              <Filter size={13}/> {f}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {visible.map((p,i) => (
            <motion.div key={p.id} layout
              initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }}
              viewport={{ once:true }} transition={{ delay:i*.08 }}
              whileHover={{ y:-8, boxShadow:`0 30px 80px ${p.color}20` }}
              className="glass-sm rounded-2xl overflow-hidden cursor-pointer group transition-all duration-300"
              onClick={() => p.overview && setSel(p)}>
              <div className="relative h-48 overflow-hidden">
                <img src={p.img} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0" style={{ background:`linear-gradient(to top,${p.color}40,transparent)` }} />
                {p.featured && <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold text-white gbg">Featured</span>}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  {p.live!=='#' && (
                    <a href={p.live} target="_blank" rel="noopener noreferrer" onClick={e=>e.stopPropagation()}
                      className="w-8 h-8 rounded-lg flex items-center justify-center glass text-white hover:scale-110 transition-transform">
                      <ExternalLink size={14}/>
                    </a>
                  )}
                  <a href={p.git} target="_blank" rel="noopener noreferrer" onClick={e=>e.stopPropagation()}
                    className="w-8 h-8 rounded-lg flex items-center justify-center glass text-white hover:scale-110 transition-transform">
                    <Github size={14}/>
                  </a>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-white text-lg mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{p.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.slice(0,4).map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-lg text-xs font-medium"
                      style={{ background:`${p.color}15`, color:p.color, border:`1px solid ${p.color}20` }}>{t}</span>
                  ))}
                  {p.tech.length>4 && <span className="text-xs text-slate-500 px-2 py-1">+{p.tech.length-4}</span>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {sel && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            style={{ background:'rgba(5,8,22,0.88)', backdropFilter:'blur(20px)' }}
            onClick={() => setSel(null)}>
            <motion.div initial={{ scale:.9, opacity:0, y:30 }} animate={{ scale:1, opacity:1, y:0 }} exit={{ scale:.9, opacity:0 }}
              transition={{ type:'spring', damping:25 }}
              className="glass rounded-3xl overflow-hidden max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e=>e.stopPropagation()}>
              <div className="relative h-52">
                <img src={sel.img} alt={sel.title} className="w-full h-full object-cover"/>
                <div className="absolute inset-0" style={{ background:'linear-gradient(to top,#0F172A,transparent)' }}/>
                <button onClick={()=>setSel(null)} className="absolute top-4 right-4 w-9 h-9 rounded-xl glass flex items-center justify-center text-white"><X size={18}/></button>
              </div>
              <div className="p-8 space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{sel.title}</h2>
                  <p className="text-slate-400 leading-relaxed">{sel.overview}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="glass-sm rounded-2xl p-5">
                    <h4 className="font-semibold text-red-400 mb-2 text-xs uppercase tracking-wide">Problem</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{sel.problem}</p>
                  </div>
                  <div className="glass-sm rounded-2xl p-5">
                    <h4 className="font-semibold text-green-400 mb-2 text-xs uppercase tracking-wide">Solution</h4>
                    <p className="text-slate-400 text-sm leading-relaxed">{sel.solution}</p>
                  </div>
                </div>
                {sel.features && (
                  <div>
                    <h4 className="font-semibold text-slate-200 mb-3 text-xs uppercase tracking-wide">Key Features</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {sel.features.map(f => (
                        <div key={f} className="flex items-center gap-2 text-sm text-slate-300">
                          <CheckCircle size={13} className="text-green-400 shrink-0"/>{f}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <h4 className="font-semibold text-slate-200 mb-3 text-xs uppercase tracking-wide">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {sel.tech.map(t => (
                      <span key={t} className="px-3 py-1.5 rounded-xl text-sm font-medium"
                        style={{ background:`${sel.color}15`, color:sel.color, border:`1px solid ${sel.color}25` }}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  {sel.live!=='#' && (
                    <a href={sel.live} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white gbg-anim">
                      <ExternalLink size={14}/> Live Demo
                    </a>
                  )}
                  <a href={sel.git} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-white glass-sm border border-white/10 hover:bg-white/10 transition-all">
                    <Github size={14}/> GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ─── CREDENTIALS ──────────────────────────────────────────────────────────────
function CredentialsSection() {
  return (
    <section id="credentials" className="relative z-10 py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader badge="✦ Credentials" title="Certifications & Courses"
          sub="Continuous learning has always been a part of my journey. These credentials reflect my commitment to staying current with modern technologies." />

        <div className="mb-14">
          <h3 className="text-xl font-bold text-white mb-7 flex items-center gap-3" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
            <span className="w-8 h-8 rounded-lg gbg flex items-center justify-center text-sm">🏅</span> Certifications
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CERTS.map((c,i) => (
              <motion.div key={c.title}
                initial={{ opacity:0, y:25 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ delay:i*.09 }}
                whileHover={{ y:-5, boxShadow:`0 18px 45px ${c.color}15` }}
                className="glass-sm rounded-2xl p-5 flex gap-4 items-start hover-lift" style={{ borderLeft:`3px solid ${c.color}` }}>
                <div className="text-3xl shrink-0">{c.icon}</div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-white text-sm leading-snug mb-1" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{c.title}</h4>
                  <div className="text-xs font-semibold mb-1" style={{ color:c.color }}>{c.issuer}</div>
                  <div className="flex items-center justify-between">
                    <div className="text-xs text-slate-500 flex items-center gap-1"><Award size={10}/>{c.year}</div>
                    <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">Verify →</button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-white mb-7 flex items-center gap-3" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>
            <span className="w-8 h-8 rounded-lg gbg flex items-center justify-center text-sm">📚</span> Professional Courses
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {COURSES.map((c,i) => (
              <motion.div key={c.name}
                initial={{ opacity:0, scale:.92 }} whileInView={{ opacity:1, scale:1 }}
                viewport={{ once:true }} transition={{ delay:i*.07 }}
                whileHover={{ scale:1.04, y:-4 }}
                className="glass-sm rounded-2xl p-4 hover-lift" style={{ borderTop:`2px solid ${c.color}40` }}>
                <div className="w-2.5 h-2.5 rounded-full mb-3" style={{ background:c.color, boxShadow:`0 0 8px ${c.color}` }}/>
                <div className="font-medium text-white text-sm leading-snug mb-1.5">{c.name}</div>
                <div className="text-xs text-slate-500">{c.platform}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── MILESTONES ───────────────────────────────────────────────────────────────
function MilestonesSection() {
  return (
    <section id="milestones" className="relative z-10 py-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <SectionHeader badge="✦ Milestones & Recognition" title="Key Milestones"
          sub="A journey built through dedication, leadership, continuous learning, and real-world experience." />
        <div className="relative">
          <div className="absolute left-8 md:left-10 top-0 bottom-0 w-px"
            style={{ background:'linear-gradient(to bottom,transparent,#3B82F6 5%,#8B5CF6 50%,#06B6D4 95%,transparent)' }} />
          <div className="space-y-5">
            {MILESTONES.map((m,i) => (
              <motion.div key={m.title} initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }}
                viewport={{ once:true }} transition={{ delay:i*.08 }} className="flex gap-7 md:gap-10">
                <div className="relative shrink-0 z-10 mt-3.5">
                  <motion.div whileHover={{ scale:1.2 }}
                    className="w-9 h-9 rounded-full flex items-center justify-center text-base cursor-default"
                    style={{ background:`${m.color}20`, border:`2px solid ${m.color}55`, boxShadow:`0 0 12px ${m.color}40` }}>
                    {m.icon}
                  </motion.div>
                </div>
                <motion.div whileHover={{ x:4 }}
                  className="flex-1 glass-sm rounded-2xl p-5 transition-all" style={{ borderLeft:`2px solid ${m.color}30` }}>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="font-bold text-white text-sm" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{m.title}</h3>
                    <span className="text-xs text-slate-500 shrink-0 mt-0.5">{m.year}</span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed">{m.desc}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
// function TestimonialsSection() {
//   const [idx, setIdx] = useState(0);
//   const t = TESTIMONIALS[idx];
//   return (
//     <section className="relative z-10 py-24 px-6 md:px-12">
//       <div className="max-w-3xl mx-auto">
//         <SectionHeader badge="✦ Testimonials" title="What Clients Say" />
//         <AnimatePresence mode="wait">
//           <motion.div key={idx} initial={{ opacity:0, x:30 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-30 }}
//             className="glass-sm rounded-3xl p-8 md:p-10 text-center">
//             <div className="text-5xl text-blue-400 opacity-30 mb-5">"</div>
//             <p className="text-slate-200 text-lg leading-relaxed mb-7 max-w-2xl mx-auto">{t.text}</p>
//             <div className="flex justify-center gap-1 mb-5">
//               {Array.from({ length:t.rating }).map((_,i) => <Star key={i} size={17} className="text-yellow-400" fill="#FACC15"/>)}
//             </div>
//             <div className="flex items-center justify-center gap-4">
//               <img src={t.avatar} alt={t.name} className="w-14 h-14 rounded-full border-2 border-blue-500/40 object-cover" />
//               <div className="text-left">
//                 <div className="font-bold text-white" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>{t.name}</div>
//                 <div className="text-sm text-slate-400">{t.role}</div>
//               </div>
//             </div>
//           </motion.div>
//         </AnimatePresence>
//         <div className="flex items-center justify-center gap-4 mt-7">
//           <button onClick={() => setIdx(i=>(i-1+TESTIMONIALS.length)%TESTIMONIALS.length)}
//             className="w-10 h-10 rounded-full glass-sm flex items-center justify-center text-white hover:scale-110 transition-transform">
//             <ChevronLeft size={18}/>
//           </button>
//           <div className="flex gap-2">
//             {TESTIMONIALS.map((_,i) => (
//               <button key={i} onClick={() => setIdx(i)} className="w-2.5 h-2.5 rounded-full transition-all"
//                 style={{ background:i===idx?'#3B82F6':'rgba(255,255,255,0.2)' }}/>
//             ))}
//           </div>
//           <button onClick={() => setIdx(i=>(i+1)%TESTIMONIALS.length)}
//             className="w-10 h-10 rounded-full glass-sm flex items-center justify-center text-white hover:scale-110 transition-transform">
//             <ChevronRight size={18}/>
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function ContactSection() {
  const [form, setForm] = useState({ name:'', email:'', phone:'', subject:'', message:'' });
  const [sent, setSent] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  const message = `*--- New Portfolio Contact ---*

► *Name:*
${form.name}

► *Email:*
${form.email}

► *Phone:*
${form.phone || "Not Provided"}

► *Subject:*
${form.subject}

► *Message:*
${form.message}

━━━━━━━━━━━━━━
Sent from Pranay Dabhade Portfolio Website
━━━━━━━━━━━━━━`;

  const whatsappURL = `https://wa.me/918605957962?text=${encodeURIComponent(
    message
  )}`;

  // Show success
  setSent(true);

  // Open WhatsApp
  window.open(whatsappURL, "_blank");

  // Reset form
  setForm({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  // Hide success text
  setTimeout(() => {
    setSent(false);
  }, 4000);
};
  const inp = "w-full px-4 py-3 rounded-xl text-sm text-slate-200 placeholder-slate-500 outline-none focus:ring-2 focus:ring-blue-500/40 transition-all bg-white/5 border border-white/8 focus:border-blue-500/35";
  return (
    <section id="contact" className="relative z-10 py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader badge="✦ Contact" title="Let's Build Something Amazing Together"
          sub="Whether you have a job opportunity, freelance project, startup idea, or simply want to connect, I'd love to hear from you." />
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          <motion.div initial={{ opacity:0, x:-30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
            className="lg:col-span-3 glass-sm rounded-3xl p-8">
            <h3 className="text-xl font-bold text-white mb-7" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input className={inp} placeholder="Full Name" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} required />
                <input className={inp} placeholder="Email Address" type="email" value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input className={inp} placeholder="Phone Number" value={form.phone} onChange={e=>setForm(f=>({...f,phone:e.target.value}))} />
                <input className={inp} placeholder="Subject" value={form.subject} onChange={e=>setForm(f=>({...f,subject:e.target.value}))} required />
              </div>
              <textarea className={`${inp} resize-none`} rows={5}
                placeholder="Tell me about your project, job opportunity, or what you'd like to discuss..."
                value={form.message} onChange={e=>setForm(f=>({...f,message:e.target.value}))} required />
              <motion.button type="submit" whileHover={{ scale:1.03, boxShadow:'0 0 30px rgba(59,130,246,0.4)' }} whileTap={{ scale:.97 }}
                className="w-full py-4 rounded-xl font-semibold text-white gbg-anim flex items-center justify-center gap-2 text-base">
                {sent ? (
  <>
    <CheckCircle size={18} className="text-green-300" />
    Redirecting to WhatsApp...
  </>
) : (
  <>
    <Send size={18} />
    Send via WhatsApp
  </>
)}
              </motion.button>
            </form>
          </motion.div>

          <motion.div initial={{ opacity:0, x:30 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
            className="lg:col-span-2 space-y-4">
            {[
              { icon:Phone,        label:'Phone',     val:'+91 8605957962',              href:'tel:+918605957962',                            color:'#10B981' },
              { icon:Mail,         label:'Email',     val:'pranayd603@gmail.com',        href:'mailto:pranayd603@gmail.com',                  color:'#3B82F6' },
              { icon:Linkedin,     label:'LinkedIn',  val:'in/pranaydabhade',            href:'https://www.linkedin.com/in/pranaydabhade',    color:'#0077B5' },
              { icon:Github,       label:'GitHub',    val:'github.com/pranayd603',       href:'https://github.com/pranayd603',                color:'#ffffff' },
              { icon:MapPin,       label:'Location',  val:'Navi Mumbai, Maharashtra',    href:'https://maps.google.com/?q=Navi+Mumbai',       color:'#EF4444' },
            ].map(({ icon:Icon,label,val,href,color }) => (
              <motion.a key={label} href={href} target={href.startsWith('http')?'_blank':'_self'} rel="noopener noreferrer"
                whileHover={{ x:4, scale:1.01 }}
                className="flex items-center gap-4 glass-sm rounded-2xl p-4 transition-all group">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background:`${color}18`, border:`1px solid ${color}25` }}>
                  <Icon size={17} style={{ color }}/>
                </div>
                <div>
                  <div className="text-xs text-slate-500 uppercase tracking-wide">{label}</div>
                  <div className="text-sm text-slate-200 font-medium group-hover:text-white transition-colors">{val}</div>
                </div>
              </motion.a>
            ))}
            <div className="glass-sm rounded-2xl p-5">
              <div className="text-xs text-slate-500 uppercase tracking-wide mb-3">Availability</div>
              <div className="flex flex-col gap-2">
                {['🟢 Open to Work','🟢 Available for Freelancing','🟢 Open for Collaborations'].map(s => (
                  <span key={s} className="text-sm text-green-400 font-medium">{s}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── FLOATING DOCK ────────────────────────────────────────────────────────────
function FloatingDock() {
  const links = [
    { icon:Phone,        href:'tel:+918605957962',                         tooltip:'Call',      color:'#10B981', bg:'#10B98118' },
    { icon:Mail,         href:'mailto:pranayd603@gmail.com',               tooltip:'Email',     color:'#3B82F6', bg:'#3B82F618' },
    { icon:Linkedin,     href:'https://www.linkedin.com/in/pranaydabhade', tooltip:'LinkedIn',  color:'#0077B5', bg:'#0077B518' },
    { icon:Github,       href:'https://github.com/pranayd603',             tooltip:'GitHub',    color:'#ffffff', bg:'rgba(255,255,255,0.08)' },
    { icon:Download,     href:'#',                                         tooltip:'Resume',    color:'#8B5CF6', bg:'#8B5CF618' },
  ];
  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col gap-2.5">
      {links.map(({ icon:Icon,href,tooltip,color,bg }) => (
        <motion.a key={tooltip} href={href}
          target={href.startsWith('http')||href.startsWith('mailto')||href.startsWith('tel')?'_blank':'_self'}
          rel="noopener noreferrer"
          whileHover={{ scale:1.22, x:-5 }} whileTap={{ scale:.88 }} title={tooltip}
          className="group relative w-11 h-11 rounded-full flex items-center justify-center"
          style={{ background:bg, border:`1px solid ${color}30`, backdropFilter:'blur(12px)' }}>
          <Icon size={17} style={{ color }}/>
          <span className="pointer-events-none absolute right-14 px-2.5 py-1 rounded-lg text-xs font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity glass-sm">
            {tooltip}
          </span>
        </motion.a>
      ))}
    </div>
  );
}

// ─── COMMAND PALETTE ──────────────────────────────────────────────────────────
function CommandPalette({ open, onClose }: { open:boolean; onClose:()=>void }) {
  const [q, setQ] = useState('');
  const items = [
    ...NAV_ITEMS.map(n => ({ label:n, action:()=>{ document.getElementById(NAV_ID[n])?.scrollIntoView({behavior:'smooth'}); onClose(); } })),
    { label:'Download Resume',  action:()=>{ window.open('#'); onClose(); } },
    { label:'WhatsApp Me',      action:()=>{ window.open('https://wa.me/918605957962'); onClose(); } },
    { label:'GitHub Profile',   action:()=>{ window.open('https://github.com/pranayd603'); onClose(); } },
    { label:'LinkedIn Profile', action:()=>{ window.open('https://www.linkedin.com/in/pranaydabhade'); onClose(); } },
  ];
  const filtered = items.filter(i => i.label.toLowerCase().includes(q.toLowerCase()));
  useEffect(() => { if (!open) setQ(''); }, [open]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
          className="fixed inset-0 z-[150] flex items-start justify-center pt-24 px-4"
          style={{ background:'rgba(5,8,22,0.72)', backdropFilter:'blur(16px)' }}
          onClick={onClose}>
          <motion.div initial={{ scale:.9, opacity:0, y:-20 }} animate={{ scale:1, opacity:1, y:0 }} exit={{ scale:.9, opacity:0 }}
            transition={{ type:'spring', damping:25 }}
            className="glass rounded-2xl w-full max-w-lg overflow-hidden" onClick={e=>e.stopPropagation()}>
            <div className="flex items-center gap-3 p-4 border-b border-white/8">
              <Search size={17} className="text-slate-400 shrink-0"/>
              <input autoFocus className="flex-1 bg-transparent text-white placeholder-slate-500 text-base outline-none"
                placeholder="Search sections, links, contacts..." value={q} onChange={e=>setQ(e.target.value)} />
              <kbd className="text-xs text-slate-500 px-2 py-0.5 rounded glass-sm">ESC</kbd>
            </div>
            <div className="max-h-80 overflow-y-auto py-2">
              {filtered.map(item => (
                <button key={item.label} onClick={item.action}
                  className="w-full text-left px-4 py-3 text-sm text-slate-200 hover:bg-white/8 hover:text-white flex items-center gap-3 transition-colors">
                  <ArrowRight size={13} className="text-slate-500"/>{item.label}
                </button>
              ))}
              {filtered.length===0 && <div className="px-4 py-8 text-center text-slate-500 text-sm">No results found</div>}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── BACK TO TOP ──────────────────────────────────────────────────────────────
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const h = () => setShow(window.scrollY>500);
    window.addEventListener('scroll', h, { passive:true });
    return () => window.removeEventListener('scroll', h);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:20 }}
          whileHover={{ scale:1.1 }} whileTap={{ scale:.9 }}
          onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
          className="fixed bottom-6 left-6 z-40 w-11 h-11 rounded-full gbg flex items-center justify-center text-white"
          style={{ boxShadow:'0 0 20px rgba(59,130,246,0.4)' }}>
          <ChevronUp size={20}/>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const go = (item: string) => document.getElementById(NAV_ID[item]??item.toLowerCase())?.scrollIntoView({ behavior:'smooth' });
  return (
    <footer className="relative z-10 pt-16 pb-8 px-6 md:px-12 border-t border-white/6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-10 mb-12">
          <div className="xl:col-span-2 space-y-5">
            <div className="font-bold text-3xl gtext" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>PD</div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Pranay Dabhade — Full Stack Software Developer, AI Engineer & Freelancer based in Navi Mumbai, India.
            </p>
            <div className="flex gap-3">
              {[
                { icon:Github,    href:'https://github.com/pranayd603' },
                { icon:Linkedin,  href:'https://www.linkedin.com/in/pranaydabhade' },
                { icon:Mail,      href:'mailto:pranayd603@gmail.com' },
                { icon:Instagram, href:'#' },
              ].map(({ icon:Icon, href }) => (
                <motion.a key={href} href={href} target="_blank" rel="noopener noreferrer"
                  whileHover={{ scale:1.15, y:-2 }}
                  className="w-9 h-9 rounded-xl glass-sm flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                  <Icon size={16}/>
                </motion.a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-5" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Navigation</h4>
            <div className="space-y-2.5">
              {NAV_ITEMS.map(n => (
                <button key={n} onClick={() => go(n)}
                  className="block text-sm text-slate-400 hover:text-white hover:translate-x-1.5 transition-all duration-200">{n}</button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white mb-5" style={{ fontFamily:"'Space Grotesk',sans-serif" }}>Contact</h4>
            <div className="space-y-3">
              {[
                { label:'+91 8605957962', href:'tel:+918605957962' },
                { label:'pranayd603@gmail.com', href:'mailto:pranayd603@gmail.com' },
                { label:'linkedin.com/in/pranaydabhade', href:'https://www.linkedin.com/in/pranaydabhade' },
                { label:'github.com/pranayd603', href:'https://github.com/pranayd603' },
                { label:'Navi Mumbai, MH, India', href:'#' },
              ].map(({ label,href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="block text-sm text-slate-400 hover:text-white transition-colors truncate">{label}</a>
              ))}
            </div>
            <a href="#" className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-xl text-sm font-medium text-white gbg-anim">
              <Download size={14}/> Download Resume
            </a>
          </div>
        </div>
        <div className="border-t border-white/6 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">© 2026 Pranay Dabhade. All rights reserved.</p>
          <p className="text-slate-500 text-sm">Designed & Developed by Pranay Dabhade ❤️</p>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [loaded, setLoaded] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey||e.metaKey) && e.key==='k') { e.preventDefault(); setCmdOpen(v=>!v); }
      if (e.key==='Escape') setCmdOpen(false);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <AnimatePresence>
        {!loaded && <Loader onDone={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <div className="relative min-h-screen" style={{ background:'#050816', color:'#F1F5F9', fontFamily:"'Inter',sans-serif" }}>
          <StarField />
          <AnimatedBlobs />
          <CursorGlow />
          <ScrollProgress />
          <Navbar onContact={() => document.getElementById('contact')?.scrollIntoView({ behavior:'smooth' })} />
          <FloatingDock />
          <BackToTop />

          <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} transition={{ delay:1.2 }}
            className="fixed top-[72px] left-1/2 -translate-x-1/2 z-30">
            <button onClick={() => setCmdOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass-sm text-slate-500 text-xs hover:text-slate-300 transition-colors">
              <Command size={11}/> Ctrl+K to search
            </button>
          </motion.div>

          <main>
            <HeroSection />
            <HighlightsSection />
            <AboutSection />
            <TechStackSection />
            <EducationSection />
            <ExperienceSection />
            <ProjectsSection />
            <CredentialsSection />
            <MilestonesSection />
            {/* <TestimonialsSection /> */}
            <ContactSection />
          </main>

          <Footer />
          <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
        </div>
      )}
    </>
  );
}
