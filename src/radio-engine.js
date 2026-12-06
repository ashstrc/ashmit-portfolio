export const tracks=[
{name:'Midnight in Kyoto',type:'Japanese ambient',duration:224,root:48,tempo:68,scale:[0,2,3,7,9],chords:[0,3,7,2],color:'#b89461'},
{name:'Thunder Within',type:'Cinematic ambient',duration:198,root:43,tempo:84,scale:[0,3,5,7,10],chords:[0,5,3,7],color:'#d4aa64'},
{name:'Moonlit Sakura',type:'Japanese lo-fi',duration:245,root:53,tempo:76,scale:[0,2,4,7,9],chords:[0,4,7,2],color:'#b983a5'},
{name:'Silent Waters',type:'Peaceful instrumental',duration:217,root:50,tempo:58,scale:[0,2,5,7,9],chords:[0,5,2,7],color:'#6fa6c5'}
];
export const radioSignal={bass:0,level:0,playing:false,index:0};
const hz=n=>440*Math.pow(2,(n-69)/12);
export class RadioEngine{
constructor(){this.ctx=null;this.source=null;this.position=0;this.started=0;this.playing=false;this.index=0;this.volume=.65;this.cache=new Map();}
async init(){if(!this.ctx){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error('Web Audio is unavailable');this.ctx=new Audio();this.gain=this.ctx.createGain();this.gain.gain.value=this.volume*.75;this.analyser=this.ctx.createAnalyser();this.analyser.fftSize=256;this.analyser.smoothingTimeConstant=.82;this.gain.connect(this.analyser);this.analyser.connect(this.ctx.destination);this.bins=new Uint8Array(this.analyser.frequencyBinCount);}await this.ctx.resume();}
async compose(index){if(this.cache.has(index))return this.cache.get(index);const tr=tracks[index],beat=60/tr.tempo,seconds=beat*32;const c=new OfflineAudioContext(2,Math.ceil((seconds+3)*32000),32000);const bus=c.createGain();bus.gain.value=.62;const compressor=c.createDynamicsCompressor();bus.connect(compressor);compressor.connect(c.destination);
const delay=c.createDelay(2);delay.delayTime.value=beat*.75;const feedback=c.createGain();feedback.gain.value=.27;const wet=c.createGain();wet.gain.value=.23;delay.connect(feedback);feedback.connect(delay);delay.connect(wet);wet.connect(bus);
function tone(note,start,duration,amp,type='sine',pan=0,attack=.025){const o=c.createOscillator(),g=c.createGain(),p=c.createStereoPanner();o.type=type;o.frequency.value=hz(note);p.pan.value=pan;g.gain.setValueAtTime(.0001,start);g.gain.exponentialRampToValueAtTime(amp,start+attack);g.gain.exponentialRampToValueAtTime(.0001,start+duration);o.connect(g);g.connect(p);p.connect(bus);p.connect(delay);o.start(start);o.stop(start+duration+.02);}
for(let bar=0;bar<8;bar++){const base=tr.root+tr.chords[bar%4],at=bar*4*beat;for(let j=0;j<3;j++){tone(base+[0,7,12][j],at,beat*4.6,.035,'sine',(j-1)*.45,beat*.8);tone(base+[0,7,12][j]+12,at+.02,beat*4.2,.012,'triangle',(1-j)*.5,beat*.7);}tone(base-12,at,beat*3.8,.075,'sine',0,.13);
for(let k=0;k<4;k++){if((bar+k+index)%5===3)continue;const degree=tr.scale[(bar*3+k*2+index)%5];const when=at+k*beat+((k%2)*.035);tone(base+12+degree,when,beat*1.8,.065,'sine',Math.sin(bar+k)*.6);tone(base+24+degree,when,beat*.55,.012,'triangle',-.25);if(index===1||index===2)tone(base-12,when,beat*.45,.025,'sine',0,.02);}}
const rendered=await c.startRendering();const length=Math.floor(seconds*32000),out=this.ctx.createBuffer(2,length,32000);for(let ch=0;ch<2;ch++){const src=rendered.getChannelData(ch),dst=out.getChannelData(ch);for(let i=0;i<length;i++){const tail=i+length;dst[i]=src[i]+(tail<src.length?src[tail]:0);}}this.cache.set(index,out);return out;}
stopSource(){if(this.source){try{this.source.stop();}catch{}this.source.disconnect();this.source=null;}}
async play(index=this.index,position=this.position){const ticket=this.ticket=(this.ticket||0)+1;await this.init();const buffer=await this.compose(index);if(ticket!==this.ticket)return false;this.stopSource();this.index=index;this.position=position;const source=this.ctx.createBufferSource();source.buffer=buffer;source.loop=true;source.connect(this.gain);source.start(0,position%buffer.duration);this.source=source;this.started=this.ctx.currentTime;this.playing=true;radioSignal.playing=true;radioSignal.index=index;return true;}
get time(){return this.playing?Math.min(tracks[this.index].duration,this.position+this.ctx.currentTime-this.started):this.position;}
pause(){this.ticket=(this.ticket||0)+1;this.position=this.time;this.stopSource();this.playing=false;radioSignal.bass=radioSignal.level=0;radioSignal.playing=false;}
setVolume(v){this.volume=v;if(this.gain)this.gain.gain.setTargetAtTime(v*.75,this.ctx.currentTime,.05);}
spectrum(){if(!this.playing||!this.analyser)return null;this.analyser.getByteFrequencyData(this.bins);let bass=0,level=0;for(let i=0;i<this.bins.length;i++){level+=this.bins[i];if(i<5)bass+=this.bins[i];}radioSignal.bass=bass/(5*255);radioSignal.level=level/(this.bins.length*255);return this.bins;}
dispose(){this.pause();this.ctx?.close().catch(()=>{});this.cache.clear();}
}
