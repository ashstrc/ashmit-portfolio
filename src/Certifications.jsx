import React,{useEffect,useRef,useState} from 'react';
import {Link} from 'react-router-dom';
import {certificates,categories,certificatePath,formatCertificateDate} from './certificates-data.js';
import './certifications.css';

function CertificateCard({item,onOpen}){
  const [status,setStatus]=useState('loading');
  return <article className="credential-card">
    <button className="credential-image" type="button" onClick={()=>onOpen(item)} aria-label={'View '+item.title} disabled={status!=='ready'}>
      {status!=='missing'&&<img src={certificatePath(item.id,'webp')} alt={item.title+' completion certificate issued by '+item.issuer} loading="lazy" decoding="async" onLoad={()=>setStatus('ready')} onError={()=>setStatus('missing')}/>}
      {status!=='ready'&&<span className="credential-placeholder">{status==='loading'?'Loading document…':'Preview not uploaded'}</span>}
      {status==='ready'&&<span className="credential-zoom" aria-hidden="true">↗</span>}
    </button>
    <div className="credential-body">
      <div className="credential-meta"><span>{item.issuer}</span><span>{item.category}</span></div>
      <h2>{item.title}</h2><p>{item.description}</p>
      <div className="credential-details"><span>{formatCertificateDate(item.date)}</span>{item.hours&&<span>{item.hours} hours</span>}</div>
      <div className="credential-actions">
        <button type="button" className="btn btn-outline" onClick={()=>onOpen(item)} disabled={status!=='ready'}>View certificate ↗</button>
        {item.credentialUrl&&<a className="credential-issuer-link" href={item.credentialUrl} target="_blank" rel="noopener noreferrer">Issuer link ↗</a>}
      </div>
    </div>
  </article>
}

function CertificateViewer({item,onClose}){
  const dialog=useRef(null);
  const [pdf,setPdf]=useState('loading');
  const [previewError,setPreviewError]=useState(false);
  useEffect(()=>{
    const el=dialog.current;
    if(!el.open)el.showModal();
    const controller=new AbortController();
    fetch(certificatePath(item.id,'pdf'),{method:'HEAD',signal:controller.signal})
      .then(r=>setPdf(r.ok&&r.headers.get('content-type')?.includes('application/pdf')?'ready':'missing'))
      .catch(e=>{if(e.name!=='AbortError')setPdf('missing')});
    return ()=>{controller.abort();if(el.open)el.close()};
  },[item.id]);
  return <dialog className="credential-viewer" ref={dialog} onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} aria-labelledby="credential-viewer-title">
    <div className="credential-viewer-inner">
      <header><div><span className="section-label">{item.issuer} / {item.type}</span><h2 id="credential-viewer-title">{item.title}</h2></div><button type="button" onClick={onClose} aria-label="Close certificate" autoFocus>×</button></header>
      {previewError?<p role="status">Preview unavailable.</p>:<img decoding="async" className="credential-full-image" src={certificatePath(item.id,'webp')} alt={item.title+' certificate'} onError={()=>setPreviewError(true)}/>}
      <div className="credential-viewer-details"><p>{formatCertificateDate(item.date)}{item.hours?' · '+item.hours+' hours':''}</p>{item.credentialId&&<p>Credential ID: <span>{item.credentialId}</span></p>}{item.instructor&&<p>Instructor: {item.instructor}</p>}</div>
      <footer className="credential-actions">{pdf==='ready'?<><a className="btn btn-primary" href={certificatePath(item.id,'pdf')} download={item.id+'.pdf'}>Download PDF ↓</a><a className="btn btn-outline" href={certificatePath(item.id,'pdf')} target="_blank" rel="noopener noreferrer">Open original ↗</a></>:<span role="status">{pdf==='loading'?'Checking PDF…':'Original PDF unavailable.'}</span>}{item.credentialUrl&&<a href={item.credentialUrl} target="_blank" rel="noopener noreferrer">Issuer credential link ↗</a>}</footer>
    </div>
  </dialog>
}

export default function Certifications(){
  const [filter,setFilter]=useState('All');
  const [selected,setSelected]=useState(null);
  const shown=certificates.filter(c=>filter==='All'||c.category===filter);
  const issuers=new Set(certificates.map(c=>c.issuer)).size;
  return <section className="section wrap credentials-page">
    <Link to="/" className="project-link">← Home</Link>
    <header className="credentials-header"><div><span className="section-label">LEARNING / RECOGNITION</span><h1>Credentials<span>.</span></h1><p>A growing archive of professional learning and engineering achievements.</p></div><div className="credential-stats"><div><strong>{certificates.length.toString().padStart(2,'0')}</strong><span>Credentials</span></div><div><strong>{issuers.toString().padStart(2,'0')}</strong><span>Issuers</span></div></div></header>
    <nav className="credential-filters" aria-label="Filter credentials">{categories.map(category=><button key={category} type="button" aria-pressed={category===filter} onClick={()=>setFilter(category)}>{category}<span>{category==='All'?certificates.length:certificates.filter(c=>c.category===category).length}</span></button>)}</nav>
    <div className="credential-count" role="status">{shown.length} {shown.length===1?'credential':'credentials'} displayed</div>
    {shown.length?<div className="credential-grid">{shown.map(item=><CertificateCard key={item.id} item={item} onOpen={setSelected}/>)}</div>:<div className="credential-empty"><h2>Archive in progress.</h2><p>Documents in this category have not been added yet.</p><button className="btn btn-outline" type="button" onClick={()=>setFilter('All')}>View all credentials</button></div>}
    <p className="credential-note">Course completion records are based on supplied certificates. Issuer links, when printed on the document, are provided for independent checking. They are not independently verified here.</p>
    {selected&&<CertificateViewer key={selected.id} item={selected} onClose={()=>setSelected(null)}/>}
  </section>
}
