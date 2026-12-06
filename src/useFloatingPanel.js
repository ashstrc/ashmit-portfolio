import {useEffect,useRef,useState} from 'react';
import {useLocation} from 'react-router-dom';

const eventName='portfolio:panel-open';
export function useFloatingPanel(id){
 const [open,setOpen]=useState(false),root=useRef(null),trigger=useRef(null);
 const {pathname}=useLocation();
 useEffect(()=>{setOpen(false)},[pathname]);
 useEffect(()=>{
  const other=e=>{if(e.detail!==id)setOpen(false)};
  window.addEventListener(eventName,other);
  return()=>window.removeEventListener(eventName,other);
 },[id]);
 useEffect(()=>{
  if(!open)return;
  window.dispatchEvent(new CustomEvent(eventName,{detail:id}));
  const outside=e=>{if(root.current&&!root.current.contains(e.target))setOpen(false)};
  const escape=e=>{if(e.key==='Escape'&&!document.querySelector('dialog[open]')){setOpen(false);trigger.current?.focus()}};
  document.addEventListener('pointerdown',outside);document.addEventListener('keydown',escape);
  return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)};
 },[id,open]);
 function close(){setOpen(false);trigger.current?.focus()}
 return {open,setOpen,root,trigger,close};
}
export function useCompactLayout(){
 const query='(max-width: 700px), (pointer: coarse)';
 const [compact,setCompact]=useState(()=>matchMedia(query).matches);
 useEffect(()=>{const media=matchMedia(query),update=()=>setCompact(media.matches);media.addEventListener('change',update);update();return()=>media.removeEventListener('change',update)},[]);
 return compact;
}
