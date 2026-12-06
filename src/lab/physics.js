export const WIDTH=800,HEIGHT=460,MAX_PARTICLES=180;
export const defaults={gravity:260,restitution:.85,drag:.12,attraction:0,collisions:true};
export class World{
 constructor(){this.particles=[];this.time=0;this.impacts=0;}
 add(x,y,vx=0,vy=0,r=7){if(this.particles.length>=MAX_PARTICLES)return;this.particles.push({x:Math.max(r,Math.min(WIDTH-r,x)),y:Math.max(r,Math.min(HEIGHT-r,y)),vx,vy,r,m:r*r/49});}
 clear(){this.particles=[];this.time=0;this.impacts=0;}
 reset(mode='rain'){this.clear();if(mode==='empty')return;for(let i=0;i<(mode==='orbit'?48:60);i++){const a=i*2.399963,r=40+Math.sqrt(i)*19;if(mode==='orbit'){this.add(WIDTH/2+Math.cos(a)*r,HEIGHT/2+Math.sin(a)*r,-Math.sin(a)*85,Math.cos(a)*85,4+i%4);}else if(mode==='collision'){this.add(120+(i%10)*22,90+Math.floor(i/10)*23,130,0,7);}else this.add(45+(i%15)*49,25+Math.floor(i/15)*26,(i%5-2)*18,0,5+i%4);}if(mode==='collision')for(let i=0;i<60;i++)this.add(470+(i%10)*22,90+Math.floor(i/10)*23,-130,0,7);}
 step(dt,c=defaults,field=null){const ps=this.particles,damp=Math.exp(-c.drag*dt);this.time+=dt;
 for(const p of ps){let ax=0,ay=c.gravity;for(const f of [c.attraction?{x:WIDTH/2,y:HEIGHT/2,strength:c.attraction}:null,field]){if(!f)continue;const dx=f.x-p.x,dy=f.y-p.y,d=Math.hypot(dx,dy);if(d>0){const force=f.strength/(1+(d/100)**2);ax+=dx/d*force;ay+=dy/d*force;}}p.vx=(p.vx+ax*dt)*damp;p.vy=(p.vy+ay*dt)*damp;p.x+=p.vx*dt;p.y+=p.vy*dt;}
 if(c.collisions)for(let i=0;i<ps.length;i++)for(let j=i+1;j<ps.length;j++){const a=ps[i],b=ps[j],dx=b.x-a.x,dy=b.y-a.y,min=a.r+b.r;let d=Math.hypot(dx,dy);if(d>=min)continue;const nx=d>1e-8?dx/d:1,ny=d>1e-8?dy/d:0,ia=1/a.m,ib=1/b.m,sum=ia+ib,over=min-d;a.x-=nx*over*ia/sum;a.y-=ny*over*ia/sum;b.x+=nx*over*ib/sum;b.y+=ny*over*ib/sum;const vn=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny;if(vn<0){const impulse=-(1+c.restitution)*vn/sum;a.vx-=impulse*ia*nx;a.vy-=impulse*ia*ny;b.vx+=impulse*ib*nx;b.vy+=impulse*ib*ny;this.impacts++;}}
 for(const p of ps){if(p.x<p.r){p.x=p.r;if(p.vx<0){p.vx*=-c.restitution;this.impacts++;}}if(p.x>WIDTH-p.r){p.x=WIDTH-p.r;if(p.vx>0){p.vx*=-c.restitution;this.impacts++;}}if(p.y<p.r){p.y=p.r;if(p.vy<0){p.vy*=-c.restitution;this.impacts++;}}if(p.y>HEIGHT-p.r){p.y=HEIGHT-p.r;if(p.vy>0){p.vy*=-c.restitution;this.impacts++;}}}
 }
 metrics(){let energy=0,momentumX=0,momentumY=0;for(const p of this.particles){energy+=.5*p.m*(p.vx*p.vx+p.vy*p.vy);momentumX+=p.m*p.vx;momentumY+=p.m*p.vy;}return {count:this.particles.length,energy,momentumX,momentumY,impacts:this.impacts,time:this.time};}
}
