// Static starfield, generated at build time with a seeded random so it costs no JS in the browser.
function rand(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function Stars({ count = 140, seed = 7, className = "" }: { count?: number; seed?: number; className?: string }) {
  const r = rand(seed);
  const stars = Array.from({ length: count }, () => ({
    x: +(r() * 100).toFixed(2),
    y: +(r() * 100).toFixed(2),
    s: +(r() * 1.1 + 0.25).toFixed(2),
    o: +(r() * 0.6 + 0.2).toFixed(2),
  }));
  return (
    <svg className={`stars ${className}`} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      {stars.map((st, i) => (
        <circle key={i} cx={st.x} cy={st.y} r={st.s * 0.09} fill="#fff" opacity={st.o} />
      ))}
    </svg>
  );
}
