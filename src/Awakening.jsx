import React,{useEffect,useLayoutEffect,useRef,useState} from 'react';
import {INTRO_DURATION,INTRO_EXIT} from './awakening-data.js';
import './awakening.css';

const particles=Array.from({length:24},(_,i)=>({x:(i*47+13)%100,y:(i*29+19)%100,size:1+(i%3),delay:-(i%7)*.41}));
function playChime(){
 // Original short synthesized cue; created only during a click.
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
  const ctx=new Audio(),master=ctx.createGain(),now=ctx.currentTime;
  master.gain.setValueAtTime(.0001,now);master.gain.exponentialRampToValueAtTime(.075,now+.04);master.gain.exponentialRampToValueAtTime(.0001,now+.5);master.connect(ctx.destination);
  const tones=[196,293.66,440].map((hz,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(hz,now);g.gain.value=1/(i+2);o.connect(g);g.connect(master);o.start(now+i*.025);o.stop(now+.55);return o});
  tones.at(-1).onended=()=>ctx.close().catch(()=>{});
  ctx.resume().catch(()=>ctx.close().catch(()=>{}));
 }catch{/* Silent entry remains available. */}
}
export default function Awakening({onDone,reduced}){
 const dialog=useRef(null),timer=useRef(null),phase=useRef('intro'),done=useRef(onDone);
 const [leaving,setLeaving]=useState(false);
 done.current=onDone;
 function finish(){
  if(phase.current==='done')return;
  phase.current='done';clearTimeout(timer.current);done.current();
 }
 function enter(sound=false){
  if(phase.current!=='intro')return;
  if(sound)playChime();
  if(reduced){finish();return}
  phase.current='exit';setLeaving(true);clearTimeout(timer.current);
  timer.current=setTimeout(finish,INTRO_EXIT);
 }
 useLayoutEffect(()=>{
  const el=dialog.current;
  try{el.showModal()}catch{finish();return}
  const preventShortcut=e=>{
   if((e.ctrlKey||e.metaKey)&&(e.key.toLowerCase()==='k'||e.key==='`')){e.preventDefault();e.stopImmediatePropagation()}
  };
  window.addEventListener('keydown',preventShortcut,true);
  return()=>{clearTimeout(timer.current);window.removeEventListener('keydown',preventShortcut,true);if(el.open)el.close()};
 },[]);
 useEffect(()=>{
  if(reduced){finish();return}
  if(phase.current!=='intro')return;
  timer.current=setTimeout(()=>enter(false),INTRO_DURATION-INTRO_EXIT);
  return()=>clearTimeout(timer.current);
 },[reduced]);
 return <dialog ref={dialog} className="awakening" data-leaving={leaving} aria-labelledby="awakening-title" aria-describedby="awakening-description" onCancel={e=>{e.preventDefault();finish()}} onClose={finish}>
  <div className="awakening-stage">
   <div className="awakening-grain" aria-hidden="true"/>
   <div className="awakening-halo" aria-hidden="true"/>
   <div className="awakening-particles" aria-hidden="true">{particles.map((p,i)=><i key={i} style={{left:p.x+'%',top:p.y+'%',width:p.size,height:p.size,animationDelay:p.delay+'s'}}/>)}</div>
   <span className="awakening-corner awakening-corner-top" aria-hidden="true">AK / 01 — THE AWAKENING</span>
   <button type="button" className="awakening-skip" autoFocus onClick={finish}>Skip intro <span aria-hidden="true">↗</span></button>
   <div className="awakening-center">
    <span className="awakening-jp" lang="ja">深夜のオーロラ</span>
    <div className="awakening-mark" aria-hidden="true">AK<span>.</span></div>
    <svg className="awakening-lightning" viewBox="0 0 720 100" fill="none" aria-hidden="true">
     <path className="awakening-bloom" d="M0 88 165 64 142 49 340 55 316 33 518 39 490 21 720 8" stroke="currentColor" strokeWidth="9"/>
     <path className="awakening-bolt" d="M0 88 165 64 142 49 340 55 316 33 518 39 490 21 720 8" stroke="currentColor" strokeWidth="1.7" pathLength="1"/>
    </svg>
    <h1 id="awakening-title">Midnight Aurora</h1>
    <p id="awakening-description">Engineering · Intelligence · Curiosity</p>
    <div className="awakening-actions"><button type="button" className="awakening-enter" onClick={()=>enter(false)}>Enter the experience <span aria-hidden="true">→</span></button><button type="button" className="awakening-sound" onClick={()=>enter(true)}>Enter with sound</button></div>
   </div>
   <div className="awakening-progress" aria-hidden="true"><i/></div>
   <div className="awakening-corner awakening-corner-bottom" aria-hidden="true">ASHMIT KUMAR / PORTFOLIO</div>
   <div className="awakening-slash" aria-hidden="true"/>
  </div>
 </dialog>;
}
