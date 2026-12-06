// Only include credentials supported by supplied documents. Missing dates stay null.
export const certificates = [
  {id:'claude-101', title:'Claude 101', issuer:'Anthropic', category:'AI', type:'Course completion', date:null, description:'Introduction to Claude and its use as an AI assistant.'},
  {id:'claude-code-101', title:'Claude Code 101', issuer:'Anthropic', category:'AI', type:'Course completion', date:null, description:'Foundational credential for working with Claude Code.'},
  {id:'tutedude-data-science', title:'Data Science', issuer:'Tutedude', category:'Data science', type:'Course completion', date:'2026-07-06', credentialId:'TD-ASHM-DC-0919', description:'Completion of the Tutedude Data Science course.'},
  {id:'udemy-web-developer', title:'The Web Developer Bootcamp 2025', issuer:'Udemy', category:'Web development', type:'Course completion', date:'2025-11-11', hours:74, instructor:'Colt Steele', credentialId:'UC-5e4cd5c6-71ed-472b-9b1f-20138db076dc', credentialUrl:'https://ude.my/UC-5e4cd5c6-71ed-472b-9b1f-20138db076dc', description:'74-hour web development bootcamp taught by Colt Steele.'}
];
export const categories=['All','AI','Data science','Web development','Awards','Participation'];
export const certificatePath=(id,extension)=>'/certificates/'+id+'.'+extension;
export const formatCertificateDate=date=>date?new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z')):'Date not stated';
