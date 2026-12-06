import {unlock,snapshot} from './discoveries.js';
import {entries} from './journal-data.js';
import React,{useEffect,useRef,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import './terminal.css';
const routes={home:'/',about:'/about',projects:'/projects',skills:'/skills',experience:'/experience',resume:'/resume',certifications:'/certifications',analytics:'/analytics',journal:'/journal',evolution:'/evolution',lab:'/lab',pathfinding:'/lab/pathfinding',neural:'/lab/neural',physics:'/lab/physics',semantic:'/lab/semantic',shader:'/lab/shader',crypto:'/lab/crypto',guestbook:'/guestbook',contact:'/contact',documind:'/projects/documind-ai',aurora:'/projects/midnight-aurora',amrutam:'/projects/amrutam',dukaanos:'/projects/dukaanos',appliedai:'/projects/applied-ai-collection',medical:'/projects/medical-qa-chatbot',kardo:'/projects/kardo',poxy:'/projects/poxy',rakshak:'/projects/rakshak-iff'};
const commands=['help','whoami','neofetch','ls','cd','open','projects','skills','pwd','date','theme','summon','clear','history','echo','exit','music','journal','evolution','guestbook','discoveries','lab','sudo'];
const welcome='AK / RYOKU SHELL v1.0\nAn interactive portfolio, not a system shell.\nType help to discover available commands.';
const logo=['       /\\','      /  \\','     /\\   \\','    /      \\','   /   ,,   \\','  /   |  |  -\\',' /_-\'\'    \'\'-_\\'].join('\n');
export default function DeveloperTerminal({open,onClose,onTheme}){
const dialog=useRef(null),input=useRef(null),scroll=useRef(null),history=useRef([]),cursor=useRef(0),draft=useRef('');
const [value,setValue]=useState(''),[lines,setLines]=useState([{kind:'info',text:welcome}]);const nav=useNavigate();
useEffect(()=>{const d=dialog.current;if(open&&!d.open){d.showModal();unlock('shell');input.current?.focus();}else if(!open&&d.open)d.close();},[open]);
useEffect(()=>{if(scroll.current)scroll.current.scrollTop=scroll.current.scrollHeight;},[lines,open]);
function add(text,kind='output'){setLines(old=>[...old,{kind,text}].slice(-180));}
function go(name){const path=routes[name?.replace(/^\//,'')||'home'];if(!path){add('Unknown destination. Use ls to list pages.','error');return;}nav(path);onClose();}
function run(raw){const cmd=raw.trim();if(!cmd)return;history.current.push(cmd);cursor.current=history.current.length;draft.current='';add('visitor@ryoku:~ $ '+cmd,'command');const [name,...args]=cmd.split(/\s+/);const arg=args.join(' ');switch(name.toLowerCase()){
case 'help':add('DISCOVER\n  whoami     Developer profile\n  neofetch   Portfolio system information\n  projects   Featured work\n  skills     Technical toolkit\n  journal [latest]  Engineering archive\n  evolution  Portfolio history\n  discoveries  Visitor collection\n  lab [pathfinding|neural|physics|semantic|shader|crypto]  Engineering experiments\nNAVIGATE\n  ls         List portfolio pages\n  cd NAME    Open a page\n  open NAME  Same as cd\nCUSTOMIZE\n  theme dark | light | toggle\n  summon kuro | kitsune | dev | all | none\n  music play | pause | next | open\nSHELL\n  history, clear, echo, pwd, date, exit\n  ↑ ↓ command history · Ctrl+Space completion');break;
case 'whoami':add('Ashmit Kumar\nSoftware Developer / AI Engineer\nApplied AI, automation, privacy-first software and full-stack engineering.');break;
case 'neofetch':add(logo+'\n\nvisitor@ryoku\n------------------\nEnvironment: AK Portfolio\nShell: Ryoku Web Shell\nUI: React / Vite\nGraphics: WebGL / GLSL\nTheme: '+(document.documentElement.dataset.theme||'dark')+'\nHost: Browser sandbox');break;
case 'ls':add(Object.keys(routes).join('   '));break;
case 'cd':case 'open':go(arg.toLowerCase());break;
case 'projects':add('01 DocuMind-AI — Local document intelligence\n02 KarDO — Conversational automation\n03 POXY — Desktop assistant\n04 Medical QA Chatbot\n05 SilentSOS / Aegis\n06 Rakshak-IFF\nUse open documind, open kardo, or open projects.');break;
case 'skills':add('Python · React · JavaScript · Node.js\nREST APIs · NLP · FAISS · OCR · Linux · Git\nUse open skills for the full toolkit.');break;
case 'pwd':add('/home/visitor/portfolio');break;
case 'date':add(new Date().toLocaleString('en-IN',{timeZone:'Asia/Kolkata',timeZoneName:'short'}));break;
case 'theme':if(['dark','light','toggle'].includes(arg)){onTheme(arg);add('Theme updated.');}else add('Usage: theme dark | light | toggle','error');break;
case 'summon':if(['kuro','kitsune','dev','all','none'].includes(arg)){window.dispatchEvent(new CustomEvent('portfolio:companion',{detail:arg}));add('Companion setting: '+arg);}else add('Usage: summon kuro | kitsune | dev | all | none','error');break;
case 'clear':setLines([]);break;
case 'history':add(history.current.map((c,i)=>String(i+1).padStart(3,' ')+'  '+c).join('\n'));break;
case 'echo':add(arg);break;
case 'exit':onClose();break;
case 'music':if(['play','pause','next','prev','open','close','toggle'].includes(arg)){window.dispatchEvent(new CustomEvent('portfolio:music',{detail:arg}));add('Radio command sent: '+arg);if(arg==='open')onClose();}else add('Usage: music play | pause | next | prev | open | close | toggle');break;
case 'discoveries':nav('/discoveries');onClose();break;
case 'sanctuary':nav('/sanctuary');onClose();break;
case 'lab':go(['pathfinding','neural','physics','semantic','shader','crypto'].includes(arg)?arg:'lab');break;
case 'guestbook':go('guestbook');break;
case 'evolution':go('evolution');break;
case 'journal':if(!arg||arg==='latest'){nav(arg==='latest'?'/journal/'+entries[0].id:'/journal');onClose();}else add('Usage: journal | journal latest');break;
case 'sudo':unlock('kuro');add('Permission denied. Kuro is the only root user.','error');break;
case 'kuro':unlock('kuro');add(' /\\_/\\\n( o.o )\n > ^ <   You found Kuro.');break;
default:add(name+': command not found. Type help.','error');
}}
function key(e){if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();if(cursor.current===history.current.length)draft.current=value;cursor.current=Math.max(0,Math.min(history.current.length,cursor.current+(e.key==='ArrowUp'?-1:1)));setValue(cursor.current===history.current.length?draft.current:history.current[cursor.current]);}else if(e.ctrlKey&&e.code==='Space'&&value.trim()){e.preventDefault();const parts=value.trimStart().split(/\s+/);const options=parts.length>1&&['cd','open'].includes(parts[0])?Object.keys(routes).filter(k=>k.startsWith(parts[1])).map(k=>parts[0]+' '+k):commands.filter(k=>k.startsWith(value));if(options.length===1)setValue(options[0]+' ');else if(options.length)add(options.join('   '));}}
return <dialog ref={dialog} className="developer-terminal" aria-label="Ryoku portfolio terminal" onCancel={e=>{e.preventDefault();onClose()}} onClose={onClose}><header className="terminal-top"><span className="terminal-dots" aria-hidden="true"><i/><i/><i/></span><strong>visitor@ryoku: ~</strong><button type="button" onClick={onClose} aria-label="Close terminal">×</button></header><div className="terminal-scroll" ref={scroll} role="log" aria-label="Terminal output" aria-live="polite" tabIndex={0}>{lines.map((l,i)=><pre className={'terminal-'+l.kind} key={i}>{l.text}</pre>)}</div><form className="terminal-form" onSubmit={e=>{e.preventDefault();run(value);setValue('');input.current?.focus();}}><label htmlFor="portfolio-shell-input">λ</label><input id="portfolio-shell-input" ref={input} value={value} onChange={e=>setValue(e.target.value)} onKeyDown={key} autoComplete="off" autoCapitalize="none" spellCheck={false} aria-label="Terminal command" aria-keyshortcuts="Control+Space" placeholder="Enter command"/><button type="submit">Run ↵</button></form><footer className="terminal-footer">SANDBOX MODE <span>↑ ↓ History · Ctrl+Space Complete · Esc Close</span></footer></dialog>;
}
