// Based on the December 2026 academic synopsis, not independently audited source.
export const evaluation={matched:71,utterances:74,parsingSamples:2000,medianMs:0.22,passed:190,total:211,safetyPrompts:40,noiseLevels:3};
export const scenarios=[
 {id:'browser',title:'Multi-step browser task',request:'Open the browser, then go to a website.',steps:['Normalize typed or spoken command','Match supported intent and sequence','Prepare browser actions','Return a result or report an error'],approval:false},
 {id:'draft',title:'Draft a message',request:'Draft an email and send it.',steps:['Recognize drafting and sending as separate actions','Prepare a draft for review','Require explicit approval before sending'],approval:true},
 {id:'offline',title:'Offline command',request:'Use a supported local command without an LLM.',steps:['Normalize the input','Try deterministic intent matching','Use local execution when supported; otherwise report unsupported intent'],approval:false}
];
export function chooseScenario(id){return scenarios.find(x=>x.id===id)||scenarios[0]}
export function initialTrace(id='browser'){return {id:chooseScenario(id).id,phase:'idle'}}
export function traceStep(state,action){
 const scenario=chooseScenario(state.id);
 if(action==='reset')return initialTrace(state.id);
 if(action==='run'&&state.phase==='idle')return {...state,phase:scenario.approval?'review':'complete'};
 if(state.phase==='review'&&action==='approve')return {...state,phase:'complete'};
 if(state.phase==='review'&&action==='deny')return {...state,phase:'denied'};
 return state;
}
