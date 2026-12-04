import React,{useRef,useState,useEffect} from 'react';
import './midnight-banner.css';
export default function MidnightBanner(){
 const [active,setActive]=useState(false);
 const timer=useRef(null), last=useRef(-Infinity);
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 function breathe(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || performance.now()-last.current<5000)return;
  last.current=performance.now();setActive(true);
  timer.current=setTimeout(()=>setActive(false),2200);
 }
 return <div className="wrap midnight-banner breathing-banner" data-active={active} onPointerEnter={breathe}>
 <div className="zenitsu-art" aria-hidden="true"/>
 <div className="zenitsu-atmosphere" aria-hidden="true"/>
 <svg className="zenitsu-electric" viewBox="0 0 1000 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs><filter id="electricBloom"><feGaussianBlur stdDeviation="3"/></filter></defs>
 {[0,1].map(i=><g key={i} className={i===0?'electric-bloom':'electric-core'} filter={i===0?'url(#electricBloom)':undefined} fill="none" strokeLinejoin="round" strokeLinecap="round">
 <path pathLength="1" d="M0 258 72 212 105 224 155 174 214 183 253 145 300 170 350 163 400 212 460 202 500 231 555 210 610 215 670 194 731 207 800 173 845 183 910 115 950 122 1000 70"/>
 <path pathLength="1" d="M290 170 270 215 230 240M610 215 645 260 700 280M845 183 820 225 865 245"/>
 </g>)}
 </svg>
 <div className="zenitsu-sparks" aria-hidden="true">{Array.from({length:16},(_,i)=><i key={i} style={{left:(i*37%96)+'%',top:(40+i*19%56)+'%',animationDelay:(i%8)*.075+'s','--drift':(i%2?1:-1)*(18+i*3)+'px'}}/>)}</div>
 <svg className="breathing-art" viewBox="0 0 1000 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 <defs>
 <linearGradient id="breathSky" x2="0" y2="1"><stop stopColor="var(--breath-sky)"/><stop offset="1" stopColor="var(--breath-ground)"/></linearGradient>
 <radialGradient id="breathHalo"><stop stopColor="var(--breath-accent)" stopOpacity=".18"/><stop offset="1" stopColor="var(--breath-accent)" stopOpacity="0"/></radialGradient>
 <filter id="breathGrain"><feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" stitchTiles="stitch"/></filter>
 <filter id="breathGlow"><feGaussianBlur stdDeviation="3"/></filter>
 </defs>
 <path fill="url(#breathSky)" d="M0 0H1000V280H0Z"/>
 <ellipse cx="680" cy="145" rx="300" ry="180" fill="url(#breathHalo)"/>
 <circle cx="750" cy="88" r="56" fill="none" stroke="var(--breath-accent)" opacity=".22"/>
 <g fill="var(--breath-ink)"><path opacity=".09" d="M0 210 150 99 230 154 340 69 490 192 590 130 740 204 900 103 1000 170V280H0Z"/><path opacity=".15" d="M0 239 170 183 290 221 460 142 570 208 800 170 1000 231V280H0Z"/></g>
 <path d="M0 258Q300 234 540 252T1000 240V280H0Z" fill="var(--breath-ink)" opacity=".2"/>
 <g fill="var(--breath-ink)" stroke="var(--breath-ink)" strokeLinejoin="round">
 <path d="M675 121Q654 125 648 150L625 203 664 192 681 175 700 203 744 212 721 179 703 137Z" strokeWidth="3"/>
 <path d="M665 181 645 229 615 247 650 247 687 205 708 235 748 245 756 239 723 218 705 180Z"/>
 <path d="M665 115Q653 102 664 88L677 78 691 82 705 96 699 117 685 128Z"/>
 <path d="M660 100 650 91 662 84 663 75 676 80 689 72 697 83 710 86 703 99 693 94 685 106 677 94Z"/>
 <path d="M658 141 619 164 590 157M700 142 673 163 620 164" fill="none" strokeWidth="12" strokeLinecap="round"/>
 <path d="M620 165 478 143" fill="none" strokeWidth="3"/>
 <path d="M611 154 608 174" strokeWidth="5"/>
 </g>
 <path d="M661 127 680 148 699 128 715 174 734 203 699 192 682 170 653 193 632 199 650 153Z" fill="var(--breath-cloak)" opacity=".9"/>
 <g className="breath-thunder" fill="none" stroke="var(--breath-accent)" strokeLinejoin="miter">
 <path d="M90 215 280 180 260 162 438 170 478 143 530 153 600 116 580 96 750 55 728 35 925 10" strokeWidth="8" filter="url(#breathGlow)"/>
 <path d="M90 215 280 180 260 162 438 170 478 143 530 153 600 116 580 96 750 55 728 35 925 10" strokeWidth="2"/>
 <path d="M438 170 390 211 320 219M750 55 805 96 887 78" strokeWidth="1.5"/>
 </g>
 <g className="breath-water" fill="none" stroke="var(--breath-accent)" strokeLinecap="round">
 <path d="M90 230C300 270 330 100 478 143S780 245 925 60" strokeWidth="12" opacity=".18"/>
 <path d="M90 230C300 270 330 100 478 143S780 245 925 60" strokeWidth="3"/>
 <path d="M120 246C300 275 350 120 478 156S780 260 950 78" strokeWidth="1.5"/>
 </g>
 <rect width="1000" height="280" filter="url(#breathGrain)" opacity=".065" pointerEvents="none"/>
 </svg>
 <button className="breath-trigger" type="button" onClick={breathe} aria-label="Activate banner breathing effect"><span className="breath-dark-label">Thunder</span><span className="breath-light-label">Water</span> · Breathing</button>
 </div>;
}
