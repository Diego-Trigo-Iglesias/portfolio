/**
 * A school of fish that swims together and forms a figure for each part of the page:
 * a giant fish, a stream of data, a whirl around the projects and a greeting.
 * Every position is computed on the graphics card, so the page only sends it a few numbers per frame.
 */
import {
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { layoutWord } from "./letters.js";

const canvas = document.querySelector("canvas");
const still = matchMedia("(prefers-reduced-motion: reduce)");
const small = innerWidth <= 820;
const COUNT = small ? 2600 : 6500;

/** Where each figure sits: x and y in half screens, scale, and rotation. Portrait screens use the second set. */
const FIGURES = {
  landscape: [
    { x: 0.29, y: 0.28, scale: 0.92, turn: 3.6, tilt: -0.1 },
    { x: 0, y: 0.44, scale: 0.95, turn: 0, tilt: 0.1 },
    { x: 0, y: 0, scale: 1, turn: 0, tilt: 0 },
    { x: 0, y: 0.54, scale: 0.84, turn: -0.12, tilt: 0 },
  ],
  portrait: [
    { x: 0.08, y: 0.42, scale: 0.47, turn: 3.75, tilt: -0.12 },
    { x: 0, y: 0.6, scale: 0.55, turn: 0, tilt: 0.2 },
    { x: 0, y: 0, scale: 1.12, turn: 0, tilt: 0 },
    { x: 0, y: 0.45, scale: 0.38, turn: -0.1, tilt: 0 },
  ],
};

/* ---------- Shaders ---------- */

const WATER = /* glsl */ `
  uniform float uTime;
  uniform float uDepth;
  // Colour of the water: sunlit at the top of the page, dark at the bottom.
  vec3 water(float height) {
    vec3 lit = mix(vec3(.05, .13, .78), vec3(.13, .4, .98), smoothstep(-.2, 1., height));
    vec3 deep = mix(vec3(.02, .028, .15), vec3(.03, .07, .42), smoothstep(-.4, 1.1, height));
    return mix(lit, deep, uDepth);
  }`;

const SEA_VERTEX = /* glsl */ `
  varying vec2 vPoint;
  void main() { vPoint = position.xy; gl_Position = vec4(position.xy, 1., 1.); }`;

const SEA_FRAGMENT = /* glsl */ `
  ${WATER}
  uniform float uAspect;
  varying vec2 vPoint;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3. - 2. * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }

  void main() {
    vec2 p = vec2(vPoint.x * uAspect, vPoint.y);
    vec3 color = water(vPoint.y);

    // Sun rays, fanned from a point above the screen.
    vec2 fromSun = p - vec2(.55, 2.1);
    float angle = atan(fromSun.x, -fromSun.y);
    float rays = noise(vec2(angle * 9., uTime * .12)) * noise(vec2(angle * 23. + 7., uTime * .2));
    color += vec3(.42, .66, 1.) * rays * smoothstep(-1.3, 1.1, vPoint.y) * mix(.85, .2, uDepth);

    // The surface seen from below: light bending in the waves.
    float ceiling = max(vPoint.y - .34, 0.) * 1.5;
    if (ceiling > 0.) {
      vec2 q = vec2(p.x, 1.) / (ceiling + .1) * 1.6;
      q += vec2(noise(q + uTime * .5), noise(q.yx - uTime * .4)) * 1.4;
      float web = 1. - abs(noise(q * .9 + uTime * .16) * 2. - 1.);
      color += vec3(.7, .9, 1.) * pow(web, 7.) * smoothstep(0., .8, ceiling) * (1. - uDepth) * .55;
    }

    color += (hash(gl_FragCoord.xy) - .5) / 128.;
    gl_FragColor = vec4(color, 1.);
  }`;

const FISH_VERTEX = /* glsl */ `
  ${WATER}
  uniform vec2 uHalf;      // half of the visible area, in scene units
  uniform float uPhase;    // 0 giant fish, 1 stream, 2 whirl, 3 greeting
  uniform vec3 uPointer;
  uniform float uPush;
  attribute vec4 seed;
  attribute vec4 letter;   // xy point of the greeting, zw direction of its stroke
  varying vec3 vNormal;
  varying vec3 vWorld;
  varying float vSeed;
  varying float vWhite;
  varying float vBack;
  varying float vAlong;

  const float TAU = 6.28318;

  // Each figure returns a position and a size; the size is 0 where a fish jumps back to the start.
  vec4 giantFish(float t) {
    float along = fract(seed.x + t * .022);
    vec3 p;
    float size = 1.;
    if (seed.w < .77) {
      float body = 4.1 * pow(along, .85) * pow(1. - along, .46) + .12 * (1. - along);
      float turn = seed.y * TAU;
      float skin = mix(.8, 1., sqrt(seed.z));
      p = vec3(mix(-4.3, 4.6, along), cos(turn) * body * skin, sin(turn) * body * .46 * skin);
      size = smoothstep(0., .05, along) * smoothstep(1., .95, along);
      // The school opens around the eye.
      vec2 eye = p.xy - vec2(2.75, .42);
      float distance = length(eye);
      p.xy += eye / max(distance, .01) * max(.5 - distance, 0.);
    } else if (seed.w < .9) {
      // Tail: two lobes.
      float side = seed.y < .5 ? 1. : -1.;
      float out_ = pow(along, .8);
      p = vec3(-4.1 - out_ * 2. + (seed.z - .5) * .9 * out_, side * (out_ * 2.3 + (seed.z - .5) * .5), (seed.z - .5) * .16);
      size = smoothstep(0., .08, along) * smoothstep(1., .92, along);
    } else if (seed.w > .965) {
      // The eye: white fish that circle on both sides of the head.
      float turn = seed.x * TAU + t * 1.3;
      float ring = .15 + .2 * seed.z;
      p = vec3(2.75 + cos(turn) * ring, .42 + sin(turn) * ring, seed.y < .5 ? .78 : -.78);
      size = .75;
    } else {
      // Fins on the back and under the belly.
      float side = seed.y < .68 ? 1. : -1.;
      float x = mix(2., -2.2, along);
      p = vec3(x - seed.z * .9, side * (1.35 + .3 * sin(along * 3.1) + seed.z * sin(along * 3.1) * .95), (seed.z - .5) * .12);
      size = smoothstep(0., .08, along) * smoothstep(1., .92, along);
    }
    // The whole body swims.
    float bend = smoothstep(3.4, -6., p.x);
    p.z += sin(p.x * .62 + t * 1.7) * .8 * bend * bend;
    return vec4(p, size);
  }

  vec4 stream(float t) {
    float along = fract(seed.x + t * .035);
    float x = mix(-15., 15., along);
    float strand = floor(seed.y * 3.);
    float turn = x * .42 + strand * TAU / 3. + t * .25;
    float loose = pow(seed.z, 2.) * 1.5 + .12;
    vec3 p = vec3(x, sin(turn) * 1.15, cos(turn) * 1.5);
    p.yz += vec2(sin(seed.w * TAU), cos(seed.w * TAU)) * loose;
    p.y += sin(x * .22 + t * .2) * .7;
    return vec4(p, smoothstep(0., .04, along) * smoothstep(1., .96, along));
  }

  vec4 whirl(float t) {
    float far = seed.z;
    float turn = seed.x * TAU + t * mix(.16, .07, far);
    float depth = mix(2., -7., far) + sin(turn * 2.) * 1.2;
    // Wider the farther it is, so that every ring runs along the edges of the window.
    vec2 radius = uHalf * mix(1.08, 1.5, sqrt(seed.y)) * (14. - depth) / 14.;
    return vec4(cos(turn) * radius.x, sin(turn) * radius.y, depth, 1.);
  }

  vec4 greeting(float t) {
    float drift = sin(t * .5 + seed.x * TAU) * .16;
    vec2 across = vec2(-letter.w, letter.z) * (seed.y - .5) * .42;
    vec3 p = vec3(letter.xy + across + letter.zw * drift, (seed.z - .5) * .7);
    p.z += sin(p.x * .7 + t * .9) * .3;
    return vec4(p, .82);
  }

  vec4 figure(float index, float t) {
    vec4 p;
    if (index < .5) p = giantFish(t);
    else if (index < 1.5) p = stream(t);
    else if (index < 2.5) p = whirl(t);
    else p = greeting(t);
    return p;
  }

  vec4 place(float t) {
    float from = floor(min(uPhase, 2.999));
    float change = clamp((uPhase - from) * 1.7 - seed.w * .7, 0., 1.);
    change = change * change * (3. - 2. * change);
    vec4 p = change < .001 ? figure(from, t) : change > .999 ? figure(from + 1., t) : mix(figure(from, t), figure(from + 1., t), change);
    float loose = sin(change * 3.14159);
    p.xyz += vec3(sin(seed.x * 40. + t), cos(seed.y * 40. + t * 1.1), sin(seed.z * 40. + t * .9)) * loose * 1.5;
    p.xyz += vec3(sin(t * 1.3 + seed.z * 50.), cos(t * 1.1 + seed.x * 50.), sin(t + seed.y * 50.)) * .035;
    vec3 away = p.xyz - uPointer;
    away.z *= .6;
    float distance = length(away);
    p.xyz += away / max(distance, .05) * uPush * exp(-distance * distance / (.7 + uPush * .9));
    return p;
  }

  void main() {
    vec4 here = place(uTime);
    vec3 ahead = place(uTime + .05).xyz - here.xyz;
    if (uPhase > 2.5) ahead += vec3(letter.zw, 0.) * .012 * (uPhase - 2.);
    vec3 front = normalize(ahead + vec3(.0004, 0., 0.));
    vec3 side = normalize(cross(front, vec3(.02, 1., 0.)));
    vec3 up = cross(side, front);

    float size = here.w * mix(.24, .4, seed.y * seed.z) * mix(1.25, 1., step(4000., float(${COUNT})));
    vec3 v = position;
    v.z += sin(uTime * 8. + seed.x * 60. + v.x * 4.) * .16 * (.5 - v.x) * (.5 - v.x);
    vec4 world = modelMatrix * vec4(here.xyz + (front * v.x + up * v.y + side * v.z) * size, 1.);
    vNormal = normalize(mat3(modelMatrix) * (front * normal.x + up * normal.y + side * normal.z));
    vBack = normal.y;
    vAlong = v.x;
    vWorld = world.xyz;
    vWhite = step(.965, seed.w);
    vSeed = fract(seed.x * 71. + seed.y * 13.);
    gl_Position = projectionMatrix * viewMatrix * world;
  }`;

const FISH_FRAGMENT = /* glsl */ `
  ${WATER}
  uniform float uPhase;
  varying vec3 vNormal;
  varying vec3 vWorld;
  varying float vSeed;
  varying float vWhite;
  varying float vBack;
  varying float vAlong;

  void main() {
    vec3 normal = normalize(gl_FrontFacing ? vNormal : -vNormal);
    vec3 view = normalize(cameraPosition - vWorld);
    float facing = max(dot(normal, view), 0.);

    // Coral to gold with a pale belly, like the anthias of a reef; a few are white.
    vec3 back = mix(vec3(1., .2, .13), vec3(1., .5, .1), vSeed);
    vec3 base = mix(vec3(1., .8, .56), back, smoothstep(-.75, .25, vBack));
    base = mix(base, vec3(1.6), vWhite);

    // Scales: the colour changes with the angle.
    vec3 sheen = mix(vec3(1., .25, .55), vec3(1., .85, .35), .5 + .5 * sin(facing * 7. + vSeed * 5.));
    float light = .5 + .6 * max(dot(normal, normalize(vec3(.35, .9, .45))), 0.);
    float web = sin(vWorld.x * 2.1 + uTime * 1.1) * sin(vWorld.z * 2.4 - uTime) + sin(vWorld.x * 1.3 - vWorld.y + uTime * .7);
    light += smoothstep(.7, 1.6, web) * .5 * (1. - uDepth * .6);
    vec3 color = base * light;
    color += sheen * pow(1. - facing, 1.8) * .6 * (1. - vWhite);
    vec3 middle = normalize(view + normalize(vec3(.35, .9, .45)));
    color += pow(max(dot(normal, middle), 0.), 36.) * 1.3;
    color *= mix(1., .1, smoothstep(.035, .02, length(vec2(vAlong - .36, vBack * .1 - .015))));

    // Far fish dissolve in the water.
    float far = smoothstep(11., 25., distance(cameraPosition, vWorld));
    color = mix(color, water(.1) * 1.15, far * .92);
    // Dimmer around the projects, where there is text to read.
    color = mix(color, water(.1), .6 * max(1. - abs(uPhase - 2.), 0.));
    gl_FragColor = vec4(color, 1.);
  }`;

const DUST_VERTEX = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uPixels;
  attribute float seed;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.y = mod(p.y - uTime * .12 + uScroll * (1. + seed) + 9., 18.) - 9.;
    p.x += sin(uTime * .3 + seed * 30.) * .4;
    vec4 view = viewMatrix * vec4(p, 1.);
    vAlpha = .16 + .4 * seed * seed;
    gl_PointSize = uPixels * (.006 + .013 * seed) / -view.z * 12.;
    gl_Position = projectionMatrix * view;
  }`;

const DUST_FRAGMENT = /* glsl */ `
  varying float vAlpha;
  void main() {
    float edge = smoothstep(.5, .1, length(gl_PointCoord - .5));
    gl_FragColor = vec4(.8, .92, 1., edge * vAlpha);
  }`;

/* ---------- Models ---------- */

/** One fish, one unit long, nose towards +x: a body made of rings, a forked tail and a fin. */
const fishGeometry = () => {
  const RINGS = [
    [0.5, 0.012],
    [0.4, 0.085],
    [0.2, 0.15],
    [-0.05, 0.14],
    [-0.28, 0.06],
    [-0.38, 0.022],
  ];
  const SIDES = 6;
  const position = [];
  const normal = [];
  const index = [];
  RINGS.forEach(([x, radius], ring) => {
    for (let side = 0; side < SIDES; side++) {
      const angle = (side / SIDES) * Math.PI * 2;
      position.push(x, Math.cos(angle) * radius, Math.sin(angle) * radius * 0.5);
      const slope = ring < 2 ? 0.5 : ring > 3 ? -0.35 : 0;
      normal.push(slope, Math.cos(angle), Math.sin(angle) * 1.6);
      if (ring === 0) continue;
      const a = (ring - 1) * SIDES + side;
      const b = (ring - 1) * SIDES + ((side + 1) % SIDES);
      index.push(a, b, a + SIDES, b, b + SIDES, a + SIDES);
    }
  });
  const fin = (...corners) => {
    const start = position.length / 3;
    position.push(...corners.flat());
    for (let i = 0; i < 3; i++) normal.push(0, 0.35, 1);
    index.push(start, start + 1, start + 2);
  };
  fin([-0.34, 0, 0], [-0.62, 0.2, 0], [-0.5, 0, 0]);
  fin([-0.34, 0, 0], [-0.5, 0, 0], [-0.62, -0.2, 0]);
  fin([0.16, 0.14, 0], [-0.12, 0.25, 0], [-0.14, 0.12, 0]);
  fin([0.08, -0.13, 0], [-0.1, -0.22, 0], [-0.1, -0.12, 0]);

  const geometry = new InstancedBufferGeometry();
  geometry.instanceCount = COUNT;
  geometry.setIndex(index);
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(position), 3));
  geometry.setAttribute("normal", new BufferAttribute(new Float32Array(normal), 3));
  geometry.setAttribute(
    "seed",
    new InstancedBufferAttribute(Float32Array.from({ length: COUNT * 4 }, Math.random), 4),
  );
  geometry.setAttribute("letter", new InstancedBufferAttribute(greetingPoints(canvas.dataset.greeting), 4));
  return geometry;
};

/** Spreads the school along the strokes of a word: x, y and direction for each fish. */
const greetingPoints = (word) => {
  const { letters, width } = layoutWord(word);
  // Every greeting is 11 units wide, whatever its length.
  const scale = 11 / width;
  const STEP = 4;
  // Asking for a point of a path is slow, so each stroke is measured once every few units.
  const samples = letters.flatMap(({ x, path }) => {
    const element = document.createElementNS("http://www.w3.org/2000/svg", "path");
    element.setAttribute("d", path);
    const points = Array.from({ length: Math.floor(element.getTotalLength() / STEP) + 1 }, (_, i) =>
      element.getPointAtLength(i * STEP),
    );
    return points.map((point, i) => {
      // The next point may belong to another stroke of the letter: then look back.
      const next = points[i + 1];
      const back = !next || Math.hypot(next.x - point.x, next.y - point.y) > STEP * 1.1;
      const [from, to] = back ? [points[i - 1], point] : [point, next];
      const direction = new Vector2(to.x - from.x, from.y - to.y).normalize();
      return { x: point.x + x - width / 2, y: 50 - point.y, direction };
    });
  });
  const points = new Float32Array(COUNT * 4);
  for (let i = 0; i < COUNT; i++) {
    // Golden ratio steps: any number of fish still draws the whole word.
    const { x, y, direction } = samples[Math.floor(((i * 0.618034) % 1) * samples.length)];
    const along = (Math.random() - 0.5) * STEP;
    points.set([(x + direction.x * along) * scale, (y + direction.y * along) * scale, direction.x, direction.y], i * 4);
  }
  return points;
};

const dustGeometry = () => {
  const count = small ? 160 : 420;
  const geometry = new BufferGeometry();
  const position = Float32Array.from({ length: count * 3 }, (_, i) => (Math.random() - 0.5) * [26, 18, 14][i % 3]);
  geometry.setAttribute("position", new BufferAttribute(position, 3));
  geometry.setAttribute("seed", new BufferAttribute(Float32Array.from({ length: count }, Math.random), 1));
  return geometry;
};

/* ---------- Scene ---------- */

const renderer = new WebGLRenderer({ canvas, antialias: !small, powerPreference: "high-performance" });
const camera = new PerspectiveCamera(40, 1, 0.1, 60);
camera.position.z = 14;
const scene = new Scene();
const school = new Group();

const uniforms = {
  uTime: { value: 20 },
  uDepth: { value: 0 },
  uAspect: { value: 1 },
  uHalf: { value: new Vector2(8, 5) },
  uPhase: { value: 0 },
  uPointer: { value: new Vector3(99, 99, 0) },
  uPush: { value: 0 },
  uScroll: { value: 0 },
  uPixels: { value: 1 },
};
const material = (vertexShader, fragmentShader, options) =>
  new ShaderMaterial({ uniforms, vertexShader, fragmentShader, ...options });

const sea = new Mesh(new PlaneGeometry(2, 2), material(SEA_VERTEX, SEA_FRAGMENT, { depthWrite: false, depthTest: false }));
sea.renderOrder = -1;
const fish = new Mesh(fishGeometry(), material(FISH_VERTEX, FISH_FRAGMENT, { side: 2 }));
const dust = new Points(dustGeometry(), material(DUST_VERTEX, DUST_FRAGMENT, { transparent: true, depthWrite: false }));
for (const object of [sea, fish, dust]) object.frustumCulled = false;
school.add(fish);
scene.add(sea, school, dust);
renderer.setClearColor(new Color("#0b1f9e"));

/* ---------- Page ---------- */

const stops = [...document.querySelectorAll("[data-figure]")];
const cover = document.querySelector("[data-cover]");
const pointer = { x: 0, y: 0, active: 0, burst: 0 };
const goal = new Vector3();
let phase = 0;
let figures = FIGURES.landscape;
let quality = 1;

/** Which figure the page asks for: 0 at the first stop, 1 at the second, and in between while scrolling. */
const wantedPhase = () => {
  const middle = innerHeight * 0.55;
  const tops = stops.map((stop) => stop.getBoundingClientRect().top);
  let value = 0;
  for (let i = 1; i < tops.length; i++) {
    const reach = innerHeight * 0.75;
    value += Math.min(Math.max((middle + reach / 2 - tops[i]) / reach, 0), 1);
  }
  return value;
};

const resize = () => {
  const { clientWidth: width, clientHeight: height } = canvas;
  // shortcut: at most 1.75 pixels per point; more is not visible in moving water.
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 1.75) * quality);
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  const half = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
  uniforms.uHalf.value.set(half * camera.aspect, half);
  uniforms.uAspect.value = camera.aspect;
  uniforms.uPixels.value = height * renderer.getPixelRatio();
  figures = camera.aspect > 1 ? FIGURES.landscape : FIGURES.portrait;
};

const blend = (key) => {
  const index = Math.min(Math.floor(phase), 2);
  const mix = phase - index;
  const eased = mix * mix * (3 - 2 * mix);
  return figures[index][key] * (1 - eased) + figures[index + 1][key] * eased;
};

const draw = (delta) => {
  const half = uniforms.uHalf.value;
  const ease = 1 - Math.exp(-delta * 4);
  phase += (wantedPhase() - phase) * (still.matches ? 1 : ease);
  uniforms.uPhase.value = phase;
  // The figures follow the width of the window, so that they are never cut.
  const fit = camera.aspect > 1 ? Math.min(1, half.x / 8.2) : half.x / 2.4;
  school.scale.setScalar(blend("scale") * (phase > 1.5 && phase < 2.5 ? 1 : fit));
  school.position.set(blend("x") * half.x, blend("y") * half.y, 0);
  school.rotation.set(
    pointer.y * 0.12 * pointer.active,
    blend("turn") + pointer.x * 0.22 * pointer.active,
    blend("tilt"),
  );
  uniforms.uDepth.value = Math.min(scrollY / (document.documentElement.scrollHeight - innerHeight) / 0.35, 1);
  uniforms.uScroll.value = scrollY / innerHeight;

  school.updateMatrixWorld();
  goal.set(pointer.x * half.x, -pointer.y * half.y, 0);
  school.worldToLocal(goal);
  uniforms.uPointer.value.lerp(goal, 1 - Math.exp(-delta * 9));
  pointer.burst *= Math.exp(-delta * 2.2);
  uniforms.uPush.value += (pointer.active * 0.85 + pointer.burst - uniforms.uPush.value) * (1 - Math.exp(-delta * 7));

  renderer.render(scene, camera);
};

let last = 0;
let frame = 0;
let slowness = 0;
// Seconds between frames when there is nothing to draw: some screens and battery savers stay at 30 a second.
let beat = 1;
const rhythm = [];

/** On a device that cannot keep up, draws fewer pixels and fewer fish until it does. */
const adapt = (delta) => {
  slowness = Math.max(slowness + (delta > beat * 1.6 ? 1 : -1), 0);
  if (slowness < 40 || quality < 0.6) return;
  slowness = 0;
  quality -= 0.15;
  fish.geometry.instanceCount = Math.round(COUNT * quality);
  resize();
};
const covered = () => {
  const { top, bottom } = cover.getBoundingClientRect();
  return top <= 0 && bottom >= innerHeight;
};
const loop = (now) => {
  frame = requestAnimationFrame(loop);
  const delta = Math.min((now - last) / 1000, 0.05);
  last = now;
  // Nothing to draw while a solid section fills the window.
  if (rhythm.length < 13) {
    rhythm.push(delta);
    // 60 a second is always good enough: a 120 Hz screen drawing at 60 is not a slow device.
    beat = Math.max(rhythm.toSorted((a, b) => a - b)[rhythm.length >> 1], 1 / 60);
    return;
  }
  if (covered()) return;
  uniforms.uTime.value += delta;
  adapt(delta);
  draw(delta);
};

const start = () => {
  cancelAnimationFrame(frame);
  removeEventListener("scroll", drawStill);
  if (still.matches) {
    addEventListener("scroll", drawStill, { passive: true });
    drawStill();
  } else frame = requestAnimationFrame(loop);
};
const drawStill = () => draw(0);

addEventListener("resize", () => {
  resize();
  if (still.matches) drawStill();
});
addEventListener(
  "pointermove",
  ({ clientX, clientY, pointerType }) => {
    if (pointerType === "touch" || still.matches) return;
    pointer.x = (clientX / innerWidth) * 2 - 1;
    pointer.y = (clientY / innerHeight) * 2 - 1;
    pointer.active = 1;
  },
  { passive: true },
);
document.documentElement.addEventListener("pointerleave", () => (pointer.active = 0));
addEventListener("pointerdown", ({ clientX, clientY }) => {
  if (still.matches) return;
  pointer.x = (clientX / innerWidth) * 2 - 1;
  pointer.y = (clientY / innerHeight) * 2 - 1;
  pointer.burst = 3.2;
});
still.addEventListener("change", start);

// If the graphics context is lost, the water gradient takes over until it is back.
canvas.addEventListener("webglcontextlost", (event) => {
  event.preventDefault();
  canvas.classList.remove("ready");
});
canvas.addEventListener("webglcontextrestored", () => canvas.classList.add("ready"));

resize();
// The shaders compile in parallel, so the page answers in the meantime.
await renderer.compileAsync(scene, camera);
start();
canvas.classList.add("ready");
