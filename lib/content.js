// Page content. Edit the text here; the layout is in /components.

export const nav = [
  { href: "#products", label: "Products" },
  { href: "#process", label: "Manufacturing" },
  { href: "#strength", label: "Why us" },
  { href: "#team", label: "Team" },
  { href: "#contact", label: "Contact" },
];

// Each entry is one step of the 3D scene. "shape" picks what the granules turn into.
export const stages = [
  { shape: "pellets", tag: "Product 01", title: "Plastic pellets.", text: "The raw material for making plastic chairs and other plastic goods. Scroll and watch our products take shape.", product: "Plastic pellets" },
  { shape: "spoon", tag: "Product 02", title: "Disposable spoons.", text: "Disposable plastic spoons. Tell us the size, colour and quantity you need.", product: "Disposable plastic spoons" },
  { shape: "bucket", tag: "Product 03", title: "Plastic buckets.", text: "Durable plastic buckets. Tell us the size, colour and quantity you need.", product: "Plastic buckets" },
];

export const products = stages.filter((s) => s.product).map((s) => s.product);

export const services = [
  { title: "Raw material sourcing", text: "High-quality raw materials, the solid foundation for durable products." },
  { title: "Plastic manufacturing", text: "State-of-the-art machinery turns raw materials into durable products with precision at every stage." },
  { title: "Mechanical engineering", text: "Optimal performance, general repair and maintenance of industrial machinery." },
  { title: "Quality control", text: "A dedicated team makes sure each product meets the highest standards of precision and durability." },
  { title: "Industrial solutions", text: "Tailored solutions with a skilled team and advanced equipment." },
  { title: "Sustainability", text: "Sustainable production that focuses on reducing waste and environmental impact." },
];

export const strengths = [
  { title: "Great technology", text: "Industry-leading machinery and equipment." },
  { title: "Certified engineers", text: "Skilled professionals and specialists working together." },
  { title: "Delivery on time", text: "We manufacture, service and deliver across Nigeria." },
  { title: "Research & development", text: "New materials and techniques that improve performance and reduce impact." },
];

export const team = [
  { name: "Rev. Fr. Ogbebor Edosa", role: "Chief Executive Officer", photo: "edosa" },
  { name: "Mrs. Asoata Edith", role: "Chief Executive Officer", photo: "asoata" },
  { name: "Mr. Ogbebor Ehijie Festus", role: "Managing Director", photo: "ehijie" },
  { name: "Mrs. Florence Ebolo Ogbebor", role: "Marketing Managing Director", photo: "florence" },
  { name: "Engr. Tobako Oladunni Tobilola", role: "Chief Technical Officer", photo: "tobako" },
  { name: "Mr. Ehiomole Kenneth Osas", role: "Supervisor", photo: "kenneth" },
  { name: "Mr. Emeka Austine", role: "Accountant", photo: "emeka" },
  { name: "Company Engineer", role: "Engineer", photo: "engineer", extension: "webp" },
];
