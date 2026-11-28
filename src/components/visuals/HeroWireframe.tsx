/** Static drawing shown before the 3D scene loads, and when WebGL is unavailable. */
export function HeroWireframe() {
  return (
    <svg viewBox="0 0 600 600" className="h-full w-full" role="img" aria-label="Architectural line drawing of a building frame">
      <g fill="none" stroke="#171916" strokeWidth="1" strokeOpacity="0.55">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={`f${i}`} d={`M170 ${430 - i * 70} L 430 ${430 - i * 70} L 470 ${400 - i * 70} L 210 ${400 - i * 70} Z`} />
        ))}
        {[170, 300, 430].map((x) => (
          <line key={`c${x}`} x1={x} y1={430} x2={x} y2={150} />
        ))}
        {[210, 340, 470].map((x) => (
          <line key={`d${x}`} x1={x} y1={400} x2={x} y2={120} />
        ))}
      </g>
      <circle cx="300" cy="260" r="150" fill="none" stroke="#8baf78" strokeWidth="1.2" />
      <circle cx="300" cy="260" r="4" fill="#8baf78" />
    </svg>
  );
}
