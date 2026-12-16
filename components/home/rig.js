// Camera poses for the scroll story. The shoe is 2 units long: toe at +x, sole at -y.
// ry/rx/rz turn the shoe, (fx,fy,fz) is the point on it the camera looks at, dist is camera distance,
// side / lift slide the shoe across the screen (desktop / phone), spin lets drag and idle rotation in.
export const HERO = { rx: 0.2, ry: -0.45, rz: 0.2, fx: 0, fy: 0, fz: 0, dist: 4.5, side: 0, lift: 0.05, spin: 1, fit: 0.98 };

export const POSES = [
  { rx: 0.62, ry: -0.75, rz: 0.04, fx: 0.42, fy: 0.02, fz: 0.1, dist: 3.1, side: 0.42, lift: 0.4, spin: 0, fit: 0.78 }, // mesh
  { rx: -0.05, ry: 0.16, rz: 0.02, fx: -0.05, fy: -0.14, fz: 0.2, dist: 4.1, side: -0.52, lift: 0.4, spin: 0, fit: 0.82 }, // sole
  { rx: 1.12, ry: -0.12, rz: 0.0, fx: 0.06, fy: 0.14, fz: 0, dist: 4.1, side: 0.45, lift: 0.4, spin: 0, fit: 0.8 },      // stitching
  { rx: 0.2, ry: 0.92, rz: -0.08, fx: -0.34, fy: 0.02, fz: 0.1, dist: 3.4, side: -0.4, lift: 0.4, spin: 0, fit: 0.82 },  // accents
  { rx: 0.2, ry: -0.3, rz: 0.1, fx: 0, fy: 0, fz: 0, dist: 4.4, side: 0.4, lift: 0.5, spin: 1, fit: 0.96 },              // builder
];
