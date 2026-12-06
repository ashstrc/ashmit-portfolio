import React from 'react';
import {Link,useSearchParams} from 'react-router-dom';
import {catalogue,featuredProjects,categories,maturityLabels,normalizeFilters,filterProjects} from './project-catalogue.js';
import './project-explorer.css';

function ProjectCard({project:p}){
 return <article className="px-card">
  <Link to={p.path} className={'px-art px-art-'+p.artwork} aria-label={'Explore '+p.title}>
   {p.id==='01'?<img src="/documind/scanner.webp" loading="lazy" decoding="async" alt="DocuMind Android scanner screenshot"/>:<span className="px-mark" aria-hidden="true">{p.mark}</span>}
   <span className="px-art-id">PROJECT / {p.id}</span>
   <span className="px-art-tag">{p.tag}</span>
  </Link>
  <div className="px-card-body"><div className="px-card-meta"><span>{maturityLabels[p.status]}</span><span>{p.source}</span></div><h3><Link to={p.path}>{p.title} <span aria-hidden="true">↗</span></Link></h3><p className="px-subtitle">{p.subtitle}</p><p>{p.description}</p><div className="px-tech">{p.skills.map(s=><span key={s}>{s}</span>)}</div><Link className="px-card-link" to={p.path}>{p.showcase?'Read engineering case study':'Explore project'} <span aria-hidden="true">→</span></Link></div>
 </article>
}
export default function ProjectExplorer(){
 const [params,setParams]=useSearchParams();
 const filters=normalizeFilters({query:params.get('q')||'',category:params.get('category')||'all',status:params.get('status')||'all',sort:params.get('sort')||'featured'});
 const visible=filterProjects(filters);
 const isFiltered=Boolean(filters.query.trim())||filters.category!=='all'||filters.status!=='all';
 function change(key,value){setParams(old=>{const next=new URLSearchParams(old);if(!value||value==='all'||(key==='sort'&&value==='featured'))next.delete(key);else next.set(key,value);return next},{replace:true})}
 function reset(){setParams(old=>{const next=new URLSearchParams(old);for(const key of ['q','category','status','sort'])next.delete(key);return next},{replace:true})}
 const counts=categories.map(category=>[category,catalogue.filter(p=>p.category===category).length]);
 return <section className="section wrap px" id="work">
  <header className="px-heading"><small>02 / ENGINEERING ARCHIVE</small><h1>Project Explorer<span>.</span></h1><p>Explore the systems I have built, from applied intelligence to full-stack software and embedded research. Each entry identifies its current documented maturity.</p><div className="px-summary"><div><strong>{String(catalogue.length).padStart(2,'0')}</strong><span>Projects</span></div><div><strong>{String(categories.length).padStart(2,'0')}</strong><span>Engineering domains</span></div><div><strong>{String(catalogue.filter(p=>p.showcase).length).padStart(2,'0')}</strong><span>Technical case studies</span></div></div></header>
  <section className="px-featured"><div className="px-section-heading"><div><small>01 / FLAGSHIP WORK</small><h2>Featured engineering.</h2></div><span>Selected case studies</span></div><div className="px-featured-grid">{featuredProjects.map(p=><Link key={p.id} to={p.path} className={'px-featured-card px-feature-'+p.artwork}><div><small>{p.tag}</small><h3>{p.title} <span aria-hidden="true">↗</span></h3><p>{maturityLabels[p.status]}</p></div><span className="px-feature-mark" aria-hidden="true">{p.mark}</span></Link>)}</div></section>
  <section className="px-catalogue"><div className="px-section-heading"><div><small>02 / COMPLETE CATALOGUE</small><h2>Find a project.</h2></div><span role="status" aria-live="polite">{visible.length} of {catalogue.length} projects</span></div>
   <div className="px-controls"><label className="px-search"><span>Search projects and technologies</span><input type="search" placeholder="Try Python, WebGL or PostgreSQL…" maxLength={120} value={filters.query} onChange={e=>change('q',e.target.value)}/></label><label>Maturity<select value={filters.status} onChange={e=>change('status',e.target.value)}><option value="all">All stages</option>{Object.entries(maturityLabels).map(([value,label])=><option key={value} value={value}>{label}</option>)}</select></label><label>Sort<select value={filters.sort} onChange={e=>change('sort',e.target.value)}><option value="featured">Featured first</option><option value="name">Name A–Z</option></select></label></div>
   <div className="px-filters" role="group" aria-label="Engineering domain">{[['all',catalogue.length],...counts].map(([category,count])=><button type="button" key={category} aria-pressed={filters.category===category} onClick={()=>change('category',category)}>{category==='all'?'All work':category}<span>{count}</span></button>)}<button type="button" className="px-reset" onClick={reset}>Reset filters</button></div>
   {visible.length===0?<div className="px-empty"><h3>No matching projects.</h3><p>Try a different technology, engineering domain or maturity stage.</p><button className="btn btn-outline" onClick={reset}>Clear filters</button></div>:isFiltered||filters.sort==='name'?<div className="px-grid">{visible.map(p=><ProjectCard key={p.id} project={p}/>)}</div>:categories.map(category=><section className="px-domain" key={category}><h3>{category} <span> / {counts.find(x=>x[0]===category)[1]}</span></h3><div className="px-grid">{visible.filter(p=>p.category===category).map(p=><ProjectCard key={p.id} project={p}/>)}</div></section>)}
  </section><footer className="px-foot"><p>Project maturity reflects documented checkpoints, not an assertion of production readiness. Some repositories are private or not yet linked.</p><Link className="project-link" to="/contact">Discuss a project →</Link></footer>
 </section>
}
