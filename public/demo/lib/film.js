/* Motore comune dei modelli 3D: un film guidato dallo scroll.
   Film({scenes:[[nome,t]…], end, secs, bg:[[t,[r,g,b]]…], words:[[da,a,testo,colore]…], light:[[da,a]…],
         side:[[t,-1…1]…], cam:[[t,[x,y,z],[guarda],adatta?]…], far, panels, sun, build(K)->(t,w)=>{}})
   t = posizione nel film, w = secondi (0 se il visitatore preferisce meno movimento). */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const ss=(a,b,t)=>{t=Math.min(1,Math.max(0,(t-a)/(b-a)));return t*t*(3-2*t)},mix=(a,b,k)=>a+(b-a)*k;
const key=(t,K)=>{if(t<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(t<=K[i][0]){const k=ss(K[i-1][0],K[i][0],t),a=K[i-1][1],b=K[i][1];return a.map?a.map((v,j)=>mix(v,b[j],k)):mix(a,b,k)}return K[K.length-1][1]};
/* salto elastico: arriva, supera di poco, si ferma */
const pop=(a,b,t)=>{const k=Math.min(1,Math.max(0,(t-a)/(b-a)));return k<=0?0:k>=1?1:1+Math.pow(2,-10*k)*Math.sin((k*6-.75)*2.094)};
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const smin=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k/4};

/* superficie morbida da una funzione distanza (surface nets) */
function sdf(f,a,b,n){const T=THREE,h=Math.max(b[0]-a[0],b[1]-a[1],b[2]-a[2])/n,N=[0,1,2].map(i=>Math.ceil((b[i]-a[i])/h)+1),st=[1,N[0],N[0]*N[1]],D=new Float32Array(N[0]*N[1]*N[2]),V=new Int32Array(D.length).fill(-1),P=[],I=[];
 let q=0;for(let k=0;k<N[2];k++)for(let j=0;j<N[1];j++)for(let i=0;i<N[0];i++)D[q++]=f(a[0]+i*h,a[1]+j*h,a[2]+k*h);
 for(let k=0;k<N[2]-1;k++)for(let j=0;j<N[1]-1;j++)for(let i=0;i<N[0]-1;i++){const o=i*st[0]+j*st[1]+k*st[2];let c=0,s=[0,0,0];
  for(let e=0;e<8;e++)for(let d=0;d<3;d++){if(e>>d&1)continue;const g=e|1<<d,A=D[o+(e&1)*st[0]+(e>>1&1)*st[1]+(e>>2&1)*st[2]],B=D[o+(g&1)*st[0]+(g>>1&1)*st[1]+(g>>2&1)*st[2]];if(A<0===B<0)continue;const m=A/(A-B);for(let x=0;x<3;x++)s[x]+=(e>>x&1)+(x===d?m:0);c++}
  if(c){V[o]=P.length/3;P.push(a[0]+(i+s[0]/c)*h,a[1]+(j+s[1]/c)*h,a[2]+(k+s[2]/c)*h)}}
 for(let k=0;k<N[2]-1;k++)for(let j=0;j<N[1]-1;j++)for(let i=0;i<N[0]-1;i++){const p=[i,j,k],o=i*st[0]+j*st[1]+k*st[2];for(let d=0;d<3;d++){const u=(d+1)%3,v=(d+2)%3;if(!p[u]||!p[v])continue;const A=D[o]<0;if(A===D[o+st[d]]<0)continue;const w=V[o-st[u]-st[v]],x=V[o-st[v]],y=V[o],z=V[o-st[u]];A?I.push(w,x,y,w,y,z):I.push(w,y,x,w,z,y)}}
 const g=new T.BufferGeometry(),e=h*.5,R=new Float32Array(P.length);for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2],X=f(x+e,y,z)-f(x-e,y,z),Y=f(x,y+e,z)-f(x,y-e,z),Z=f(x,y,z+e)-f(x,y,z-e),l=Math.hypot(X,Y,Z)||1;R[i]=X/l;R[i+1]=Y/l;R[i+2]=Z/l}
 g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(R,3));g.setIndex(I);return g}

function run(o){
const T=THREE,cv=$('#gl'),R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true}),small=innerWidth<760;
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=o.exposure||1.15;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),C=new T.PerspectiveCamera(o.fov||32,1,.05,160);
{const e=new T.Scene();e.background=new T.Color(...(o.ambient||[.42,.4,.4]));for(const[x,y,z,w,h,i,c=0xffffff]of o.panels||[[-6,3,4,2.4,8,9],[6,2,2,1.4,7,6],[0,8,0,7,4,7],[2,1,-7,8,2,3],[0,-6,0,12,12,.25,0x806a60]]){const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:2}));m.position.set(x,y,z);m.lookAt(0,0,0);e.add(m)}S.environment=new T.PMREMGenerator(R).fromScene(e,.03).texture}
const sun=new T.DirectionalLight(o.sunColor||0xfff3e0,o.sunPower||2.2),sr=o.shadow||4;sun.position.set(...(o.sun||[-3.5,6,5]));sun.castShadow=true;sun.shadow.mapSize.set(small?1024:2048,small?1024:2048);Object.assign(sun.shadow.camera,{left:-sr,right:sr,top:sr,bottom:-sr,near:.5,far:sr*6});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun);
const O=new T.Object3D,pv=new T.Vector3;
const wm=new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{a:{value:0},t:{value:2},b:{value:-1},asp:{value:1},k:{value:0},dr:{value:1},c:{value:new T.Vector3}},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`varying vec2 v;uniform float a,t,b,asp,k,dr;uniform vec3 c;
 float drip(float x){float i=floor(x),f=fract(x)-.5,h=fract(sin(i*91.7)*437.5);return (.12+.42*h)*exp(-f*f*(16.+20.*h));}
 float H(vec2 p){float x=p.x*asp;float lo=b-dr*(drip(x*5.)+.5*drip(x*9.+3.))+.03*sin(x*6.+k);float hi=t+.05*sin(x*4.+k)+.03*sin(x*9.-k*1.3)+.22*dr*drip(x*3.5+7.);
  float d=min(hi-p.y,p.y-lo);if(d<0.)return -1.;return (1.-exp(-d*22.))*.05+.012*sin(x*3.+sin(p.y*5.+k)*1.4)+.008*sin(p.y*9.+x*4.+k);}
 void main(){float h=H(v);if(h<-.5||a<.003)discard;float e=.004;float hx=H(v+vec2(e/asp,0.)),hy=H(v+vec2(0.,e));if(hx<-.5)hx=h-.012;if(hy<-.5)hy=h-.012;
  vec3 n=normalize(vec3(h-hx,h-hy,e*1.6));float s=pow(max(dot(n,normalize(vec3(-.45,.6,.75))),0.),38.);float l=.62+.5*max(dot(n,normalize(vec3(-.4,.7,.6))),0.);
  gl_FragColor=vec4(c*l+vec3(1.)*s*.4,a);}`});
const wp=new T.Mesh(new T.PlaneGeometry(2,2),wm);wp.frustumCulled=false;wp.renderOrder=99;S.add(wp);
const K={T,S,C,R,sun,small,calm,ss,mix,key,pop,rnd,smin,sdf,clear:0,side:0,port:false,
 tex(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.redraw=()=>{f(c.getContext('2d'),w,h);t.needsUpdate=true};document.fonts&&document.fonts.ready.then(t.redraw);return t},
 M:o=>new T.MeshPhysicalMaterial(o),
 mesh(g,m,p,x=0,y=0,z=0,sh=1){const q=new T.Mesh(g,m);q.castShadow=q.receiveShadow=!!sh;q.position.set(x,y,z);p&&p.add(q);return q},
 grp(p){const g=new T.Group();(p||S).add(g);return g},
 lathe:(p,n=72,a=0,l=Math.PI*2)=>new T.LatheGeometry(p.map(q=>new T.Vector2(q[0],q[1])),n,a,l),
 /* come lathe, ma con profilo ammorbidito */
 slathe:(p,n=72,k=60)=>new T.LatheGeometry(new T.SplineCurve(p.map(q=>new T.Vector2(q[0],q[1]))).getPoints(k).map(v=>(v.x=Math.max(0,v.x),v)),n),
 box:(x,y,z)=>new T.BoxGeometry(x,y,z),
 rbox(x,y,z,r=.05){const s=new T.Shape(),a=x/2-r,b=y/2-r;s.absarc(a,b,r,0,Math.PI/2);s.absarc(-a,b,r,Math.PI/2,Math.PI);s.absarc(-a,-b,r,Math.PI,Math.PI*1.5);s.absarc(a,-b,r,Math.PI*1.5,Math.PI*2);const q=Math.min(r,z/2)*.6,g=new T.ExtrudeGeometry(s,{depth:z-2*q,bevelSize:0,bevelThickness:q,bevelOffset:0,bevelSegments:1,curveSegments:5});g.translate(0,0,-z/2+q);return g},
 inst(g,m,n,p){const q=new T.InstancedMesh(g,m,n);q.frustumCulled=false;q.castShadow=q.receiveShadow=true;(p||S).add(q);q.d=Array.from({length:n},()=>[rnd(),rnd(),rnd(),rnd(),rnd()]);return q},
 /* sistema un'istanza; se keep è falso si rimpicciolisce dove c'è il testo */
 put(q,i,x,y,z,a,b,c,s,keep){O.position.set(x,y,z);O.rotation.set(a,b,c);let k=1;if(!keep&&K.clear>0){pv.set(x,y,z).project(C);const X=K.port?0:K.side*pv.x,Y=pv.y;k=1-K.clear*(K.port?1-ss(-.42,-.2,Y):(1-ss(-.16,0,X))*(1-ss(.42,.62,Math.abs(Y))))}
  if(s.map)O.scale.set(Math.max(s[0]*k,1e-4),Math.max(s[1]*k,1e-4),Math.max(s[2]*k,1e-4));else O.scale.setScalar(Math.max(s*k,1e-4));O.updateMatrix();q.setMatrixAt(i,O.matrix);q.instanceMatrix.needsUpdate=true},
 wipe(a,t,b,c,dr=1){const u=wm.uniforms;u.a.value=a;u.t.value=t;u.b.value=b;u.c.value.set(c[0]/255,c[1]/255,c[2]/255);u.dr.value=dr;wp.visible=a>.003},
 blob(w,h,c='40,20,20',al=.5){const t=K.tex(256,256,(g,W)=>{g.clearRect(0,0,W,W);const q=g.createRadialGradient(128,128,8,128,128,128);q.addColorStop(0,`rgba(${c},${al})`);q.addColorStop(.5,`rgba(${c},${al*.4})`);q.addColorStop(1,`rgba(${c},0)`);g.fillStyle=q;g.fillRect(0,0,W,W)}),m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.rotation.x=-Math.PI/2;S.add(m);return m}};
const draw=o.build(K);

const stage=$('#stage'),film=$('#film'),big=$('.big'),caps=$$('.cap').map(e=>[e,+e.dataset.a,+e.dataset.b]),END=o.end||6.05,SC=o.scenes,words=o.words||[],light=o.light||[],css=getComputedStyle(document.documentElement),dk=css.getPropertyValue('--dark').trim(),lt=css.getPropertyValue('--light').trim();
$('#dots').innerHTML=SC.map(([n],i)=>`<a href="#film" data-i="${i}" aria-label="${n}" title="${n}"></a>`).join('');const dots=$$('#dots a');
const isL=t=>light.some(q=>t>=q[0]&&t<q[1]);
let W,Hh,word=-1,cur=-1,ui=null;
const size=()=>{W=stage.clientWidth;Hh=stage.clientHeight;K.port=W<761;R.setPixelRatio(Math.min(devicePixelRatio||1,K.port?1.6:1.75));R.setSize(W,Hh,false);C.aspect=W/Hh;wm.uniforms.asp.value=Math.max(.55,W/Hh)};
const camP=o.cam.map(k=>[k[0],k[1]]),camL=o.cam.map(k=>[k[0],k[2]]),camF=o.cam.map(k=>[k[0],k[3]??1]);
function frame(t,now){const w=calm?0:now,port=K.port;
 const f0=port?(o.far||1.42):(o.desk||1)*Math.max(1,1.35/C.aspect),p=key(t,camP),l=key(t,camL),fit=key(t,camF),f=mix(1,f0,fit);
 C.position.set(l[0]+(p[0]-l[0])*f,l[1]+(p[1]-l[1])*f,l[2]+(p[2]-l[2])*f);C.lookAt(...l);
 K.clear=Math.max(0,...caps.map(([,a,b])=>ss(a-.05,a+.16,t)*(1-ss(b-.14,b,t))));K.side=key(t,o.side);
 C.setViewOffset(W,Hh,port?0:-K.side*W*(o.shift||.17),port?Hh*(o.lift??.15)*fit:0,W,Hh);C.updateMatrixWorld();
 wp.visible=false;wm.uniforms.k.value=w*.5+t*3;draw(t,w);
 const c=key(t,o.bg);stage.style.background=c.length>3?`linear-gradient(rgb(${c.slice(0,3).map(Math.round)}),rgb(${c.slice(3).map(Math.round)}))`:`rgb(${c.map(Math.round)})`;
 const wi=words.findIndex(q=>t>=q[0]&&t<q[1]);if(wi!==word){word=wi;if(wi>=0){big.innerHTML=words[wi][2];big.style.color=words[wi][3]}}
 if(wi<0)big.style.opacity=0;else{const[a,b]=words[wi],n=(t-Math.max(a,0))/(Math.min(b,END)-Math.max(a,0));big.style.opacity=(a<0?1:ss(a,a+.15,t))*(b>8?1:1-ss(b-.15,b,t));big.style.transform=`translate3d(0,${a<0?-n*16:(.5-n)*14}%,0) scale(${1+n*.08})`}
 for(const[e,a,b]of caps){const i=ss(a,a+.14,t),u=ss(b-.12,b,t),v=i*(1-u);e.style.opacity=v;e.style.visibility=v>.02?'visible':'hidden';e.style.transform=`translate3d(0,calc(${port?'0px':'-50%'} + ${(1-i)*46-u*46}px),0)`}
 const L=isL(t);if(L!==ui){ui=L;stage.style.color=L?lt:dk;stage.classList.toggle('l',L)}
 let s=0;SC.forEach((q,i)=>{if(t>=q[1]-.5)s=i});if(s!==cur){cur=s;dots.forEach((d,i)=>i===s?d.setAttribute('aria-current','step'):d.removeAttribute('aria-current'))}
 R.render(S,C)}

const span=()=>film.offsetHeight-Hh,toY=t=>film.offsetTop+t/END*span(),go=y=>scrollTo({top:y,behavior:calm?'auto':'smooth'});
let t=0,last=0,auto=false,ay=0,seen=true,first=true,hs='';
const btn=$('#play'),setAuto=v=>{if(v===auto)return;auto=v;btn.textContent=v?'Pausa':'Guarda il film';btn.setAttribute('aria-pressed',v);if(v){ay=scrollY>=toY(END)-20?0:scrollY;scrollTo(0,ay)}};
btn.addEventListener('click',()=>setAuto(!auto));for(const e of['wheel','touchmove'])addEventListener(e,()=>setAuto(false),{passive:true});addEventListener('keydown',e=>{if(/Arrow|Page|Home|End|Escape/.test(e.key))setAuto(false)});
$('#dots').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();setAuto(false);go(toY(SC[a.dataset.i][1]))});
$('header .logo').addEventListener('click',e=>{e.preventDefault();setAuto(false);go(0)});
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>setAuto(false)));
const io=new IntersectionObserver(e=>seen=e[0].isIntersecting);io.observe(stage);
const ro=new ResizeObserver(()=>{size();first=true});ro.observe(stage);size();
const secs=$$('[data-ui]'),hd=$('header'),root=document.documentElement;
function loop(ms){requestAnimationFrame(loop);const dt=Math.min(.1,(ms-last)/1000);last=ms;
 if(auto){ay+=span()/(o.secs||75)*dt;scrollTo(0,ay);if(ay>=toY(END))setAuto(false)}
 const y=scrollY,past=y>toY(END)+Hh*.94;hd.classList.toggle('past',past);let L=isL(t);if(past)for(const s of secs){const r=s.getBoundingClientRect();if(r.top<36&&r.bottom>36)L=s.dataset.ui==='l'}
 if(L!==hs){hs=L;root.style.setProperty('--ui',L?lt:dk);root.style.setProperty('--ui2',L?dk:lt)}
 if(!seen)return;const g=Math.min(1,Math.max(0,(y-film.offsetTop)/span()))*END;t=first||calm?g:t+(g-t)*(1-Math.exp(-dt*7));first=false;frame(t,ms/1000)}
requestAnimationFrame(loop)}
window.Film=o=>{try{if(!window.THREE)throw Error('three');run(o)}catch(e){console.error(e);document.documentElement.classList.add('nogl')}};
}
