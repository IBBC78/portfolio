/** A stack of synthetic traces, drawn at build time. */
function trace(t: number) {
  const y = 110 + 178 * t;
  const x = 172 - t * 57;
  const size = 1 - 0.28 * Math.cos(t * Math.PI * 2);
  const a = 79 * size;
  const b = 52 * size;
  const coords = (...values: number[]) => values.map(Math.round).join(" ");
  return [
    `M-8 ${Math.round(y)}`,
    "C" + coords(x - 110, y, x - 100, y + b * 0.36, x - 77, y - a * 0.28),
    "S" + coords(x - 45, y + b * 1.65, x - 19, y - a * 0.32),
    "S" + coords(x + 14, y - a * 0.77, x + 27, y + b * 0.12),
    "S" + coords(x + 49, y + b * 0.58, x + 65, y - a * 0.14),
    "S" + coords(x + 92, y + b * 0.55, x + 120, y + b * 0.14),
    "S" + coords(x + 180, y - 10, 340, y),
  ].join("");
}

export function Signal() {
  return (
    <figure className="signal">
      <svg viewBox="0 0 300 375" role="img" aria-label="A line study of overlapping synthetic sound waves">
        <g fill="none" stroke="currentColor">
          {Array.from({ length: 49 }, (_, i) => (
            <path key={i} d={trace(i / 48)} strokeWidth={0.75 + i / 90} />
          ))}
        </g>
      </svg>
      <figcaption className="flex items-center justify-between">
        <span>Fig. 1</span>
        <span>Waveform study</span>
      </figcaption>
    </figure>
  );
}
