import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, PerspectiveCamera,
  Points, Scene, ShaderMaterial, WebGLRenderer,
} from "three";
import { makeShape } from "./shapes";

const vertex = /* glsl */ `
  attribute vec3 next;
  attribute float seed;
  attribute vec3 tint;
  uniform float mixAmount, time, size;
  varying vec3 vColor;
  void main() {
    // Each granule leaves at a slightly different moment.
    float t = clamp(mixAmount * 1.5 - seed * 0.5, 0.0, 1.0);
    t = t * t * (3.0 - 2.0 * t);
    vec3 p = mix(position, next, t);
    float burst = sin(t * 3.14159);
    float a = burst * 2.4 * (seed - 0.3);
    p.xz = mat2(cos(a), -sin(a), sin(a), cos(a)) * p.xz;
    p += burst * 1.3 * vec3(sin(seed * 91.0), cos(seed * 47.0), sin(seed * 23.0));
    p += 0.035 * vec3(sin(time * 1.4 + seed * 60.0), cos(time * 1.1 + seed * 40.0), sin(time + seed * 20.0));
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = size * (0.6 + seed) / -mv.z;
    vColor = tint * (1.0 + burst * 0.6);
  }
`;

const fragment = /* glsl */ `
  varying vec3 vColor;
  void main() {
    vec2 q = gl_PointCoord - 0.5;
    float d = length(q);
    if (d > 0.5) discard;
    float light = 1.0 - smoothstep(0.0, 0.5, length(q + 0.12));
    gl_FragColor = vec4(vColor * (0.55 + light), 1.0 - smoothstep(0.3, 0.5, d));
  }
`;

// Draws the granules on `canvas`. getPosition() returns 0..(shapes - 1).
export function startGranules(canvas, names, getPosition) {
  const count = window.innerWidth < 760 ? 6000 : 14000;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

  const scene = new Scene();
  const camera = new PerspectiveCamera(40, 1, 0.1, 100);
  const shapes = names.map((name) => makeShape(name, count));

  const geometry = new BufferGeometry();
  const seed = new Float32Array(count).map(() => Math.random());
  const tint = new Float32Array(count * 3);
  const palette = [new Color("#e0182d"), new Color("#4cc9ff"), new Color("#1b69a8"), new Color("#e9eef7")];
  for (let i = 0; i < count; i++) {
    const r = Math.random();
    const c = palette[r < 0.42 ? 0 : r < 0.72 ? 1 : r < 0.9 ? 2 : 3];
    tint.set([c.r, c.g, c.b], i * 3);
  }
  geometry.setAttribute("position", new BufferAttribute(shapes[0].slice(), 3));
  geometry.setAttribute("next", new BufferAttribute(shapes[1].slice(), 3));
  geometry.setAttribute("seed", new BufferAttribute(seed, 1));
  geometry.setAttribute("tint", new BufferAttribute(tint, 3));

  const material = new ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    uniforms: { mixAmount: { value: 0 }, time: { value: 0 }, size: { value: 40 } },
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.position.z = w / h < 1 ? 11 / Math.max(w / h, 0.62) : 11;
    camera.position.z *= 1.14; // breathing room around the tallest shapes
    camera.updateProjectionMatrix();
    material.uniforms.size.value = h * renderer.getPixelRatio() * (w < 760 ? 0.088 : 0.072);
  }
  const resizer = new ResizeObserver(resize);
  resizer.observe(canvas);

  let pointerX = 0;
  let pointerY = 0;
  const onPointer = (e) => {
    pointerX = e.clientX / window.innerWidth - 0.5;
    pointerY = e.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  let current = 0;
  let smooth = getPosition();
  let frame = 0;
  let last = 0;
  function draw(now) {
    frame = requestAnimationFrame(draw);
    // Time-based, so slow phones keep up with scrolling as well as fast ones.
    smooth += (getPosition() - smooth) * (1 - Math.exp(-(now - (last || now)) / 140));
    last = now;
    const index = Math.min(shapes.length - 2, Math.floor(smooth));
    if (index !== current) {
      current = index;
      geometry.attributes.position.array.set(shapes[index]);
      geometry.attributes.next.array.set(shapes[index + 1]);
      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.next.needsUpdate = true;
    }
    // Hold each shape for a moment before it breaks apart.
    material.uniforms.mixAmount.value = Math.min(1, Math.max(0, (smooth - index - 0.18) / 0.64));
    material.uniforms.time.value = now / 1000;
    points.rotation.y = Math.sin(now / 2600) * 0.45 + pointerX * 0.7;
    points.rotation.x = 0.26 + pointerY * 0.35;
    renderer.render(scene, camera);
  }

  // Only animate while the section is on screen.
  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(draw);
  });
  visibility.observe(canvas);

  return () => {
    cancelAnimationFrame(frame);
    visibility.disconnect();
    resizer.disconnect();
    window.removeEventListener("pointermove", onPointer);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}
