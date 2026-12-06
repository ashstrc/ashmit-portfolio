import React,{useEffect,useState} from 'react';
import {themeName,themeAssets,avatarFallback} from './asset-data.js';
export function useDocumentTheme(){
 const [theme,setTheme]=useState(()=>themeName(document.documentElement.dataset.theme));
 useEffect(()=>{const update=()=>setTheme(themeName(document.documentElement.dataset.theme));const observer=new MutationObserver(update);observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});update();return()=>observer.disconnect()},[]);
 return theme;
}
export default function ThemePortrait({placement='home'}){
 const theme=useDocumentTheme(),src=themeAssets(theme,placement).avatar;
 return <img key={src} className={placement==='home'&&theme==='dark'?'avatar-emerald-active':'theme-portrait'} src={src} alt="Illustrated developer portrait" decoding="async" loading={placement==='home'?'eager':'lazy'} fetchPriority={placement==='home'?'high':'auto'} onError={e=>{if(!e.currentTarget.src.endsWith(avatarFallback))e.currentTarget.src=avatarFallback}}/>;
}
