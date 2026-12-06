// Small fully connected binary classifier, trained with backpropagation.
export function rng(seed=42){let s=seed>>>0;return()=>{s=(1664525*s+1013904223)>>>0;return s/4294967296;};}
export function dataset(kind='xor',count=240,noise=.12,seed=42){
 const rand=rng(seed),points=[];
 for(let i=0;i<count;i++){const label=i%2;let x,y;
 if(kind==='circle'){const angle=rand()*Math.PI*2,r=label?.65+rand()*.23:.08+rand()*.28;x=Math.cos(angle)*r;y=Math.sin(angle)*r;}
 else if(kind==='spiral'){const t=.12+rand()*.8,angle=t*5.5+label*Math.PI;x=t*Math.cos(angle);y=t*Math.sin(angle);}
 else if(kind==='linear'){x=rand()*2-1;y=(label?1:-1)*(.15+rand()*.65)+x*.35;}
 else{const sign=rand()<.5?-1:1;x=sign*(.15+rand()*.7);y=(label?sign:-sign)*(.15+rand()*.7);}
 points.push({x:Math.max(-1,Math.min(1,x+(rand()-.5)*noise)),y:Math.max(-1,Math.min(1,y+(rand()-.5)*noise)),label});}
 return points;
}
const sigmoid=x=>1/(1+Math.exp(-Math.max(-40,Math.min(40,x))));
const activate=(x,a)=>a==='relu'?Math.max(0,x):a==='sigmoid'?sigmoid(x):Math.tanh(x);
const derivative=(z,a)=>a==='relu'?(z>0?1:0):a==='sigmoid'?sigmoid(z)*(1-sigmoid(z)):1-Math.tanh(z)**2;
export class Network{
 constructor({width=8,depth=2,activation='tanh',seed=42}={}){
 this.activation=activation;this.epoch=0;this.rand=rng(seed);const sizes=[2,...Array(depth).fill(width),1];
 this.layers=sizes.slice(1).map((n,i)=>({w:Array.from({length:n},()=>Array.from({length:sizes[i]},()=> (this.rand()*2-1)*Math.sqrt(6/(sizes[i]+n)))),b:Array(n).fill(0)}));
 }
 forward(x,y){const activations=[[x,y]],zs=[];for(let l=0;l<this.layers.length;l++){const {w,b}=this.layers[l],a=activations.at(-1);const z=w.map((row,j)=>row.reduce((sum,v,k)=>sum+v*a[k],b[j]));zs.push(z);activations.push(z.map(v=>l===this.layers.length-1?sigmoid(v):activate(v,this.activation)));}return {activations,zs};}
 predict(x,y){return this.forward(x,y).activations.at(-1)[0];}
 train(points,rate=.04){const order=points.slice();for(let i=order.length-1;i>0;i--){const j=Math.floor(this.rand()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
 for(const p of order){const {activations,zs}=this.forward(p.x,p.y);let delta=[activations.at(-1)[0]-p.label];for(let l=this.layers.length-1;l>=0;l--){const {w,b}=this.layers[l],a=activations[l];const next=l? a.map((_,k)=>w.reduce((sum,row,j)=>sum+row[k]*delta[j],0)*derivative(zs[l-1][k],this.activation)):null;for(let j=0;j<w.length;j++){for(let k=0;k<a.length;k++)w[j][k]-=rate*delta[j]*a[k];b[j]-=rate*delta[j];}delta=next;}}
 this.epoch++;return this.evaluate(points);
 }
 evaluate(points){let loss=0,correct=0;for(const p of points){const raw=this.predict(p.x,p.y),q=Math.min(1-1e-9,Math.max(1e-9,raw));loss-=p.label*Math.log(q)+(1-p.label)*Math.log(1-q);correct+=Number((raw>=.5?1:0)===p.label);}return {loss:loss/points.length,accuracy:correct/points.length};}
 get parameters(){return this.layers.reduce((n,l)=>n+l.b.length+l.w.reduce((a,w)=>a+w.length,0),0);}
}
