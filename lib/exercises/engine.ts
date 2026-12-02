// Side-view exercise animation engine.
// A figure is a set of rigid segments driven by angles. Angle convention (degrees):
//   0 = pointing straight down, 90 = forward (right), 180 = straight up, -90 = backward (left).
// World: x to the right, y down, the floor is y = 0 (so the body sits at negative y).
// Pure functions only, so the same maths runs in the platform and in the design artifact.

export type Seg = "uArm" | "fArm" | "thigh" | "shin" | "foot";
export type Limbs = Record<Seg, number>;
export type JointName = "ankle" | "toe" | "wrist" | "hip" | "elbow" | "knee" | "shoulder";
export type Anchor = { joint: JointName; x?: number; y?: number };
export type Pt = [number, number];

export type Pose = {
  torso: number; head: number;
  uArm: number; fArm: number; thigh: number; shin: number; foot: number;
  far?: Partial<Limbs>;
  hip?: Pt;
  anchor?: Anchor;
};
export type Resolved = { torso: number; head: number; near: Limbs; far: Limbs; hip?: Pt; anchor?: Anchor };

export const L = { torso: 34, head: 11, uArm: 17, fArm: 16, thigh: 24, shin: 23, foot: 9 } as const;

export const STAND: Pose = { torso: 180, head: 180, uArm: 4, fArm: 6, thigh: 0, shin: 0, foot: 90 };
export const pose = (p: Partial<Pose>): Pose => ({ ...STAND, ...p });

const rad = (a: number) => (a * Math.PI) / 180;
const vec = (a: number, l: number): Pt => [Math.sin(rad(a)) * l, Math.cos(rad(a)) * l];
const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];

export type Joints = {
  hip: Pt; shoulder: Pt; head: Pt;
  elbow: Pt; wrist: Pt; knee: Pt; ankle: Pt; toe: Pt;
  fElbow: Pt; fWrist: Pt; fKnee: Pt; fAnkle: Pt; fToe: Pt;
};

export function fk(r: Resolved, hip: Pt): Joints {
  const shoulder = add(hip, vec(r.torso, L.torso));
  const head = add(shoulder, vec(r.head, L.head));
  const arm = (l: Limbs) => { const e = add(shoulder, vec(l.uArm, L.uArm)); return [e, add(e, vec(l.fArm, L.fArm))] as const; };
  const leg = (l: Limbs) => { const k = add(hip, vec(l.thigh, L.thigh)); const a = add(k, vec(l.shin, L.shin)); return [k, a, add(a, vec(l.foot, L.foot))] as const; };
  const [elbow, wrist] = arm(r.near); const [fElbow, fWrist] = arm(r.far);
  const [knee, ankle, toe] = leg(r.near); const [fKnee, fAnkle, fToe] = leg(r.far);
  return { hip, shoulder, head, elbow, wrist, knee, ankle, toe, fElbow, fWrist, fKnee, fAnkle, fToe };
}

/** Place the hip so a chosen joint sits at the anchor (x and/or y). */
export function solveHip(r: Resolved, anchor: Anchor, hipX = 0): Pt {
  const j = fk(r, [0, 0])[anchor.joint];
  return [anchor.x !== undefined ? anchor.x - j[0] : hipX, anchor.y !== undefined ? anchor.y - j[1] : 0];
}

export type Motion = {
  poses: Pose[];
  mode: "pingpong" | "cycle";
  ease: "smooth" | "linear";
  anchor?: Anchor;
  farPhase?: number;
  /** Optional hip offset added on top, as a function of loop position 0..1 (e.g. running bob). */
  bob?: (t: number) => number;
  /** Fixed hip x for un-anchored motion */
  hipX?: number;
};

const SEGS: Seg[] = ["uArm", "fArm", "thigh", "shin", "foot"];
const resolve = (p: Pose): Resolved => {
  const near = { uArm: p.uArm, fArm: p.fArm, thigh: p.thigh, shin: p.shin, foot: p.foot };
  return { torso: p.torso, head: p.head, near, far: { ...near, ...p.far }, hip: p.hip, anchor: p.anchor };
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
const lerpLimbs = (a: Limbs, b: Limbs, t: number): Limbs => Object.fromEntries(SEGS.map((s) => [s, lerp(a[s], b[s], t)])) as Limbs;

/** Which keyframe pair and local progress for loop position t in [0,1). */
function locate(n: number, mode: Motion["mode"], t: number): [number, number, number] {
  if (mode === "cycle") {
    const f = ((t % 1) + 1) % 1 * n;
    const i = Math.floor(f) % n;
    return [i, (i + 1) % n, f - Math.floor(f)];
  }
  // ping-pong: 0..1 goes out through the keyframes and back
  const u = (1 - Math.abs(2 * (((t % 1) + 1) % 1) - 1)) * (n - 1);
  const i = Math.min(n - 2, Math.floor(u));
  return [i, i + 1, u - i];
}

export function sample(m: Motion, t: number): { r: Resolved; hip: Pt } {
  const rs = m.poses.map(resolve);
  const at = (tt: number): Resolved => {
    const [i, j, k0] = locate(rs.length, m.mode, tt);
    const k = m.ease === "smooth" ? smooth(k0) : k0;
    const a = rs[i], b = rs[j];
    return {
      torso: lerp(a.torso, b.torso, k), head: lerp(a.head, b.head, k),
      near: lerpLimbs(a.near, b.near, k), far: lerpLimbs(a.far, b.far, k),
      hip: a.hip && b.hip ? [lerp(a.hip[0], b.hip[0], k), lerp(a.hip[1], b.hip[1], k)] : a.hip,
      anchor: a.anchor,
    };
  };
  const r = at(t);
  if (m.farPhase !== undefined) r.far = at(t + m.farPhase).near;

  let hip: Pt;
  if (m.anchor) hip = solveHip(r, m.anchor, m.hipX ?? 0);
  else if (r.hip) hip = r.hip;
  else if (r.anchor) hip = solveHip(r, r.anchor, m.hipX ?? 0);
  else hip = [m.hipX ?? 0, -52];
  if (m.bob) hip = [hip[0], hip[1] + m.bob(t)];
  return { r, hip };
}

/** For poses that each carry their own anchor/hip (e.g. a jump): bake the hip per keyframe, then interpolate. */
export function bakeHips(m: Motion): Motion {
  if (m.anchor) return m;
  return {
    ...m,
    poses: m.poses.map((p) => {
      if (p.hip) return p;
      const hip = p.anchor ? solveHip(resolve(p), p.anchor) : ([0, -52] as Pt);
      return { ...p, hip };
    }),
  };
}
