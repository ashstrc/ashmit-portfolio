import React from 'react';
import './midnight-banner.css';
export default function MidnightBanner(){
 return <div className="wrap midnight-banner" aria-hidden="true">
 <div className="midnight-sky"/>
 <div className="midnight-glow"/>
 
 {Array.from({length:12},(_,i)=><i className="midnight-petal" key={i} style={{left:(i*83%100)+'%',animationDelay:-(i*1.7)+'s',animationDuration:(10+i%5)+'s'}}/>)}
 </div>;
}
