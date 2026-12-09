export const projects = [
  {
    id: '01', title: 'DocuMind-AI', subtitle: 'Private, local-first document intelligence', tag: 'RAG / DOCUMENT AI', category: 'AI / ML',
    description: 'Local-first document intelligence across three independent implementations: the V3.8 Python RAG engine, V4.8 Chromium extension and V5.8 Android testing beta. Includes OCR, scoped retrieval and optional local AI.',
    skills: ['Python', 'FAISS', 'OCR', 'Ollama'],
    artwork: 'med', mark: 'D', link: 'https://github.com/ashstrc/DocuMind-AI', button: 'View on GitHub'
  },
  {
    id: '02', title: 'KarDO', subtitle: 'You ask. We automate.', tag: 'AI / WORKFLOW AUTOMATION', category: 'AI / ML', description: 'An early-stage cloud automation project exploring conversational workflow creation, email prioritization and notifications. Designed to run independently of a personal computer.', skills: ['LLM APIs', 'OAuth', 'Workflow automation'], artwork: 'kardo', mark: 'K', link: null, button: 'In development'
  },
  {
    id: '03', title: 'POXY', subtitle: 'AI-powered desktop assistant', tag: 'AI / AUTOMATION', category: 'AI / ML',
    description: 'Ongoing final-year team project exploring deterministic commands, optional LLM planning, voice interaction, local memory, browser workflows and sensitive-action approval.',
    skills: ['Python', 'Groq API', 'Playwright', 'Speech Recognition'],
    artwork: 'poxy', mark: 'P', link: null, button: 'In development'
  },
  {
    id: '04', title: 'Applied AI Collection', subtitle: 'Six source-backed internship implementations', tag: 'NLP / MULTIMODAL AI', category: 'AI / ML',
    description: 'ElevanceSkills projects covering sentiment analysis, Medical QA Chatbot, dynamic knowledge base updates, research paper assistance, multimodal vision and multilingual reasoning.',
    skills: ['Python','Transformers','Sentence Transformers','Qwen2.5-VL','SmolLM2','NLLB-200','MedQuAD'],
    artwork: 'applied-ai', mark: 'AI', link: 'https://github.com/ashstrc/ElevanceSkills-Data-Science-Internship', button: 'View internship source'
  },
  {
    id: '06', title: 'Rakshak-IFF', subtitle: 'Wearable embedded systems research', tag: 'IOT / EMBEDDED', category: 'Systems',
    description: 'Collaborative wearable firmware research exploring touch interfaces, environmental sensing, power management and local media. Physical-device validation pending.',
    skills: ['ESP32','C++','LVGL','I2C','Sensors'],
    artwork: 'rak', mark: '⌁', link: null, button: 'R&D concept'
  },
  {id:'07',title:'Midnight Aurora',subtitle:'Cinematic portfolio and interactive engineering platform',tag:'WEB / ENGINEERING',category:'Full-Stack',description:'A React and WebGL portfolio featuring six live engineering experiments, local preferences, a Node analytics and guestbook backend, and a documented V4.7 acceptance checkpoint.',skills:['React','WebGL','Node.js','Vite'],artwork:'aurora-case-card',mark:'AK.',link:'https://github.com/ashstrc/ashmit-portfolio',button:'View on GitHub'},
  {id:'08',title:'Amrutam',subtitle:'Transactional healthcare appointment API',tag:'BACKEND / HEALTHCARE',category:'Full-Stack',description:'A healthcare engineering demonstration with role-based access, transactional booking, clinical-record boundaries and simulated billing. Backend release candidate awaiting final acceptance.',skills:['Node.js','Express','PostgreSQL','Prisma'],artwork:'amrutam-case-card',mark:'A',link:'https://github.com/ashstrc/amrutam-healthcare-backend',button:'Public backend'},
  {id:'09',title:'DukaanOS',subtitle:'Persistent retail management system',tag:'FULL-STACK / RETAIL',category:'Full-Stack',description:'A retail management MVP with persistent inventory, customers, orders and reporting, shop isolation and transactional stock reservations. Release candidate under review; private source.',skills:['Next.js','Express','MongoDB','TypeScript'],artwork:'dukaan-case-card',mark:'D',link:null,button:'Private project'},
  {id:'10',title:'TraceForce',subtitle:'Local-first AI execution observability and evaluation',tag:'AI / DEVELOPER INFRASTRUCTURE',category:'AI / ML',description:'Apache-2.0 developer infrastructure with nested execution traces, bounded synthetic replay, durable jobs, versioned evaluations and verified PostgreSQL recovery. v1.0.0 released for local single-operator use.',skills:['Python','FastAPI','PostgreSQL','Redis','React','TypeScript','Docker','Ollama'],artwork:'traceforce',mark:'TF',link:'https://github.com/ashstrc/TraceForce',button:'View on GitHub'},
];

projects.sort((a,b)=>a.id.localeCompare(b.id));


export const slug = p => p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
export const categories=['AI / ML','Full-Stack','Systems'];
export const maturityLabels={
 'released':'Released',
 'checkpoint':'Accepted checkpoint',
 'candidate':'Release candidate',
 'testing':'Testing / pre-release',
 'prototype':'Prototype',
 'academic':'Academic project',
 'paused':'Development paused',
 'research':'R&D concept',
 'internship':'Internship implementation'
};
const meta={
 '10':{status:'released',featured:1,showcase:true,source:'Public source'},
 '01':{status:'testing',featured:2,showcase:true,source:'Public source'},
 '02':{status:'paused',source:'Not linked'},
 '03':{status:'academic',featured:7,showcase:true,source:'Not linked'},
 '04':{status:'internship',featured:6,showcase:true,source:'Public source'},
 '06':{status:'research',showcase:true,source:'Not linked'},
 '07':{status:'checkpoint',featured:3,showcase:true,source:'Public source'},
 '08':{status:'candidate',featured:4,showcase:true,source:'Public backend'},
 '09':{status:'candidate',featured:5,showcase:true,source:'Private source'}
};
export const catalogue=projects.map(p=>({...p,...meta[p.id],path:'/projects/'+slug(p)}));
export const featuredProjects=catalogue.filter(p=>p.featured).sort((a,b)=>a.featured-b.featured);
export function normalizeFilters({query='',category='all',status='all',sort='featured'}={}){
 return {query:String(query).slice(0,120),category:categories.includes(category)?category:'all',status:Object.hasOwn(maturityLabels,status)?status:'all',sort:sort==='name'?'name':'featured'};
}
export function filterProjects(options={}){
 const {query,category,status,sort}=normalizeFilters(options);
 const words=query.toLowerCase().trim().split(/\s+/).filter(Boolean);
 return catalogue.filter(p=>(category==='all'||p.category===category)&&(status==='all'||p.status===status)&&words.every(word=>[p.title,p.subtitle,p.tag,p.category,p.description,p.skills.join(' '),maturityLabels[p.status],p.source].join(' ').toLowerCase().includes(word))).sort((a,b)=>sort==='name'?a.title.localeCompare(b.title):(a.featured||99)-(b.featured||99)||a.id.localeCompare(b.id));
}
