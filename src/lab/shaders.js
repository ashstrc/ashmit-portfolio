export const header=`precision mediump float;
uniform vec2 u_resolution;
uniform vec2 u_mouse;
uniform float u_time;
uniform float u_scale;
uniform float u_intensity;
uniform vec3 u_color;
`;
export const vertex=`attribute vec2 a_position;
void main(){gl_Position=vec4(a_position,0.0,1.0);}`;
export const shaders={
thunder:{name:'Obsidian Thunder',description:'Layered sine fields create luminous, folded interference bands.',code:`void main(){
 vec2 p=(2.0*gl_FragCoord.xy-u_resolution)/u_resolution.y;
 p*=u_scale;
 float t=u_time*.35;
 float a=sin(p.x*3.0+sin(p.y*2.0+t)*1.8+t);
 float b=sin(p.y*4.0+a*2.0-t);
 float ridge=pow(max(0.0,1.0-abs(a+b)*.5),12.0);
 float glow=exp(-abs(a+b)*3.0);
 vec3 col=vec3(.018,.024,.042)+u_color*(ridge*.8+glow*.25)*u_intensity;
 gl_FragColor=vec4(col,1.0);
}`},
water:{name:'Porcelain Water',description:'Domain warping produces flowing interference and caustic-like ridges.',code:`void main(){
 vec2 p=(2.0*gl_FragCoord.xy-u_resolution)/u_resolution.y*u_scale;
 float t=u_time*.4;
 for(int i=0;i<4;i++){
  float f=float(i)+1.0;
  p+=.32*vec2(sin(p.y*f*2.0+t),cos(p.x*f*2.0-t));
 }
 float v=sin(p.x*7.0)+cos(p.y*7.0);
 float caustic=exp(-abs(v)*5.0);
 vec3 col=vec3(.025,.065,.11)+u_color*(.12+.65*caustic)*u_intensity;
 gl_FragColor=vec4(col,1.0);
}`},
fractal:{name:'Fractal Orbit',description:'A Julia set, calculated through iterative complex-number multiplication.',code:`void main(){
 vec2 z=(2.0*gl_FragCoord.xy-u_resolution)/u_resolution.y*1.5/u_scale;
 vec2 c=vec2(-.745,.115)+.06*vec2(cos(u_time*.2),sin(u_time*.2));
 c+=.08*(u_mouse-.5);
 float steps=0.0;
 for(int i=0;i<80;i++){
  if(dot(z,z)>16.0)break;
  z=vec2(z.x*z.x-z.y*z.y,2.0*z.x*z.y)+c;
  steps+=1.0;
 }
 float v=steps/80.0;
 vec3 col=vec3(.012,.018,.035);
 if(steps<80.0)col+=u_color*(.25+.75*sin(v*18.0)*sin(v*18.0))*sqrt(v)*u_intensity;
 gl_FragColor=vec4(col,1.0);
}`},
cells:{name:'Cellular Field',description:'Voronoi distances create moving cellular boundaries.',code:`vec2 hash(vec2 p){
 return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);
}
void main(){
 vec2 p=gl_FragCoord.xy/u_resolution.y*5.0*u_scale;
 vec2 g=floor(p),f=fract(p);
 float d1=10.0,d2=10.0;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
  vec2 o=vec2(float(x),float(y));
  vec2 h=hash(g+o);
  vec2 r=o+.5+.42*sin(u_time*.5+6.2831*h)-f;
  float d=length(r);
  if(d<d1){d2=d1;d1=d;}else if(d<d2){d2=d;}
 }
 float edge=1.0-smoothstep(.01,.07,d2-d1);
 vec3 col=vec3(.02,.035,.055)+u_color*(edge*.75+exp(-d1*5.0)*.25)*u_intensity;
 gl_FragColor=vec4(col,1.0);
}`}
};
export function buildProgram(gl,body){
 const compile=(type,src)=>{const s=gl.createShader(type);if(!s)throw Error('Unable to allocate shader');gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const log=gl.getShaderInfoLog(s);gl.deleteShader(s);throw Error(log||'Shader compilation failed');}return s;};
 let vs,fs,p;
 try{vs=compile(gl.VERTEX_SHADER,vertex);fs=compile(gl.FRAGMENT_SHADER,header+body);p=gl.createProgram();if(!p)throw Error('Unable to allocate program');gl.attachShader(p,vs);gl.attachShader(p,fs);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p)||'Link failed');return p;}
 catch(e){if(p)gl.deleteProgram(p);throw e;}
 finally{if(vs)gl.deleteShader(vs);if(fs)gl.deleteShader(fs);}
}
