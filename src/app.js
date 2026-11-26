import * as THREE from '../vendor/three.module.js';
import { site, sections, terms, termById, sectionById } from './data.js';
import { layoutByTerm } from './layout.js';
import {
  createTerm,
  deleteTerm,
  load as loadStore,
  relationshipsOf,
  subscribe,
  updateTerm
} from './store.js';

/* ────────────────────────────────────────────────────────────
   DOM + state
   ──────────────────────────────────────────────────────────── */

const el = (id) => document.getElementById(id);
const ui = {
  app: el('app'),
  loader: el('loader'),
  loaderFill: el('loaderFill'),
  graphWrap: el('graphWrap'),
  search: el('search'),
  searchField: el('searchField'),
  searchButton: el('searchButton'),
  searchInput: el('searchInput'),
  searchClear: el('searchClear'),
  searchHint: el('searchHint'),
  searchResults: el('searchResults'),
  aboutButton: el('aboutButton'),
  addButton: el('addButton'),
  colorsButton: el('colorsButton'),
  soundButton: el('soundButton'),
  hint: el('hint'),
  panel: el('panel')
};

const state = {
  selectedId: null,
  query: '',
  highlighted: 0,
  sectionColors: false,
  muted: false,
  audio: null,
  results: [],
  dialogOpen: false,
  ready: false
};

ui.addButton?.addEventListener('click', () => {
  try {
    openEditor();
  } catch (err) {
    console.error('Could not open the term editor:', err);
    window.alert(`Could not open the term editor: ${err.message}`);
  }
});

const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let flatIndex = new Map(terms.map((t, i) => [t.id, i]));

function rebuildIndexes() {
  flatIndex = new Map(terms.map((t, i) => [t.id, i]));
}

const svg = {
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 5h5v5"></path><path d="M19 5l-8.5 8.5"></path><path d="M19 13.5V18a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V6.5A1.5 1.5 0 0 1 6 5h4.5"></path></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4"></path><path d="M8 8l4-4 4 4"></path><path d="M5 12v6a1.5 1.5 0 0 0 1.5 1.5h11a1.5 1.5 0 0 0 1.5-1.5v-6"></path></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="1.6"></rect><path d="M6 15H5a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 5 3.5h8A1.5 1.5 0 0 1 14.5 5v1"></path></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7"></path></svg>',
  chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5 8 12l7 7"></path></svg>',
  chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"></path></svg>',
  chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"></path></svg>'
};

const esc = (s) => String(s)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');

/* ────────────────────────────────────────────────────────────
   Small helpers
   ──────────────────────────────────────────────────────────── */

function blip(freq = 820, duration = 0.035, gainValue = 0.018) {
  if (state.muted) return;
  try {
    if (!state.audio) state.audio = new (window.AudioContext || window.webkitAudioContext)();
    const ctx = state.audio;
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(gainValue, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch { /* audio is optional */ }
}

function hideHint() {
  if (ui.hint.dataset.hide !== 'true') ui.hint.dataset.hide = 'true';
}

function markup(text) {
  const parts = String(text).split(/(\[\[[a-z0-9-]+\|[^\]]+\]\])/g);
  return parts.map((part) => {
    const m = part.match(/^\[\[([a-z0-9-]+)\|([^\]]+)\]\]$/);
    if (m && termById[m[1]]) {
      return `<button type="button" class="panel__inline-link" data-term="${m[1]}">${esc(m[2])}</button>`;
    }
    return esc(part);
  }).join('');
}

function splitProse(text) {
  const sentences = String(text).match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
  if (sentences.length < 3) return [text, ''];
  const cut = Math.max(1, Math.floor(sentences.length * 0.62));
  return [sentences.slice(0, cut).join('').trim(), sentences.slice(cut).join('').trim()];
}

function termMarkdown(term) {
  const s = sectionById[term.section];
  const lines = [
    `# ${term.term}`,
    `*${s.name}*`,
    '',
    term.def,
    '',
    '## Full definition',
    term.prose.replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, '$1'),
    '',
    '## In the clinic',
    ...term.usage.map((u, i) => `${i === 0 ? '**Patient:**' : '**Clinic:**'} ${u.replace(/\[\[[a-z0-9-]+\|([^\]]+)\]\]/g, '$1')}`),
    '',
    '## Connects to',
    term.related.map((id) => termById[id]?.term).filter(Boolean).join(', '),
    '',
    term.source || s.source
  ];
  return lines.join('\n');
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch { /* noop */ }
    ta.remove();
    return ok;
  }
}

function setUrl() {
  try {
    const url = new URL(window.location.href);
    if (state.selectedId) url.searchParams.set('term', state.selectedId);
    else url.searchParams.delete('term');
    if (state.sectionColors) url.searchParams.set('colors', '1');
    else url.searchParams.delete('colors');
    history.replaceState(null, '', url);
  } catch { /* noop */ }
}

/* ────────────────────────────────────────────────────────────
   3D graph
   ──────────────────────────────────────────────────────────── */

const graph = {
  renderer: null,
  scene: null,
  camera: null,
  group: null,
  sprites: [],
  nodeSprites: [],
  baseLines: null,
  activeLines: null,
  positions: [],
  edges: [],
  nodeById: new Map(),
  textures: new Map(),
  hoveredId: null,
  linkPhase: 0,
  styledSelection: undefined,
  raycaster: new THREE.Raycaster(),
  pointer: new THREE.Vector2(),
  dragging: false,
  pointerStart: null,
  velocity: { x: 0, y: 0 },
  autoRotate: !prefersReduced,
  lastFrame: 0,
  lastInteraction: 0,
  zoom: 1,
  width: 0,
  height: 0,
  available: false
};

const GRAPH_FONT = '"JetBrains Mono Local", ui-monospace, "SF Mono", SFMono-Regular, Menlo, Consolas, monospace';
// One pulse travels along each revealed link every ~2.4 seconds.
const LINK_CYCLE_SPEED = 0.42;
const NODE_COLOR = '#1a1a19';
const PAPER_COLOR = new THREE.Color('#f2f2f0');
const INK_COLOR = new THREE.Color(NODE_COLOR);
const WHITE_COLOR = new THREE.Color('#ffffff');
const BLUE_MODE_COLOR = new THREE.Color('#6495ed');
const ACCENT_COLOR = new THREE.Color('#4500b3');
const SECTION_COLORS = new Map(sections.map((s) => [s.id, new THREE.Color(s.color)]));
// The reference graph is a perspective scene: nodes and labels are sized in
// world units, then projected using the same camera constants.
const GRAPH_FOV = 50;
const TEXTURE_SCALE = 16;
const FADE_NEAR_OFFSET = 35;
const FADE_FAR_OFFSET = 200;
const NODE_FADE_STRENGTH = 0.82;
const LABEL_FADE_STRENGTH = 0.95;
// Slow idle spin of the whole graph, in radians per second (~157s per turn).
const AUTO_ROTATE_SPEED = 0.04;

const clamp01 = (v) => Math.min(1, Math.max(0, v));
// Longer links start their pulse a little later, so the highlight ripples out.
const linkDelay = (a, b) => Math.min(0.22, a.distanceTo(b) / 1600);

function smoothstep(a, b, v) {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function hashNoise(n) {
  const v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

function makeLabelTexture(label, color, fontSize) {
  const fontPx = Math.max(8, Math.round(fontSize * TEXTURE_SCALE));
  const font = `500 ${fontPx}px ${GRAPH_FONT}`;
  const text = label.toUpperCase();
  const measure = document.createElement('canvas').getContext('2d');
  measure.font = font;
  const textWidth = measure.measureText(text).width;
  const widthPx = Math.ceil(textWidth) + fontPx;
  const heightPx = Math.ceil(fontPx * 2.2);

  const canvas = document.createElement('canvas');
  canvas.width = widthPx;
  canvas.height = heightPx;
  const ctx = canvas.getContext('2d');
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';

  // Paper-coloured outline, as on the original's SDF labels.
  ctx.strokeStyle = '#f2f2f0';
  ctx.lineWidth = Math.max(1, fontPx * 0.07);
  ctx.strokeText(text, widthPx / 2, heightPx / 2);
  ctx.fillStyle = color;
  ctx.fillText(text, widthPx / 2, heightPx / 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.userData = { width: widthPx / TEXTURE_SCALE, height: heightPx / TEXTURE_SCALE };
  return texture;
}

// The original draws circles as camera-facing quads with a hard circular cutout
// and bakes the same depth tint/duotone mapping into the fragment shader.
const NODE_VERTEX_SHADER = `
  attribute vec3 aCenter;
  attribute float aRadius;
  attribute vec3 aColor;
  attribute float aState;
  attribute float aLinkDelay;
  varying vec3 vColor;
  varying float vState;
  varying float vLinkDelay;
  varying float vDepth;
  varying vec2 vUv;

  void main() {
    vColor = aColor;
    vState = aState;
    vLinkDelay = aLinkDelay;
    vUv = position.xy;
    vec4 centerView = modelViewMatrix * vec4(aCenter, 1.0);
    centerView.xy += position.xy * aRadius * 2.0;
    vDepth = -centerView.z;
    gl_Position = projectionMatrix * centerView;
  }
`;

const NODE_FRAGMENT_SHADER = `
  precision highp float;
  vec3 linearToSRGB(vec3 c) {
    vec3 low = c * 12.92;
    vec3 high = 1.055 * pow(max(c, vec3(0.0)), vec3(1.0 / 2.4)) - 0.055;
    return mix(low, high, step(vec3(0.0031308), c));
  }
  uniform vec3 uAccent;
  uniform vec3 uPaper;
  uniform vec3 uShadow;
  uniform vec3 uHighlight;
  uniform float uFadeNear;
  uniform float uFadeFar;
  uniform float uFadeStrength;
  uniform float uFocalDepth;
  uniform float uPhase;
  uniform float uAnimate;
  varying vec3 vColor;
  varying float vState;
  varying float vLinkDelay;
  varying float vDepth;
  varying vec2 vUv;

  void main() {
    if (length(vUv) > 0.5) discard;

    vec3 col = vColor;
    float hot = clamp(vState - 1.0, 0.0, 1.0);
    col = mix(col, uAccent, hot);

    float sep = clamp((vDepth - (uFocalDepth - 160.0)) / 200.0, 0.0, 1.0);
    col = mix(col, uPaper, sep * 0.220);

    float depthFade = 1.0 - smoothstep(uFadeNear, uFadeFar, vDepth) * uFadeStrength;
    float dim = clamp(vState, 0.0, 1.0);
    float fade = depthFade * mix(0.2, 1.0, dim);
    col = mix(uPaper, col, fade);

    // Related nodes get a faint rim, which brightens as the link pulse lands.
    float related = step(1.05, vState) * (1.0 - step(1.6, vState));
    float rim = smoothstep(0.30, 0.5, length(vUv));
    float rimGlow = related * rim * 0.22;
    if (uAnimate > 0.5) {
      float wave = fract(max(uPhase - vLinkDelay, 0.0));
      float sincePulse = (wave - 1.0) * 7.0;
      rimGlow += exp(-sincePulse * sincePulse) * related * rim * 0.85;
    }
    // The duotone step maps luminance, so lighten the rim rather than tint it.
    col = mix(col, uHighlight, clamp(rimGlow, 0.0, 1.0));

    float l = clamp(dot(col, vec3(0.299, 0.587, 0.114)) / 0.86, 0.0, 1.0);
    gl_FragColor = vec4(linearToSRGB(mix(uShadow, uHighlight, l)), 1.0);
  }
`;

// Links are thin camera-facing ribbons so the travelling pulse stays visible
// at any zoom level; WebGL's 1px line width would be too easy to miss.
const LINK_VERTEX_SHADER = `
  attribute vec3 aStart;
  attribute vec3 aEnd;
  attribute float aOn;
  attribute float aDelay;
  uniform vec2 uResolution;
  uniform float uHalfWidth;
  varying float vT;
  varying float vSide;
  varying float vOn;
  varying float vDelay;
  varying float vDepth;

  void main() {
    vT = position.x;
    vSide = position.y * 2.0 - 1.0;
    vOn = aOn;
    vDelay = aDelay;

    vec4 viewA = modelViewMatrix * vec4(aStart, 1.0);
    vec4 viewB = modelViewMatrix * vec4(aEnd, 1.0);
    vec4 viewP = mix(viewA, viewB, position.x);
    vDepth = -viewP.z;

    vec4 clipA = projectionMatrix * viewA;
    vec4 clipB = projectionMatrix * viewB;
    vec4 clip = mix(clipA, clipB, position.x);

    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 ndcA = clipA.xy / max(clipA.w, 0.0001);
    vec2 ndcB = clipB.xy / max(clipB.w, 0.0001);
    vec2 dir = vec2((ndcB.x - ndcA.x) * aspect, ndcB.y - ndcA.y);
    float len = length(dir);
    dir = len > 0.00001 ? dir / len : vec2(1.0, 0.0);
    vec2 normal = vec2(-dir.y, dir.x);
    vec2 offset = vec2(normal.x / aspect, normal.y) * (uHalfWidth * 2.0 / max(uResolution.y, 1.0));
    clip.xy += offset * vSide * clip.w;
    gl_Position = clip;
  }
`;

const LINK_FRAGMENT_SHADER = `
  precision highp float;
  uniform float uPhase;
  uniform float uAnimate;
  uniform float uFadeNear;
  uniform float uFadeFar;
  uniform vec3 uColor;
  uniform vec3 uAccent;
  varying float vT;
  varying float vSide;
  varying float vOn;
  varying float vDelay;
  varying float vDepth;

  void main() {
    if (vOn < 0.5) discard;
    float feather = 1.0 - smoothstep(0.55, 1.0, abs(vSide));
    if (feather <= 0.0) discard;
    float depthFade = 1.0 - smoothstep(uFadeNear, uFadeFar, vDepth) * 0.65;

    float tail = 0.0;
    float head = 0.0;
    if (uAnimate > 0.5) {
      float cycle = fract(max(uPhase - vDelay, 0.0));
      float behind = cycle - vT;
      tail = (1.0 - smoothstep(0.0, 0.32, behind)) * step(0.0, behind);
      head = 1.0 - smoothstep(0.0, 0.055, abs(behind));
    } else {
      tail = 0.28 * (1.0 - vT * 0.35);
    }
    float pulse = clamp(tail + head, 0.0, 1.0);
    vec3 col = mix(uColor, uAccent, pulse);
    float alpha = clamp(0.26 + tail * 0.52 + head * 0.3, 0.0, 1.0) * feather * depthFade;
    gl_FragColor = vec4(col, alpha);
  }
`;

function buildEdges() {
  const set = new Set();
  const add = (a, b) => {
    if (a === b) return;
    const key = a < b ? `${a}|${b}` : `${b}|${a}`;
    if (!set.has(key)) set.add(key);
  };
  for (const term of terms) {
    for (const id of term.related) if (termById[id]) add(term.id, id);
  }
  for (const section of sections) {
    const ids = terms.filter((t) => t.section === section.id).map((t) => t.id);
    for (let i = 1; i < ids.length; i++) add(ids[i - 1], ids[i]);
    add(ids[0], ids[ids.length - 1]);
  }
  return [...set].map((key) => key.split('|'));
}

function computeLayout() {
  const edges = buildEdges();
  const positions = terms.map((term) => {
    const point = layoutByTerm.get(term.id)?.coordinates || [0, 0, 0];
    return new THREE.Vector3(...point);
  });
  return { positions, edges };
}

function fitCamera() {
  const width = graph.width;
  const height = graph.height;
  const halfFov = (GRAPH_FOV * Math.PI) / 360;
  const aspect = width / Math.max(1, height);
  const distance = Math.min(1200, Math.max(320, 230 / Math.sin(Math.min(halfFov, Math.atan(aspect * Math.tan(halfFov)))))) * 0.85;
  graph.fittedDistance = distance;
  if (!graph.camera) {
    graph.camera = new THREE.PerspectiveCamera(GRAPH_FOV, aspect, 0.1, 4000);
  } else {
    graph.camera.aspect = aspect;
  }
  graph.camera.position.copy(new THREE.Vector3(130, 100, 540).normalize().multiplyScalar(distance));
  graph.camera.lookAt(0, 0, 0);
  graph.camera.updateProjectionMatrix();
  if (graph.nodeMaterial) {
    graph.nodeMaterial.uniforms.uFadeNear.value = distance - FADE_NEAR_OFFSET;
    graph.nodeMaterial.uniforms.uFadeFar.value = distance + FADE_FAR_OFFSET;
    graph.nodeMaterial.uniforms.uFocalDepth.value = distance;
  }
  if (graph.activeLines) {
    graph.activeLines.material.uniforms.uFadeNear.value = distance - FADE_NEAR_OFFSET;
    graph.activeLines.material.uniforms.uFadeFar.value = distance + FADE_FAR_OFFSET;
  }
}

function createGraph() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  graph.width = width;
  graph.height = height;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.setClearColor(0x000000, 0);
  ui.graphWrap.appendChild(renderer.domElement);
  graph.renderer = renderer;

  graph.scene = new THREE.Scene();
  fitCamera();
  graph.group = new THREE.Group();
  graph.scene.add(graph.group);

  buildGraphScene();
  attachGraphEvents();
  animate(0);
}

function clearGraphScene() {
  if (!graph.group) return;
  for (const child of [...graph.group.children]) {
    graph.group.remove(child);
    if (child.geometry) child.geometry.dispose();
    const materials = child.material ? (Array.isArray(child.material) ? child.material : [child.material]) : [];
    for (const material of materials) {
      if (material.map) material.map.dispose();
      material.dispose();
    }
  }
  for (const textures of graph.textures.values()) {
    textures.mono?.dispose();
    textures.section?.dispose();
    textures.light?.dispose();
  }
  graph.sprites = [];
  graph.nodeSprites = [];
  graph.nodeById.clear();
  graph.textures.clear();
  graph.edges = [];
  graph.positions = [];
  graph.motion = [];
  graph.labelStyle = new Map();
  graph.hoveredId = null;
  graph.linkPhase = 0;
  graph.styledSelection = undefined;
}

function buildGraphScene() {
  clearGraphScene();
  const { positions, edges } = computeLayout();
  graph.positions = positions;
  graph.edges = edges;

  // Match the original: circle radius, label size and label opacity all scale
  // with how connected a term is, using the same world-unit constants.
  const labelStyle = new Map(terms.map((t) => {
    const degree = layoutByTerm.get(t.id)?.inDegree ?? 0;
    const weight = Math.log1p(degree) / Math.log1p(37);
    return [t.id, {
      radius: 2.2 + 6.5 * weight,
      fontSize: 2.1 + 2 * weight,
      opacity: 0.3 + 0.5 * weight
    }];
  }));
  graph.labelStyle = labelStyle;

  // edges
  const basePositions = new Float32Array(edges.length * 6);
  const baseGeo = new THREE.BufferGeometry();
  baseGeo.setAttribute('position', new THREE.BufferAttribute(basePositions, 3));
  // Hairline links are always present, but kept very faint until a term is
  // selected; WebGL clamps line width to 1px, which is already the finest.
  const baseMat = new THREE.LineBasicMaterial({ color: 0x1a1a19, transparent: true, opacity: 0.09, depthWrite: false });
  graph.baseLines = new THREE.LineSegments(baseGeo, baseMat);
  graph.group.add(graph.baseLines);

  // Revealed links: one ribbon per edge, with a pulse flowing from the
  // selected node to each related node. Endpoints are refreshed every frame
  // so the links follow the nodes' slow drift.
  const linkStarts = new Float32Array(edges.length * 3);
  const linkEnds = new Float32Array(edges.length * 3);
  const linkOn = new Float32Array(edges.length);
  const linkDelays = new Float32Array(edges.length);
  const linkGeo = new THREE.InstancedBufferGeometry();
  linkGeo.setAttribute('position', new THREE.Float32BufferAttribute([
    0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0
  ], 3));
  linkGeo.setIndex([0, 1, 2, 0, 2, 3]);
  linkGeo.setAttribute('aStart', new THREE.InstancedBufferAttribute(linkStarts, 3).setUsage(THREE.DynamicDrawUsage));
  linkGeo.setAttribute('aEnd', new THREE.InstancedBufferAttribute(linkEnds, 3).setUsage(THREE.DynamicDrawUsage));
  linkGeo.setAttribute('aOn', new THREE.InstancedBufferAttribute(linkOn, 1).setUsage(THREE.DynamicDrawUsage));
  linkGeo.setAttribute('aDelay', new THREE.InstancedBufferAttribute(linkDelays, 1).setUsage(THREE.DynamicDrawUsage));
  linkGeo.instanceCount = edges.length;

  const linkMat = new THREE.ShaderMaterial({
    uniforms: {
      uResolution: { value: new THREE.Vector2(graph.width, graph.height) },
      uHalfWidth: { value: 1.6 },
      uPhase: { value: graph.linkPhase },
      uAnimate: { value: prefersReduced ? 0 : 1 },
      uFadeNear: { value: graph.fittedDistance - FADE_NEAR_OFFSET },
      uFadeFar: { value: graph.fittedDistance + FADE_FAR_OFFSET },
      uColor: { value: new THREE.Color(NODE_COLOR) },
      uAccent: { value: ACCENT_COLOR }
    },
    vertexShader: LINK_VERTEX_SHADER,
    fragmentShader: LINK_FRAGMENT_SHADER,
    transparent: true,
    depthWrite: false,
    depthTest: true
  });
  graph.activeLines = new THREE.Mesh(linkGeo, linkMat);
  graph.activeLines.visible = false;
  graph.activeLines.frustumCulled = false;
  graph.activeLines.renderOrder = -1;
  graph.group.add(graph.activeLines);
  graph.linkStarts = linkStarts;
  graph.linkEnds = linkEnds;
  graph.linkOn = linkOn;
  graph.linkDelays = linkDelays;

  // Nodes are camera-facing quads rendered with the reference depth shader.
  const centerArray = new Float32Array(terms.length * 3);
  const radiusArray = new Float32Array(terms.length);
  const colorArray = new Float32Array(terms.length * 3);
  const stateArray = new Float32Array(terms.length).fill(1);
  const linkDelayArray = new Float32Array(terms.length);
  const quad = new THREE.InstancedBufferGeometry();
  quad.setAttribute('position', new THREE.Float32BufferAttribute([
    -0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0
  ], 3));
  quad.setIndex([0, 1, 2, 0, 2, 3]);
  quad.setAttribute('aCenter', new THREE.InstancedBufferAttribute(centerArray, 3).setUsage(THREE.DynamicDrawUsage));
  quad.setAttribute('aRadius', new THREE.InstancedBufferAttribute(radiusArray, 1).setUsage(THREE.DynamicDrawUsage));
  quad.setAttribute('aColor', new THREE.InstancedBufferAttribute(colorArray, 3).setUsage(THREE.DynamicDrawUsage));
  quad.setAttribute('aState', new THREE.InstancedBufferAttribute(stateArray, 1).setUsage(THREE.DynamicDrawUsage));
  quad.setAttribute('aLinkDelay', new THREE.InstancedBufferAttribute(linkDelayArray, 1).setUsage(THREE.DynamicDrawUsage));
  quad.instanceCount = terms.length;

  const nodeMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uAccent: { value: ACCENT_COLOR },
      uPaper: { value: PAPER_COLOR.clone() },
      uShadow: { value: INK_COLOR },
      uHighlight: { value: PAPER_COLOR.clone() },
      uFadeNear: { value: graph.fittedDistance - FADE_NEAR_OFFSET },
      uFadeFar: { value: graph.fittedDistance + FADE_FAR_OFFSET },
      uFadeStrength: { value: NODE_FADE_STRENGTH },
      uFocalDepth: { value: graph.fittedDistance },
      uPhase: { value: graph.linkPhase },
      uAnimate: { value: prefersReduced ? 0 : 1 }
    },
    vertexShader: NODE_VERTEX_SHADER,
    fragmentShader: NODE_FRAGMENT_SHADER,
    transparent: false,
    depthWrite: false,
    depthTest: true
  });
  graph.nodeMaterial = nodeMaterial;
  graph.nodeCenters = centerArray;
  graph.nodeRadii = radiusArray;
  graph.nodeColors = colorArray;
  graph.nodeStates = stateArray;
  graph.nodeLinkDelays = linkDelayArray;
  const nodeMesh = new THREE.Mesh(quad, nodeMaterial);
  nodeMesh.frustumCulled = false;
  nodeMesh.renderOrder = 2;
  graph.nodeMesh = nodeMesh;
  graph.group.add(nodeMesh);

  // Reproduce the reference's tiny per-node drift and radius pulse.
  const maxLayoutRadius = Math.max(...positions.map((p) => p.length()), 1);
  graph.motion = terms.map((term, i) => {
    const base = positions[i].clone();
    const phase = i * 2.39996;
    return {
      base,
      phase,
      revealDelay: maxLayoutRadius ? base.length() / maxLayoutRadius * 0.9 : 0,
      axes: [0, 1, 2].map((axis) => {
        const n = 3 * i + axis;
        return {
          phase: phase + 6.283 * hashNoise(n),
          amplitude: 3 * (0.45 + 1.1 * hashNoise(n + 7.1)),
          frequency: 0.19 * (0.6 + 1.1 * hashNoise(n + 13.3))
        };
      })
    };
  });

  // Nodes and their labels.
  terms.forEach((term, i) => {
    const section = sectionById[term.section];
    const style = labelStyle.get(term.id);
    const textures = {
      mono: makeLabelTexture(term.term, NODE_COLOR, style.fontSize),
      section: makeLabelTexture(term.term, section.color, style.fontSize),
      light: makeLabelTexture(term.term, '#ffffff', style.fontSize)
    };
    graph.textures.set(term.id, textures);

    radiusArray[i] = style.radius;
    INK_COLOR.toArray(colorArray, i * 3);
    centerArray[i * 3] = positions[i].x;
    centerArray[i * 3 + 1] = positions[i].y;
    centerArray[i * 3 + 2] = positions[i].z;

    // Invisible sprite kept only for reliable clicking on the billboard circle.
    const hit = new THREE.Sprite(new THREE.SpriteMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      depthTest: false,
      colorWrite: false
    }));
    hit.scale.set(style.radius * 2, style.radius * 2, 1);
    hit.position.copy(positions[i]);
    hit.userData = { termId: term.id, index: i, isNode: true };
    graph.nodeSprites.push(hit);
    graph.nodeById.set(term.id, hit);
    graph.group.add(hit);

    const label = new THREE.Sprite(new THREE.SpriteMaterial({
      map: textures.mono,
      transparent: true,
      opacity: style.opacity,
      depthWrite: false,
      depthTest: true
    }));
    const labelSize = textures.mono.userData;
    label.scale.set(labelSize.width, labelSize.height, 1);
    label.position.copy(positions[i]);
    label.userData = {
      termId: term.id,
      index: i,
      offsetY: style.radius + 3 + style.fontSize * 0.5,
      isLabel: true
    };
    label.raycast = () => {};
    graph.sprites.push(label);
    graph.group.add(label);
  });

  graph.available = true;
  applyGraphStyles();
  updateLinePositions();
}

function rebuildGraph() {
  if (!graph.available) return;
  buildGraphScene();
}

function updateLinePositions() {
  if (!graph.available) return;
  const base = graph.baseLines.geometry.attributes.position.array;
  const starts = graph.linkStarts;
  const ends = graph.linkEnds;
  const on = graph.linkOn;
  const delays = graph.linkDelays;
  const selected = state.selectedId;
  const related = selected ? new Set(termById[selected]?.related || []) : null;

  graph.edges.forEach(([a, b], e) => {
    const ia = flatIndex.get(a), ib = flatIndex.get(b);
    if (ia === undefined || ib === undefined) { on[e] = 0; return; }
    const pa = graph.positions[ia], pb = graph.positions[ib];
    const o = e * 6;
    base[o] = pa.x;
    base[o + 1] = pa.y;
    base[o + 2] = pa.z;
    base[o + 3] = pb.x;
    base[o + 4] = pb.y;
    base[o + 5] = pb.z;

    // Only links incident to the selected term are revealed, oriented so
    // the pulse always travels outwards from it.
    let fromId = null, toId = null;
    if (a === selected && related?.has(b)) { fromId = a; toId = b; }
    else if (b === selected && related?.has(a)) { fromId = b; toId = a; }
    if (!fromId) { on[e] = 0; return; }

    const from = graph.positions[flatIndex.get(fromId)];
    const to = graph.positions[flatIndex.get(toId)];
    const dx = to.x - from.x, dy = to.y - from.y, dz = to.z - from.z;
    const len = Math.hypot(dx, dy, dz) || 1;
    const ux = dx / len, uy = dy / len, uz = dz / len;
    // Stop the ribbon just outside each circle instead of crossing it.
    const trimFrom = Math.min((graph.labelStyle.get(fromId)?.radius || 4) * 1.15, len * 0.3);
    const trimTo = Math.min((graph.labelStyle.get(toId)?.radius || 4) * 1.15, len * 0.3);
    const s = e * 3;
    starts[s] = from.x + ux * trimFrom;
    starts[s + 1] = from.y + uy * trimFrom;
    starts[s + 2] = from.z + uz * trimFrom;
    ends[s] = to.x - ux * trimTo;
    ends[s + 1] = to.y - uy * trimTo;
    ends[s + 2] = to.z - uz * trimTo;
    delays[e] = linkDelay(from, to);
    on[e] = 1;
  });

  const linkGeo = graph.activeLines.geometry;
  graph.baseLines.geometry.attributes.position.needsUpdate = true;
  linkGeo.attributes.aStart.needsUpdate = true;
  linkGeo.attributes.aEnd.needsUpdate = true;
  linkGeo.attributes.aOn.needsUpdate = true;
  linkGeo.attributes.aDelay.needsUpdate = true;
}

function applyGraphStyles() {
  if (!graph.available) return;
  // In blue mode the nodes and labels turn white and fade into the blue
  // background when dimmed; the paper mode keeps the original duotone.
  graph.nodeMaterial.uniforms.uPaper.value.copy(state.sectionColors ? BLUE_MODE_COLOR : PAPER_COLOR);
  graph.nodeMaterial.uniforms.uHighlight.value.copy(state.sectionColors ? WHITE_COLOR : PAPER_COLOR);
  graph.baseLines.material.color.set(state.sectionColors ? '#ffffff' : '#1a1a19');
  graph.baseLines.material.opacity = state.sectionColors ? 0.12 : 0.09;
  const selected = state.selectedId;
  const focusId = selected || graph.hoveredId;
  const related = focusId ? new Set([focusId, ...(termById[focusId]?.related || [])]) : null;
  // Restart the travelling pulses whenever a different term is selected.
  if (graph.styledSelection !== selected) {
    graph.styledSelection = selected;
    graph.linkPhase = 0;
    graph.nodeMaterial.uniforms.uPhase.value = 0;
    graph.activeLines.material.uniforms.uPhase.value = 0;
  }
  const selectedPos = selected ? graph.positions[flatIndex.get(selected)] : null;
  const q = state.query.trim().toLowerCase();
  const matches = q ? new Set(terms.filter((t) =>
    t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q)
  ).map((t) => t.id)) : null;

  terms.forEach((term, i) => {
    const id = term.id;
    const isFocused = id === focusId;
    const isRelated = related?.has(id) || false;
    const isMatch = matches?.has(id) || false;

    const color = state.sectionColors ? WHITE_COLOR : INK_COLOR;
    color.toArray(graph.nodeColors, i * 3);
    let nodeState = 1;
    if (focusId) nodeState = isFocused ? 2 : isRelated ? 1.3 : 0.12;
    if (q && !isMatch && !isFocused) nodeState = Math.min(nodeState, 0.12);
    graph.nodeStates[i] = nodeState;
    graph.nodeLinkDelays[i] = selectedPos && isRelated && !isFocused
      ? linkDelay(selectedPos, graph.positions[i])
      : 0;
  });
  graph.nodeMesh.geometry.attributes.aColor.needsUpdate = true;
  graph.nodeMesh.geometry.attributes.aState.needsUpdate = true;
  graph.nodeMesh.geometry.attributes.aLinkDelay.needsUpdate = true;

  for (const sprite of graph.sprites) {
    const id = sprite.userData.termId;
    const style = graph.labelStyle.get(id);
    const isSelected = id === selected;
    const isFocused = id === focusId;
    const isRelated = related?.has(id) || false;
    const isMatch = matches?.has(id) || false;

    const textureSet = graph.textures.get(id);
    sprite.material.map = state.sectionColors ? textureSet.light : textureSet.mono;
    let opacity = style.opacity;
    if (q && !isMatch && !isSelected) opacity = 0.08;
    if (focusId) {
      if (isFocused) opacity = 1;
      else if (isRelated) opacity = Math.min(1, style.opacity + 0.15);
      else opacity = style.opacity * 0.35;
    }
    sprite.userData.styleOpacity = opacity;
    sprite.material.opacity = opacity;
    const baseScale = textureSet.mono.userData;
    const s = isFocused ? 1.12 : 1;
    sprite.scale.set(baseScale.width * s, baseScale.height * s, 1);
    sprite.material.needsUpdate = true;
  }

  graph.activeLines.visible = Boolean(selected);
  graph.activeLines.material.uniforms.uColor.value.set(selected && state.sectionColors
    ? sectionById[termById[selected].section].color
    : NODE_COLOR);
  updateLinePositions();
}

function pickNode(clientX, clientY) {
  graph.pointer.x = (clientX / window.innerWidth) * 2 - 1;
  graph.pointer.y = -(clientY / window.innerHeight) * 2 + 1;
  graph.raycaster.setFromCamera(graph.pointer, graph.camera);
  graph.scene.updateMatrixWorld(true);
  const hits = graph.raycaster.intersectObjects(graph.nodeSprites, false);
  return hits[0]?.object || null;
}

function attachGraphEvents() {
  const canvas = graph.renderer.domElement;

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    graph.pointerStart = { x: e.clientX, y: e.clientY, lastX: e.clientX, lastY: e.clientY };
    graph.dragging = false;
    graph.velocity.x = 0;
    graph.velocity.y = 0;
    graph.lastInteraction = performance.now();
    canvas.setPointerCapture?.(e.pointerId);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!graph.pointerStart) {
      const hit = pickNode(e.clientX, e.clientY);
      const id = hit?.userData.termId || null;
      if (id !== graph.hoveredId) {
        graph.hoveredId = id;
        canvas.style.cursor = id ? 'pointer' : 'auto';
        applyGraphStyles();
      }
      return;
    }
    const dx = e.clientX - graph.pointerStart.lastX;
    const dy = e.clientY - graph.pointerStart.lastY;
    const total = Math.hypot(e.clientX - graph.pointerStart.x, e.clientY - graph.pointerStart.y);
    if (total > 4) {
      graph.dragging = true;
      hideHint();
    }
    if (graph.dragging) {
      graph.velocity.x = dx * 0.0042;
      graph.velocity.y = dy * 0.0042;
      graph.group.rotation.y += graph.velocity.x;
      graph.group.rotation.x = THREE.MathUtils.clamp(graph.group.rotation.x + graph.velocity.y, -0.65, 0.65);
      graph.lastInteraction = performance.now();
    }
    graph.pointerStart.lastX = e.clientX;
    graph.pointerStart.lastY = e.clientY;
  });

  const endPointer = (e) => {
    if (!graph.pointerStart) return;
    const wasDragging = graph.dragging;
    graph.pointerStart = null;
    canvas.releasePointerCapture?.(e.pointerId);
    if (wasDragging) return;

    const hit = pickNode(e.clientX, e.clientY);
    if (hit) {
      selectTerm(hit.userData.termId);
    } else if (state.selectedId) {
      closePanel();
    }
  };
  canvas.addEventListener('pointerup', endPointer);
  canvas.addEventListener('pointercancel', () => { graph.pointerStart = null; });

  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    hideHint();
    graph.zoom *= Math.exp(-e.deltaY * 0.0011);
    graph.camera.zoom = graph.zoom;
    graph.camera.updateProjectionMatrix();
    graph.lastInteraction = performance.now();
  }, { passive: false });

  window.addEventListener('resize', () => {
    if (!graph.available) return;
    const w = window.innerWidth, h = window.innerHeight;
    graph.width = w;
    graph.height = h;
    fitCamera();
    graph.renderer.setSize(w, h);
    graph.activeLines.material.uniforms.uResolution.value.set(w, h);
  });
}

function animate(clock) {
  if (!graph.available) return;
  requestAnimationFrame(animate);
  const t = clock / 1000;
  const dt = graph.lastFrame ? Math.min((clock - graph.lastFrame) / 1000, 0.05) : 0;
  graph.lastFrame = clock;

  // Drive both the link pulses and the matching node rim highlights.
  if (state.selectedId && !prefersReduced) graph.linkPhase = (graph.linkPhase + dt * LINK_CYCLE_SPEED) % 1024;
  graph.activeLines.material.uniforms.uPhase.value = graph.linkPhase;
  graph.nodeMaterial.uniforms.uPhase.value = graph.linkPhase;

  // Slow idle spin of the whole graph; stops once a term is selected.
  if (graph.autoRotate && !graph.dragging) {
    graph.group.rotation.y += AUTO_ROTATE_SPEED * dt;
  }

  // Keep the copied coordinates fixed unless the visitor rotates the graph.
  if (!graph.dragging && (Math.abs(graph.velocity.x) > 0.00002 || Math.abs(graph.velocity.y) > 0.00002)) {
    graph.group.rotation.y += graph.velocity.x;
    graph.group.rotation.x = THREE.MathUtils.clamp(graph.group.rotation.x + graph.velocity.y, -0.65, 0.65);
    graph.velocity.x *= 0.92;
    graph.velocity.y *= 0.92;
  }

  const motionScale = prefersReduced ? 0 : 1;
  graph.motion.forEach((motion, i) => {
    const p = graph.positions[i];
    const x = motion.axes[0].amplitude * (
      0.7 * Math.sin(t * motion.axes[0].frequency + motion.axes[0].phase) +
      0.3 * Math.sin(t * motion.axes[0].frequency * 2.3 + 1.7 * motion.axes[0].phase)
    );
    const y = motion.axes[1].amplitude * (
      0.7 * Math.sin(t * motion.axes[1].frequency + motion.axes[1].phase) +
      0.3 * Math.sin(t * motion.axes[1].frequency * 2.3 + 1.7 * motion.axes[1].phase)
    );
    const z = motion.axes[2].amplitude * (
      0.7 * Math.sin(t * motion.axes[2].frequency + motion.axes[2].phase) +
      0.3 * Math.sin(t * motion.axes[2].frequency * 2.3 + 1.7 * motion.axes[2].phase)
    );
    p.set(
      motion.base.x + x * motionScale,
      motion.base.y + y * motionScale,
      motion.base.z + z * motionScale
    );
    graph.nodeCenters[i * 3] = p.x;
    graph.nodeCenters[i * 3 + 1] = p.y;
    graph.nodeCenters[i * 3 + 2] = p.z;
    const style = graph.labelStyle.get(terms[i].id);
    graph.nodeRadii[i] = style.radius * (1 + 0.012 * Math.sin(0.5 * t + motion.phase) * motionScale);
    graph.nodeSprites[i].position.copy(p);
  });
  graph.nodeMesh.geometry.attributes.aCenter.needsUpdate = true;
  graph.nodeMesh.geometry.attributes.aRadius.needsUpdate = true;

  const fadeNear = graph.fittedDistance - FADE_NEAR_OFFSET;
  const fadeFar = graph.fittedDistance + FADE_FAR_OFFSET;
  graph.sprites.forEach((sprite) => {
    const id = sprite.userData.termId;
    const p = graph.positions[sprite.userData.index];
    sprite.position.set(p.x, p.y + sprite.userData.offsetY, p.z);
    const distance = graph.camera.position.distanceTo(p);
    const depthOpacity = 1 - smoothstep(fadeNear, fadeFar, distance) * LABEL_FADE_STRENGTH;
    const styleOpacity = sprite.userData.styleOpacity ?? graph.labelStyle.get(id).opacity;
    sprite.material.opacity = styleOpacity * depthOpacity;
  });

  updateLinePositions();
  graph.renderer.render(graph.scene, graph.camera);
}

/* ────────────────────────────────────────────────────────────
   Term panel
   ──────────────────────────────────────────────────────────── */

function slideHtml(term) {
  const section = sectionById[term.section];
  const index = flatIndex.get(term.id) + 1;
  const [visible, extra] = splitProse(term.prose);
  const prev = terms[(flatIndex.get(term.id) - 1 + terms.length) % terms.length];
  const next = terms[(flatIndex.get(term.id) + 1) % terms.length];

  const related = term.related.map((id) => termById[id]).filter(Boolean).map((t) => `
    <li><button type="button" class="panel__tag" data-term="${t.id}"><span class="tag-reveal" aria-hidden="true"><span>${esc(t.term)}</span><span>${esc(t.term)}</span></span><span class="sr-only">${esc(t.term)}</span></button></li>
  `).join('');

  return `
    <div class="panel__slide" data-phase="enter">
      <header class="panel__meta" style="--i:0">
        <span class="panel__section">${esc(section.name)}</span>
        <span class="panel__meta-right">
          <span class="panel__index"><em class="panel__index-num">${index}</em><span class="panel__index-total">/ ${terms.length}</span></span>
          <span class="panel__tools">
            <button type="button" class="panel__tool" data-action="edit">Edit</button>
            <button type="button" class="panel__tool panel__tool--danger" data-action="delete">Delete</button>
          </span>
        </span>
      </header>
      <span class="panel__rule" style="--i:1"></span>
      <div class="panel__content">
        <h2 class="panel__title"><span><span class="panel__title-inner">${esc(term.term)}</span></span></h2>
        <p class="panel__def" style="--i:2">${markup(term.def)}</p>

        <section class="panel__block" style="--i:3">
          <span class="panel__rule"></span>
          <p class="panel__label">Full definition</p>
          <div class="panel__prose">
            <p>${markup(visible)}</p>
            ${extra ? `<div class="panel__prose-extra"><p>${markup(extra)}</p></div>` : ''}
            ${extra ? `<button type="button" class="panel__read-more" data-open="false" aria-expanded="false">Read more ${svg.chevronDown}</button>` : ''}
          </div>
        </section>

        <section class="panel__block" style="--i:4">
          <span class="panel__rule"></span>
          <p class="panel__label">In the clinic</p>
          <ul class="panel__usage">
            ${term.usage.map((u, i) => `<li class="panel__bubble" data-role="${i === 0 ? 'q' : 'a'}">${markup(u)}</li>`).join('')}
          </ul>
        </section>

        <section class="panel__block" style="--i:5">
          <span class="panel__rule"></span>
          <p class="panel__label">Connects to</p>
          <ul class="panel__tags">${related}</ul>
        </section>

        <section class="panel__block" style="--i:6">
          <span class="panel__rule"></span>
          <div class="panel__cta-row">
            <a class="cta" href="${esc(term.source || section.source)}" target="_blank" rel="noopener noreferrer"><span class="tag-reveal" aria-hidden="true"><span>Read full entry</span><span>Read full entry</span></span><span class="sr-only">Read more about ${esc(term.term)} from an authoritative source</span>${svg.external}</a>
            <button type="button" class="share" data-action="share"><span class="tag-reveal" aria-hidden="true"><span>Share</span><span>Share</span></span><span class="sr-only">Share ${esc(term.term)}</span>${svg.share}</button>
            <button type="button" class="share" data-action="copy" data-copied="false"><span class="tag-reveal" aria-hidden="true"><span>Copy markdown</span><span>Copy markdown</span></span><span class="sr-only">Copy ${esc(term.term)} as markdown</span><span class="copy-glyph" aria-hidden="true"><span class="copy-glyph__cell" data-on="true">${svg.copy}</span><span class="copy-glyph__cell" data-on="false">${svg.check}</span></span></button>
          </div>
        </section>
      </div>
    </div>`;
}

function pagerHtml(term) {
  const i = flatIndex.get(term.id);
  const prev = terms[(i - 1 + terms.length) % terms.length];
  const next = terms[(i + 1) % terms.length];
  const name = (t) => `<span class="pager__btn-target"><span class="pager__name-roll"><span class="pager__name-reveal" aria-hidden="true"><span>${esc(t.term)}</span><span>${esc(t.term)}</span></span></span><span class="sr-only">${esc(t.term)}</span></span>`;
  return `
    <div class="pager__hint"><kbd>←</kbd><kbd>→</kbd><span>browse terms</span></div>
    <button type="button" class="pager__btn" data-dir="prev" data-term="${prev.id}"><span class="pager__arrow" aria-hidden="true"><span class="pager__arrow-reveal"><span class="pager__arrow-cell">${svg.chevronLeft}</span><span class="pager__arrow-cell">${svg.chevronLeft}</span></span></span><span class="pager__meta"><span class="pager__kicker">Prev</span><span class="pager__name">${name(prev)}</span></span></button>
    <button type="button" class="pager__btn" data-dir="next" data-term="${next.id}"><span class="pager__meta"><span class="pager__kicker">Next</span><span class="pager__name">${name(next)}</span></span><span class="pager__arrow" aria-hidden="true"><span class="pager__arrow-reveal"><span class="pager__arrow-cell">${svg.chevronRight}</span><span class="pager__arrow-cell">${svg.chevronRight}</span></span></span></button>`;
}

function renderPanelShell() {
  ui.panel.innerHTML = `
    <button type="button" class="panel__close" aria-label="Close"><span class="cross"></span></button>
    <div class="panel__inner"><div class="panel__stage"></div></div>
    <nav class="panel__pager" aria-label="Browse terms" data-open="false"></nav>`;
  ui.panel.querySelector('.panel__close').addEventListener('click', closePanel);
}

function selectTerm(id, { silent = false } = {}) {
  const term = termById[id];
  if (!term) return;
  const firstOpen = !state.selectedId;
  state.selectedId = id;
  if (!silent) graph.autoRotate = false;

  const stage = ui.panel.querySelector('.panel__stage');
  if (stage) {
    stage.querySelectorAll('.panel__slide').forEach((slide) => {
      slide.dataset.phase = 'exit';
      setTimeout(() => slide.remove(), prefersReduced ? 0 : 540);
    });
    stage.insertAdjacentHTML('beforeend', slideHtml(term));
  }
  const pager = ui.panel.querySelector('.panel__pager');
  if (pager) {
    pager.innerHTML = pagerHtml(term);
    pager.dataset.open = 'true';
  }

  const section = sectionById[term.section];
  ui.panel.style.setProperty('--node-accent', state.sectionColors ? section.color : '#1a1a19');
  ui.panel.dataset.open = 'true';
  ui.panel.setAttribute('aria-hidden', 'false');
  ui.app.dataset.panel = 'true';
  ui.graphWrap.dataset.shift = window.innerWidth >= 800 ? 'true' : 'false';

  applyGraphStyles();
  setUrl();
  hideHint();
  const pagerHint = ui.panel.querySelector('.pager__hint');
  if (pagerHint && !prefersReduced) {
    setTimeout(() => { if (pagerHint.isConnected) pagerHint.dataset.hide = 'true'; }, 4200);
  }
  if (!silent && !firstOpen) blip(760);
}

function clearSelectionUI() {
  state.selectedId = null;
  ui.panel.dataset.open = 'false';
  ui.panel.setAttribute('aria-hidden', 'true');
  ui.app.dataset.panel = 'false';
  ui.graphWrap.dataset.shift = 'false';
  ui.panel.querySelector('.panel__pager')?.setAttribute('data-open', 'false');
  const stage = ui.panel.querySelector('.panel__stage');
  if (stage) stage.replaceChildren();
  setUrl();
}

function closePanel() {
  if (!state.selectedId) return;
  graph.autoRotate = !prefersReduced;
  clearSelectionUI();
  applyGraphStyles();
  blip(540);
}

ui.panel.addEventListener('click', (e) => {
  const tool = e.target.closest('[data-action="edit"], [data-action="delete"]');
  if (tool) {
    try {
      if (tool.dataset.action === 'edit') openEditor(state.selectedId);
      else requestDelete(state.selectedId);
    } catch (err) {
      console.error('Could not run the term action:', err);
      window.alert(`Could not run that action: ${err.message}`);
    }
    return;
  }
  const termBtn = e.target.closest('[data-term], .panel__inline-link');
  if (termBtn) {
    const id = termBtn.dataset.term;
    if (termById[id]) { selectTerm(id); return; }
  }
  const pagerBtn = e.target.closest('.pager__btn');
  if (pagerBtn) { selectTerm(pagerBtn.dataset.term); return; }

  const readMore = e.target.closest('.panel__read-more');
  if (readMore) {
    const open = readMore.dataset.open !== 'true';
    readMore.dataset.open = String(open);
    readMore.setAttribute('aria-expanded', String(open));
    const extra = readMore.parentElement.querySelector('.panel__prose-extra');
    if (extra) extra.dataset.open = String(open);
    return;
  }

  const action = e.target.closest('[data-action]')?.dataset.action;
  if (action === 'share') {
    const url = new URL(window.location.href);
    url.searchParams.set('term', state.selectedId || '');
    copyText(url.toString()).then((ok) => {
      const btn = e.target.closest('.share');
      if (!btn) return;
      btn.dataset.copied = String(ok);
      const label = btn.querySelector('.tag-reveal');
      if (label && ok) label.innerHTML = `<span>Link copied</span><span>Link copied</span>`;
      setTimeout(() => {
        if (!btn.isConnected) return;
        btn.dataset.copied = 'false';
        if (label) label.innerHTML = `<span>Share</span><span>Share</span>`;
      }, 1800);
    });
    blip(940);
  }
  if (action === 'copy') {
    const btn = e.target.closest('.share');
    copyText(termMarkdown(termById[state.selectedId])).then((ok) => {
      if (!btn || !ok) return;
      btn.dataset.copied = 'true';
      btn.querySelectorAll('.copy-glyph__cell').forEach((cell) => {
        cell.dataset.on = cell.dataset.on === 'true' ? 'false' : 'true';
      });
      const label = btn.querySelector('.tag-reveal');
      if (label) label.innerHTML = `<span>Copied</span><span>Copied</span>`;
      setTimeout(() => {
        if (!btn.isConnected) return;
        btn.dataset.copied = 'false';
        btn.querySelectorAll('.copy-glyph__cell').forEach((cell) => {
          cell.dataset.on = cell.dataset.on === 'true' ? 'false' : 'true';
        });
        if (label) label.innerHTML = `<span>Copy markdown</span><span>Copy markdown</span>`;
      }, 1800);
    });
    blip(940);
  }
});

/* ────────────────────────────────────────────────────────────
   Search
   ──────────────────────────────────────────────────────────── */

function updateSearch() {
  const q = state.query.trim().toLowerCase();
  state.highlighted = 0;

  if (!q) {
    state.results = [];
    ui.searchHint.textContent = '';
    ui.searchHint.dataset.show = 'false';
    ui.searchResults.dataset.open = 'false';
    ui.searchResults.innerHTML = '';
    ui.searchButton.setAttribute('aria-expanded', 'false');
    applyGraphStyles();
    return;
  }

  state.results = terms.filter((t) =>
    t.term.toLowerCase().includes(q) ||
    t.def.toLowerCase().includes(q) ||
    sectionById[t.section].name.toLowerCase().includes(q)
  );

  ui.searchHint.textContent = `${state.results.length} ${state.results.length === 1 ? 'term' : 'terms'}`;
  ui.searchHint.dataset.show = 'true';
  ui.searchButton.setAttribute('aria-expanded', 'true');
  ui.searchResults.dataset.open = 'true';

  const groups = sections.map((s) => {
    const items = state.results.filter((t) => t.section === s.id);
    if (!items.length) return '';
    return `<div class="search__result-label">${esc(s.name)}</div>` + items.slice(0, 6).map((t) => `
      <button type="button" class="search__result" role="option" data-term="${t.id}" data-highlighted="false">
        <b>${esc(t.term)}</b><span>${esc(t.def)}</span>
      </button>`).join('');
  }).join('');

  ui.searchResults.innerHTML = groups || '<div class="search__empty">No terms found</div>';
  highlightResult(0);
  applyGraphStyles();
}

function highlightResult(index) {
  const options = [...ui.searchResults.querySelectorAll('.search__result')];
  if (!options.length) return;
  state.highlighted = (index + options.length) % options.length;
  options.forEach((o, i) => { o.dataset.highlighted = String(i === state.highlighted); });
  options[state.highlighted].scrollIntoView({ block: 'nearest' });
}

ui.searchButton.addEventListener('click', () => {
  const active = ui.searchField.dataset.active === 'true';
  if (active && ui.searchInput.value) {
    ui.searchInput.value = '';
    state.query = '';
    updateSearch();
  }
  ui.searchField.dataset.active = 'true';
  ui.searchInput.focus();
});

ui.searchInput.addEventListener('focus', () => { ui.searchField.dataset.active = 'true'; });
ui.searchInput.addEventListener('input', () => {
  state.query = ui.searchInput.value;
  hideHint();
  updateSearch();
});
ui.searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown') { e.preventDefault(); highlightResult(state.highlighted + 1); }
  if (e.key === 'ArrowUp') { e.preventDefault(); highlightResult(state.highlighted - 1); }
  if (e.key === 'Enter') {
    e.preventDefault();
    const option = ui.searchResults.querySelector('.search__result[data-highlighted="true"]') || ui.searchResults.querySelector('.search__result');
    if (option) { selectTerm(option.dataset.term); blip(880); }
    else if (state.results.length) selectTerm(state.results[0].id);
  }
  if (e.key === 'Escape') {
    if (ui.searchInput.value) {
      ui.searchInput.value = '';
      state.query = '';
      updateSearch();
    } else {
      ui.searchInput.blur();
      ui.searchField.dataset.active = 'false';
    }
  }
});
ui.searchClear.addEventListener('click', () => {
  ui.searchInput.value = '';
  state.query = '';
  updateSearch();
  ui.searchInput.focus();
});
ui.searchResults.addEventListener('click', (e) => {
  const button = e.target.closest('.search__result');
  if (button) { selectTerm(button.dataset.term); blip(880); }
});
document.addEventListener('pointerdown', (e) => {
  if (!ui.search.contains(e.target)) {
    ui.searchResults.dataset.open = 'false';
    ui.searchButton.setAttribute('aria-expanded', 'false');
    if (!ui.searchInput.value) ui.searchField.dataset.active = 'false';
  }
});

/* ────────────────────────────────────────────────────────────
   About dialog
   ──────────────────────────────────────────────────────────── */

function openDialog() {
  if (state.dialogOpen) return;
  state.dialogOpen = true;
  const backdrop = document.createElement('div');
  backdrop.className = 'dialog-backdrop';
  backdrop.dataset.startingStyle = 'true';
  const dialog = document.createElement('div');
  dialog.className = 'dialog';
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', 'dialogTitle');
  dialog.dataset.startingStyle = 'true';
  dialog.innerHTML = `
    <button type="button" class="dialog__close" aria-label="Close"><span class="cross"></span></button>
    <p class="dialog__kicker">About</p>
    <h2 class="dialog__title" id="dialogTitle">${esc(site.title)}</h2>
    <div class="dialog__desc"><p>${esc(site.intro)}</p><p>${esc(site.intro2)}</p></div>
    <span class="dialog__rule"></span>
    <p class="dialog__note">${esc(site.note)} ${terms.length} terms across ${sections.length} sections.</p>
    <div class="dialog__links">
      <a class="pill" href="https://www.hfea.gov.uk/" target="_blank" rel="noopener noreferrer"><span class="pill__reveal" aria-hidden="true"><span>HFEA</span><span>HFEA</span></span>${svg.external}</a>
      <a class="pill" href="https://www.nhs.uk/conditions/ivf/" target="_blank" rel="noopener noreferrer"><span class="pill__reveal" aria-hidden="true"><span>NHS IVF</span><span>NHS IVF</span></span>${svg.external}</a>
      <a class="pill" href="https://www.asrm.org/" target="_blank" rel="noopener noreferrer"><span class="pill__reveal" aria-hidden="true"><span>ASRM</span><span>ASRM</span></span>${svg.external}</a>
    </div>`;
  document.body.append(backdrop, dialog);
  requestAnimationFrame(() => {
    backdrop.dataset.startingStyle = 'false';
    dialog.dataset.startingStyle = 'false';
  });

  ui.aboutButton.setAttribute('aria-expanded', 'true');
  const close = () => {
    state.dialogOpen = false;
    ui.aboutButton.setAttribute('aria-expanded', 'false');
    backdrop.dataset.endingStyle = 'true';
    dialog.dataset.endingStyle = 'true';
    setTimeout(() => { backdrop.remove(); dialog.remove(); }, 480);
    ui.aboutButton.focus();
  };
  dialog.querySelector('.dialog__close').addEventListener('click', close);
  backdrop.addEventListener('click', close);
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); close(); }
  });
  dialog.querySelector('.dialog__close').focus();
  document.addEventListener('keydown', escapeOnce);
  function escapeOnce(e) {
    if (e.key === 'Escape' && state.dialogOpen) {
      close();
      document.removeEventListener('keydown', escapeOnce);
    }
  }
}

ui.aboutButton.addEventListener('click', openDialog);

/* ────────────────────────────────────────────────────────────
   Term editor (create / update / delete + relationships)
   ──────────────────────────────────────────────────────────── */

function requestDelete(id) {
  const term = termById[id];
  if (!term) return;
  if (!window.confirm(`Delete “${term.term}”? This cannot be undone.`)) return;
  deleteTerm(id);
  blip(420);
}

function openEditor(termId = null) {
  if (state.dialogOpen) return;
  const term = termId ? termById[termId] : null;
  if (termId && !term) return;
  state.dialogOpen = true;
  // A previously saved dialog may still be fading out; remove it so focus,
  // clicks and form queries can only reach the new one.
  document.querySelectorAll('[data-dialog="editor"]').forEach((el) => el.remove());

  const related = new Set(term ? relationshipsOf(term.id) : []);
  const backdrop = document.createElement('div');
  backdrop.className = 'dialog-backdrop';
  backdrop.dataset.dialog = 'editor';
  backdrop.dataset.startingStyle = 'true';

  const dialog = document.createElement('div');
  dialog.className = 'dialog dialog--editor';
  dialog.dataset.dialog = 'editor';
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.setAttribute('aria-labelledby', 'editorTitle');
  dialog.dataset.startingStyle = 'true';

  const sectionOptions = sections.map((s) => `
    <option value="${esc(s.id)}"${term?.section === s.id ? ' selected' : ''}>${esc(s.name)}</option>`).join('');

  dialog.innerHTML = `
    <button type="button" class="dialog__close" aria-label="Close"><span class="cross"></span></button>
    <p class="dialog__kicker">${term ? 'Edit term' : 'New term'}</p>
    <h2 class="dialog__title" id="editorTitle">${term ? esc(term.term) : 'Add a term'}</h2>
    <form class="editor" novalidate>
      <label class="editor__field"><span>Term</span>
        <input name="term" required maxlength="80" value="${esc(term?.term || '')}" placeholder="e.g. Blastocyst">
      </label>
      <label class="editor__field"><span>Section</span>
        <select name="section">${sectionOptions}</select>
      </label>
      <label class="editor__field"><span>Short definition</span>
        <textarea name="def" rows="3" required placeholder="One or two plain-English sentences.">${esc(term?.def || '')}</textarea>
      </label>
      <label class="editor__field"><span>Full definition</span>
        <textarea name="prose" rows="5" placeholder="Longer prose. Use [[id|label]] for inline links.">${esc(term?.prose || '')}</textarea>
      </label>
      <div class="editor__row">
        <label class="editor__field"><span>Patient question</span>
          <input name="usage0" value="${esc(term?.usage?.[0] || '')}">
        </label>
        <label class="editor__field"><span>Clinic answer</span>
          <input name="usage1" value="${esc(term?.usage?.[1] || '')}">
        </label>
      </div>
      <label class="editor__field"><span>Source URL</span>
        <input name="source" type="url" value="${esc(term?.source || '')}" placeholder="https://…">
      </label>
      <fieldset class="editor__field editor__links">
        <legend>Connects to</legend>
        <div class="editor__chips"></div>
        <select class="editor__link-add" aria-label="Add a relationship"></select>
      </fieldset>
      <p class="editor__error" role="alert"></p>
      <div class="editor__actions">
        <button type="submit" class="editor__save">Save</button>
        ${term ? '<button type="button" class="editor__delete">Delete term</button>' : ''}
        <button type="button" class="editor__cancel">Cancel</button>
      </div>
    </form>`;

  document.body.append(backdrop, dialog);
  requestAnimationFrame(() => {
    backdrop.dataset.startingStyle = 'false';
    dialog.dataset.startingStyle = 'false';
  });

  const form = dialog.querySelector('.editor');
  const chips = dialog.querySelector('.editor__chips');
  const addSelect = dialog.querySelector('.editor__link-add');
  const error = dialog.querySelector('.editor__error');

  const renderChips = () => {
    chips.innerHTML = related.size
      ? [...related].map((id) => {
        const t = termById[id];
        const label = t?.term || id;
        return `<span class="editor__chip">${esc(label)}<button type="button" data-remove="${esc(id)}" aria-label="Remove ${esc(label)}">×</button></span>`;
      }).join('')
      : '<span class="editor__empty">No relationships yet.</span>';
    addSelect.innerHTML = '<option value="">Add a relationship…</option>' + terms
      .filter((t) => t.id !== term?.id && !related.has(t.id))
      .map((t) => `<option value="${esc(t.id)}">${esc(t.term)}</option>`)
      .join('');
  };
  renderChips();

  chips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-remove]');
    if (!btn) return;
    related.delete(btn.dataset.remove);
    renderChips();
  });
  addSelect.addEventListener('change', () => {
    if (!addSelect.value) return;
    related.add(addSelect.value);
    renderChips();
  });

  const close = () => {
    state.dialogOpen = false;
    backdrop.dataset.endingStyle = 'true';
    dialog.dataset.endingStyle = 'true';
    backdrop.setAttribute('inert', '');
    dialog.setAttribute('inert', '');
    setTimeout(() => { backdrop.remove(); dialog.remove(); }, 480);
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const payload = {
      term: data.get('term'),
      section: data.get('section'),
      def: data.get('def'),
      prose: data.get('prose'),
      usage: [data.get('usage0'), data.get('usage1')],
      source: data.get('source'),
      related: [...related]
    };
    try {
      const saved = term ? updateTerm(term.id, payload) : createTerm(payload);
      close();
      if (!term) selectTerm(saved.id);
      blip(term ? 760 : 900);
    } catch (err) {
      error.textContent = err.message || 'Could not save this term.';
    }
  });

  dialog.querySelector('.editor__delete')?.addEventListener('click', () => {
    if (!term) return;
    if (!window.confirm(`Delete “${term.term}”? This cannot be undone.`)) return;
    close();
    deleteTerm(term.id);
    blip(420);
  });
  dialog.querySelector('.editor__cancel').addEventListener('click', close);
  dialog.querySelector('.dialog__close').addEventListener('click', close);
  backdrop.addEventListener('click', close);
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.stopPropagation(); close(); }
  });

  form.querySelector('input[name="term"]').focus();
}

/* Refresh the graph and open panel whenever the store changes. */
subscribe(() => {
  rebuildIndexes();
  if (state.selectedId && !termById[state.selectedId]) clearSelectionUI();
  rebuildGraph();
  if (state.selectedId) selectTerm(state.selectedId, { silent: true });
  updateSearch();
});

/* ────────────────────────────────────────────────────────────
   Toggles + global keys
   ──────────────────────────────────────────────────────────── */

function syncColorMode() {
  document.documentElement.dataset.colors = String(state.sectionColors);
  ui.colorsButton.setAttribute('aria-pressed', String(state.sectionColors));
  ui.colorsButton.setAttribute('aria-label', state.sectionColors ? 'Switch to paper theme' : 'Switch to blue theme');
}

ui.colorsButton.addEventListener('click', () => {
  state.sectionColors = !state.sectionColors;
  syncColorMode();
  if (state.selectedId) {
    ui.panel.style.setProperty('--node-accent', state.sectionColors ? sectionById[termById[state.selectedId].section].color : '#1a1a19');
  }
  applyGraphStyles();
  setUrl();
  blip(state.sectionColors ? 980 : 620);
});

ui.soundButton.addEventListener('click', () => {
  state.muted = !state.muted;
  ui.soundButton.setAttribute('aria-pressed', String(state.muted));
  ui.soundButton.setAttribute('aria-label', state.muted ? 'Unmute interface sounds' : 'Mute interface sounds');
  ui.soundButton.style.opacity = state.muted ? '.45' : '1';
  if (!state.muted) blip(900);
});

document.addEventListener('keydown', (e) => {
  const typing = document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA';
  if (e.key === '/' && !typing) {
    e.preventDefault();
    ui.searchField.dataset.active = 'true';
    ui.searchInput.focus();
  }
  if (typing || state.dialogOpen) return;
  if (e.key === 'Escape') closePanel();
  if (state.selectedId && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
    e.preventDefault();
    const i = flatIndex.get(state.selectedId);
    const next = e.key === 'ArrowRight' ? (i + 1) % terms.length : (i - 1 + terms.length) % terms.length;
    selectTerm(terms[next].id);
    hideHint();
  }
});

/* ────────────────────────────────────────────────────────────
   WebGL fallback
   ──────────────────────────────────────────────────────────── */

function showFallback() {
  ui.graphWrap.style.display = 'none';
  const fallback = document.createElement('div');
  fallback.className = 'fallback';
  fallback.innerHTML = `
    <p class="fallback__credit">IVF, explained plainly</p>
    <h1 class="fallback__title">The IVF Dictionary</h1>
    <span class="fallback__rule"></span>
    <p class="fallback__msg">3D graphics are unavailable in this browser, so here is the whole dictionary as a list. Pick a term to read its entry.</p>
    <div class="fallback__list">${terms.map((t) => `<button type="button" data-term="${t.id}">${esc(t.term)}<small>${esc(sectionById[t.section].name)}</small></button>`).join('')}</div>`;
  document.body.appendChild(fallback);
  fallback.addEventListener('click', (e) => {
    const button = e.target.closest('[data-term]');
    if (button) selectTerm(button.dataset.term);
  });
}

/* ────────────────────────────────────────────────────────────
   Boot
   ──────────────────────────────────────────────────────────── */

function animateLoader() {
  const start = performance.now();
  const duration = prefersReduced ? 200 : 1450;
  return new Promise((resolve) => {
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      ui.loaderFill.style.width = `${8 + eased * 92}%`;
      if (p < 1) requestAnimationFrame(tick);
      else resolve();
    };
    requestAnimationFrame(tick);
  });
}

async function boot() {
  loadStore();
  rebuildIndexes();
  renderPanelShell();

  const params = new URLSearchParams(window.location.search);
  const initialTerm = params.get('term');
  if (params.get('colors') === '1') {
    state.sectionColors = true;
    syncColorMode();
  }

  try {
    if (document.fonts?.load) await document.fonts.load(`500 10px ${GRAPH_FONT}`);
  } catch (err) {
    console.warn('Graph font unavailable, using system monospace:', err);
  }

  try {
    createGraph();
  } catch (err) {
    console.warn('3D graph unavailable:', err);
    showFallback();
  }

  await animateLoader();
  state.ready = true;
  ui.loader.dataset.hiding = 'true';
  setTimeout(() => ui.loader.remove(), prefersReduced ? 100 : 680);

  if (initialTerm && termById[initialTerm]) selectTerm(initialTerm, { silent: true });
  if (state.query) updateSearch();
}

boot();
