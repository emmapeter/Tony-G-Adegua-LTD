/*
  The company logo in 3D. The outlines in logo-shapes.json were traced from the
  official logo file, so the shapes and lettering are the same as the original.
*/
import {
  AmbientLight, DirectionalLight, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial,
  MeshStandardMaterial, Path, Shape, Vector2,
} from "three";
import data from "./logo-shapes.json";

const colors = {
  red: { face: "#b3141f", side: "#6d0a11" },
  black: { face: "#0d0e11", side: "#3a3f4b" },
  blue: { face: "#1f77bd", side: "#0f3f66" },
  rim: { face: "#e8edf7", side: "#8d9ab5" },
};
const depth = { symbol: 0.55, name: 0.3, slogan: 0.14 };

// `groups` chooses the parts: "symbol", "name", "slogan".
export function buildLogo(groups = ["symbol", "name", "slogan"]) {
  const scale = 10 / data.width;
  const point = ([x, y]) => new Vector2((x - data.width / 2) * scale, (data.height / 2 - y) * scale);
  const logo = new Group();

  for (const item of data.shapes.filter((s) => groups.includes(s.group))) {
    const shape = new Shape(item.outer.map(point));
    shape.holes = item.holes.map((hole) => new Path(hole.map(point)));
    const rim = item.color === "rim";
    const thickness = depth[item.group] * (rim ? 0.8 : 1);
    const geometry = new ExtrudeGeometry(shape, { depth: thickness, bevelEnabled: false });
    const mesh = new Mesh(geometry, [
      new MeshBasicMaterial({ color: colors[item.color].face }), // front keeps the true colour
      new MeshStandardMaterial({ color: colors[item.color].side, metalness: 0.45, roughness: 0.35 }),
    ]);
    // Coloured letters stand proud of the silver edge.
    mesh.position.z = rim ? -thickness - 0.01 : -0.05;
    logo.add(mesh);
  }
  return logo;
}

export function addLights(scene) {
  scene.add(new AmbientLight("#ffffff", 1.1));
  const key = new DirectionalLight("#ffffff", 2.4);
  key.position.set(3, 5, 6);
  const red = new DirectionalLight("#ff2b42", 3);
  red.position.set(-8, -2, 2);
  const blue = new DirectionalLight("#4cc9ff", 3);
  blue.position.set(8, 0, 1);
  scene.add(key, red, blue);
}
