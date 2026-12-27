/* Base comune dei modelli con film (nata con Notturna).
   Il film lo mostra il lettore <video>: lo scroll ne regola solo la velocità. Per risalire c'è una copia al contrario.
   Testi e numeri seguono il fotogramma che si vede davvero. */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t,ez=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)},smo=(a,b,dt,k=9)=>calm||Math.abs(b-a)>.4?b:a+(b-a)*(1-Math.exp(-dt*k));
/* cifre che rotolano: <span class="rl"> */
const roll=(e,v)=>{v=String(v);while(e.children.length<v.length){const i=document.createElement('i');i.innerHTML='<span>'+[...'0123456789'].map(c=>`<em>${c}</em>`).join('')+'</span>';e.prepend(i)}[...e.children].forEach((i,k)=>{const j=k-(e.children.length-v.length),d=j<0?0:+v[j];i.style.width=j<0?'0':'';i.firstChild.style.transform=`translateY(${-d*1.2}em)`})};
/* film({sec,stage,video,back,N,ST,flat,draw}): ST = fotogramma di ogni tappa, draw(u,{i,p,q},largo) */
function film(o){
 const A=o.video,FPS=o.fps||60,N=o.N,ST=o.ST,K=ST.length-1,FL=o.flat||.955,wt=ST.slice(1).map((s,i)=>s-ST[i]+60),tw=wt.reduce((a,b)=>a+b),US=[0];wt.forEach(w=>US.push(US[US.length-1]+w/tw));A.muted=true;
 let H,po,B=null,act=A,busy=0,seek=false,T=0,last=0,dirty=true;
 const at=u=>{u=cl(u/FL);let i=0;while(i<K-1&&u>=US[i+1])i++;const p=cl((u-US[i])/(US[i+1]-US[i]));return{i,p,q:mix(p,p*p*(3-2*p),.5)}},
  frameAt=u=>{const{i,q}=at(u);return mix(ST[i],ST[i+1],q)},
  inv=f=>{let i=0;while(i<K-1&&f>=ST[i+1])i++;const q=cl((f-ST[i])/(ST[i+1]-ST[i]));let a=0,b=1;for(let k=0;k<16;k++){const p=(a+b)/2;mix(p,p*p*(3-2*p),.5)<q?a=p:b=p}return mix(US[i],US[i+1],a)*FL},
  now=()=>cl((act===A?act.currentTime*FPS:N-act.currentTime*FPS)/N)*(N-1),tm=(v,f)=>((v===A?f:N-1-f)+.5)/FPS;
 const loadB=()=>{if(B||!o.back)return;B=A.cloneNode();B.id='';B.removeAttribute('poster');B.src=o.back;B.muted=true;B.style.zIndex=0;A.style.zIndex=1;A.after(B);B.load()};
 const swap=(v,f)=>{if(busy)return;busy=performance.now();act.pause();v.addEventListener('seeked',()=>{if(act===v)return;busy=0;v.style.zIndex=2;act.style.zIndex=1;act=v},{once:true});v.currentTime=tm(v,f)};
 const setR=(v,r)=>{r=Math.max(.2,Math.min(5,r));if(Math.abs(v.playbackRate-r)>r*.07)v.playbackRate=r;if(v.paused)v.play().catch(e=>{if(e.name==='NotAllowedError')seek=true})};
 const drive=u=>{const w=frameAt(u),f=now(),e=w-f;if(A.readyState<1)return;
  if(busy){if(performance.now()-busy>900)busy=0;return}
  if(act.seeking)return;
  if(Math.abs(e)<1.3){if(!act.paused)act.pause();return}
  if(seek||calm){act.currentTime=tm(act,w);return}
  if(Math.abs(e)>420){act.pause();act.currentTime=tm(act,w-Math.sign(e)*30);return}
  if(e>0){if(act!==A){if(e>2.5)swap(A,f);return}setR(A,e*5.5/FPS)}
  else if(act===A){if(!A.paused)A.pause();if(e>-2.5)return;loadB();if(B&&B.readyState>1)swap(B,f);else A.currentTime=tm(A,w)}
  else setR(B,-e*5.5/FPS)};
 const size=()=>{H=o.stage.clientHeight;po=innerWidth<=760;dirty=true};
 /* gli ultimi 100lvh della sezione servono alla parte dopo, che sale a coprire il film */
 const goal=()=>{const r=o.sec.getBoundingClientRect();return[cl(-r.top/(r.height-2*H)),r.bottom>H*.1]};
 const loop=ms=>{requestAnimationFrame(loop);const dt=Math.min(.05,(ms-last)/1000);last=ms;const[g,vis]=goal();if(!vis){if(!act.paused)act.pause();return}
  drive(g);const fine=frameAt(g)>N-2.5&&now()>N-6,d=(A.readyState<2||fine?g:inv(now()))-T;if(Math.abs(d)>.00002||dirty){dirty=false;T+=calm?d:d*(1-Math.exp(-dt*(fine?7:14)));o.draw(T,at(T),!po,[A,B])}};
 A.addEventListener('progress',()=>{const b=A.buffered;if(b.length&&b.end(b.length-1)>A.duration-.6)loadB()});
 let rw=innerWidth,rh=innerHeight;addEventListener('resize',()=>{if(innerWidth!==rw||Math.abs(innerHeight-rh)>160||!po){rw=innerWidth;rh=innerHeight;size()}});
 size();requestAnimationFrame(loop);
 window.__at=async u=>{const r=o.sec.getBoundingClientRect();scrollTo(0,scrollY+r.top+u*(r.height-2*H));while(A.readyState<2)await new Promise(r=>setTimeout(r,40));for(let k=0;k<200&&(Math.abs(frameAt(u)-now())>3||Math.abs(T-u)>.002);k++)await new Promise(r=>setTimeout(r,40))};
 window.__st=()=>({want:frameAt(goal()[0]),now:now(),c:0,rate:act.playbackRate,paused:act.paused,verso:act===A?'avanti':'indietro',seek});
 return{get H(){return H},get po(){return po},US}}
