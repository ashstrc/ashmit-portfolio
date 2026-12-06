import React,{useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import {activityRepos,normalizeActivity,recentActivity,building,professional,spaces} from './home-hub-data.js';
import './home-hub.css';
const stack=['Python','React','Node.js','FastAPI','PostgreSQL','Docker','Git','Linux','FAISS','Ollama','MongoDB'];
const paths={file:'M6 3h8l4 4v14H6z M14 3v5h4 M9 13h6 M9 17h6',award:'M12 3l3 2 4 1v5l-2 4-5 2-5-2-2-4V6l4-1z M9 16l-2 5 5-2 5 2-2-5',chart:'M3 3v18h18 M7 16v-4 M12 16V7 M17 16v-7',lab:'M9 3h6 M10 3v7l-6 9q-1 2 2 2h12q3 0 2-2l-6-9V3 M7 15h10',layers:'M12 3l10 5-10 5L2 8z M2 12l10 5 10-5 M2 16l10 5 10-5',book:'M3 4h6q3 0 3 3v14q0-3-3-3H3z M21 4h-6q-3 0-3 3v14q0-3 3-3h6z',message:'M3 4h18v12H9l-6 5z M7 8h10 M7 12h7'};
function Glyph({name}){return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>}
let cached=null;
function GitHubActivity(){
 const [attempt,retry]=useState(0),[result,setResult]=useState(()=>cached&&Date.now()-cached.time<300000?cached:null);
 useEffect(()=>{
   if(attempt===0&&cached&&Date.now()-cached.time<300000)return;
   const controller=new AbortController();let active=true;
   const timer=setTimeout(()=>controller.abort(),8000);
   Promise.allSettled(activityRepos.map(repo=>fetch('https://api.github.com/repos/ashstrc/'+repo+'/commits?per_page=5',{signal:controller.signal,headers:{Accept:'application/vnd.github+json'}}).then(r=>{if(!r.ok)throw Error('GitHub request failed');return r.json()}).then(items=>normalizeActivity(repo,items)))).then(results=>{
      clearTimeout(timer);if(!active)return;
      const good=results.filter(x=>x.status==='fulfilled');
      const next={events:recentActivity(good.map(x=>x.value)),partial:good.length<results.length,failed:!good.length,time:Date.now()};
      if(!next.partial)cached=next;setResult(next);
   });
   return()=>{active=false;clearTimeout(timer);controller.abort()};
 },[attempt]);
 return <article className="hub-panel hub-activity">
   <header className="hub-card-head"><div><span className="hub-kicker">01 / PUBLIC REPOSITORIES</span><h3>GitHub activity.</h3></div><a className="hub-arrow-link" href="https://github.com/ashstrc" target="_blank" rel="noopener noreferrer" aria-label="Open GitHub profile">↗</a></header>
   <p className="hub-note">Recent commits from Midnight Aurora and DocuMind-AI. Repository activity, not a personal contribution count.</p>
   {!result?<p role="status" className="hub-loading">Loading repository activity…</p>:result.events.length?<div className="hub-events">{result.events.map(e=><a className="hub-event" key={e.id} href={e.url} target="_blank" rel="noopener noreferrer"><span className="hub-event-dot" aria-hidden="true"/><div><span className="hub-event-meta">{e.repo} · <time dateTime={e.date}>{new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'}).format(new Date(e.date))}</time></span><strong>{e.title}</strong></div><span aria-hidden="true">↗</span></a>)}</div>:<p className="hub-loading">{result.failed?'GitHub activity is temporarily unavailable.':'No recent commits returned.'}</p>}
   {result?.partial&&<p className="hub-note" role="status">Some repository data could not be loaded. <button className="hub-retry" onClick={()=>{setResult(null);retry(n=>n+1)}} type="button">Retry</button></p>}
   <footer className="hub-card-footer"><span>Source: public GitHub API</span><Link to="/journal">Developer’s Log →</Link></footer>
 </article>
}
export default function HomeHub(){return <div className="wrap home-hub">
  <section className="hub-section" aria-labelledby="hub-workbench">
    <div className="hub-section-head"><div><span className="section-label">WORKBENCH / 01</span><h2 id="hub-workbench">Always building<span>.</span></h2><p>Current work, development milestones and the tools behind them.</p></div></div>
    <div className="hub-stack" aria-label="Technology stack">{stack.map(t=><span key={t}><i aria-hidden="true"/> {t}</span>)}</div>
    <div className="hub-work-grid"><GitHubActivity/><article className="hub-panel hub-building"><header className="hub-card-head"><div><span className="hub-kicker">02 / PROJECT STATUS</span><h3>On the workbench.</h3></div></header><div className="hub-building-list">{building.map(p=><Link key={p.name} to={p.route}><div className="hub-building-status"><i className={p.active?'active':''} aria-hidden="true"/>{p.label}</div><div className="hub-building-title"><strong>{p.name}</strong><span aria-hidden="true">↗</span></div><p>{p.note}</p></Link>)}</div></article></div>
  </section>
  <section className="hub-section" aria-labelledby="hub-profile"><div className="hub-section-head"><div><span className="section-label">PROFILE / 02</span><h2 id="hub-profile">Professional profile<span>.</span></h2><p>Experience, learning and the measurable footprint of this site.</p></div></div><div className="hub-professional">{professional.map(p=><Link className="hub-link-card" key={p.route} to={p.route}><div className="hub-link-top"><span className="hub-glyph"><Glyph name={p.icon}/></span><span aria-hidden="true">↗</span></div><h3>{p.title}</h3><p>{p.note}</p></Link>)}</div></section>
  <section className="hub-section hub-spaces" aria-labelledby="hub-spaces"><div className="hub-section-head"><div><span className="section-label">EXPLORATION / 03</span><h2 id="hub-spaces">Beyond the code<span>.</span></h2><p>Explore the experiments and stories behind Midnight Aurora.</p></div></div><div className="hub-space-grid">{spaces.map(p=><Link className="hub-space-card" to={p.route} key={p.route}><div className="hub-space-top"><span className="hub-glyph"><Glyph name={p.icon}/></span><span className="hub-kicker">/ {p.index}</span></div><h3>{p.title}<span aria-hidden="true">↗</span></h3><p>{p.note}</p></Link>)}</div></section>
 </div>}
