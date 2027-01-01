/**
 * Geometry for a planar parallel-jaw grasp on a smooth convex object.
 *
 * The object is described by its support function h(p). Flat jaws closing along
 * direction p touch it at the two support points, where the surface normals are
 * parallel to the closing direction. With friction, the grasp is force closure
 * when the line joining the contacts lies inside both friction cones, that is
 * when its angle to the closing direction is below atan(mu).
 * See V.-D. Nguyen, "Constructing Force-Closure Grasps", IJRR 7(3), 1988.
 */

// Elongation, and a small three-lobed term that makes the outline a pebble
// instead of an ellipse. Convex while 3A + 8B < 1.
const A = 0.2;
const B = 0.045;
const LOBE = 0.7;

const h = (p: number) => 1 + A * Math.cos(2 * p) + B * Math.cos(3 * p + LOBE);
const dh = (p: number) => -2 * A * Math.sin(2 * p) - 3 * B * Math.sin(3 * p + LOBE);

export const toRad = (deg: number) => (deg * Math.PI) / 180;
export const toDeg = (rad: number) => (rad * 180) / Math.PI;
export const wrap = (deg: number) => ((deg % 360) + 360) % 360;

export type Point = { x: number; y: number };

/** Object outline rotated by `deg`, unit scale, y up. */
export function outline(deg: number, steps = 120): Point[] {
  const t = toRad(deg);
  return Array.from({ length: steps }, (_, i) => {
    const p = (i / steps) * 2 * Math.PI;
    const a = p + t;
    return {
      x: h(p) * Math.cos(a) - dh(p) * Math.sin(a),
      y: h(p) * Math.sin(a) + dh(p) * Math.cos(a),
    };
  });
}

/** Contacts with horizontal jaws when the object is rotated by `deg`. */
export function contacts(deg: number): { left: Point; right: Point } {
  const p = -toRad(deg);
  const q = p + Math.PI;
  return {
    right: { x: h(p), y: dh(p) },
    left: { x: -h(q), y: -dh(q) },
  };
}

/** Unsigned angle in degrees between the contact line and the closing direction. */
export function contactAngle(deg: number): number {
  const { left, right } = contacts(deg);
  return Math.abs(toDeg(Math.atan2(right.y - left.y, right.x - left.x)));
}

export const frictionAngle = (mu: number) => toDeg(Math.atan(mu));

const quarter = Array.from({ length: 181 }, (_, i) => contactAngle(i / 2));

/**
 * Orientations that hold, as [start, end] arcs in degrees. The contact angle
 * repeats every half turn and mirrors about 0 and 90, so one quarter is enough.
 */
export function stableArcs(limit: number): [number, number][] {
  const leaves = quarter.findIndex((a) => a > limit);
  if (leaves === -1) return [[0, 360]];
  const wide = (leaves - 1) / 2;
  const narrow = (quarter.findLastIndex((a) => a > limit) + 1) / 2;
  return [0, 180].flatMap((turn): [number, number][] => [
    [turn - wide, turn + wide],
    [turn + narrow, turn + 180 - narrow],
  ]);
}

/**
 * Where a slipping object comes to rest. Squeezing turns it so that the jaws can
 * close further, toward its narrow side, until friction can hold it.
 */
export function restingAngle(deg: number, limit: number): number {
  const narrow = Math.floor(deg / 180) * 180 + 90;
  const step = Math.sign(narrow - deg);
  let angle = deg;
  while (contactAngle(angle) > limit * 0.9 && Math.abs(narrow - angle) > 0.5) {
    angle += step * 0.5;
  }
  return angle;
}
