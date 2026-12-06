import {useEffect,useState} from 'react';
import {motionPreference,shouldReduceMotion} from './accessibility-data.js';
export function useMotionPreference(){
 const [preference,setPreference]=useState(()=>{try{return motionPreference(localStorage.getItem('aurora-motion'))}catch{return 'system'}});
 const [system,setSystem]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches);
 useEffect(()=>{const media=matchMedia('(prefers-reduced-motion: reduce)');const update=()=>setSystem(media.matches);media.addEventListener('change',update);update();return()=>media.removeEventListener('change',update)},[]);
 const reduced=shouldReduceMotion(preference,system);
 useEffect(()=>{document.documentElement.dataset.motion=reduced?'reduce':'full';try{localStorage.setItem('aurora-motion',preference)}catch{}},[preference,reduced]);
 return {preference,system,reduced,toggle:()=>setPreference(v=>v==='reduce'?'system':'reduce')};
}
