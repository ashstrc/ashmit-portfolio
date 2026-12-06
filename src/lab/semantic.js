// Educational concept embeddings, not pretrained neural embeddings.
export const concepts={
 privacy:'private privacy offline local confidential secure confidentiality on-device',
 retrieval:'search retrieval retrieve find ranking similarity semantic embedding embeddings vector vectors',
 documents:'pdf document documents text files file scanner scan ocr paperwork',
 automation:'automate automation workflow workflows tasks scheduling schedule repetitive',
 programming:'code coding programming developer software engineering application applications',
 learning:'train training neural model models learning classifier classification prediction',
 physics:'physics motion gravity forces particles collision energy momentum',
 travel:'travel vacation holiday trip journey tourism destination',
 finance:'money finance budget budgeting expenses savings spending',
 health:'health medical medicine doctor symptoms illness disease healthcare',
 cooking:'cook cooking food recipe meal ingredients kitchen',
 communication:'email emails message messages messaging communication inbox calendar'
};
export const corpus=[
 ['D01','Private document assistant','AI','A local PDF question-answering system extracts document text and retrieves relevant passages without sending files to a cloud service.'],
 ['D02','Automated daily workflows','Automation','Schedule repetitive tasks, organize your inbox and send messages through connected applications.'],
 ['D03','Neural classification','AI','Train a neural network on labeled examples to learn patterns and predict categories.'],
 ['D04','Particle chamber','Engineering','Simulate gravity, motion, collision impulses and kinetic energy using numerical integration.'],
 ['D05','Text recognition','AI','OCR converts scanned paperwork and images into searchable document text.'],
 ['D06','Travel planning','Lifestyle','Plan a holiday itinerary, choose a destination and organize a journey.'],
 ['D07','Personal budgeting','Lifestyle','Track expenses, create a budget and manage monthly savings.'],
 ['D08','Medical information retrieval','AI','Search healthcare documents for information about symptoms and disease using vector similarity.'],
 ['D09','Recipe collection','Lifestyle','Find cooking instructions, meal ideas and ingredients for your kitchen.'],
 ['D10','Software development','Engineering','Build applications using programming languages, version control and automated testing.'],
 ['D11','Vector indexing','AI','Embedding vectors represent text for similarity ranking and efficient information retrieval.'],
 ['D12','Local email organizer','Automation','Keep inbox messages confidential with offline software that organizes email workflows.']
].map(([id,title,category,text])=>({id,title,category,text}));
const stop=new Set('a an the and or to for of in on with is are how can i my me by from using without what which about'.split(' '));
export function tokenize(text){return (text.toLowerCase().match(/[a-z0-9]+(?:-[a-z0-9]+)*/g)||[]).filter(t=>!stop.has(t));}
const names=Object.keys(concepts),lookup=new Map();for(const [name,words] of Object.entries(concepts))for(const word of words.split(' ')){if(!lookup.has(word))lookup.set(word,[]);lookup.get(word).push(name);}
export function embed(text){const v=names.map(()=>0);for(const token of tokenize(text))for(const name of lookup.get(token)||[])v[names.indexOf(name)]++;const n=Math.hypot(...v);return n?v.map(x=>x/n):v;}
export function cosine(a,b){const norm=Math.hypot(...a)*Math.hypot(...b);return norm?a.reduce((s,x,i)=>s+x*b[i],0)/norm:0;}
export function search(query,docs=corpus){const t=performance.now(),terms=[...new Set(tokenize(query))],q=embed(query),tokens=docs.map(d=>tokenize(d.title+' '+d.text)),avg=tokens.reduce((s,a)=>s+a.length,0)/Math.max(1,docs.length)||1;
const rows=docs.map((d,i)=>{const a=tokens[i],v=embed(d.title+' '+d.text);let bm25=0;for(const term of terms){const tf=a.filter(x=>x===term).length;if(!tf)continue;const df=tokens.filter(x=>x.includes(term)).length,idf=Math.log(1+(docs.length-df+.5)/(df+.5));bm25+=idf*tf*2.2/(tf+1.2*(.25+.75*a.length/avg));}return {...d,vector:v,semantic:cosine(q,v),bm25,matched:terms.filter(x=>a.includes(x)),shared:names.map((name,j)=>({name,value:q[j]*v[j]})).filter(x=>x.value>0).sort((a,b)=>b.value-a.value)};});
const max=Math.max(0,...rows.map(r=>r.bm25));for(const r of rows)r.hybrid=.65*r.semantic+.35*(max?r.bm25/max:0);
return {queryVector:q,dimensions:names,rows,ms:performance.now()-t};}
export function rank(rows,mode){return rows.filter(r=>r[mode]>0).sort((a,b)=>b[mode]-a[mode]||a.id.localeCompare(b.id));}
