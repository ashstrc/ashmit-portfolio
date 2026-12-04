import React,{useEffect,useRef} from 'react';
import './living-atmosphere.css';
const vertex=`attribute vec2 a; varying vec2 uv; void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
const fragment=`precision highp float;
varying vec2 uv;
uniform vec2 size,mouse;
uniform float time,light;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.05+19.;a*=.5;}return s;}
float ridge(float x,float seed){return fb(vec2(x*2.4,seed))*.15+fb(vec2(x*6.,seed+8.))*.045;}
void main(){
vec2 p=uv;float aspect=size.x/size.y;vec2 q=(p-.5)*vec2(aspect,1.);q+=mouse*.018;
float t=time*.045;float edge=pow(abs(p.x-.5)*2.,1.7);
float mist=fb(vec2(q.x*2.8+t,q.y*4.));
float grain=h(gl_FragCoord.xy)*.008;
vec3 c;
if(light<.5){
c=mix(vec3(.025,.035,.065),vec3(.045,.07,.12),p.y);
for(int i=0;i<3;i++){float k=float(i);float band=.64+k*.085+.09*sin(q.x*2.3+k*1.7+t)+.045*sin(q.x*5.+t*.8+k);
float d=abs(p.y-band);float veil=exp(-d*(12.+k*4.))*fb(vec2(q.x*4.+k*8.,p.y*8.+t));
vec3 tint=mix(vec3(.09,.25,.24),vec3(.17,.11,.32),k*.5);
c+=tint*veil*(.32+edge*.48);}
vec2 st=q*95.;float star=h(floor(st));float point=exp(-length(fract(st)-.5)*24.);
c+=vec3(.5,.65,.85)*point*step(.985,star)*smoothstep(.35,.8,p.y)*(.65+.25*sin(time*.7+star*70.));
for(int i=0;i<4;i++){float k=float(i);float y=.045+k*.047+ridge(q.x+k*.2,8.+k*7.);
float silhouette=1.-smoothstep(y-.007,y+.005,p.y);
c=mix(c,vec3(.025,.04,.065)+vec3(.012,.018,.023)*k,silhouette*(.28+k*.10));}
c+=vec3(.04,.08,.11)*mist*exp(-abs(p.y-.2)*8.);
c*=.87+.13*edge;
}else{
c=vec3(.945,.925,.875)-grain;
float wash=fb(vec2(q.x*1.5+t*.1,p.y*2.8));
c=mix(c,vec3(.79,.81,.77),wash*.14*edge);
vec2 sun=q-vec2(aspect*.35,.24);
float disk=1.-smoothstep(.075,.079,length(sun));
c=mix(c,vec3(.70,.36,.27),disk*.14);
for(int i=0;i<4;i++){float k=float(i);float y=.045+k*.066+ridge(q.x+k*.25,15.+k*9.);
float shape=1.-smoothstep(y-.011,y+.012,p.y);
float ink=shape*(.07+k*.018)*(.6+.4*fb(vec2(q.x*8.,p.y*12.)));
c=mix(c,vec3(.27,.35,.34),ink);}
c=mix(c,vec3(.87,.88,.82),mist*.05);
}
gl_FragColor=vec4(c,1.);
}`;
export default function LivingAtmosphere(){
const ref=useRef(null);
useEffect(()=>{
const canvas=ref.current,gl=canvas.getContext('webgl',{alpha:false,antialias:false});if(!gl)return;
const shaders=[];let program,buffer,raf=0,dead=false;
function shader(type,src){const s=gl.createShader(type);shaders.push(s);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;}
try{program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));}catch(e){console.warn('Atmosphere fallback:',e);shaders.forEach(s=>gl.deleteShader(s));if(program)gl.deleteProgram(program);return;}
gl.useProgram(program);buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const a=gl.getAttribLocation(program,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
const u=Object.fromEntries(['size','mouse','time','light'].map(k=>[k,gl.getUniformLocation(program,k)]));
const motion=matchMedia('(prefers-reduced-motion: reduce)');let x=0,y=0,px=0,py=0,last=-100,dirty=true;
const move=e=>{x=e.clientX/innerWidth-.5;y=.5-e.clientY/innerHeight;};
const change=()=>{dirty=true;};const theme=new MutationObserver(change);theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
window.addEventListener('pointermove',move,{passive:true});window.addEventListener('resize',change);motion.addEventListener('change',change);document.addEventListener('visibilitychange',change);
function frame(ms){if(dead)return;raf=requestAnimationFrame(frame);if(document.hidden)return;if(motion.matches&&!dirty)return;if(!dirty&&ms-last<33)return;last=ms;dirty=false;
const scale=Math.min(.85,1150/Math.max(1,innerWidth));const w=Math.max(1,Math.round(innerWidth*scale)),h=Math.max(1,Math.round(innerHeight*scale));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);}
px+=(x-px)*.06;py+=(y-py)*.06;gl.uniform2f(u.size,w,h);gl.uniform2f(u.mouse,motion.matches?0:px,motion.matches?0:py);gl.uniform1f(u.time,motion.matches?0:ms/1000);gl.uniform1f(u.light,document.documentElement.dataset.theme==='light'?1:0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);canvas.dataset.ready='true';}
const lost=e=>{e.preventDefault();canvas.dataset.ready='false';dead=true;cancelAnimationFrame(raf);};canvas.addEventListener('webglcontextlost',lost);raf=requestAnimationFrame(frame);
return()=>{dead=true;cancelAnimationFrame(raf);theme.disconnect();window.removeEventListener('pointermove',move);window.removeEventListener('resize',change);motion.removeEventListener('change',change);document.removeEventListener('visibilitychange',change);canvas.removeEventListener('webglcontextlost',lost);gl.deleteBuffer(buffer);gl.deleteProgram(program);shaders.forEach(s=>gl.deleteShader(s));};
},[]);
return <canvas className="living-atmosphere" ref={ref} aria-hidden="true"/>;
}
