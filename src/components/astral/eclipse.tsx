const STARS = buildStars(56);

function buildStars(count: number) {
  const points: { cx: number; cy: number; r: number; delay: number }[] = [];
  let seed = 17;
  const next = () => {
    seed = (seed * 16807) % 2147483647;
    return seed % 10000;
  };
  for (let index = 0; index < count; index += 1) {
    const angle = (next() / 10000) * Math.PI * 2;
    const radius = 92 + next() / 100;
    points.push({
      cx: Math.round(200 + Math.cos(angle) * radius),
      cy: Math.round(200 + Math.sin(angle) * radius),
      r: Math.round(45 + (next() % 120)) / 100,
      delay: Math.round(next() % 450) / 100,
    });
  }
  return points;
}

export function Eclipse({ id, className }: { id: string; className?: string }) {
  const corona = `${id}-corona`;
  const glint = `${id}-glint`;
  return (
    <svg className={className} viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <radialGradient id={corona} cx="50%" cy="50%" r="50%">
          <stop offset="0.34" stopColor="var(--color-ivory)" stopOpacity="0" />
          <stop offset="0.4" stopColor="var(--color-ivory)" stopOpacity="0.72" />
          <stop offset="0.5" stopColor="var(--color-ivory)" stopOpacity="0.14" />
          <stop offset="0.74" stopColor="var(--color-copper)" stopOpacity="0.2" />
          <stop offset="1" stopColor="var(--color-copper)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={glint} cx="32%" cy="32%" r="70%">
          <stop offset="0" stopColor="var(--color-ivory)" stopOpacity="0.95" />
          <stop offset="0.45" stopColor="var(--color-ivory)" stopOpacity="0.28" />
          <stop offset="1" stopColor="var(--color-ivory)" stopOpacity="0" />
        </radialGradient>
      </defs>
      {STARS.map((star) => (
        <circle
          key={`${id}-${star.cx}-${star.cy}`}
          className="astral-star"
          cx={star.cx}
          cy={star.cy}
          r={star.r}
          style={{ animationDelay: `-${star.delay}s` }}
        />
      ))}
      <circle className="astral-corona" cx="200" cy="200" r="158" fill={`url(#${corona})`} />
      <circle cx="200" cy="200" r="63" fill="var(--color-ivory)" />
      <circle cx="200" cy="200" r="59" fill="var(--color-void)" />
      <circle className="astral-limb" cx="200" cy="200" r="60.5" />
      <circle cx="248" cy="174" r="16" fill={`url(#${glint})`} />
    </svg>
  );
}
