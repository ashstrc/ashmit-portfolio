import React from 'react';
import './midnight-banner.css';
export default function MidnightBanner(){
 return <div className="wrap midnight-banner" aria-hidden="true">
 <div className="midnight-sky"/>
 <div className="midnight-glow"/>
 <svg className="midnight-village" viewBox="0 0 1000 220" preserveAspectRatio="xMidYMax slice">
 <defs><linearGradient id="village-ground" x2="0" y2="1"><stop stopColor="#161c35"/><stop offset="1" stopColor="#080c19"/></linearGradient></defs>
 <path d="M0 190 Q130 150 260 185 T520 180 T800 174 T1000 180 V220 H0Z" fill="url(#village-ground)"/>
 {[{x:90,y:170,s:1},{x:155,y:185,s:.75},{x:700,y:180,s:.9},{x:780,y:168,s:1.1},{x:870,y:185,s:.75}].map(({x,y,s})=><g key={x} transform={'translate('+x+' '+y+') scale('+s+')'}><path d="M-24 0 H24 V27 H-24Z" fill="#15172a"/><path d="M-36 3 Q-12 -8 0 -24 Q12 -8 36 3 L26 7 H-26Z" fill="#25243e"/><path d="M-15 12 H-5 V21 H-15Z M5 12 H15 V21 H5Z" fill="#f1ba82" opacity=".8"/></g>)}
 <g fill="none" stroke="#171528" strokeWidth="5" strokeLinecap="round"><path d="M30 220 Q44 140 18 90 M34 160 Q66 125 100 112 M29 135 Q8 113 0 110 M970 220 Q952 140 980 80 M965 155 Q930 120 900 110"/></g>
 {Array.from({length:24},(_,i)=><circle key={i} cx={i<12?8+(i*19)%100:900+(i*17)%100} cy={82+(i*23)%45} r={8+(i%4)*3} fill={['#55334f','#84516f','#b87a9e'][i%3]} opacity=".8"/>)}
 </svg>
 {Array.from({length:12},(_,i)=><i className="midnight-petal" key={i} style={{left:(i*83%100)+'%',animationDelay:-(i*1.7)+'s',animationDuration:(10+i%5)+'s'}}/>)}
 </div>;
}
