import EngineeringLab from './lab/EngineeringLab.jsx';
import {DiscoverySystem,Collection,Sanctuary} from './Discoveries.jsx';
import Guestbook from './Guestbook.jsx';
import DeveloperJournal from './DeveloperJournal.jsx';
import RyokuRadio from './RyokuRadio.jsx';
import Companions from './Companions.jsx';
import MidnightBanner from './MidnightBanner.jsx';
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';
import './aurora.css';
import './editorial.css';
import {Atmosphere,Clock,Controls,Dashboard,Preview,Architecture,Extras,Tracking,tilt} from './aurora.jsx';
import { BrowserRouter, Link, NavLink, useLocation } from 'react-router-dom';

const GITHUB = 'https://github.com/ashstrc';
const LINKEDIN = 'https://linkedin.com/in/ashmit-kumar-934b69278';
const EMAIL = 'ashmitkstrc2004@gmail.com';

const Arrow = ({ diagonal = false }) => <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>;
const Chip = ({ children }) => <span className="chip">{children}</span>;

const projects = [
  {
    id: '01', title: 'DocuMind-AI', subtitle: 'Private, local-first document intelligence', tag: 'RAG / DOCUMENT AI', category: 'AI / ML',
    description: 'Local PDF question answering with semantic retrieval, OCR fallback and multi-document analysis. Built with Python, FAISS, Sentence Transformers and Ollama; with a modular engine and an Android V5.4 prototype demonstrating scanning, offline retrieval and AI answers.',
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
];

projects.sort((a,b)=>a.id.localeCompare(b.id));

const skillGroups = [
  { heading: 'AI & DATA', items: ['Python', 'Machine Learning', 'NLP', 'LLM Integration', 'Sentence Transformers', 'Scikit-learn', 'Pandas', 'NumPy'] },
  { heading: 'FULL-STACK', items: ['React', 'JavaScript', 'Node.js', 'Express', 'Django REST', 'MongoDB', 'REST APIs', 'HTML & CSS'] },
  { heading: 'TOOLS & SYSTEMS', items: ['Git & GitHub', 'Playwright', 'Postman', 'Linux', 'ESP32', 'C++', 'Streamlit'] }
];

const slug = p => p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
function DocuMindCaseStudy() {
  const screens = [
    ['scanner','01 / Capture','Camera preview with detected document boundary and auto-capture control.'],
    ['retrieval','02 / Retrieve','OCR text retrieved from page 2, with a source reference and verification warning.'],
    ['lite','03 / Offline Lite mode','An unrelated query returns no matching passages instead of inventing an answer.'],
    ['answer','04 / AI-assisted Q&A','One generation completed in 5.54 seconds; retrieved sources are separate and the missing inline citation is flagged.']
  ];
  return <div className="case-study">
    <div className="case-intro"><span className="section-label">ANDROID V5.4 / DEVELOPMENT PROTOTYPE</span><h2>From paper to searchable knowledge.</h2><p>A privacy-focused document workflow that combines scanning, OCR, local retrieval and optional AI generation.</p></div>
    <div className="case-gallery">{screens.map(([file,title,caption])=><figure key={file}><a href={'/documind/'+file+'.webp'} target="_blank" rel="noopener noreferrer" aria-label={'Open screenshot: '+title}><img src={'/documind/'+file+'.webp'} alt={caption} loading="lazy" width="720" height="1528"/></a><figcaption><strong>{title}</strong><p>{caption}</p></figcaption></figure>)}</div>
    <h2>The document workflow.</h2><Architecture/>
    <h2>Engineering journey.</h2><div className="case-versions"><p><strong>V1 — Local RAG foundation</strong><br/>PDF extraction and semantic retrieval.</p><p><strong>V2 — Document intelligence</strong><br/>OCR fallback and multi-document retrieval.</p><p><strong>V3 — Modular engine</strong><br/>Query routing and local LLM integration.</p><p><strong>V5.4 — Android prototype</strong><br/>Camera scanning, offline Lite search and optional AI answers.</p></div>
    <aside className="case-note"><strong>Current limitations</strong><p>OCR output needs verification against the original image. The demonstrated AI answer lacks an inline citation, and the 5.54-second result is a single observed run, not a benchmark.</p></aside>
  </div>;
}

function App() {
  const { pathname } = useLocation();
  const route = pathname.replace(/\/$/, '') || '/';
  const detail = projects.find(p => route === '/projects/' + slug(p));
  useEffect(() => { window.scrollTo(0, 0); setMenu(false); setFilter('All work'); document.title = (route.startsWith('/journal/')?'Journal':route.startsWith('/lab/')?'Engineering Laboratory':detail?.title || ({'/':'Home','/about':'About','/projects':'Projects','/skills':'Skills','/experience':'Experience','/contact':'Contact','/resume':'Resume','/certifications':'Certifications','/analytics':'Analytics','/journal':'Journal','/guestbook':'Guestbook','/discoveries':'Discoveries','/sanctuary':'Sanctuary','/lab':'Engineering Laboratory'}[route] || 'Page not found')) + ' | Ashmit Kumar'; }, [route]);
  const [filter, setFilter] = useState('All work');
  const [menu, setMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const visible = filter === 'All work' ? projects : projects.filter(p => p.category === filter);
  const copyEmail = async () => { try { await navigator.clipboard.writeText(EMAIL); setCopied(true); window.setTimeout(() => setCopied(false), 2000); } catch { window.location.href = `mailto:${EMAIL}`; } };
  return (
    <>
      
      <DiscoverySystem/><a className="skip-content" href="#main-content">Skip to content</a><Atmosphere/><Companions/><Tracking/><RyokuRadio/><header className="site-header">
        <nav className="nav wrap" aria-label="Main navigation">
          <Link className="logo" to="/">AK<span>.</span><span className="logo-note"> / portfolio</span></Link>
          <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? '✕' : '☰'}</button>
          <div className={`nav-links ${menu ? 'open' : ''}`}>
            {['Home','About','Projects','Skills','Experience'].map(item => <NavLink end={item==='Home'} to={item==='Home'?'/':`/${item.toLowerCase()}`} key={item}>{item}</NavLink>)}
            <NavLink className="nav-contact" to="/contact">Let’s talk <Arrow diagonal/></NavLink>
          </div>
        <Controls/></nav>
      </header>

      <main id="main-content" tabIndex={-1} key={route} className={route==='/'?'home-route':'inner-route'}>
        {route === '/' && <MidnightBanner/>}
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
            
            <div className="portrait-frame"><img className="avatar-sumie" src="/avatar-sumie.webp" onError={e=>{if(!e.currentTarget.src.endsWith('/avatar-profile.webp'))e.currentTarget.src='/avatar-profile.webp'}} alt="Japanese ink developer avatar"/><img className="avatar-emerald" src="/avatar-emerald.webp" onError={e=>{if(!e.currentTarget.src.endsWith('/avatar-profile.webp'))e.currentTarget.src='/avatar-profile.webp'}} alt="Emerald developer avatar"/></div>
            <div className="portrait-caption">ASHMIT KUMAR <span> / INDIA</span></div>
          </div>
        </section>)}

        

        {route === '/about' && (<section className="section wrap about" id="about">
          <div className="section-label"><span>01 / ABOUT ME</span></div>
          <div className="about-portrait"><img src="/avatar.webp" alt="Original anime developer portrait" loading="lazy"/></div><div className="about-grid">
            <h2>Curious by nature.<br/><span>Builder by choice.</span></h2>
            <div><p>I’m a software developer focused on applied AI, automation and full-stack engineering.</p><p>I enjoy exploring the space where <strong>AI, software engineering and real-world problems</strong> meet. Whether I’m building voice-based automation with POXY, experimenting with NLP, or collaborating on a wearable safety system, I learn best by making things work.</p><p>I’m interested in building meaningful products, collaborating with engineering teams and continuously improving my craft.</p><div className="about-footer"><span>India</span><span>•</span><span>Open to opportunities</span></div></div>
          </div>
        </section>)}

        {route === '/projects' && (<section className="section projects-section" id="work">
          <div className="wrap"><div className="section-label"><span>02 / SELECTED WORK</span><span className="muted-label">A FEW THINGS I'VE BUILT</span></div>
            <div className="section-heading"><div><h2>Selected <em>work.</em></h2><p>Hands-on work across AI, full-stack software and embedded systems.</p></div><span className="project-count">( {String(projects.length).padStart(2, '0')} PROJECTS )</span></div>
            <div className="filters" role="group" aria-label="Project filters">{['All work', 'AI / ML', 'Full-Stack', 'Systems'].map(f => <button key={f} className={f===filter?'active':''} aria-pressed={f===filter} onClick={()=>setFilter(f)}>{f}</button>)}</div>
            <div className="project-grid">{visible.map(p => <article className="project-card" key={p.id} onPointerMove={tilt} onPointerLeave={e=>e.currentTarget.style.transform=""}>
              {p.id==='01'?<Preview/>:<div className={`art ${p.artwork}`}><div className="art-grid"/><div className="art-ring ring-a"/><div className="art-ring ring-b"/><span className="art-symbol">{p.mark}</span><div className="art-caption">{p.tag}</div><span className="art-index">/{p.id}</span></div>}
              <div className="project-info"><div className="project-top"><span>{p.tag}</span><span>{p.id} / {String(projects.length).padStart(2, '0')}</span></div><h3>{p.title}</h3><div className="subtitle">{p.subtitle}</div><p>{p.description}</p><div className="project-skills">{p.skills.map(s=><Chip key={s}>{s}</Chip>)}</div><Link className="project-link" to={"/projects/"+slug(p)}>View project <Arrow/></Link></div>
            </article>)}</div>
          </div>
        </section>)}

        {route === '/skills' && (<section className="section wrap skills-section" id="skills">
          <div className="section-label"><span>03 / TOOLKIT</span></div><div className="section-heading"><div><h2>My technical <em>toolkit.</em></h2><p>Technologies I've used across my projects and learning.</p></div></div>
          <div className="skills-grid">{skillGroups.map((g,i)=><div className="skill-box" key={g.heading}><div className="skill-index">0{i+1} <span>↗</span></div><h3>{g.heading}</h3><div className="skills-cloud">{g.items.map(s=><span key={s}>{s}</span>)}</div></div>)}</div>
        </section>)}

        {route === '/experience' && (<section className="section experience-section" id="experience"><div className="wrap"><div className="section-label"><span>04 / JOURNEY</span></div><div className="section-heading"><div><h2>Learning by <em>doing.</em></h2><p>A few milestones along the way.</p></div></div>
          <div className="timeline">
            <div className="timeline-item"><div className="timeline-date">JUL — SEP 2026</div><div><div className="timeline-type">EXPERIENCE</div><h3>Data Science Intern <span>↗</span></h3><p className="timeline-company">ElevanceSkills Technology Private Limited</p><p>Worked with Python and machine learning workflows, including an NLP-based Medical QA Chatbot using semantic retrieval.</p></div></div>
            <div className="timeline-item"><div className="timeline-date">HACKATHONS</div><div><div className="timeline-type">RECOGNITION</div><h3>Hackathon Projects & Team Collaboration <span>↗</span></h3><p className="timeline-company">Collaborative prototyping and technical presentations</p><p>Built and presented team projects under time constraints, combining practical engineering with collaborative problem-solving.</p></div></div>
            <div className="timeline-item"><div className="timeline-date">2023 — 2027</div><div><div className="timeline-type">EDUCATION</div><h3>B.Tech, Computer Science & Engineering <span>↗</span></h3><p className="timeline-company">Tula's Institute, Dehradun</p><p>Learning software engineering fundamentals while exploring applied AI, machine learning and full-stack development.</p></div></div>
          </div>
        </div></section>)}

        {route === '/contact' && (<section className="section contact-section wrap" id="contact"><div className="contact-panel"><div className="contact-grid"/><div className="contact-top"><span className="section-label">05 / LET’S CONNECT</span><span className="contact-star">✳</span></div><div className="contact-body"><h2>Have an idea?<br/><em>Let’s build it.</em></h2><p>Available for paid freelance projects, remote software roles and AI/ML internships. Have a project in mind? Get in touch.</p><div className="contact-actions"><a href={`mailto:${EMAIL}`} className="btn btn-light">Say hello <Arrow diagonal/></a><button className="btn btn-contact-outline" onClick={copyEmail}>{copied ? 'Email copied ✓' : 'Copy email'} <span aria-hidden="true">⧉</span></button></div></div></div>
        </section>)}
      {route === '/' && <section className="section wrap selected-home"><div className="section-label">SELECTED PROJECTS / 01—03</div><div className="section-heading"><div><h2>What I’m building<span>.</span></h2><p>Applied AI, automation and practical software.</p></div><Link to="/projects" className="project-link">All projects <Arrow/></Link></div><div className="editorial-projects">{projects.slice(0,3).map((p,i)=><Link className={'editorial-project project-'+p.artwork} key={p.id} to={'/projects/'+slug(p)}><div className="editorial-project-art">{i===0?<img src="/documind/scanner.webp" alt="DocuMind Android scanner interface" loading="lazy"/>:<span className="project-monogram" aria-hidden="true">{p.mark}</span>}<span className="project-art-label">{i===0?'ANDROID PROTOTYPE':'IN DEVELOPMENT'}</span></div><div className="editorial-project-body"><div className="project-top"><span>{p.tag}</span><span>{p.id}</span></div><h3>{p.title}<Arrow diagonal/></h3><p>{p.subtitle}</p><div className="project-skills">{p.skills.slice(0,3).map(skill=><Chip key={skill}>{skill}</Chip>)}</div></div></Link>)}</div></section>}{route === '/' && <Dashboard/>}{route === '/' && <section className="wrap"><Link className="journal-home-link" to="/lab"><span>Engineering Laboratory<small>Interactive computer science experiments.</small></span><Arrow diagonal/></Link><Link className="journal-home-link" to="/journal"><span>Developer’s Log<small>Engineering notes, experiments and release history.</small></span><Arrow diagonal/></Link><Link className="journal-home-link" to="/guestbook"><span>Guestbook<small>Leave a trace of your visit.</small></span><Arrow diagonal/></Link></section>}
        {detail && <section className="section wrap detail editorial-detail"><Link to="/projects" className="project-link detail-back">← All projects</Link><header className="detail-heading"><div className="section-label detail-label">{detail.tag}<span>PROJECT / {detail.id}</span></div><h1>{detail.title}<span>.</span></h1><p className="detail-subtitle">{detail.subtitle}</p><div className="detail-meta"><div><span>DOMAIN</span><strong>{detail.category}</strong></div><div><span>PROJECT STATUS</span><strong>{detail.id==='01'?'Development prototype':detail.id==='06'?'R&D concept':detail.link?'Project portfolio':'In development'}</strong></div><div><span>TECHNOLOGIES</span><strong>{detail.skills.length} core tools</strong></div></div><div className="detail-actions">{detail.link && <a className="btn btn-primary" href={detail.link} target="_blank" rel="noopener noreferrer">{detail.button} <Arrow diagonal/></a>}<a className="btn btn-outline" href="#project-overview">Project overview <Arrow/></a></div></header><div className="detail-overview" id="project-overview"><div><span className="section-label">01 / OVERVIEW</span><h2>About the project.</h2><p>{detail.description}</p></div><aside><span className="section-label">02 / TOOLKIT</span><h3>Technical stack</h3><div className="project-skills">{detail.skills.map(s=><Chip key={s}>{s}</Chip>)}</div></aside></div>{detail.id==='01'?<DocuMindCaseStudy/>:<div className={'art detail-art '+detail.artwork}><span className="art-symbol">{detail.mark}</span><span className="art-caption">{detail.tag}</span></div>}<nav className="detail-next" aria-label="More projects"><Link to="/projects">← All projects</Link><Link to={'/projects/'+slug(projects[(projects.indexOf(detail)+1)%projects.length])}><span>Next project</span><strong>{projects[(projects.indexOf(detail)+1)%projects.length].title} →</strong></Link></nav></section>}
        {(route==='/journal'||route.startsWith('/journal/'))&&<DeveloperJournal/>}
        {route==='/guestbook'&&<Guestbook/>}
        {['/lab','/lab/pathfinding','/lab/neural','/lab/physics','/lab/semantic','/lab/shader','/lab/crypto'].includes(route)&&<EngineeringLab/>}
        {route==='/discoveries'&&<Collection/>}
        {route==='/sanctuary'&&<Sanctuary/>}
        {['/resume','/certifications','/analytics'].includes(route) && <Extras route={route}/>}
        {!detail && !route.startsWith('/journal/') && !['/lab','/lab/pathfinding','/lab/neural','/lab/physics','/lab/semantic','/lab/shader','/lab/crypto','/discoveries','/sanctuary','/guestbook','/journal','/','/about','/projects','/skills','/experience','/contact','/resume','/certifications','/analytics'].includes(route) && <section className="section wrap"><h1>Page not found.</h1><Link to="/" className="btn btn-outline">Back home →</Link></section>}
      </main>
      <footer className="footer wrap"><Link to="/" className="logo">AK<span>.</span></Link><p>© {new Date().getFullYear()} Ashmit Kumar. Built with React & curiosity.</p><div><a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={`mailto:${EMAIL}`}>Email ↗</a></div></footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>);
