// Photography (Unsplash). Each entry was visually checked. To use your own photos, put files in
// /public/images and replace `src` with "/images/your-file.jpg" (keep the key).
const u = (id: string, w = 2000) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const images = {
  towerCranes: { src: u("1565008447742-97f6f38c985c", 2400), alt: "Residential tower under construction with cranes against a cloudy sky" },
  siteOverhead: { src: u("1504307651254-35680f356dfd"), alt: "Overhead view of workers among reinforcement bars and cables on a construction deck" },
  siteCrew: { src: u("1541888946425-d81bb19240f5"), alt: "Site crew in high-visibility vests standing on a reinforced concrete slab" },
  towersUp: { src: u("1486406146926-c627a92ad1ab"), alt: "Glass and steel office towers seen from below" },
  steelTruss: { src: u("1590069261209-f8e9b8642343"), alt: "Structural steel truss against a dark background" },
  timberWork: { src: u("1589939705384-5185137a7f0f"), alt: "Worker in protective gear cutting timber with power tools" },
  electrician: { src: u("1621905251189-08b45d6a269e"), alt: "Electrician in a hard hat working on an electrical panel" },
  welding: { src: u("1558618666-fcd25c85cd64"), alt: "Technician working with a soldering iron on industrial equipment" },
  drawings: { src: u("1503387762-592deb58ef4e"), alt: "Engineer marking up architectural plans on a desk" },
  blueprints: { src: u("1581092160562-40aa08e78837"), alt: "Technical drawings and a toolbox on a work table" },
  tap: { src: u("1517646287270-a5a9ca602e5c"), alt: "Chrome tap with a falling water drop, black and white" },
  modernHouse: { src: u("1600585154340-be6161a56a0c"), alt: "Modern house with timber cladding and large glazing at dusk" },
  plantPipes: { src: u("1513828583688-c52646db42da"), alt: "Industrial pipework and a blue electric motor in a plant room" },
  warehouse: { src: u("1586528116311-ad8dd3c8310d"), alt: "Warehouse aisles with palletised stock on racking" },
} as const;
export type ImageKey = keyof typeof images;
