import {useFloatingPanel} from './useFloatingPanel.js';
import {unlock} from './discoveries.js';
import React,{useEffect,useRef,useState} from 'react';
import {RadioEngine,tracks} from './radio-engine.js';
import './radio.css';
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem('ryoku-radio-'+k))??f}catch{return f}};
const save=(k,v)=>{try{localStorage.setItem('ryoku-radio-'+k,JSON.stringify(v))}catch{}};
const fmt=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
export default function RyokuRadio(){
const panel=useFloatingPanel('radio'),{open,setOpen}=panel;
const [index,setIndex]=useState(()=>Math.max(0,Math.min(3,Number(read('track',0))||0))),[volume,setVolume]=useState(()=>Math.max(0,Math.min(1,Number(read('volume',.65))||0))),[playing,setPlaying]=useState(false),[busy,setBusy]=useState(false),[position,setPosition]=useState(0),[error,setError]=useState('');
const engine=useRef(null),canvas=useRef(null),request=useRef(0),state=useRef({});if(!engine.current)engine.current=new RadioEngine();const e=engine.current;state.current={index,playing,position,busy,volume};
const track=tracks[index];
async function start(i=index,p=position){const id=++request.current;setBusy(true);setError('');e.pause();e.setVolume(state.current.volume);setPlaying(false);setIndex(i);setPosition(p);try{const ok=await e.play(i,p);if(ok&&id===request.current){setPlaying(true);unlock('radio');}}catch(err){if(id===request.current)setError('Audio could not start. Tap play to retry.');}finally{if(id===request.current)setBusy(false);}}
function pause(){++request.current;e.pause();setPosition(e.time);setPlaying(false);setBusy(false);}
function toggle(){if(state.current.playing||state.current.busy)pause();else start(state.current.index,state.current.position>=tracks[state.current.index].duration?0:state.current.position);}
function skip(d){const s=state.current,i=(s.index+d+tracks.length)%tracks.length;if(s.playing||s.busy)start(i,0);else{setIndex(i);setPosition(0);}}
function seek(v){if(state.current.playing||state.current.busy)start(state.current.index,v);else setPosition(v);}
useEffect(()=>{save('volume',volume);e.setVolume(volume)},[volume]);
useEffect(()=>save('track',index),[index]);
useEffect(()=>()=>{++request.current;e.dispose()},[]);
useEffect(()=>{
 if(!playing)return;
 let raf=0,last=-Infinity;
 const frame=t=>{raf=0;if(document.hidden||!e.playing)return;raf=requestAnimationFrame(frame);if(t-last<48)return;last=t;
 const bins=e.spectrum(),c=canvas.current;
 if(c&&document.documentElement.dataset.motion!=='reduce'){const ctx=c.getContext('2d');if(ctx){const w=c.width,h=c.height;ctx.clearRect(0,0,w,h);ctx.fillStyle=document.documentElement.dataset.theme==='light'?'#347799':'#d4aa64';for(let i=0;i<40;i++){const bar=bins?Math.max(2,bins[Math.floor(i*1.6)]/255*(h-3)):2;ctx.globalAlpha=.45+.55*(1-i/40);ctx.fillRect(i*w/40,(h-bar)/2,w/40-2,bar)}ctx.globalAlpha=1}}
 };
 const visibility=()=>{cancelAnimationFrame(raf);raf=0;if(!document.hidden&&e.playing)raf=requestAnimationFrame(frame)};
 const timer=setInterval(()=>{if(!e.playing)return;setPosition(e.time);if(e.time>=tracks[e.index].duration)start((e.index+1)%tracks.length,0)},500);
 document.addEventListener('visibilitychange',visibility);visibility();
 return()=>{cancelAnimationFrame(raf);clearInterval(timer);document.removeEventListener('visibilitychange',visibility)};
},[playing,index]);
useEffect(()=>{const command=ev=>{switch(ev.detail){case 'play':if(!state.current.playing&&!state.current.busy)start(state.current.index,state.current.position);break;case 'pause':pause();break;case 'next':skip(1);break;case 'prev':skip(-1);break;case 'open':setOpen(true);break;case 'close':setOpen(false);break;case 'toggle':toggle();break;}};window.addEventListener('portfolio:music',command);return()=>window.removeEventListener('portfolio:music',command);},[]);
useEffect(()=>{if(!('mediaSession'in navigator))return;try{navigator.mediaSession.metadata=new MediaMetadata({title:track.name,artist:'Ryoku Radio',album:'The Elemental Collection'});navigator.mediaSession.playbackState=playing?'playing':'paused';for(const [action,fn] of Object.entries({play:()=>start(state.current.index,state.current.position),pause, nexttrack:()=>skip(1),previoustrack:()=>skip(-1),seekto:d=>seek(Math.min(tracks[state.current.index].duration,d.seekTime||0))})){try{navigator.mediaSession.setActionHandler(action,fn)}catch{}}}catch{}return()=>{for(const action of ['play','pause','nexttrack','previoustrack','seekto'])try{navigator.mediaSession.setActionHandler(action,null)}catch{}}},[index,playing]);
return <aside ref={panel.root} className="ryoku-radio" aria-label="Ryoku Radio"><button ref={panel.trigger} aria-controls="radio-panel" className="radio-launch" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-label={open?'Close Ryoku Radio':'Open Ryoku Radio'}><span className={'radio-disc '+(playing?'spinning':'')}>◉</span><span>RYOKU RADIO</span><span className="radio-indicator">{playing?'Ⅱ':open?'−':'+'}</span></button>{open&&<section id="radio-panel" className="radio-panel" aria-label="Radio controls"><header><span>龍 / RYOKU RADIO</span><button onClick={panel.close} aria-label="Collapse radio">−</button></header><div className="radio-now"><div className={'radio-cover cover-'+index} aria-hidden="true"><span>龍</span><i/></div><div className="radio-track"><small>THE ELEMENTAL COLLECTION</small><h3>{track.name}</h3><p>{track.type}</p><canvas ref={canvas} width="240" height="36" aria-label="Live audio spectrum"/></div></div><input className="radio-range" type="range" min="0" max={track.duration} step="1" value={Math.floor(position)} onChange={ev=>setPosition(+ev.target.value)} onPointerUp={ev=>seek(+ev.currentTarget.value)} onKeyUp={ev=>{if(['ArrowLeft','ArrowRight','Home','End','PageUp','PageDown'].includes(ev.key))seek(+ev.currentTarget.value)}} aria-label="Playback position"/><div className="radio-times"><span>{fmt(position)}</span><span>{fmt(track.duration)}</span></div><div className="radio-controls"><button onClick={()=>skip(-1)} aria-label="Previous track">⏮</button><button className="radio-play" onClick={toggle} aria-label={busy?'Cancel loading':playing?'Pause':'Play'}>{busy?'…':playing?'Ⅱ':'▶'}</button><button onClick={()=>skip(1)} aria-label="Next track">⏭</button></div><div className="radio-volume"><button onClick={()=>setVolume(v=>v?0:.65)} aria-label={volume?'Mute':'Unmute'}>{volume?'◖))':'◖×'}</button><input type="range" min="0" max="1" step=".01" value={volume} onChange={ev=>setVolume(+ev.target.value)} aria-label="Volume"/><span>{Math.round(volume*100)}%</span></div>{error&&<p role="alert" className="radio-error">{error}</p>}<div className="radio-list"><small>ORIGINAL PROCEDURAL AMBIENT</small>{tracks.map((tr,i)=><button key={tr.name} aria-current={i===index?'true':undefined} onClick={()=>start(i,0)}><span>{i===index&&playing?'♫':'♪'}</span><span><strong>{tr.name}</strong><small>{tr.type}</small></span><span>{fmt(tr.duration)}</span></button>)}</div><footer>Locally synthesized · No streaming service</footer></section>}</aside>;
}
