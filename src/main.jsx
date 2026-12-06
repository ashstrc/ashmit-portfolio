import Awakening from './Awakening.jsx';
import {readIntro,rememberIntro} from './awakening-data.js';
import {useFloatingPanel} from './useFloatingPanel.js';
import './mobile.css';
import ThemePortrait from './ThemePortrait.jsx';
import {useMotionPreference} from './useMotionPreference.js';
import './accessibility.css';
import Seo from './Seo.jsx';

import SignatureMotion from './SignatureMotion.jsx';




import {DiscoverySystem,Collection,Sanctuary} from './Discoveries.jsx';


import RyokuRadio from './RyokuRadio.jsx';
import Companions from './Companions.jsx';
import MidnightBanner from './MidnightBanner.jsx';
import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import './aurora.css';
import './editorial.css';
import './signature-motion.css';
import {Atmosphere,Clock,Controls,Dashboard,Preview,Extras,Tracking,tilt} from './aurora.jsx';
import { BrowserRouter, Link, NavLink, useLocation } from 'react-router-dom';

const DukaanShowcase=React.lazy(()=>import('./showcases/DukaanShowcase.jsx'));
const AmrutamShowcase=React.lazy(()=>import('./showcases/AmrutamShowcase.jsx'));
const AuroraShowcase=React.lazy(()=>import('./showcases/AuroraShowcase.jsx'));
const DocuMindShowcase=React.lazy(()=>import('./showcases/DocuMindShowcase.jsx'));
const PortfolioEvolution=React.lazy(()=>import('./PortfolioEvolution.jsx'));
const LivingProfile=React.lazy(()=>import('./LivingProfile.jsx'));
const SkillUniverse=React.lazy(()=>import('./skills/SkillUniverse.jsx'));
const EngineeringLab=React.lazy(()=>import('./lab/EngineeringLab.jsx'));
const Guestbook=React.lazy(()=>import('./Guestbook.jsx'));
const DeveloperJournal=React.lazy(()=>import('./DeveloperJournal.jsx'));
const GITHUB = 'https://github.com/ashstrc';
const LINKEDIN = 'https://linkedin.com/in/ashmit-kumar-934b69278';
const EMAIL = 'ashmitkstrc2004@gmail.com';

const Arrow = ({ diagonal = false }) => <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
const Chip = ({ children }) => <span className="chip">{children}</span>;

const projects = [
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
    description: 'My ongoing final-year project: a Python desktop assistant combining LLM-backed commands, voice interaction, clap activation, browser automation and document workflows.',
    skills: ['Python', 'Groq API', 'Playwright', 'Speech Recognition'],
    artwork: 'poxy', mark: 'P', link: null, button: 'In development'
  },
  {
    id: '04', title: 'Medical QA Chatbot', subtitle: 'Semantic medical information retrieval', tag: 'NLP / SEARCH', category: 'AI / ML',
    description: 'An NLP application using MedQuAD and Sentence Transformers to match user questions with relevant medical information using embeddings and cosine similarity.',
    skills: ['Python', 'Streamlit', 'Sentence Transformers', 'MedQuAD'],
    artwork: 'med', mark: '✳', link: 'https://github.com/ashstrc/ElevanceSkills-Data-Science-Internship/tree/main/Task-02-Medical-QA-Chatbot', button: 'View on GitHub'
  },
  {
    id: '06', title: 'Rakshak-IFF', subtitle: 'Wearable safety and monitoring', tag: 'IOT / EMBEDDED', category: 'Systems',
    description: 'A collaborative wearable identification and safety R&D concept exploring wireless communication and sensor telemetry.',
    skills: ['ESP32-S3', 'C++', 'ESP-NOW', 'Sensors'],
    artwork: 'rak', mark: '⌁', link: null, button: 'R&D concept'
  },
  {
    id: '05', title: 'SilentSOS / Aegis', subtitle: 'Discreet safety web application', tag: 'FULL-STACK', category: 'Full-Stack',
    description: 'Collaborative safety application work involving React interfaces and a Django REST backend, designed around discreet SOS-triggering and emergency communication concepts.',
    skills: ['React', 'Django REST', 'REST APIs', 'JavaScript'],
    artwork: 'sos', mark: '◎', link: GITHUB, button: 'Explore GitHub'
  },
  {id:'07',title:'Midnight Aurora',subtitle:'Cinematic portfolio and interactive engineering platform',tag:'WEB / ENGINEERING',category:'Full-Stack',description:'A React and WebGL portfolio featuring six live engineering experiments, local preferences, a Node analytics and guestbook backend, and a documented V4.7 acceptance checkpoint.',skills:['React','WebGL','Node.js','Vite'],artwork:'aurora-case-card',mark:'AK.',link:'https://github.com/ashstrc/ashmit-portfolio',button:'View on GitHub'},
  {id:'08',title:'Amrutam',subtitle:'Transactional healthcare appointment API',tag:'BACKEND / HEALTHCARE',category:'Full-Stack',description:'A healthcare engineering demonstration with role-based access, transactional booking, clinical-record boundaries and simulated billing. Backend release candidate awaiting final acceptance.',skills:['Node.js','Express','PostgreSQL','Prisma'],artwork:'amrutam-case-card',mark:'A',link:'https://github.com/ashstrc/amrutam-healthcare-backend',button:'Public backend'},
  {id:'09',title:'DukaanOS',subtitle:'Persistent retail management system',tag:'FULL-STACK / RETAIL',category:'Full-Stack',description:'A retail management MVP with persistent inventory, customers, orders and reporting, shop isolation and transactional stock reservations. Release candidate under review; private source.',skills:['Next.js','Express','MongoDB','TypeScript'],artwork:'dukaan-case-card',mark:'D',link:null,button:'Private project'},
];

projects.sort((a,b)=>a.id.localeCompare(b.id));

const skillGroups = [
  { heading: 'AI & DATA', items: ['Python', 'Machine Learning', 'NLP', 'LLM Integration', 'Sentence Transformers', 'Scikit-learn', 'Pandas', 'NumPy'] },
  { heading: 'FULL-STACK', items: ['React', 'JavaScript', 'Node.js', 'Express', 'Django REST', 'MongoDB', 'REST APIs', 'HTML & CSS'] },
  { heading: 'TOOLS & SYSTEMS', items: ['Git & GitHub', 'Playwright', 'Postman', 'Linux', 'ESP32', 'C++', 'Streamlit'] }
];

const slug = p => p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
function App() {
  const { pathname } = useLocation();
  const motion = useMotionPreference();
  const [intro,setIntro]=useState(()=>{try{return readIntro(pathname,motion.reduced,window.localStorage)}catch{return false}});
  function finishIntro(){
    try{rememberIntro(window.localStorage)}catch{}
    setIntro(false);
    requestAnimationFrame(()=>document.getElementById('main-content')?.focus({preventScroll:true}));
  }
  const previousRoute = useRef(null);
  const navigation=useFloatingPanel('navigation');
  const {open:menu,setOpen:setMenu,trigger:menuButton}=navigation;
  const route = pathname.replace(/\/$/, '') || '/';
  const detail = projects.find(p => route === '/projects/' + slug(p));
  useEffect(() => {
    const changed = previousRoute.current !== null && previousRoute.current !== route;
    previousRoute.current = route;
    window.scrollTo({top:0,left:0,behavior:'instant'});setMenu(false);setFilter('All work');
    if(changed){const frame=requestAnimationFrame(()=>document.getElementById('main-content')?.focus({preventScroll:true}));return()=>cancelAnimationFrame(frame)}
  }, [route]);
  const [filter, setFilter] = useState('All work');
  useEffect(()=>{const media=matchMedia('(min-width: 701px)');const close=()=>{if(media.matches)setMenu(false)};media.addEventListener('change',close);return()=>media.removeEventListener('change',close)},[setMenu]);
  const [copied, setCopied] = useState(false);
  const visible = filter === 'All work' ? projects : projects.filter(p => p.category === filter);
  const copyEmail = async () => { try { await navigator.clipboard.writeText(EMAIL); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { window.location.href = `mailto:${EMAIL}`; } };
  return (
    <>
      
      <Seo/>{intro&&<Awakening onDone={finishIntro} reduced={motion.reduced||pathname!=='/'}/>}{!motion.reduced&&!intro&&<SignatureMotion/>}<DiscoverySystem/><a className="skip-content" href="#main-content" onClick={e=>{e.preventDefault();const target=document.getElementById('main-content');target?.focus();target?.scrollIntoView({block:'start',behavior:'instant'})}}>Skip to content</a><Atmosphere reduced={motion.reduced||intro}/>{!motion.reduced&&!intro&&<Companions/>}<Tracking/><RyokuRadio/><header className="site-header">
        <nav ref={navigation.root} className="nav wrap" aria-label="Main navigation">
          <Link className="logo" to="/">AK<span>.</span><span className="logo-note"> / portfolio</span></Link>
          <button ref={menuButton} type="button" className="menu-toggle" aria-controls="primary-nav-links" aria-label={menu?"Close navigation":"Open navigation"} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? '✕' : '☰'}</button>
          <div id="primary-nav-links" className={`nav-links ${menu ? 'open' : ''}`}>
            {['Home','About','Projects','Skills','Experience'].map(item => <NavLink end={item==='Home'} to={item==='Home'?'/':`/${item.toLowerCase()}`} onClick={()=>setMenu(false)} key={item}>{item}</NavLink>)}
            <NavLink className="nav-contact" to="/contact" onClick={()=>setMenu(false)}>Let’s talk <Arrow diagonal/></NavLink>
          </div>
        <Controls motion={motion}/></nav>
      </header>

      <main id="main-content" tabIndex={-1} key={route} className={route==='/'?'home-route':'inner-route'}>
        {route === '/' && <MidnightBanner reduced={motion.reduced||intro}/>}
        {route === '/' && (<section className="hero wrap" id="home">
          <div className="hero-content">
            <div className="available"><i/> OPEN TO REMOTE ROLES & FREELANCE WORK</div><Clock/>
            <div className="eyebrow editorial-kicker">HELLO, I’M</div>
            <h1 className="editorial-name">Ashmit Kumar<span>.</span></h1>
            <p className="editorial-role">Software Developer <span>·</span> AI Engineer</p>
            <p className="hero-text">I build practical AI-powered software, intelligent automation systems and full-stack applications. My focus is on privacy-first technology, intuitive experiences and solving real-world problems through engineering.</p>
            <div className="hero-actions">
              <Link to="/projects" className="btn btn-primary">Explore my work <Arrow diagonal/></Link>
              <Link to="/contact" className="btn btn-outline">Get in touch <Arrow/></Link>
            </div>
            <div className="hero-social editorial-social"><a href={GITHUB} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.71 2.62 1.22 3.26.93.1-.73.39-1.22.71-1.5-2.5-.29-5.13-1.25-5.13-5.57 0-1.23.44-2.23 1.15-3.02-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.15 1.79 1.15 3.02 0 4.33-2.64 5.28-5.15 5.56.4.35.76 1.03.76 2.08v3.11c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/></svg>GitHub</a><a href={LINKEDIN} target="_blank" rel="noopener noreferrer"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3ZM6.5 7.5a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-5c0-2.7-3-2.5-3 0v5h-3V9h3v1.4c1.4-2.5 6-2.7 6 2.4Z"/></svg>LinkedIn</a><a href={`mailto:${EMAIL}`}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>Email</a><Link to="/resume"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6M9 16h6"/></svg>Resume</Link></div><div className="hero-meta"><span><b>India</b> Open to remote opportunities</span></div>
          </div>
          <div className="hero-visual">
            
            <div className="portrait-frame"><ThemePortrait/></div>
            <div className="portrait-caption">ASHMIT KUMAR <span> / INDIA</span></div>
          </div>
        </section>)}

        

        <React.Suspense fallback={<section className="wrap section route-loading" role="status">Loading page…</section>}>
        {route === '/about' && <LivingProfile/>}

        {route === '/projects' && (<section className="section projects-section" id="work">
          <div className="wrap"><div className="section-label"><span>02 / SELECTED WORK</span><span className="muted-label">A FEW THINGS I'VE BUILT</span></div>
            <div className="section-heading"><div><h2>Selected <em>work.</em></h2><p>Hands-on work across AI, full-stack software and embedded systems.</p></div><span className="project-count">( {String(projects.length).padStart(2, '0')} PROJECTS )</span></div>
            <div className="filters" role="group" aria-label="Project filters">{['All work', 'AI / ML', 'Full-Stack', 'Systems'].map(f => <button key={f} className={f===filter?'active':''} aria-pressed={f===filter} onClick={()=>setFilter(f)}>{f}</button>)}</div>
            <div className="project-grid">{visible.map(p => <article className="project-card" key={p.id} onPointerMove={motion.reduced?undefined:tilt} onPointerLeave={e=>e.currentTarget.style.transform=""}>
              {p.id==='01'?<Preview/>:<div className={`art ${p.artwork}`}><div className="art-grid"/><div className="art-ring ring-a"/><div className="art-ring ring-b"/><span className="art-symbol">{p.mark}</span><div className="art-caption">{p.tag}</div><span className="art-index">/{p.id}</span></div>}
              <div className="project-info"><div className="project-top"><span>{p.tag}</span><span>{p.id} / {String(projects.length).padStart(2, '0')}</span></div><h3>{p.title}</h3><div className="subtitle">{p.subtitle}</div><p>{p.description}</p><div className="project-skills">{p.skills.map(s=><Chip key={s}>{s}</Chip>)}</div><Link className="project-link" to={"/projects/"+slug(p)}>View project <Arrow/></Link></div>
            </article>)}</div>
          </div>
        </section>)}

        {route === '/skills' && <SkillUniverse/>}

        {route === '/experience' && (<section className="section experience-section" id="experience"><div className="wrap"><div className="section-label"><span>04 / JOURNEY</span></div><div className="section-heading"><div><h2>Learning by <em>doing.</em></h2><p>A few milestones along the way.</p></div></div>
          <div className="timeline">
            <div className="timeline-item"><div className="timeline-date">JUL — SEP 2026</div><div><div className="timeline-type">EXPERIENCE</div><h3>Data Science Intern <span>↗</span></h3><p className="timeline-company">ElevanceSkills Technology Private Limited</p><p>Worked with Python and machine learning workflows, including an NLP-based Medical QA Chatbot using semantic retrieval.</p></div></div>
            <div className="timeline-item"><div className="timeline-date">HACKATHONS</div><div><div className="timeline-type">RECOGNITION</div><h3>Hackathon Projects & Team Collaboration <span>↗</span></h3><p className="timeline-company">Collaborative prototyping and technical presentations</p><p>Built and presented team projects under time constraints, combining practical engineering with collaborative problem-solving.</p></div></div>
            <div className="timeline-item"><div className="timeline-date">2023 — 2027</div><div><div className="timeline-type">EDUCATION</div><h3>B.Tech, Computer Science & Engineering <span>↗</span></h3><p className="timeline-company">Tula's Institute, Dehradun</p><p>Learning software engineering fundamentals while exploring applied AI, machine learning and full-stack development.</p></div></div>
          </div>
        </div></section>)}

        {route === '/contact' && (<section className="section contact-section wrap" id="contact"><div className="contact-panel"><div className="contact-grid"/><div className="contact-top"><span className="section-label">05 / LET’S CONNECT</span><span className="contact-star">✳</span></div><div className="contact-body"><h2>Have an idea?<br/><em>Let’s build it.</em></h2><p>Available for paid freelance projects, remote software roles and AI/ML internships. Have a project in mind? Get in touch.</p><div className="contact-actions"><a href={`mailto:${EMAIL}`} className="btn btn-light">Say hello <Arrow diagonal/></a><button className="btn btn-contact-outline" onClick={copyEmail}>{copied ? 'Email copied ✓' : 'Copy email'} <span aria-hidden="true">⧉</span></button><span className="copy-feedback" role="status">{copied?"Email copied to clipboard.":""}</span></div></div></div>
        </section>)}
      {route === '/' && <section className="section wrap selected-home"><div className="section-label">SELECTED PROJECTS / 01—03</div><div className="section-heading"><div><h2>What I’m building<span>.</span></h2><p>Applied AI, automation and practical software.</p></div><Link to="/projects" className="project-link">All projects <Arrow/></Link></div><div className="editorial-projects">{[projects[0],projects.find(p=>p.id==='07'),projects[2]].map((p,i)=><Link className={'editorial-project project-'+p.artwork} key={p.id} to={'/projects/'+slug(p)}><div className="editorial-project-art">{i===0?<img src="/documind/scanner.webp" alt="DocuMind Android scanner interface" loading="lazy" decoding="async"/>:<span className="project-monogram" aria-hidden="true">{p.mark}</span>}<span className="project-art-label">{i===0?'ANDROID PROTOTYPE':p.id==='07'?'V4.7 CHECKPOINT':'IN DEVELOPMENT'}</span></div><div className="editorial-project-body"><div className="project-top"><span>{p.tag}</span><span>{p.id}</span></div><h3>{p.title}<Arrow diagonal/></h3><p>{p.subtitle}</p><div className="project-skills">{p.skills.slice(0,3).map(skill=><Chip key={skill}>{skill}</Chip>)}</div></div></Link>)}</div></section>}{route === '/' && <Dashboard/>}
        {detail?.id==='01' && <DocuMindShowcase/>}
        {detail?.id==='07' && <AuroraShowcase/>}
        {detail?.id==='08' && <AmrutamShowcase/>}
        {detail?.id==='09' && <DukaanShowcase/>}
        {detail && !['01','07','08','09'].includes(detail.id) && <section className="section wrap detail editorial-detail"><Link to="/projects" className="project-link detail-back">← All projects</Link><header className="detail-heading"><div className="section-label detail-label">{detail.tag}<span>PROJECT / {detail.id}</span></div><h1>{detail.title}<span>.</span></h1><p className="detail-subtitle">{detail.subtitle}</p><div className="detail-meta"><div><span>DOMAIN</span><strong>{detail.category}</strong></div><div><span>PROJECT STATUS</span><strong>{detail.id==='01'?'Development prototype':detail.id==='06'?'R&D concept':detail.link?'Project portfolio':'In development'}</strong></div><div><span>TECHNOLOGIES</span><strong>{detail.skills.length} core tools</strong></div></div><div className="detail-actions">{detail.link && <a className="btn btn-primary" href={detail.link} target="_blank" rel="noopener noreferrer">{detail.button} <Arrow diagonal/></a>}<a className="btn btn-outline" href="#project-overview">Project overview <Arrow/></a></div></header><div className="detail-overview" id="project-overview"><div><span className="section-label">01 / OVERVIEW</span><h2>About the project.</h2><p>{detail.description}</p></div><aside><span className="section-label">02 / TOOLKIT</span><h3>Technical stack</h3><div className="project-skills">{detail.skills.map(s=><Chip key={s}>{s}</Chip>)}</div></aside></div>{<div className={'art detail-art '+detail.artwork}><span className="art-symbol">{detail.mark}</span><span className="art-caption">{detail.tag}</span></div>}<nav className="detail-next" aria-label="More projects"><Link to="/projects">← All projects</Link><Link to={'/projects/'+slug(projects[(projects.indexOf(detail)+1)%projects.length])}><span>Next project</span><strong>{projects[(projects.indexOf(detail)+1)%projects.length].title} →</strong></Link></nav></section>}
        {route==='/evolution'&&<PortfolioEvolution/>}
        {(route==='/journal'||route.startsWith('/journal/'))&&<DeveloperJournal/>}
        {route==='/guestbook'&&<Guestbook/>}
        {['/lab','/lab/pathfinding','/lab/neural','/lab/physics','/lab/semantic','/lab/shader','/lab/crypto'].includes(route)&&<EngineeringLab/>}
        {route==='/discoveries'&&<Collection/>}
        {route==='/sanctuary'&&<Sanctuary/>}
        {['/resume','/certifications','/analytics'].includes(route) && <Extras route={route}/>}
        {!detail && !route.startsWith('/journal/') && !['/lab','/lab/pathfinding','/lab/neural','/lab/physics','/lab/semantic','/lab/shader','/lab/crypto','/discoveries','/sanctuary','/guestbook','/evolution','/journal','/','/about','/projects','/skills','/experience','/contact','/resume','/certifications','/analytics'].includes(route) && <section className="section wrap"><h1>Page not found.</h1><Link to="/" className="btn btn-outline">Back home →</Link></section>}
        </React.Suspense>
      </main>
      <footer className="footer wrap"><Link to="/" className="logo">AK<span>.</span></Link><p>© {new Date().getFullYear()} Ashmit Kumar. Built with React & curiosity.</p><div><a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={`mailto:${EMAIL}`}>Email ↗</a></div></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>);
