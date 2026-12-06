import {radioSignal} from './radio-engine.js';
import React,{useEffect,useRef} from 'react';
import './living-atmosphere.css';
const vertex=`attribute vec2 a; varying vec2 uv; void main(){uv=a*.5+.5;gl_Position=vec4(a,0.,1.);}`;
const fragment=`precision highp float;
varying vec2 uv;
uniform vec2 size,mouse;
uniform float time,light,interactionAge,motionEnabled,audioBass,audioLevel;
uniform vec2 interaction;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.05+19.;a*=.5;}return s;}
float ridge(float x,float seed){return fb(vec2(x*2.4,seed))*.15+fb(vec2(x*6.,seed+8.))*.045;}
void main(){
vec2 p=uv;float aspect=size.x/size.y;
vec2 q=(p-.5)*vec2(aspect,1.)+mouse*.025;
float t=time*.035;
float edge=smoothstep(.18,.48,abs(p.x-.5));
vec2 z=q;
z.x+=.15*sin(q.y*5.+t)+.07*fb(q*5.+t);
z.y+=.10*sin(q.x*3.-t);
float field=fb(z*3.+vec2(t,-t));
float fold=sin(z.x*10.+z.y*6.+field*5.);
float silk=pow(.5+.5*fold,9.);
float wide=pow(.5+.5*fold,2.);
float grain=h(gl_FragCoord.xy);
float radius=length((p-interaction)*vec2(aspect,1.));
float ripple=exp(-pow((radius-interactionAge*.24)*32.,2.))*exp(-interactionAge*1.4)*motionEnabled;
float pulse=pow(.5+.5*sin(q.y*8.-time*.85+field*2.),9.)*pow(.5+.5*sin(time*.27),5.)*motionEnabled;
vec3 c;
if(light<.5){
c=vec3(.028,.033,.048);
float gold=exp(-abs(fold-.86)*19.)*wide;
float cool=fb(z*2.+7.);
c+=vec3(.025,.045,.085)*cool;
c+=edge*(vec3(.11,.075,.036)*wide*.42+vec3(.23,.13,.035)*gold*.45);
c+=vec3(.10,.065,.028)*silk*edge*.35;
c+=vec3(.36,.19,.045)*gold*pulse*edge*.65;
c+=vec3(.24,.12,.035)*gold*edge*audioBass*.65;
c+=vec3(.19,.10,.025)*ripple*edge*.6;
vec2 cell=q*36.;float seed=h(floor(cell));
vec2 pos=fract(cell+vec2(0.,t*(.5+seed)))-.5;
float ember=exp(-length(pos)*32.)*step(.975,seed);
c+=vec3(.85,.49,.15)*ember*edge*.45;
c+=(grain-.5)*.009;
}else{
c=vec3(.956,.953,.938);
float ink=wide*fb(z*5.+3.);
float contour=exp(-abs(fold-.83)*16.);
c=mix(c,vec3(.32,.52,.66),edge*(ink*.27+contour*.13));
float current=sin(z.x*17.+z.y*8.+field*4.);
float fine=exp(-abs(current-.9)*26.);
c=mix(c,vec3(.38,.60,.72),fine*edge*(.085+audioBass*.11));
c=mix(c,vec3(.33,.57,.73),ripple*.14);
c=mix(c,vec3(.70,.78,.79),edge*silk*.12);
c+=(grain-.5)*.022;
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
const u=Object.fromEntries(['size','mouse','time','light','interactionAge','interaction','motionEnabled','audioBass','audioLevel'].map(k=>[k,gl.getUniformLocation(program,k)]));
const motion=matchMedia('(prefers-reduced-motion: reduce)');let x=0,y=0,px=0,py=0,last=-100,dirty=true,ix=.5,iy=.5,clicked=-100000;
const move=e=>{x=e.clientX/innerWidth-.5;y=.5-e.clientY/innerHeight;};
const press=e=>{if(motion.matches||e.button!==0||e.target.closest?.('button,a,input,textarea,select,dialog,[role=button],.breathing-banner'))return;ix=e.clientX/innerWidth;iy=1.-e.clientY/innerHeight;clicked=performance.now();dirty=true;};
const change=()=>{dirty=true;if(!dead&&!document.hidden&&!raf)raf=requestAnimationFrame(frame);};const visibility=()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else change();};const theme=new MutationObserver(change);theme.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
window.addEventListener('pointermove',move,{passive:true});window.addEventListener('pointerdown',press,{passive:true});window.addEventListener('resize',change);motion.addEventListener('change',change);document.addEventListener('visibilitychange',visibility);
function frame(ms){raf=0;if(dead||document.hidden)return;if(!motion.matches)raf=requestAnimationFrame(frame);if(motion.matches&&!dirty)return;if(!dirty&&ms-last<33)return;last=ms;dirty=false;
const scale=Math.min(.85,1150/Math.max(1,innerWidth),Math.sqrt(850000/Math.max(1,innerWidth*innerHeight)));const w=Math.max(1,Math.round(innerWidth*scale)),h=Math.max(1,Math.round(innerHeight*scale));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h);}
px+=(x-px)*.06;py+=(y-py)*.06;gl.uniform2f(u.size,w,h);gl.uniform2f(u.mouse,motion.matches?0:px,motion.matches?0:py);gl.uniform1f(u.time,motion.matches?0:ms/1000);gl.uniform1f(u.light,document.documentElement.dataset.theme==='light'?1:0);gl.uniform2f(u.interaction,ix,iy);gl.uniform1f(u.interactionAge,Math.max(0,(ms-clicked)/1000));gl.uniform1f(u.motionEnabled,motion.matches?0:1);gl.uniform1f(u.audioBass,motion.matches?0:radioSignal.bass);gl.uniform1f(u.audioLevel,motion.matches?0:radioSignal.level);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);canvas.dataset.ready='true';}
const lost=e=>{e.preventDefault();canvas.dataset.ready='false';dead=true;cancelAnimationFrame(raf);};canvas.addEventListener('webglcontextlost',lost);raf=requestAnimationFrame(frame);
return()=>{dead=true;cancelAnimationFrame(raf);theme.disconnect();window.removeEventListener('pointermove',move);window.removeEventListener('pointerdown',press);window.removeEventListener('resize',change);motion.removeEventListener('change',change);document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('webglcontextlost',lost);gl.deleteBuffer(buffer);gl.deleteProgram(program);shaders.forEach(s=>gl.deleteShader(s));};
},[]);
return <canvas className="living-atmosphere" ref={ref} aria-hidden="true"/>;
}
