import { PerspectiveCamera, Scene, WebGLRenderer } from "three";
import { addLights, buildLogo } from "./logo3d";

// Adds the turning logo to `box` and returns a function that removes it.
export function startLogo(box) {
  const renderer = new WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.domElement.setAttribute("aria-hidden", "true");
  box.appendChild(renderer.domElement);

  const scene = new Scene();
  addLights(scene);
  const logo = buildLogo();
  scene.add(logo);
  const camera = new PerspectiveCamera(30, 1, 0.1, 100);

  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = box;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    // Far enough back to fit the logo's width and height.
    camera.position.z = Math.max(11.4 / camera.aspect, 8.2) / (2 * Math.tan((15 * Math.PI) / 180));
    camera.updateProjectionMatrix();
  });
  resize.observe(box);

  let turn = 0;
  let tip = 0;
  const onPointer = (e) => {
    const rect = box.getBoundingClientRect();
    turn = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8;
    tip = ((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
    turn = Math.max(-0.7, Math.min(0.7, turn));
    tip = Math.max(-0.35, Math.min(0.35, tip));
  };
  window.addEventListener("pointermove", onPointer, { passive: true });

  let frame = 0;
  function draw(now) {
    frame = requestAnimationFrame(draw);
    logo.rotation.y += (turn + Math.sin(now / 1800) * 0.3 - logo.rotation.y) * 0.06;
    logo.rotation.x += (tip + 0.08 - logo.rotation.x) * 0.06;
    renderer.render(scene, camera);
  }
  const visible = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(draw);
  });
  visible.observe(box);

  return () => {
    cancelAnimationFrame(frame);
    visible.disconnect();
    resize.disconnect();
    window.removeEventListener("pointermove", onPointer);
    logo.traverse((part) => {
      part.geometry?.dispose();
      [].concat(part.material || []).forEach((m) => m.dispose());
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
}
