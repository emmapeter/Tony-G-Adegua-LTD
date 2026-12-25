// Point clouds for the 3D scene. Each function returns `count` points (x, y, z).

const rand = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));

// Centres of the pellets in the heap: a low pile, wide at the bottom.
const heap = Array.from({ length: 230 }, () => {
  const height = Math.pow(Math.random(), 1.7);
  const a = rand(Math.PI * 2);
  const r = Math.sqrt(Math.random()) * 3.1 * (1 - height * 0.85);
  return [Math.cos(a) * r, -1.7 + height * 3, Math.sin(a) * r * 0.6];
});

const shapes = {
  // A heap of small round pellets.
  pellets() {
    const [px, py, pz] = heap[Math.floor(rand(heap.length))];
    const a = rand(Math.PI * 2);
    return [px + Math.cos(a) * 0.13, py + rand(-0.09, 0.09), pz + Math.sin(a) * 0.13];
  },
  spoon() {
    const a = rand(Math.PI * 2);
    if (Math.random() < 0.62) {
      // bowl: a shallow dish
      const r = Math.random() < 0.3 ? 1 : Math.sqrt(Math.random());
      return [Math.cos(a) * r * 1.15, 1.45 + Math.sin(a) * r * 1.55, (r * r - 1) * 0.55];
    }
    const t = Math.random(); // handle, from neck to tip
    const radius = 0.14 + 0.2 * Math.pow(t, 3);
    return [Math.cos(a) * radius * 1.4, -0.05 - t * 3.15, -0.12 + Math.sin(a) * radius * 0.6];
  },
  bucket() {
    const a = rand(Math.PI * 2);
    const pick = Math.random();
    const radius = (y) => 1.35 + ((y + 2.1) / 3.3) * 0.6; // wider at the top
    if (pick < 0.62) {
      const y = rand(-2.1, 1.2);
      return [Math.cos(a) * radius(y), y, Math.sin(a) * radius(y)];
    }
    if (pick < 0.7) {
      const r = Math.sqrt(Math.random()) * 1.35; // base
      return [Math.cos(a) * r, -2.1, Math.sin(a) * r];
    }
    if (pick < 0.84) {
      const r = radius(1.2) + rand(0, 0.16); // rim
      return [Math.cos(a) * r, 1.2 + rand(-0.07, 0.07), Math.sin(a) * r];
    }
    const t = rand(Math.PI); // handle
    return [Math.cos(t) * 1.97, 1.0 + Math.sin(t) * 1.7, rand(-0.05, 0.05)];
  },
};

export function makeShape(name, count) {
  const points = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) points.set(shapes[name](), i * 3);
  return points;
}
