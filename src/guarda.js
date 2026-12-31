// The caravan guard in 3D, on /personagem-3d. Nothing here downloads until the visitor asks for it.
// One state (clip, frame, view) feeds the drawing, the slider and the caption.
const l = (en, br) => (document.documentElement.lang === 'pt-BR' ? br : en);
const palco = document.querySelector('#guarda');
const um = s => palco.querySelector(s);
const lista = s => [...palco.querySelectorAll(s)];
const QUADROS = 30;
const LACOS = new Set(['idle', 'run', 'stunned']);
// Metres from the camera, and the height it looks at, so that no clip leaves the picture.
const ENQUADRE = { attack: [3.6, 0.68], ability: [3.8, 0.62], spawn: [4.8, 0.95], death: [4.6, 0.5] };
const PADRAO = [3.25, 0.62];
const parado = matchMedia('(prefers-reduced-motion: reduce)');

const tela = um('canvas');
const aviso = um('[role=status]');
const abrir = um('[data-abrir]');
const tocar = um('[data-tocar]');
const lento = um('[data-lento]');
const perto = um('[data-perto]');
const tempo = um('input[type=range]');
const numero = um('output');
const legenda = um('[data-legenda]');
const clipes = lista('button[data-clipe]');
const vistas = lista('button[data-vista]');

const estado = { clipe: 'idle', vista: 'pronto', quadro: 0, tocando: false, lento: false, perto: false };
let cena = null, carregando = null;

const duracao = id => Number(clipes.find(b => b.dataset.clipe === id).dataset.quadros);

function mostrar() {
  for (const b of clipes) b.setAttribute('aria-pressed', String(b.dataset.clipe === estado.clipe));
  for (const b of vistas) b.setAttribute('aria-pressed', String(b.dataset.vista === estado.vista));
  legenda.textContent = clipes.find(b => b.dataset.clipe === estado.clipe).dataset.texto;
  lento.setAttribute('aria-pressed', String(estado.lento));
  perto.setAttribute('aria-pressed', String(estado.perto));
  tocar.textContent = estado.tocando ? l('Pause', 'Pausar') : l('Play', 'Tocar');
  tempo.max = duracao(estado.clipe);
  mostrarQuadro();
}
function mostrarQuadro() {
  const q = Math.round(estado.quadro);
  tempo.value = q;
  const texto = l(`frame ${q} of ${duracao(estado.clipe)}`, `quadro ${q} de ${duracao(estado.clipe)}`);
  numero.textContent = texto;
  tempo.setAttribute('aria-valuetext', texto);
}

function escolher(id, tocarJa) {
  estado.clipe = id;
  estado.tocando = tocarJa;
  // With reduced motion the clip opens still, on its most telling frame.
  estado.quadro = tocarJa ? 0 : Number(clipes.find(b => b.dataset.clipe === id).dataset.pose);
  mostrar();
  cena?.trocar();
}

async function montar() {
  const T = await import('/guarda/three-visor.js');
  const carregador = new T.GLTFLoader().setMeshoptDecoder(T.MeshoptDecoder);
  const modelo = await carregador.loadAsync('/guarda/guarda-da-caravana.glb');
  const desenho = new T.WebGLRenderer({ canvas: tela, antialias: true, alpha: true });
  desenho.toneMapping = T.NeutralToneMapping;
  desenho.shadowMap.enabled = true;
  desenho.shadowMap.type = T.PCFShadowMap;

  const mundo = new T.Scene();
  const gerador = new T.PMREMGenerator(desenho);
  mundo.environment = gerador.fromScene(new T.RoomEnvironment(), 0.04).texture;
  mundo.environmentIntensity = 0.75;
  gerador.dispose();
  const sol = new T.DirectionalLight(0xfff1dc, 2.6);
  sol.position.set(-1.6, 3.4, 2.4);
  sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024);
  Object.assign(sol.shadow.camera, { left: -2.2, right: 2.2, top: 2.6, bottom: -1.4, near: 0.1, far: 9 });
  sol.shadow.bias = -0.0006;
  sol.shadow.normalBias = 0.02;
  mundo.add(sol);
  const chao = new T.Mesh(new T.PlaneGeometry(12, 12), new T.ShadowMaterial({ opacity: 0.42 }));
  chao.rotation.x = -Math.PI / 2;
  chao.receiveShadow = true;
  mundo.add(chao);

  const corpo = modelo.scene;
  mundo.add(corpo);
  let pele;
  corpo.traverse(o => {
    if (!o.isSkinnedMesh) return;
    pele = o;
    o.castShadow = true;
    o.receiveShadow = true;
    o.frustumCulled = false; // a skinned mesh leaves the box it had at rest
  });
  const acabado = pele.material;
  const malha = new T.MeshBasicMaterial({ wireframe: true });
  // One tapered shape per bone, from the parent joint to its own. Lines one pixel wide vanish on a dense screen.
  const pares = pele.skeleton.bones.filter(o => o.parent.isBone && o.parent.name !== 'root');
  const forma = new T.OctahedronGeometry(0.5).translate(0, 0.5, 0);
  const cantos = forma.attributes.position;
  for (let i = 0; i < cantos.count; i++) if (Math.abs(cantos.getY(i) - 0.5) < 0.01) cantos.setY(i, 0.18);
  const ossos = new T.InstancedMesh(forma, new T.MeshBasicMaterial({ depthTest: false, transparent: true, opacity: 0.9 }), pares.length);
  ossos.renderOrder = 2;
  ossos.frustumCulled = false;
  mundo.add(ossos);
  const de = new T.Vector3(), ate = new T.Vector3(), escala = new T.Vector3(), rumo = new T.Quaternion(), molde = new T.Matrix4(), CIMA = new T.Vector3(0, 1, 0);
  function esticarOssos() {
    corpo.updateMatrixWorld(true);
    pares.forEach((o, i) => {
      o.parent.getWorldPosition(de);
      o.getWorldPosition(ate).sub(de);
      const c = ate.length() || 1e-4;
      rumo.setFromUnitVectors(CIMA, ate.divideScalar(c));
      ossos.setMatrixAt(i, molde.compose(de, rumo, escala.set(Math.min(0.055, c * 0.4), c, Math.min(0.055, c * 0.4))));
    });
    ossos.instanceMatrix.needsUpdate = true;
  }

  const misturador = new T.AnimationMixer(corpo);
  const acoes = Object.fromEntries(modelo.animations.map(c => [c.name, misturador.clipAction(c)]));
  let atual = null;

  const camera = new T.PerspectiveCamera(30, 1, 0.05, 40);
  const alvo = new T.Vector3(0, 0.62, 0), queremos = new T.Vector3(), meio = new T.Vector3();
  const giro = { x: -0.45, y: 0.14, dx: -0.45, dy: 0.14 };
  let raio = 0, raioAgora = 0, largura = 0, altura = 0;

  function medir() {
    const caixa = tela.parentElement.getBoundingClientRect();
    if (!caixa.width || (caixa.width === largura && caixa.height === altura)) return;
    largura = caixa.width; altura = caixa.height;
    desenho.setPixelRatio(Math.min(devicePixelRatio, 2));
    desenho.setSize(largura, altura, false);
    camera.aspect = largura / altura;
    camera.updateProjectionMatrix();
    pedir();
  }
  function cores() {
    const cor = getComputedStyle(palco).getPropertyValue('--link').trim() || '#60a5fa';
    malha.color.set(cor);
    ossos.material.color.set(cor);
    pedir();
  }

  let marcado = 0, antes = 0, visivel = true, sujo = true;
  function pedir() { sujo = true; if (!marcado && visivel) { antes = 0; marcado = requestAnimationFrame(passo); } }

  function passo(agora) {
    marcado = 0;
    const dt = antes ? Math.min((agora - antes) / 1000, 0.1) : 0;
    antes = agora;
    if (estado.tocando) {
      const fim = duracao(estado.clipe);
      estado.quadro += dt * QUADROS * (estado.lento ? 0.25 : 1);
      if (estado.quadro >= fim) {
        if (LACOS.has(estado.clipe)) estado.quadro %= fim;
        else { estado.quadro = fim; estado.tocando = false; mostrar(); }
      }
      mostrarQuadro();
      sujo = true;
    }
    // The body follows the frame number. No other clock runs.
    atual.time = Math.min(estado.quadro / QUADROS, atual.getClip().duration - 1e-4);
    misturador.update(0);
    if (ossos.visible) esticarOssos();

    // Whole body: far enough for the cudgel and the shield. Close: the neck, where the skin is under most strain.
    const estreito = Math.max(1, 1.05 / camera.aspect);
    const [longe, olhar] = ENQUADRE[estado.clipe] || PADRAO;
    raio = (estado.perto ? 1.5 : longe) * estreito;
    if (estado.perto) corpo.getObjectByName('head').getWorldPosition(queremos);
    else if (estado.clipe === 'death') { // he drops the cudgel, so look between it and the body
      corpo.getObjectByName('hips').getWorldPosition(queremos).lerp(corpo.getObjectByName('cudgel').getWorldPosition(meio), 0.4).setY(olhar);
    }
    else queremos.set(0, olhar, 0);
    const k = raioAgora && !parado.matches ? 1 - Math.exp(-9 * dt) : 1;
    raioAgora += (raio - raioAgora) * k;
    alvo.lerp(queremos, k);
    giro.x += (giro.dx - giro.x) * (parado.matches ? 1 : 1 - Math.exp(-16 * dt));
    giro.y += (giro.dy - giro.y) * (parado.matches ? 1 : 1 - Math.exp(-16 * dt));
    camera.position.set(
      alvo.x + raioAgora * Math.cos(giro.y) * Math.sin(giro.x),
      alvo.y + raioAgora * Math.sin(giro.y),
      alvo.z + raioAgora * Math.cos(giro.y) * Math.cos(giro.x));
    camera.lookAt(alvo);
    desenho.render(mundo, camera);
    sujo = false;
    const chegando = Math.abs(raio - raioAgora) > 0.002 || alvo.distanceTo(queremos) > 0.002 || Math.abs(giro.dx - giro.x) + Math.abs(giro.dy - giro.y) > 0.002;
    if ((estado.tocando || chegando || sujo) && visivel) marcado = requestAnimationFrame(passo);
  }

  function trocar() {
    const nova = acoes[estado.clipe];
    if (nova !== atual) {
      atual?.stop();
      atual = nova;
      atual.reset().play();
      atual.paused = true;
    }
    pedir();
  }
  function vestir() {
    pele.material = estado.vista === 'malha' ? malha : acabado;
    pele.castShadow = estado.vista !== 'malha';
    acabado.transparent = estado.vista === 'ossos';
    acabado.opacity = estado.vista === 'ossos' ? 0.32 : 1;
    acabado.needsUpdate = true;
    ossos.visible = estado.vista === 'ossos';
    pedir();
  }
  const virar = (x, y) => {
    giro.dx += x;
    giro.dy = Math.min(1.35, Math.max(-0.05, giro.dy + y));
    pedir();
  };

  let dedo = null;
  tela.addEventListener('pointerdown', e => {
    if (dedo || e.button) return;
    dedo = { id: e.pointerId, x: e.clientX, y: e.clientY };
    tela.setPointerCapture(e.pointerId);
  });
  tela.addEventListener('pointermove', e => {
    if (dedo?.id !== e.pointerId) return;
    virar((dedo.x - e.clientX) * 0.009, (e.clientY - dedo.y) * 0.006);
    dedo.x = e.clientX; dedo.y = e.clientY;
  });
  for (const nome of ['pointerup', 'pointercancel', 'lostpointercapture']) tela.addEventListener(nome, () => { dedo = null; });
  tela.addEventListener('keydown', e => {
    const passoTecla = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, 0.12], ArrowDown: [0, -0.12] }[e.key];
    if (!passoTecla) return;
    e.preventDefault();
    virar(...passoTecla);
  });
  tela.addEventListener('webglcontextlost', e => { e.preventDefault(); falhar(); });

  new ResizeObserver(medir).observe(tela.parentElement);
  new IntersectionObserver(([e]) => {
    visivel = e.isIntersecting;
    if (visivel) pedir(); else { cancelAnimationFrame(marcado); marcado = 0; }
  }).observe(tela);
  new MutationObserver(cores).observe(document.documentElement, { attributes: true, attributeFilter: ['data-tema'] });

  cena = { trocar, vestir, pedir };
  trocar();
  vestir();
  cores();
  medir();
}

function falhar() {
  palco.classList.remove('vivo');
  cena = null;
  estado.tocando = false;
  mostrar();
  abrir.hidden = false;
  abrir.disabled = false;
  aviso.textContent = l('The 3D view did not open here. The film below shows the same clips.', 'O 3D não abriu aqui. O filme abaixo mostra as mesmas animações.');
}

async function ligar() {
  if (cena) return;
  carregando ||= (async () => {
    abrir.disabled = true;
    aviso.textContent = l('Opening the guard…', 'Abrindo o guarda…');
    await montar();
    aviso.textContent = '';
    abrir.hidden = true;
    for (const c of lista('[data-precisa3d]')) c.disabled = false;
    tela.tabIndex = 0;
    palco.classList.add('vivo');
  })();
  try { await carregando; } catch (erro) { console.warn(erro); falhar(); } finally { carregando = null; }
}

abrir.addEventListener('click', async () => {
  escolher(estado.clipe, !parado.matches);
  await ligar();
  if (cena) tela.focus({ preventScroll: true });
});
for (const b of clipes) b.addEventListener('click', () => { escolher(b.dataset.clipe, !parado.matches); ligar(); });
for (const b of vistas) b.addEventListener('click', () => { estado.vista = b.dataset.vista; mostrar(); cena ? cena.vestir() : (escolher(estado.clipe, !parado.matches), ligar()); });
tocar.addEventListener('click', () => {
  if (!estado.tocando && estado.quadro >= duracao(estado.clipe)) estado.quadro = 0;
  estado.tocando = !estado.tocando;
  mostrar();
  cena?.pedir();
});
lento.addEventListener('click', () => { estado.lento = !estado.lento; mostrar(); });
perto.addEventListener('click', () => { estado.perto = !estado.perto; mostrar(); cena?.pedir(); });
tempo.addEventListener('input', () => { estado.tocando = false; estado.quadro = Number(tempo.value); mostrar(); cena?.pedir(); });

for (const b of [abrir, ...clipes, ...vistas]) b.disabled = false;
mostrar();
