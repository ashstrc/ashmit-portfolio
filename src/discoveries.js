export const achievements=[
['shell','Shell Initiate','Open the developer terminal.','⌘'],
['explorer','Pathfinder','Visit three distinct project pages.','◇'],
['reader','Archivist','Read an engineering journal entry.','▤'],
['elements','Elemental Balance','Experience both visual themes.','◐'],
['radio','Frequency Hunter','Start Ryoku Radio.','♫'],
['spirits','Spirit Whisperer','Greet all three companions.','✧'],
['kuro','Root Access','Discover the terminal’s real administrator.','♜'],
['konami','Beyond the Veil','An old gaming ritual hides a surprise.','✦'],
['room','Midnight Sanctuary','Find the hidden developer room.','☾'],
['visitor','Leave a Trace','Submit a guestbook message.','✎']
].map(([id,title,hint,symbol])=>({id,title,hint,symbol}));
const key='ak-discoveries-v1';
function read(){try{const x=JSON.parse(localStorage.getItem(key));return {unlocked:Array.isArray(x?.unlocked)?x.unlocked.filter(id=>achievements.some(a=>a.id===id)):[],projects:Array.isArray(x?.projects)?x.projects:[],spirits:Array.isArray(x?.spirits)?x.spirits:[],themes:Array.isArray(x?.themes)?x.themes:[]};}catch{return {unlocked:[],projects:[],spirits:[],themes:[]};}}
let state=read();
export function snapshot(){return state;}
function save(){try{localStorage.setItem(key,JSON.stringify(state));}catch{}}
export function unlock(id){if(!achievements.some(a=>a.id===id)||state.unlocked.includes(id))return false;state={...state,unlocked:[...state.unlocked,id]};save();window.dispatchEvent(new CustomEvent('portfolio:achievement',{detail:id}));return true;}
export function record(kind,value){if(!['projects','spirits','themes'].includes(kind)||state[kind].includes(value))return;state={...state,[kind]:[...state[kind],value]};save();if(kind==='projects'&&state.projects.length>=3)unlock('explorer');if(kind==='spirits'&&['kuro','kitsune','dev'].every(x=>state.spirits.includes(x)))unlock('spirits');if(kind==='themes'&&['dark','light'].every(x=>state.themes.includes(x)))unlock('elements');}
