export const W=900,H=560;
export function createGraph(domains,skills,relatedPairs){
 const nodes=[{id:'ak',name:'AK.',kind:'root',x:W/2,y:H/2,tx:W/2,ty:H/2,vx:0,vy:0,r:28}];
 const edges=[];
 for(const d of domains){const a=d.angle*Math.PI/180,x=W/2+Math.cos(a)*210,y=H/2+Math.sin(a)*150;nodes.push({...d,kind:'domain',x,y,tx:x,ty:y,vx:0,vy:0,r:18});edges.push({a:'ak',b:d.id,kind:'domain'});
 const group=skills.filter(s=>s.domain===d.id);
 group.forEach((s,i)=>{const angle=a+(i-(group.length-1)/2)*.23,rr=70+Math.floor(i/5)*38,tx=x+Math.cos(angle)*rr,ty=y+Math.sin(angle)*rr;nodes.push({...s,color:d.color,kind:'skill',x:tx,y:ty,tx,ty,vx:0,vy:0,r:6});edges.push({a:d.id,b:s.id,kind:'skill'});});
 }
 for(const [a,b] of relatedPairs)edges.push({a,b,kind:'related'});
 return {nodes,edges,map:new Map(nodes.map(n=>[n.id,n]))};
}
export function tick(graph,held=null){const {nodes,edges,map}=graph;
 for(const n of nodes){if(n.kind==='root'||n.id===held)continue;n.vx+=(n.tx-n.x)*.015;n.vy+=(n.ty-n.y)*.015;}
 for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const a=nodes[i],b=nodes[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<.001){dx=1;dy=0;d=1;}const min=a.r+b.r+22;if(d>min*2)continue;const f=Math.min(3,Math.max(0,(min*2-d)*.035));if(a.kind!=='root'&&a.id!==held){a.vx-=dx/d*f;a.vy-=dy/d*f;}if(b.kind!=='root'&&b.id!==held){b.vx+=dx/d*f;b.vy+=dy/d*f;}}
 for(const e of edges){if(e.kind==='related')continue;const a=map.get(e.a),b=map.get(e.b),dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,target=e.kind==='domain'?185:95,f=(d-target)*.012;if(a.kind!=='root'&&a.id!==held){a.vx+=dx/d*f;a.vy+=dy/d*f;}if(b.id!==held){b.vx-=dx/d*f;b.vy-=dy/d*f;}}
 let motion=0;for(const n of nodes){if(n.kind==='root'||n.id===held)continue;n.vx*=.77;n.vy*=.77;n.x=Math.max(48,Math.min(W-48,n.x+n.vx));n.y=Math.max(35,Math.min(H-35,n.y+n.vy));motion+=Math.abs(n.vx)+Math.abs(n.vy);}return motion;
}
