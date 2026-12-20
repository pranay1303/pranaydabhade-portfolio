export const NAV_ITEMS = [
  'About',
  'Tech Stack',
  'Education',
  'Experience',
  'Projects',
  'Credentials',
  'Milestones',
  'Contact',
] as const;

export const NAV_ID: Record<string, string> = {
  Home: 'home',
  About: 'about',
  'Tech Stack': 'techstack',
  Education: 'education',
  Experience: 'experience',
  Projects: 'projects',
  Credentials: 'credentials',
  Milestones: 'milestones',
  Contact: 'contact',
};

export const TYPING_TEXTS = [
  'MERN Stack Developer',
  'React Developer',
  'AI Engineer',
  'Python Developer',
  'Power BI Developer',
  'Data Analyst',
  'Software Engineer',
  'Freelancer',
];

export const HIGHLIGHTS = [
  { icon: '🚀', value: 20, suffix: '+', label: 'Projects Completed', color: '#3B82F6' },
  { icon: '🛠', value: 25, suffix: '+', label: 'Technologies Mastered', color: '#8B5CF6' },
  { icon: '💼', value: 3, suffix: '', label: 'Professional Experiences', color: '#06B6D4' },
  { icon: '🎓', value: 10, suffix: '+', label: 'Certifications & Courses', color: '#10B981' },
];

export const TECH_CATS = [
  { name: 'Languages', color: '#EAB308', skills: ['Python', 'JavaScript', 'Java', 'C', 'SQL'] },
  { name: 'Frontend', color: '#0EA5E9', skills: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'] },
  { name: 'Backend', color: '#22C55E', skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs'] },
  { name: 'Database', color: '#16A34A', skills: ['MongoDB Atlas', 'MySQL', 'Firebase', 'Supabase'] },
  {
    name: 'AI / ML',
    color: '#F43F5E',
    skills: ['Machine Learning', 'CNN', 'NLP', 'Gemini API', 'Pandas', 'NumPy', 'Scikit-Learn'],
  },
  { name: 'Data Analytics', color: '#D97706', skills: ['Power BI', 'Tableau', 'Excel', 'EDA'] },
  { name: 'Cloud & Deploy', color: '#F97316', skills: ['AWS', 'Vercel', 'Netlify', 'GitHub'] },
  { name: 'Tools', color: '#3B82F6', skills: ['VS Code', 'Git', 'GitHub', 'Postman', 'Figma'] },
];

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology',
    field: 'Artificial Intelligence & Data Science',
    school: 'Vishwakarma Institute of Information Technology (VIIT), Pune, Maharashtra',
    period: '2023 – 2026',
    score: 'CGPA: 9.03 / 10',
    color: '#3B82F6',
    icon: '🎓',
    highlight:
      'Focused on AI, Machine Learning, Data Science, Web Development, Cloud Computing, and Software Engineering.',
  },
  {
    degree: 'Diploma in Computer Engineering',
    field: 'Computer Engineering',
    school: 'Pillai HOC Polytechnic, Navi Mumbai, Maharashtra',
    period: '2020 – 2023',
    score: 'Percentage: 89.83%',
    color: '#8B5CF6',
    icon: '📚',
    highlight:
      'Developed a strong foundation in programming, networking, databases, operating systems, and software development.',
  },
  {
    degree: 'SSC (Secondary School Certificate)',
    field: 'General Education',
    school: 'KES English Medium School, Karjat, Maharashtra',
    period: '2019 – 2020',
    score: 'Percentage: 89.80%',
    color: '#06B6D4',
    icon: '🏫',
    highlight:
      'Completed secondary education with excellent academic performance and a strong foundation in Mathematics and Science.',
  },
];

export const EXPERIENCES = [
  {
    id: 1,
    company: 'SkillCrunch Pvt. Ltd.',
    role: 'Web Developer Intern',
    period: 'Jul 2025 – Jan 2026',
    location: 'Pune, Maharashtra',
    type: 'Internship',
    highlights: [
      'Developed full-stack web applications using React and Node.js',
      'Built responsive user interfaces with modern CSS frameworks',
      'Integrated REST APIs and third-party services',
      'Improved website performance through code optimization and Git/GitHub workflows',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'Git'],
    color: '#3B82F6',
  },
  {
    id: 2,
    company: 'AISA VIIT',
    role: 'Technical Lead',
    period: '2023 – 2026',
    location: 'Pune, Maharashtra',
    type: 'Leadership',
    highlights: [
      'Led technical initiatives and managed web development projects',
      'Organized Vizathon — a data visualization hackathon with 100+ participants',
      'Conducted technical workshops and training sessions',
      'Collaborated with 15+ student team members across departments',
    ],
    tech: ['Leadership', 'Event Management', 'Public Speaking', 'Team Management'],
    color: '#8B5CF6',
  },
  {
    id: 3,
    company: 'PELRC',
    role: 'Software Development Intern',
    period: 'Jun 2023 – Aug 2023',
    location: 'Navi Mumbai, Maharashtra',
    type: 'Blockchain',
    highlights: [
      'Developed Ethereum Smart Contracts using Solidity',
      'Worked on Blockchain-based decentralized applications (DApps)',
      'Improved DApp functionality and user experience',
      'Collaborated on secure software development practices',
    ],
    tech: ['Ethereum', 'Solidity', 'Blockchain', 'DApp', 'Web3.js'],
    color: '#06B6D4',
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
    color: '#10B981',
  },
];

export interface ProjectItem {
  id: number;
  title: string;
  cat: string[];
  desc: string;
  tech: string[];
  featured: boolean;
  color: string;
  live: string;
  git: string;
  img: string;
  overview?: string;
  problem?: string;
  solution?: string;
  features?: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: 'Bapuji Real Estate',
    cat: ['Web', 'Freelance'],
    desc: 'Premium full-stack real estate platform with secure authentication, property management, brochure downloads, lead generation, and an admin dashboard.',
    tech: ['React', 'Node.js', 'MongoDB Atlas', 'Express', 'JWT', 'OTP Authentication'],
    featured: true,
    color: '#3B82F6',
    live: 'https://bapujirealestate.vercel.app',
    git: 'https://github.com/pranayd603',
    img: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=380&fit=crop&auto=format',
    overview: 'Full-stack real estate platform for a premium property developer in Navi Mumbai.',
    problem: 'Client lacked digital presence, losing leads to competitors with modern websites.',
    solution:
      'Built a complete platform with dynamic listings, OTP auth, WhatsApp lead integration, and admin dashboard.',
    features: [
      'JWT + OTP Authentication',
      'Property Management System',
      'Lead Generation Dashboard',
      'Brochure Downloads',
      'Admin Portal',
    ],
  },
  {
    id: 2,
    title: 'Medicinal Plant Analysis System',
    cat: ['AI'],
    desc: 'An AI-powered medicinal plant identification system capable of predicting plant species and providing detailed medicinal information using CNN and Gemini API.',
    tech: ['React', 'FastAPI', 'CNN', 'Gemini API', 'Python', 'TensorFlow'],
    featured: true,
    color: '#10B981',
    live: '#',
    git: 'https://github.com/pranayd603',
    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=380&fit=crop&auto=format',
    overview: 'AI-powered plant identification and medicinal information system.',
    problem: 'Healthcare workers in rural areas lack tools to accurately identify medicinal plants.',
    solution:
      'Trained a CNN model with Gemini API integration for plant identification and medicinal insights.',
    features: [
      'CNN-based Plant Identification',
      'Gemini API Integration',
      'Medicinal Info Retrieval',
      'FastAPI Backend',
      'React Frontend',
    ],
  },
  {
    id: 3,
    title: 'Retail Sales Dashboard',
    cat: ['Analytics'],
    desc: 'Interactive business intelligence dashboard analyzing sales, profit, customer behavior, regional performance, and trends using Power BI and Python EDA.',
    tech: ['Power BI', 'Python', 'EDA', 'DAX', 'SQL'],
    featured: true,
    color: '#F59E0B',
    live: '#',
    git: 'https://github.com/pranayd603',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=380&fit=crop&auto=format',
    overview: 'Business intelligence dashboard for a multi-city retail chain.',
    problem: 'Management lacked real-time visibility into cross-regional sales performance.',
    solution:
      'Built Power BI dashboard with Python EDA, drill-through reports, and automated refresh.',
    features: [
      '15+ KPIs',
      'Regional Performance Maps',
      'Python EDA Pipeline',
      'Drill-through Reports',
      'Automated Refresh',
    ],
  },
  {
    id: 4,
    title: 'LawScribe',
    cat: ['Web', 'AI'],
    desc: 'An intelligent legal document summarization platform generating concise summaries from lengthy legal documents using NLP and Gemini API.',
    tech: ['Gemini API', 'NLP', 'Streamlit', 'Python', 'LangChain'],
    featured: true,
    color: '#8B5CF6',
    live: '#',
    git: 'https://github.com/pranayd603',
    img: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=600&h=380&fit=crop&auto=format',
    overview: 'AI-powered legal document summarization platform.',
    problem: 'Legal professionals waste hours manually summarizing lengthy legal documents.',
    solution:
      'Integrated Gemini API + LangChain with Streamlit frontend to auto-summarize contracts in seconds.',
    features: [
      'Legal Document Summarization',
      'Gemini API + LangChain',
      'NLP Clause Extraction',
      'Streamlit Interface',
      'Multi-format Support',
    ],
  },
  {
    id: 5,
    title: 'Krisha Villa',
    cat: ['Web', 'Freelance'],
    desc: 'Luxury resort website with room booking, gallery, virtual tour, and integrated payment gateway.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS'],
    featured: false,
    color: '#06B6D4',
    live: '#',
    git: 'https://github.com/pranayd603',
    img: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&h=380&fit=crop&auto=format',
  },
  {
    id: 6,
    title: 'Calorie Burn Predictor',
    cat: ['AI'],
    desc: 'ML model predicting calorie burn from biometric and exercise data with 91% accuracy using ensemble methods.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Flask', 'React'],
    featured: false,
    color: '#EF4444',
    live: '#',
    git: 'https://github.com/pranayd603',
    img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=380&fit=crop&auto=format',
  },
  {
    id: 7,
    title: 'TMT Ecommerce Platform',
    cat: ['Web'],
    desc: 'Full-stack ecommerce with product catalog, cart, order management, and admin dashboard.',
    tech: ['MERN Stack', 'Redux', 'Stripe', 'Tailwind CSS'],
    featured: false,
    color: '#F97316',
    live: '#',
    git: 'https://github.com/pranayd603',
    img: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=380&fit=crop&auto=format',
  },
  {
    id: 8,
    title: 'Looper Analytics',
    cat: ['Analytics', 'Web'],
    desc: 'SaaS analytics dashboard with real-time metrics, user behavior funnels, and conversion tracking.',
    tech: ['React', 'Recharts', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    featured: false,
    color: '#EC4899',
    live: '#',
    git: 'https://github.com/pranayd603',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=380&fit=crop&auto=format',
  },
];

export const CERTS = [
  { title: 'Microsoft Power BI Data Analyst', issuer: 'Microsoft', year: '2024', color: '#D97706', icon: '📊' },
  { title: 'MERN Stack Certification', issuer: 'FutureSkill Prime', year: '2023', color: '#3B82F6', icon: '⚛️' },
];

export const COURSES = [
  { name: 'Introduction to Blockchain Technology', platform: 'Coursera', color: '#0EA5E9' },
  { name: 'JavaScript — The Complete Guide', platform: 'Udemy', color: '#EAB308' },
  { name: 'Python for Data Science', platform: 'Coursera', color: '#EAB308' },
  { name: 'Artificial Intelligence A–Z', platform: 'Udemy', color: '#F43F5E' },
  { name: 'Machine Learning Specialization', platform: 'Coursera', color: '#F43F5E' },
  { name: 'Web Development Concepts & Operations', platform: 'Skillsoft', color: '#D97706' },
  { name: 'Cloud Computing Fundamentals', platform: 'Udemy', color: '#F97316' },
  { name: 'REST API Development with Node', platform: 'Udemy', color: '#22C55E' },
];

export const MILESTONES = [
  {
    icon: '🏆',
    title: 'Technical Lead — AISA VIIT',
    year: '2023–2026',
    color: '#F59E0B',
    desc: 'Leading a 7 member technical team organizing hackathons, workshops, and tech events at VIIT Pune.',
  },
  {
    icon: '⚡',
    title: 'Vizathon Organizer',
    year: '2024',
    color: '#8B5CF6',
    desc: 'Organized a Data Visualization Hackathon attracting 100+ participants from 20+ colleges across Maharashtra.',
  },
  {
    icon: '⭐',
    title: 'Academic Excellence — CGPA 9.03',
    year: '2023–2026',
    color: '#10B981',
    desc: 'Maintaining a 9.03/10 CGPA in B.Tech Artificial Intelligence & Data Science at VIIT Pune.',
  },
  {
    icon: '👥',
    title: 'Leadership Roles',
    year: '2022–2026',
    color: '#3B82F6',
    desc: 'Holding key leadership positions in technical clubs, managing teams and delivering impactful results.',
  },
  {
    icon: '💼',
    title: 'Professional Internships',
    year: '2023–2026',
    color: '#06B6D4',
    desc: 'Completed internships at SkillCrunch Pvt. Ltd. and PELRC, gaining hands-on industry experience.',
  },
  {
    icon: '🚀',
    title: 'Freelance Projects Delivered',
    year: '2025–Present',
    color: '#EF4444',
    desc: 'Successfully delivered multiple freelance projects for real estate, hospitality, and tech businesses.',
  },
  {
    icon: '🎯',
    title: 'Hackathon Participation',
    year: '2022–2026',
    color: '#EC4899',
    desc: 'Participated in multiple national-level hackathons, reaching finals with AI and web development solutions.',
  },
  {
    icon: '📖',
    title: 'Rank Holder in Diploma & SSC',
    year: '2019–2023',
    color: '#F97316',
    desc: 'Secured 2nd position in Diploma (89.83%) and 1st Rank in school in SSC (89.80%).',
  },
];

export const FLOAT_ICONS = [
  { label: 'React', e: '⚛️', c: '#61DAFB' },
  { label: 'Tailwind', e: '🎨', c: '#1572B6' },
  { label: 'JavaScript', e: 'JS', c: '#F7DF1E' },
  { label: 'MongoDB', e: '🍃', c: '#47A248' },
  { label: 'Python', e: '🐍', c: '#3776AB' },
  { label: 'Java', e: '☕', c: '#F89820' },
  { label: 'FastAPI', e: '⚡', c: '#009688' },
  { label: 'ML-DL-NLP', e: 'AI', c: '#FF6F00' },
  { label: 'MySQL', e: '🛢', c: '#4479A1' },
  { label: 'Supabase', e: '⚡', c: '#3ECF8E' },
  { label: 'AWS', e: '☁', c: '#FF9900' },
  { label: 'Google Cloud', e: 'G', c: '#4285F4' },
  { label: 'GitHub', e: '🐙', c: '#64748B' },
  { label: 'Postman', e: '📮', c: '#FF6C37' },
  { label: 'Power BI', e: '📊', c: '#F2C811' },
  { label: 'Docker', e: '🐳', c: '#2496ED' },
];

export const CORE_STRENGTHS = [
  'Problem Solving',
  'Team Leadership',
  'Fast Learner',
  'Communication',
  'Creativity',
  'Adaptability',
  'Collaboration',
  'Freelancing',
];

export const QUICK_INFO = [
  { label: 'Experience', val: '3 Professional Roles', icon: '💼' },
  { label: 'Projects', val: '20+ Completed', icon: '🚀' },
  { label: 'Technologies', val: '15+ Technologies', icon: '🛠' },
  { label: 'Credentials', val: '10+ Certifications & Courses', icon: '🏆' },
  { label: 'Leadership', val: 'Technical Lead — AISA VIIT', icon: '👥' },
];

export const ABOUT_PILLARS = [
  {
    label: 'Mission',
    icon: '🎯',
    text: 'Build modern, scalable, user-centric software that combines clean design with powerful functionality.',
  },
  {
    label: 'Vision',
    icon: '🔭',
    text: 'Become a software engineer creating products that positively impact businesses and lives.',
  },
  {
    label: 'Objective',
    icon: '🚀',
    text: 'Contribute as a Software Engineer while continuously learning, growing, and solving technical challenges.',
  },
];
