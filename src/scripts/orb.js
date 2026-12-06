import * as THREE from 'three';

const isMobile = window.matchMedia('(max-width: 760px)').matches;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const COUNT = isMobile ? 3200 : 6500;

// ---------- testi che compaiono ----------
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.target.classList.toggle('in', e.isIntersecting)),
  { threshold: 0.4 }
);
document.querySelectorAll('.chapter').forEach((el) => io.observe(el));

// ---------- scena 3D ----------
// Se il browser non riesce ad attivare WebGL (accelerazione grafica spenta, alcune
// macchine virtuali o browser di test), la pagina mostra una sfera statica al suo posto.
function startScene() {
  const probe = document.createElement('canvas');
  if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) throw new Error('WebGL non disponibile');
  // ---------- renderer / scene ----------
  const canvas = document.getElementById('scene');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  const group = new THREE.Group();
  scene.add(group);

  // ---------- particle attributes ----------
  const noisePos = new Float32Array(COUNT * 3);
  const spherePos = new Float32Array(COUNT * 3);
  const rand = new Float32Array(COUNT);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < COUNT; i++) {
    // stato 1: rumore sparso in un volume ampio
    const r = 2.2 + Math.pow(Math.random(), 0.6) * 4.5;
    const th = Math.random() * Math.PI * 2;
    const ph = Math.acos(2 * Math.random() - 1);
    noisePos[i * 3] = r * Math.sin(ph) * Math.cos(th) * 1.5;
    noisePos[i * 3 + 1] = r * Math.cos(ph) * 0.8;
    noisePos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 1.0;
    // stato 2: sfera perfetta (distribuzione di Fibonacci)
    const y = 1 - (i / (COUNT - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const t = golden * i;
    spherePos[i * 3] = Math.cos(t) * rad;
    spherePos[i * 3 + 1] = y;
    spherePos[i * 3 + 2] = Math.sin(t) * rad;
    rand[i] = Math.random();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(spherePos, 3));
  geo.setAttribute('aNoise', new THREE.BufferAttribute(noisePos, 3));
  geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));

  const uniforms = {
    uTime: { value: 0 },
    uT1: { value: 0 }, // rumore -> sfera
    uT2: { value: 0 }, // sfera -> aperta
    uT3: { value: 0 }, // aperta -> luce che si espande
    uSize: { value: isMobile ? 26 : 30 },
    uPR: { value: renderer.getPixelRatio() },
    isMob: { value: isMobile ? 1 : 0 },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: /* glsl */ `
      uniform float uTime, uT1, uT2, uT3, uSize, uPR, isMob;
      attribute vec3 aNoise;
      attribute float aRand;
      varying vec3 vColor;
      varying float vAlpha;

      float ease(float t){ return t*t*(3.0-2.0*t); }

      void main(){
        vec3 sphere = position * (1.0 + 0.012*sin(uTime*1.2 + aRand*6.283));
        vec3 drift = 0.18*vec3(sin(uTime*0.31 + aRand*21.0), cos(uTime*0.27 + aRand*13.0), sin(uTime*0.22 + aRand*7.0));
        vec3 noise = aNoise + drift;

        // ogni particella arriva con un leggero ritardo: il movimento sembra organico
        float t1 = ease(clamp(uT1*1.5 - aRand*0.5, 0.0, 1.0));
        vec3 p = mix(noise, sphere, t1);

        // apertura: la calotta superiore si solleva e si inclina, quella inferiore scende appena
        float t2 = ease(clamp(uT2*1.25 - aRand*0.25, 0.0, 1.0));
        float top = step(0.0, position.y);
        float a = -0.38 * t2 * top;
        p.yz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.yz;
        p.y += t2 * mix(-0.28, 0.95, top);

        // espansione: le particelle si allontanano e si dissolvono nella luce
        float t3 = uT3;
        p *= 1.0 + t3*t3*(4.0 + aRand*5.0);

        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uSize * uPR * (0.45 + aRand*0.9) * mix(isMob > 0.5 ? 2.0 : 1.5, 1.0, t1) / -mv.z;

        // palette iridescente tenue: lilla, cielo, rosa, con un tocco d'oro verso l'interno
        vec3 n = normalize(position);
        float k = dot(n, vec3(0.45, 0.7, 0.25))*0.5 + 0.5 + uTime*0.03 + aRand*0.15;
        vec3 lilac = vec3(0.56, 0.50, 0.92);
        vec3 sky   = vec3(0.47, 0.66, 0.95);
        vec3 rose  = vec3(0.92, 0.56, 0.78);
        vec3 c = mix(lilac, sky, 0.5+0.5*sin(k*6.283));
        c = mix(c, rose, 0.5+0.5*sin(k*6.283*0.5 + 1.7));
        vec3 gold = vec3(0.95, 0.68, 0.36);
        c = mix(c, gold, t2*0.55*(1.0-top)*(0.4+aRand*0.6));
        vColor = c;

        float noiseAlpha = 0.55 + aRand*0.4;
        vAlpha = mix(noiseAlpha, 0.9, t1) * (1.0 - smoothstep(0.35, 0.95, t3));
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = smoothstep(0.5, 0.1, d) * vAlpha;
        if (a < 0.01) discard;
        gl_FragColor = vec4(vColor, a);
      }
    `,
  });
  const points = new THREE.Points(geo, mat);
  group.add(points);

  // ---------- la luce interna ----------
  function glowTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(256, 256, 0, 256, 256, 256);
    grd.addColorStop(0.0, 'rgba(255,246,228,1)');
    grd.addColorStop(0.12, 'rgba(255,222,170,0.95)');
    grd.addColorStop(0.35, 'rgba(246,190,120,0.45)');
    grd.addColorStop(0.7, 'rgba(240,190,140,0.10)');
    grd.addColorStop(1.0, 'rgba(240,190,140,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 512, 512);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), transparent: true, depthWrite: false }));
  glow.scale.setScalar(0.001);
  scene.add(glow);

  // ---------- scroll ----------
  const target = { s: 0 };
  const cur = { s: 0 };
  const veil = document.getElementById('veil');
  const story = document.getElementById('story');
  let active = true;
  function readScroll() {
    const top = story ? story.offsetTop : 0;
    const end = story ? top + story.offsetHeight - window.innerHeight : Infinity;
    target.s = (window.scrollY - top) / window.innerHeight;
    // oltre la storia la scena si ferma: niente consumo di batteria
    const on = window.scrollY < end + window.innerHeight * 0.6;
    if (on !== active) {
      active = on;
      canvas.style.visibility = veil.style.visibility = on ? 'visible' : 'hidden';
      if (on) requestAnimationFrame(frame);
    }
  }
  window.addEventListener('scroll', readScroll, { passive: true });

  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.set(0, 0, w / h < 0.8 ? 8.2 : 6.2);
    camera.updateProjectionMatrix();
    uniforms.uPR.value = renderer.getPixelRatio();
    readScroll();
  }
  window.addEventListener('resize', resize);
  resize();

  const clamp01 = (x) => Math.min(1, Math.max(0, x));
  const clock = new THREE.Timer();

  function frame() {
    clock.update();
    const dt = Math.min(clock.getDelta(), 0.05);
    const time = clock.getElapsed();
    cur.s += (target.s - cur.s) * (reduceMotion ? 1 : 1 - Math.pow(0.0015, dt));

    const s = cur.s;
    uniforms.uTime.value = reduceMotion ? 0 : time;
    uniforms.uT1.value = clamp01((s - 0.45) / 1.15); // la sfera inizia a formarsi già nel capitolo "Dispersi"
    uniforms.uT2.value = clamp01((s - 2.0) / 0.95);   // sezione "Inside"
    uniforms.uT3.value = clamp01((s - 3.05) / 0.85);  // sezione "Found"

    group.rotation.y = (reduceMotion ? 0 : time * 0.06) + s * 0.35;
    group.rotation.x = 0.12 * Math.sin(time * 0.15);

    // la luce nasce quando la sfera si apre e alla fine riempie lo schermo
    const t2 = uniforms.uT2.value, t3 = uniforms.uT3.value;
    const g = 0.001 + t2 * 1.15 + t3 * t3 * 14;
    glow.scale.setScalar(g * (1 + 0.03 * Math.sin(time * 1.6)));
    glow.position.y = t2 * 0.15;
    veil.style.opacity = clamp01((t3 - 0.55) / 0.45).toFixed(3);

    renderer.render(scene, camera);
    if (active) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fallback(); });
}

function fallback() {
  const root = document.documentElement;
  if (root.classList.contains('no-webgl')) return;
  root.classList.add('no-webgl');
  const story = document.getElementById('story');
  const still = document.getElementById('orb-fallback');
  if (!story || !still) return;
  const update = () => {
    const end = story.offsetTop + story.offsetHeight - window.innerHeight * 0.6;
    still.style.visibility = window.scrollY < end ? 'visible' : 'hidden';
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

try {
  startScene();
} catch (err) {
  console.warn('[remoscano] Scena 3D non disponibile, uso la versione statica:', err && err.message);
  fallback();
}
