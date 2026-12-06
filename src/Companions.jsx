import {useFloatingPanel,useCompactLayout} from './useFloatingPanel.js';
import {record,snapshot} from './discoveries.js';
import React,{useEffect,useRef,useState} from 'react';
import './companions.css';
import RestingCompanion from './RestingCompanion.jsx';
import {radioSignal} from './radio-engine.js';
const names={kuro:'Kuro',kitsune:'Kitsune',dev:'Chibi Dev',all:'Party mode',none:'Off'};
const traits={
kuro:{speed:118,rest:4500,sleep:12000,color:'#bca1f7',intro:'Quiet observer · professional napper',messages:['Mrrp.','Five more minutes…','You have been approved.','I own this terminal.']},
kitsune:{speed:185,rest:7200,sleep:30000,color:'#8ce5ee',intro:'Curious spirit · explorer',messages:['A little magic for your journey.','Follow the light.','I found a new path!','The night is full of secrets.']},
dev:{speed:142,rest:3800,sleep:45000,color:'#a0d8b2',intro:'Focused builder · headphone enthusiast',messages:['It works on my machine.','One more commit.','Nice stack!','Coffee? Then code.']}
};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export default function Companions(){
const compact=useCompactLayout(),panel=useFloatingPanel('companions'),{open,setOpen}=panel;
const [choice,setChoice]=useState(()=>{try{const v=localStorage.getItem('aurora-pet');return Object.hasOwn(names,v)?v:'kuro'}catch{return 'kuro'}}),[message,setMessage]=useState(null);
const nodes=useRef([]),actions=useRef({}),messageTimer=useRef(0),lastTalk=useRef(0),conversation=useRef(null);
const pets=choice==='all'?['kuro','kitsune','dev']:traits[choice]?[choice]:[];
function speak(kind,text){clearTimeout(messageTimer.current);setMessage({kind,text});messageTimer.current=setTimeout(()=>setMessage(null),3300);}
function greet(kind){const tr=traits[kind];if(!tr)return;conversation.current=null;actions.current[kind]=performance.now();const first=!snapshot().spirits.includes(kind);record('spirits',kind);const secret={kuro:'The shell has a secret. Try my name.',kitsune:'The old games remember a hidden path.',dev:'There is a sanctuary beyond the terminal.'};speak(kind,first?secret[kind]:tr.messages[Math.floor(Math.random()*tr.messages.length)]);}
useEffect(()=>{const summon=e=>{if(Object.prototype.hasOwnProperty.call(names,e.detail))setChoice(e.detail);};window.addEventListener('portfolio:companion',summon);return()=>{window.removeEventListener('portfolio:companion',summon);clearTimeout(messageTimer.current)}},[]);
useEffect(()=>{try{localStorage.setItem('aurora-pet',choice)}catch{}clearTimeout(messageTimer.current);conversation.current=null;setMessage(null);},[choice]);
useEffect(()=>{
if(choice==='none'||compact)return;
const coarse=matchMedia('(pointer:coarse)'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
let raf=0,previous=0,last=performance.now(),target={x:innerWidth*.5,y:innerHeight*.65},nextSocial=last+20000;
const pos=pets.map((kind,i)=>({kind,x:Math.max(35,innerWidth-70-i*66),y:innerHeight-110,dir:-1,speed:0,running:false,pose:'stand'}));
const move=e=>{if(e.pointerType==='touch'||e.target.closest?.('.pet-touch,.pet-settings'))return;target={x:e.clientX,y:e.clientY};last=performance.now();};
function tick(t){
const dt=previous?Math.min((t-previous)/1000,.05):0;previous=t;
const mobile=coarse.matches||reduced.matches;
const quiet=radioSignal.playing&&radioSignal.index===3;
const music=radioSignal.playing&&!reduced.matches;
const kuro=pos.find(p=>p.kind==='kuro');
const gathering=t-last>2800;
const quietGroup=gathering&&!!kuro&&t-Math.max(last,actions.current.kuro||0)>(quiet?4500:traits.kuro.sleep);
// Keep the group near the pointer, reserving room for every companion.
const spacing=78, groupWidth=(pos.length-1)*spacing;
const anchorX=clamp(target.x-65-groupWidth/2,35,Math.max(35,innerWidth-35-groupWidth));
const anchorY=clamp(target.y+(target.y>innerHeight-150?-65:55),75,Math.max(75,innerHeight-85));
pos.forEach((p,i)=>{
const el=nodes.current[i],tr=traits[p.kind];if(!el)return;
const idle=t-Math.max(last,actions.current[p.kind]||0),react=t-(actions.current[p.kind]||-10000)<900;
const restAfter=quiet&&p.kind==='kuro'?2000:tr.rest;
const sleeping=!react&&idle>(quiet&&p.kind==='kuro'?4500:tr.sleep);
const resting=!react&&idle>restAfter;
let x=mobile?innerWidth-43-i*65:target.x-64-i*55;
let y=mobile?innerHeight-110:target.y+45+i*22;
if(!mobile&&!gathering&&p.kind==='kitsune'&&idle>1200&&!resting){x+=Math.sin(t*.0015)*34;y+=Math.cos(t*.0015)*18;}
if(!mobile&&p.kind==='dev'){x-=18;y+=12;}
if(mobile){x=innerWidth-43-i*78;y=innerHeight-125;}
else if(gathering||choice==='all'){
x=anchorX+i*spacing;y=anchorY;
}
if(mobile&&innerWidth<360)x-=5;
x=clamp(x,35,Math.max(35,innerWidth-35));y=clamp(y,48,Math.max(48,innerHeight-75));
const dx=x-p.x,dy=y-p.y,d=Math.hypot(dx,dy);
if(mobile){p.x=x;p.y=y;p.speed=0;p.running=false;}
else{const remaining=Math.max(0,d-9),desired=Math.min(tr.speed,Math.sqrt(2*260*remaining));const change=desired-p.speed;p.speed+=Math.sign(change)*Math.min(Math.abs(change),(change>0?240:340)*dt);const step=Math.min(remaining,p.speed*dt);if(d>0){p.x+=dx/d*step;p.y+=dy/d*step;}if(Math.abs(dx)>10&&step>0)p.dir=dx>0?1:-1;p.running=step>0&&p.speed>18;}
let pose=p.running?'run':react?'stand':sleeping?'sleep':(resting||quietGroup)?'rest':'stand';
const dancing=music&&!quietGroup&&!gathering&&!p.running&&!sleeping&&(p.kind==='dev'||p.kind==='kitsune')&&radioSignal.index!==3;
if(dancing)pose='stand';
p.pose=pose;
const transform='translate3d('+Math.round(p.x-35)+'px,'+Math.round(p.y-46)+'px,0) scaleX('+p.dir+')';if(el.style.transform!==transform)el.style.transform=transform;if(el.style.opacity!=='1')el.style.opacity='1';
const energy=String(dancing?Math.round(radioSignal.bass*100)/100:0);if(el.style.getPropertyValue('--pet-energy')!==energy)el.style.setProperty('--pet-energy',energy);
const flags={running:String(p.running),pose,sleep:String(pose==='sleep'),idle:String(pose==='rest'||pose==='sleep'),react:String(react),dance:String(dancing&&!react),facing:String(p.dir)};for(const [key,value] of Object.entries(flags))if(el.dataset[key]!==value)el.dataset[key]=value;
});
if(conversation.current&&t>=conversation.current.at){
const pending=conversation.current;conversation.current=null;
const a=pos.find(p=>p.kind==='kuro'),b=pos.find(p=>p.kind==='kitsune');
if(a&&b&&a.pose!=='sleep'&&!a.running&&!b.running&&Math.hypot(a.x-b.x,a.y-b.y)<180){
actions.current.kuro=t;speak('kuro',pending.reply);
}}
if(!reduced.matches&&choice==='all'&&t>nextSocial&&t-lastTalk.current>18000&&!mobile&&t-last>3500){
nextSocial=t+26000;const a=pos[0],b=pos[1];
if(!a.running&&!b.running&&b.pose!=='sleep'&&Math.hypot(a.x-b.x,a.y-b.y)<180){
lastTalk.current=t;
if(a.pose==='sleep'){speak('kitsune','Shh… Kuro is dreaming.');}
else if(a.pose==='rest'){speak('kitsune','Enjoying the quiet, Kuro?');conversation.current={at:t+3400,reply:'Mrrp. It is peaceful here.'};}
else{actions.current.kuro=t;speak('kitsune','Kuro, shall we explore?');conversation.current={at:t+3400,reply:'Lead the way.'};}
}}
raf=requestAnimationFrame(tick);
}
const visibility=()=>{cancelAnimationFrame(raf);previous=0;if(!document.hidden)raf=requestAnimationFrame(tick);};
window.addEventListener('pointermove',move,{passive:true});document.addEventListener('visibilitychange',visibility);if(!document.hidden)raf=requestAnimationFrame(tick);
return()=>{cancelAnimationFrame(raf);window.removeEventListener('pointermove',move);document.removeEventListener('visibilitychange',visibility);};
},[choice,compact]);
return <>{!compact&&<div className="pet-layer">{pets.map((p,i)=><div key={p} ref={el=>nodes.current[i]=el} className="pet" data-kind={p} style={{'--sprite':'url(/'+p+'.webp)','--pet-color':traits[p].color}}><button className="pet-touch" aria-label={'Greet '+names[p]} onClick={()=>greet(p)}><i/><RestingCompanion kind={p}/><span className="pet-idle-mark"/></button>{message?.kind===p&&<span className="pet-dialogue" role="status">{message.text}</span>}<span className="pet-aura" aria-hidden="true"/></div>)}</div>}<div ref={panel.root} className="pet-settings"><button ref={panel.trigger} aria-controls="companion-panel" aria-label="Companion settings" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>🐾</button>{open&&<div id="companion-panel" className="pet-menu" aria-label="Companion controls"><div className="pet-menu-head"><strong>Spirit companions</strong><button type="button" onClick={panel.close} aria-label="Close companions">×</button></div>{Object.entries(names).map(([id,label])=><button key={id} aria-pressed={choice===id} onClick={()=>{setChoice(id);if(!compact)setOpen(false)}}><span>{label}{choice===id?' ✓':''}</span>{traits[id]&&<small>{traits[id].intro}</small>}</button>)}{compact?<><div className="mobile-pet-greetings">{pets.map(p=><button type="button" key={p} onClick={()=>greet(p)} aria-label={'Greet '+names[p]}><i aria-hidden="true" style={{backgroundImage:'url(/'+p+'.webp)'}}/><span>{names[p]}</span></button>)}</div>{message&&<p className="mobile-pet-message" role="status">{message.text}</p>}<small>Choose a companion, then tap to greet.</small></>:<small>Tap a companion to greet them.</small>}</div>}</div></>;
}
