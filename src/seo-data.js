import {entries} from './journal-data.js';

const brand='Ashmit Kumar';
const page=(title,description,options={})=>({title,description,index:true,...options});
export const pages={
  '/':page('Ashmit Kumar | AI Engineer & Software Developer','Explore Ashmit Kumar’s portfolio: practical AI, local-first document intelligence, full-stack development and interactive engineering experiments.'),
  '/about':page('About Ashmit Kumar','Meet Ashmit Kumar, a computer science and engineering student exploring applied AI, software engineering and privacy-first technology.'),
  '/projects':page('Software & AI Projects','Explore applied AI, automation, full-stack and embedded engineering projects, with their current development status.'),
  '/skills':page('Technical Skills','Explore technical skills in Python, machine learning, retrieval-augmented generation, web development and systems engineering.'),
  '/experience':page('Experience & Education','Data science internship experience, engineering education and collaborative technical projects.'),
  '/contact':page('Contact','Connect with Ashmit Kumar regarding software engineering roles, AI internships and freelance development.'),
  '/resume':page('Resume','Read or download Ashmit Kumar’s one-page resume covering AI engineering, software development, education and projects.'),
  '/certifications':page('Certifications & Credentials','Browse supplied course completion certificates and engineering achievements, with original documents and issuer links where available.'),
  '/analytics':page('Portfolio Analytics','Explore recorded aggregate page views and traffic trends for Midnight Aurora.',{index:false}),
  '/lab':page('Engineering Laboratory','Interactive browser-based experiments in graph search, neural networks, physics, semantic retrieval, graphics and cryptography.'),
  '/lab/pathfinding':page('Pathfinding Lab','Compare A*, Dijkstra, breadth-first and depth-first search on editable grids.'),
  '/lab/neural':page('Neural Network Playground','Train a small neural network and explore how its decision boundary changes.'),
  '/lab/physics':page('Physics Sandbox','Explore computational motion, forces and collisions in an interactive simulation.'),
  '/lab/semantic':page('Semantic Search Lab','Experiment with vector similarity, keyword search and hybrid document ranking.'),
  '/lab/shader':page('Shader Studio','Explore real-time procedural graphics and editable GLSL shaders.'),
  '/lab/crypto':page('Cryptography Lab','Explore hashing and encryption with browser cryptography APIs.'),
  '/evolution':page('Portfolio Evolution','Explore the design and engineering milestones behind Midnight Aurora.'),
  '/journal':page('Developer’s Log','Engineering notes, experiments and release history from the portfolio workbench.'),
  '/guestbook':page('Guestbook','Leave a moderated message in the portfolio guestbook.',{index:false}),
  '/discoveries':page('Discoveries','Explore your local portfolio discoveries.',{index:false}),
  '/sanctuary':page('Midnight Aurora','A quiet space within the portfolio.',{index:false}),
  '/projects/traceforce':page('TraceForce AI Developer Infrastructure','Open-source local-first AI tracing, synthetic replay, durable jobs, local model evaluation and verified database recovery in TraceForce v1.0.0.'),
  '/projects/dukaanos':page('DukaanOS Retail Management','Retail engineering case study covering persistent shop workflows, stock reservation and cancellation integrity.'),
  '/projects/amrutam':page('Amrutam Healthcare Backend','Engineering case study of a healthcare appointment API, transactional booking and a documented release candidate.'),
  '/projects/midnight-aurora':page('Midnight Aurora Engineering Case Study','Explore the portfolio architecture, WebGL rendering, browser experiments and documented V4.7 release verification.'),
  '/projects/documind-ai':page('DocuMind-AI','Local-first document intelligence with OCR, retrieval and optional local generation across Python, browser and Android implementations.'),
  '/projects/kardo':page('KarDO','An early-stage conversational workflow automation project exploring email and notification integrations.'),
  '/projects/poxy':page('POXY','Academic desktop automation team project exploring deterministic commands, optional LLM planning, local memory and user approval.'),
  '/projects/applied-ai-collection':page('Applied AI Collection','Six internship implementations in sentiment classification, semantic retrieval, knowledge ingestion, research assistance, multimodal and multilingual AI.'),
  '/projects/medical-qa-chatbot':page('Medical QA Chatbot','Medical question retrieval within the Applied AI Collection; an educational demonstration, not clinical advice.',{index:false}),
  '/projects/rakshak-iff':page('Rakshak-IFF','Embedded firmware research case study covering touch interfaces, environmental sensing, power management and unverified prototype limitations.'),
};
for(const entry of entries)pages['/journal/'+entry.id]=page(entry.title,entry.summary,{type:'article'});
export const notFound=page('Page not found','The requested portfolio page could not be found.',{index:false,missing:true});
export const normalizeRoute=route=>String(route||'/').replace(/\/+$/,'')||'/';
export const getPage=route=>Object.hasOwn(pages,normalizeRoute(route))?pages[normalizeRoute(route)]:notFound;
export function siteOrigin(value){
  if(!value)return '';
  const url=new URL(value);
  if(url.protocol!=='https:'||url.username||url.password||url.pathname!=='/'||url.search||url.hash||url.hostname==='localhost'||!url.hostname.includes('.'))throw Error('SITE_URL must be the public HTTPS site origin, without path, query or fragment');
  return url.origin;
}
export function metadataFor(route,origin=''){
  route=normalizeRoute(route);const p=getPage(route);
  const canonical=origin&&p.index?origin+(route==='/'?'/':route):'';
  return {...p,title:route==='/'?p.title:p.title+' | '+brand,canonical,robots:origin&&p.index?'index,follow':'noindex,follow',image:canonical?origin+'/zenitsu-banner-v2.webp':'',socialType:p.type||'website'};
}
export function structuredData(route,origin){
  if(!origin)return null;
  const person={'@type':'Person','@id':origin+'/#person',name:brand,url:origin+'/',jobTitle:'Software Developer and AI Engineer',sameAs:['https://github.com/ashstrc','https://linkedin.com/in/ashmit-kumar-934b69278']};
  if(route==='/')return {'@context':'https://schema.org','@graph':[person,{'@type':'WebSite','@id':origin+'/#website',url:origin+'/',name:'Midnight Aurora',publisher:{'@id':person['@id']}}]};
  if(route==='/about')return {'@context':'https://schema.org','@type':'ProfilePage',url:origin+'/about',mainEntity:person};
  return null;
}
export const sitemapRoutes=()=>Object.entries(pages).filter(([,p])=>p.index).map(([route])=>route);
