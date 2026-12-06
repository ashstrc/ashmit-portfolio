import React,{useEffect,useLayoutEffect,useRef} from 'react';
import {useLocation} from 'react-router-dom';
import './signature-motion.css';
const targets=['.hero-content > .eyebrow','.hero-content > h1','.hero-content > .editorial-role','.hero-content > .hero-text','.hero-content > .hero-actions','.hero-visual','.section-heading','.profile-identity .profile-portrait','.profile-identity .profile-intro-copy','.profile-chapter','.profile-manifesto-title','.profile-principles','.profile-workspace-copy','.profile-interests','.evo-heading','.evo-feature','.universe-heading','.lab-heading','.detail-heading','.detail-overview','.journal-home-link','.editorial-project-body','.timeline-item'].join(',');
export default function SignatureMotion(){
 const {pathname}=useLocation(),veil=useRef(null),last=useRef(pathname);
 useLayoutEffect(()=>{const main=document.getElementById('main-content'),el=veil.current;if(!main||!el)return;const reduce=matchMedia('(prefers-reduced-motion: reduce)'),changed=last.current!==pathname;last.current=pathname;let observer,timeout,animation;const pending=new Set();
 function reveal(node){node.classList.remove('signature-pending');pending.delete(node);observer?.unobserve(node);}
 function clear(){observer?.disconnect();pending.forEach(n=>n.classList.remove('signature-pending'));pending.clear();main.classList.remove('signature-route-enter');el.classList.remove('signature-sweep');animation?.cancel();clearTimeout(timeout);}
 if(reduce.matches)return clear;
 if(changed&&!document.hidden){
  el.dataset.element=document.documentElement.dataset.theme==='light'?'water':'thunder';el.classList.remove('signature-sweep');void el.offsetWidth;el.classList.add('signature-sweep');
  if(typeof main.animate==='function')animation=main.animate([{opacity:.55},{opacity:1}],{duration:300,easing:'cubic-bezier(.2,.75,.25,1)'});
  timeout=setTimeout(()=>el.classList.remove('signature-sweep'),620);
 }
 if('IntersectionObserver' in window){observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting)reveal(entry.target);},{threshold:.06,rootMargin:'0px 0px 25px 0px'});const nodes=[...main.querySelectorAll(targets)];for(const node of nodes){const b=node.getBoundingClientRect();if(b.top<innerHeight+80||b.height>innerHeight*1.25||b.height===0)continue;node.classList.add('signature-reveal','signature-pending');pending.add(node);observer.observe(node);}}
 function onFind(){pending.forEach(reveal);}
 function onFocus(e){for(const n of pending)if(n.contains(e.target))reveal(n);}
 function onReduce(){if(reduce.matches)clear();}
 main.addEventListener('focusin',onFocus);window.addEventListener('beforeprint',onFind);reduce.addEventListener?.('change',onReduce);
 return()=>{main.removeEventListener('focusin',onFocus);window.removeEventListener('beforeprint',onFind);reduce.removeEventListener?.('change',onReduce);clear();};
 },[pathname]);
 useEffect(()=>{const main=document.getElementById('main-content');if(!main)return;let frame=0;const update=()=>{frame=0;const max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--signature-progress',String(max>0?Math.min(1,Math.max(0,scrollY/max)):0));};const schedule=()=>{if(!frame)frame=requestAnimationFrame(update);};const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(schedule):null;ro?.observe(main);window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});schedule();return()=>{cancelAnimationFrame(frame);ro?.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);document.documentElement.style.removeProperty('--signature-progress');};},[pathname]);
 return <><div className="signature-transition" ref={veil} aria-hidden="true"><i/><i/><i/></div><div className="signature-progress" aria-hidden="true"/></>;
}
