/** Deflect a point around a pointer, the way a gravity well bends a ray. */
export function bend(x, y, px, py, reach, strength) {
  const dx = x - px;
  const dy = y - py;
  const dist = Math.hypot(dx, dy);
  if (dist > reach || dist < 1) return [x, y];
  const fall = (1 - dist / reach) ** 1.65;
  const pull = fall * strength;
  return [x + (-dy / dist) * pull, y + (dx / dist) * pull];
}
