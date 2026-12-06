import {themeAssets} from './asset-data.js';
import React,{useEffect,useRef} from 'react';
const vertex=`attribute vec2 position; varying vec2 uv; void main(){uv=position*.5+.5;gl_Position=vec4(position,0.,1.);}`;
const fragment=`precision highp float;
varying vec2 uv;
uniform sampler2D art;
uniform vec2 resolution, imageSize, pointer;
uniform float time, age, reduced, water;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){float v=0.;float a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+13.;a*=.5;}return v;}
void main(){
vec2 p=uv;float t=time*(1.-reduced);
vec2 ratio=resolution/imageSize;vec2 cover=resolution/(imageSize*max(ratio.x,ratio.y));
vec2 q=(p-.5)*cover*.99+.5;
if(water<.5) q.x+=max(0.,1.-cover.x)*.12;
q+=pointer*.012*(1.-reduced);
float mask=smoothstep(.35,.85,p.x)*smoothstep(.15,.7,p.y);
// Localized deformation fields; keep the face and background comparatively stable.
float hair=exp(-dot((p-vec2(.49,.83))*vec2(7.,12.),(p-vec2(.66,.73))*vec2(7.,12.)));
float cloth=exp(-dot((p-vec2(.83,.65))*vec2(5.,6.),(p-vec2(.77,.35))*vec2(5.,6.)));
float pulse=smoothstep(.12,.48,age)*(1.-smoothstep(.65,1.7,age));
q.x+=(sin(q.y*38.+t*2.1)*.003*hair+sin(q.y*19.-t*1.6)*(.004+.009*pulse)*cloth)*(1.-reduced);
q.y+=sin(t*1.45)*.002*cloth*(1.-reduced);
if(water>.5){
float flow=pow(abs(p.y-.55),.7);
// Preserve the full character vertically; softly extend the scenery at the sides.
vec2 fit=vec2(resolution.x/resolution.y*imageSize.y/imageSize.x,1.);
q=(p-.5)*fit+.5+pointer*.008*(1.-reduced);
float outside=max(max(-q.x,q.x-1.),0.);
q.x=1.-abs(mod(q.x,2.)-1.);
q+=vec2(sin(p.y*35.+p.x*9.-t*2.4),cos(p.x*24.-t*1.8))*.008*flow*(1.-reduced);
vec3 base=texture2D(art,clamp(q,0.,1.)).rgb;
base=mix(base,vec3(.055,.12,.21),smoothstep(0.,.55,outside)*.7);
float a=smoothstep(0.,.4,age)*(1.-smoothstep(1.1,2.4,age))*(1.-reduced);
float wave=.24+.12*sin(p.x*8.-age*3.)+.1*sin(p.x*15.-age*2.);
float d=abs(p.y-wave);
float foam=fbm(vec2(p.x*38.-t*3.,p.y*45.));
base+=vec3(.12,.52,.85)*exp(-d*28.)*a*.55+vec3(.65,.88,1.)*exp(-d*100.)*foam*a;
for(int i=0;i<28;i++){float k=float(i);vec2 pos=vec2(fract(hash(vec2(k,3.))+t*.035),fract(hash(vec2(k,7.))+t*.025));float dist=length((p-pos)*vec2(resolution.x/resolution.y,1.));base+=vec3(.4,.75,1.)*exp(-dist*440.)*(.12+a*.65)*(1.-reduced);}
gl_FragColor=vec4(base,1.);return;
}
vec3 col=texture2D(art,clamp(q,0.,1.)).rgb;
float envelope=smoothstep(0.,.35,age)*(1.-smoothstep(.8,2.4,age))*(1.-reduced);
float discharge=smoothstep(.35,.55,age)*(1.-smoothstep(.85,1.5,age))*envelope;
float fog=fbm(vec2(p.x*5.-t*.07,p.y*4.));
float sky=smoothstep(.35,.85,q.y)*(1.-smoothstep(.25,.55,q.x));
col+=vec3(.07,.10,.17)*fog*sky*.22*(1.-reduced);
float gold=max(0.,col.r-col.b)*smoothstep(.45,.85,col.r);
col+=vec3(1.,.55,.12)*gold*envelope*.22;
float blade=exp(-abs(q.y-(.12+.14*q.x))*52.)*smoothstep(.23,.38,q.x);
float charge=smoothstep(0.,.35,age)*(1.-smoothstep(.48,1.3,age))*(1.-reduced);
col+=vec3(1.,.65,.18)*blade*charge*.38;
float y=.12+.14*q.x+.035*(fbm(vec2(q.x*38.,floor(age*10.)))-.5);
float d=abs(q.y-y);
float bolt=exp(-d*380.)+exp(-d*65.)*.55+exp(-d*15.)*.12;
float sweep=smoothstep(p.x-.2,p.x+.04,(age-.35)*1.8);
col+=vec3(1.,.68,.19)*bolt*discharge*sweep*1.4;
// A traveling luminous edge and soft reflected light beneath the discharge.
float front=(age-.35)*1.8;
float head=exp(-pow((p.x-front)*13.,2.));
col+=vec3(1.,.86,.48)*head*exp(-d*85.)*discharge*1.7;
col+=vec3(.9,.48,.09)*exp(-d*9.)*discharge*sweep*.18;
col+=vec3(.8,.42,.08)*envelope*.14*exp(-length((p-vec2(.6,.4))*vec2(1.,2.))*3.);
for(int i=0;i<32;i++){float k=float(i);vec2 seed=vec2(hash(vec2(k,3.)),hash(vec2(k,7.)));vec2 pos=vec2(fract(seed.x+t*.018),fract(seed.y+t*.045));float dist=length((p-pos)*vec2(resolution.x/resolution.y,1.));float spark=exp(-dist*650.)+exp(-dist*170.)*.15;col+=vec3(1.,.65,.22)*spark*(.08+envelope*.8)*(1.-reduced);}
gl_FragColor=vec4(col,1.);
}`;
export default function ThunderScene({active,water=false}){
const canvas=useRef(null),trigger=useRef(-100);
useEffect(()=>{if(active)trigger.current=performance.now()/1000;},[active]);
useEffect(()=>{
const c=canvas.current,gl=c.getContext('webgl',{alpha:false,antialias:false});if(!gl)return;
let frame=0,disposed=false,visible=true,ready=false,last=-Infinity,lost=false;const motion=matchMedia('(prefers-reduced-motion: reduce)');
function compile(type,source){const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);return null;}return s;}
const vs=compile(gl.VERTEX_SHADER,vertex),fs=compile(gl.FRAGMENT_SHADER,fragment);if(!vs||!fs){if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);return;}
const program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);return;}
gl.useProgram(program);const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const loc=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
const u=Object.fromEntries(['art','resolution','imageSize','pointer','time','age','reduced','water'].map(n=>[n,gl.getUniformLocation(program,n)]));
const texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
const img=new Image();img.onload=()=>{if(disposed)return;gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.uniform2f(u.imageSize,img.width,img.height);ready=true;wake();};img.decoding='async';img.src=themeAssets(water?'light':'dark').banner;
let x=0,y=0,px=0,py=0;const parent=c.parentElement;
const move=e=>{const b=parent.getBoundingClientRect();x=(e.clientX-b.left)/b.width-.5;y=.5-(e.clientY-b.top)/b.height;};const leave=()=>{x=y=0;};parent.addEventListener('pointermove',move);parent.addEventListener('pointerleave',leave);
function canRender(){return !disposed&&!lost&&ready&&visible&&!document.hidden&&!motion.matches}
function wake(){if(canRender()){if(!frame)frame=requestAnimationFrame(render)}else{cancelAnimationFrame(frame);frame=0;if(lost||motion.matches)c.style.opacity='0'}}
const observer=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;wake()}):null;observer?.observe(c);
const onLost=e=>{e.preventDefault();lost=true;wake()};c.addEventListener('webglcontextlost',onLost);
document.addEventListener('visibilitychange',wake);motion.addEventListener('change',wake);window.addEventListener('resize',wake);
function render(ms){frame=0;if(!canRender())return;frame=requestAnimationFrame(render);if(ms-last<32)return;last=ms;
const width=Math.max(1,c.clientWidth),height=Math.max(1,c.clientHeight);const dpr=Math.min(devicePixelRatio||1,1.5,Math.sqrt(650000/(width*height)));const w=Math.max(1,Math.floor(width*dpr)),h=Math.max(1,Math.floor(height*dpr));
if(c.width!==w||c.height!==h){c.width=w;c.height=h;gl.viewport(0,0,w,h);}px+=(x-px)*.06;py+=(y-py)*.06;gl.uniform2f(u.resolution,w,h);gl.uniform2f(u.pointer,px,py);gl.uniform1f(u.time,ms/1000);gl.uniform1f(u.age,Math.max(0,ms/1000-trigger.current));gl.uniform1f(u.reduced,0);gl.uniform1f(u.water,water?1:0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);c.style.opacity='1';}
wake();
return()=>{disposed=true;cancelAnimationFrame(frame);observer?.disconnect();img.onload=null;img.onerror=null;document.removeEventListener('visibilitychange',wake);motion.removeEventListener('change',wake);window.removeEventListener('resize',wake);c.removeEventListener('webglcontextlost',onLost);parent.removeEventListener('pointermove',move);parent.removeEventListener('pointerleave',leave);gl.deleteTexture(texture);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);};
},[water]);
return <canvas ref={canvas} className={water?"water-gpu":"thunder-gpu"} aria-hidden="true" style={{position:'absolute',inset:0,width:'100%',height:'100%',opacity:0,pointerEvents:'none'}}/>;
}
