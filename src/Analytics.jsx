import React,{useEffect,useState} from 'react';
import {Link} from 'react-router-dom';
import './analytics.css';
import {hostedAnalytics,visitsEndpoint,analyticsRequestOptions} from './analytics-client.js';
const number=n=>new Intl.NumberFormat('en-IN').format(n);
const dateLabel=date=>new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'));
function Metric({label,value,note}){return <article className="analytics-metric"><span>{label}</span><strong>{value}</strong><small>{note}</small></article>}
function AnalyticsReport({data}){
  const [selected,setSelected]=useState(null);
  const peak=Math.max(0,...data.days.map(d=>d.count));
  const day=data.days.find(d=>d.date===selected)||data.days.at(-1);
  const change=data.previousTotal?((data.total-data.previousTotal)/data.previousTotal*100):null;
  return <>
    <div className="analytics-metrics">
      <Metric label="Recorded page views" value={number(data.total)} note={'Last '+data.range+' days'}/>
      <Metric label="Daily average" value={(data.total/data.range).toFixed(1)} note="Including zero-view days"/>
      <Metric label="Peak day" value={number(peak)} note={peak?dateLabel(data.days.find(d=>d.count===peak).date):'No recorded activity'}/>
      <Metric label="All-time views" value={number(data.allTime)} note="Since tracking began on this host"/>
    </div>
    <article className="analytics-panel">
      <div className="analytics-panel-header"><div><span className="section-label">01 / TRAFFIC</span><h2>Activity over time</h2></div><div className="analytics-comparison"><strong>{change===null?'—':(change>0?'+':'')+change.toFixed(1)+'%'}</strong><small>{change===null?'No previous-period baseline':'vs. previous '+data.range+' days'}</small></div></div>
      <div className="analytics-selected" aria-live="polite"><span>{dateLabel(day.date)}</span><strong>{number(day.count)} {day.count===1?'view':'views'}</strong></div>
      <div className="analytics-chart" style={{gridTemplateColumns:'repeat('+data.days.length+',minmax(0,1fr))'}} aria-label="Daily page views; select a bar for its value">{data.days.map(d=><button className={'analytics-bar'+(d.date===day.date?' selected':'')} key={d.date} type="button" aria-label={dateLabel(d.date)+': '+d.count+' views'} aria-pressed={d.date===day.date} onFocus={()=>setSelected(d.date)} onClick={()=>setSelected(d.date)} title={dateLabel(d.date)+': '+d.count}><span style={{height:d.count?Math.max(2,d.count/Math.max(1,peak)*100)+'%':'2px'}}/></button>)}</div>
      <div className="analytics-axis"><span>{dateLabel(data.days[0].date)}</span><span>{dateLabel(data.days[Math.floor(data.days.length/2)].date)}</span><span>{dateLabel(data.days.at(-1).date)}</span></div>
      <p className="analytics-caption">{data.activeDays} active days · UTC calendar dates · Current day may be incomplete.</p>
      <details className="analytics-table"><summary>View daily data</summary><div><table><thead><tr><th scope="col">Date (UTC)</th><th scope="col">Page views</th></tr></thead><tbody>{data.days.map(d=><tr key={d.date}><td>{d.date}</td><td>{number(d.count)}</td></tr>)}</tbody></table></div></details>
    </article>
    <article className="analytics-panel"><div className="analytics-panel-header"><div><span className="section-label">02 / CONTENT</span><h2>Most viewed pages</h2></div><small>{number(data.attributed)} attributed views</small></div>
      {data.pages.length?<div className="analytics-pages">{data.pages.map(p=><div key={p.page}><div><span>{p.page}</span><strong>{number(p.count)}</strong></div><div className="analytics-track"><span style={{width:(100*p.count/Math.max(1,data.attributed))+'%'}}/></div><small>{(100*p.count/Math.max(1,data.attributed)).toFixed(1)}% of attributed views</small></div>)}</div>:<p className="analytics-caption">No page-level activity has been recorded in this period.</p>}
      {data.unattributed>0&&<p className="analytics-caption">{number(data.unattributed)} earlier views have no page attribution. They are included in totals, not in page rankings.</p>}
    </article>
  </>
}
export default function Analytics(){
  const [range,setRange]=useState(30),[revision,refresh]=useState(0),[result,setResult]=useState(null);
  useEffect(()=>{const controller=new AbortController();fetch(visitsEndpoint+'?range='+range,{...analyticsRequestOptions,signal:controller.signal,cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Analytics request failed');return r.json()}).then(data=>{if(!controller.signal.aborted)setResult({range,revision,data})}).catch(e=>{if(e.name!=='AbortError')setResult({range,revision,error:true})});return()=>controller.abort()},[range,revision]);
  const current=result?.range===range&&result?.revision===revision?result:null;
  return <section className="section wrap analytics-page"><Link to="/" className="project-link">← Home</Link><header className="analytics-header"><span className="section-label">PORTFOLIO / OBSERVATORY</span><h1>Analytics<span>.</span></h1><p>Measured activity, not estimated reach. Explore how this portfolio is being viewed.</p></header><div className="analytics-controls"><div role="group" aria-label="Reporting period">{[7,30,90].map(n=><button key={n} type="button" aria-pressed={range===n} onClick={()=>setRange(n)}>{n} days</button>)}</div><button type="button" className="btn btn-outline" onClick={()=>refresh(x=>x+1)}>Refresh ↻</button></div>
  {!current?<div className="analytics-panel" role="status">Loading recorded activity…</div>:current.error?<div className="analytics-panel" role="alert"><h2>Analytics unavailable.</h2><p>The analytics service could not be reached. Please refresh later.</p></div>:<AnalyticsReport key={range+':'+revision} data={current.data}/>}
  <aside className="analytics-privacy"><span className="section-label">PRIVACY / METHODOLOGY</span><h2>Aggregate counts only.</h2><p>Tracking stores calendar dates, counts and predefined page categories. No visitor identifiers, cookies, IP addresses, query strings or referrers are stored by the analytics module. {hostedAnalytics?'Public counts begin when the cloud service is activated; past local data is not imported. Counts may miss blocked requests, include bots and repeat visits, or be limited by service quotas. Cloudflare processes network requests separately from the aggregate database.':'Counts include repeat visits, development traffic on the same storage and may include bots.'} This is not a unique visitor measurement or an audited traffic service.</p></aside></section>
}
