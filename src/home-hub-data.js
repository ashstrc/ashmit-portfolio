export const activityRepos=['ashmit-portfolio','DocuMind-AI'];
export function normalizeActivity(repo,items){
  if(!activityRepos.includes(repo)||!Array.isArray(items))throw new Error('Invalid repository activity');
  return items.flatMap(item=>{
    const sha=item?.sha,date=item?.commit?.committer?.date,title=item?.commit?.message;
    if(typeof sha!=='string'||!(/^[a-f0-9]{40}$/i.test(sha))||!Number.isFinite(Date.parse(date))||typeof title!=='string')return [];
    return [{id:repo+':'+sha,repo,sha,date:new Date(date).toISOString(),title:title.split('\n')[0].trim().slice(0,180)||'Repository commit',url:'https://github.com/ashstrc/'+repo+'/commit/'+sha}];
  });
}
export function recentActivity(groups,limit=5){
  return [...new Map(groups.flat().map(event=>[event.id,event])).values()].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,limit);
}
export const building=[
  {name:'TraceForce',label:'V1.0.0 RELEASED',note:'Local-first AI developer infrastructure; tracing, replay, evaluations and recovery.',route:'/projects/traceforce'},
  {name:'Midnight Aurora',label:'ACTIVE DEVELOPMENT',note:'V4.7 accepted checkpoint; engineering showcases and V5.0 preparation.',route:'/projects/midnight-aurora',active:true},
  {name:'DocuMind-AI',label:'TESTING / PRE-RELEASE',note:'Local-first document intelligence across Python, browser and Android prototypes.',route:'/projects/documind-ai'},
  {name:'KarDO',label:'DEVELOPMENT PAUSED',note:'Conversational automation prototype.',route:'/projects/kardo'},
  {name:'POXY',label:'ACADEMIC PROJECT',note:'AI-powered desktop assistant; ongoing project.',route:'/projects/poxy'}
];
export const professional=[
  {title:'Resume',note:'Professional profile and one-page PDF.',route:'/resume',icon:'file'},
  {title:'Credentials',note:'Course certificates and achievement archive.',route:'/certifications',icon:'award'},
  {title:'Analytics',note:'Recorded portfolio traffic and page activity.',route:'/analytics',icon:'chart'}
];
export const spaces=[
  {title:'Engineering Laboratory',note:'Interactive computer science experiments.',route:'/lab',icon:'lab',index:'01'},
  {title:'Portfolio Evolution',note:'A record of design and engineering milestones.',route:'/evolution',icon:'layers',index:'02'},
  {title:'Developer’s Log',note:'Technical notes, experiments and release history.',route:'/journal',icon:'book',index:'03'},
  {title:'Guestbook',note:'Leave a message for the next visitor.',route:'/guestbook',icon:'message',index:'04'}
];
