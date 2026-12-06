export const algorithms={
astar:{name:'A*',description:'Prioritizes the sum of distance travelled and Manhattan distance to the goal.',optimal:true},
dijkstra:{name:'Dijkstra',description:'Expands the least-cost frontier node. Terrain weights affect the route.',optimal:true},
bfs:{name:'Breadth-first',description:'Explores in layers. Finds a minimum-hop route, ignoring terrain weights.',optimal:false},
dfs:{name:'Depth-first',description:'Follows one branch deeply before backtracking. Does not guarantee a shortest path.',optimal:false}
};
export function solve({rows,cols,cells,start,goal,algorithm='astar'}){
 const t=performance.now(),n=rows*cols,dist=new Float64Array(n).fill(Infinity),prev=new Int32Array(n).fill(-1),seen=new Uint8Array(n),queued=new Uint8Array(n),visited=[];
 const weighted=algorithm==='astar'||algorithm==='dijkstra';
 const h=i=>Math.abs(Math.floor(i/cols)-Math.floor(goal/cols))+Math.abs(i%cols-goal%cols);
 const frontier=[{i:start,p:0}],priority=i=>dist[i]+(algorithm==='astar'?h(i):0);
 dist[start]=0;queued[start]=1;let head=0,found=false;
 while(algorithm==='bfs'?head<frontier.length:frontier.length){
 let i;
 if(weighted){let best=0;for(let k=1;k<frontier.length;k++)if(frontier[k].p<frontier[best].p)best=k;i=frontier.splice(best,1)[0].i;}
 else i=algorithm==='dfs'?frontier.pop().i:frontier[head++].i;
 if(seen[i])continue;seen[i]=1;visited.push(i);if(i===goal){found=true;break;}
 const y=Math.floor(i/cols),x=i%cols;
 const adjacent=[y>0?i-cols:-1,x<cols-1?i+1:-1,y<rows-1?i+cols:-1,x>0?i-1:-1];
 if(algorithm==='dfs')adjacent.reverse();
 for(const j of adjacent){if(j<0||cells[j]===1||seen[j])continue;
 const candidate=dist[i]+(weighted&&cells[j]===2?5:1);
 if(weighted?candidate<dist[j]:!queued[j]){dist[j]=candidate;prev[j]=i;queued[j]=1;frontier.push({i:j,p:priority(j)});}
 }
 }
 const path=[];if(found){for(let i=goal;i!==-1;i=prev[i])path.push(i);path.reverse();}
 return {visited,path,found,steps:found?path.length-1:null,cost:found?path.slice(1).reduce((a,i)=>a+(cells[i]===2?5:1),0):null,ms:performance.now()-t};
}
export function preset(rows,cols,type,start,goal){
 const cells=Array(rows*cols).fill(0);
 for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){let i=y*cols+x;if(i===start||i===goal)continue;
 if(type==='maze'&&x>1&&x<cols-2&&x%5===0&&y!==(Math.floor(x/5)%2?rows-3:2))cells[i]=1;
 if(type==='terrain'&&x>cols*.28&&x<cols*.72&&y>rows*.22&&y<rows*.78)cells[i]=2;
 if(type==='random'&&Math.random()<.23)cells[i]=1;
 }
 return cells;
}
