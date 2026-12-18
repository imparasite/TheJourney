/**
 * Stick-figure running pose, facing +x, with the hip at (0, 0).
 * Angles are measured from "straight down"; positive points forward.
 */

/** Hip-to-ground distance for a standing / running figure. */
export const LEG = 59;

const rad = (d: number) => (d * Math.PI) / 180;
const f = (n: number) => n.toFixed(1);

function seg(x: number, y: number, a: number, len: number): [number, number] {
  return [x + Math.sin(rad(a)) * len, y + Math.cos(rad(a)) * len];
}

export interface Pose {
  legA: string;
  legB: string;
  armA: string;
  armB: string;
  torso: string;
  headX: number;
  headY: number;
}

/**
 * @param phase  stride phase in radians (one full cycle = 2π)
 * @param stride 0 = standing still, 1 = full running stride
 * @param lean   torso angle (180 = upright, lower = leaning forward)
 */
export function pose(phase: number, stride = 1, lean = 166): Pose {
  const bob = -Math.abs(Math.sin(phase)) * 5 * stride;

  const leg = (q: number) => {
    const thigh = 38 * Math.sin(q) * stride;
    const knee = seg(0, bob, thigh, 30);
    // The shin folds back while the leg swings forward (recovery), and straightens on the push.
    const bend = 12 + 70 * Math.max(0, Math.cos(q)) * stride;
    const foot = seg(knee[0], knee[1], thigh - bend, 30);
    return `M0 ${f(bob)} L${f(knee[0])} ${f(knee[1])} L${f(foot[0])} ${f(foot[1])}`;
  };

  const neck = seg(0, bob, lean, 48);
  const shoulder = seg(0, bob, lean, 40);
  const arm = (q: number) => {
    const upper = -50 * Math.sin(q) * stride;
    const elbow = seg(shoulder[0], shoulder[1], upper, 22);
    const hand = seg(elbow[0], elbow[1], upper + 85 * stride + 15, 20);
    return `M${f(shoulder[0])} ${f(shoulder[1])} L${f(elbow[0])} ${f(elbow[1])} L${f(hand[0])} ${f(hand[1])}`;
  };
  const head = seg(neck[0], neck[1], lean, 15);

  return {
    legA: leg(phase),
    legB: leg(phase + Math.PI),
    armA: arm(phase + Math.PI), // arms swing opposite to the legs
    armB: arm(phase),
    torso: `M0 ${f(bob)} L${f(neck[0])} ${f(neck[1])}`,
    headX: head[0],
    headY: head[1],
  };
}
