/** Full-width title bands that sit between sections. */

export function Band({ id, title, variant, style }: { id: string; title: string; variant: "umber" | "brick" | "olive" | "tile"; style?: React.CSSProperties }) {
  const cls = variant === "tile" ? "band b-tile" : `band b-${variant} paper`;
  return (
    <section className={cls} id={id} aria-label={title} style={style}>
      <h2 data-reveal="z">{title}</h2>
    </section>
  );
}

/** Olive band with an embossed scalloped frame around the title. */
export function EmbossedBand({ id, title, style }: { id: string; title: string; style?: React.CSSProperties }) {
  const scallops = Array.from({ length: 36 }, (_, i) => {
    const a = (i / 36) * Math.PI * 2;
    const x = (260 + Math.cos(a) * 214).toFixed(1);
    const y = (190 + Math.sin(a) * 163).toFixed(1);
    const deg = ((a * 180) / Math.PI + 90).toFixed(1);
    return (
      <g key={i} transform={`translate(${x} ${y}) rotate(${deg})`}>
        <path d="M-13 6 Q-13 -14 0 -16 Q13 -14 13 6 Z" />
        <path d="M0 4 V-12 M-6 4 L-4 -10 M6 4 L4 -10" fill="none" strokeWidth="1.2" />
      </g>
    );
  });
  return (
    <section className="band b-olive paper" id={id} aria-label={title} style={style} data-emboss>
      <svg viewBox="0 0 520 380" aria-hidden="true">
        <defs>
          <filter id={`emb-${id}`}>
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="b" />
            <feSpecularLighting in="b" surfaceScale="3" specularConstant=".7" specularExponent="18" lightingColor="#e8dcc2" result="s">
              <feDistantLight azimuth="235" elevation="45" />
            </feSpecularLighting>
            <feComposite in="s" in2="SourceAlpha" operator="in" result="l" />
            <feOffset in="SourceAlpha" dx="1.5" dy="2" result="o" />
            <feFlood floodColor="#000" floodOpacity=".45" />
            <feComposite in2="o" operator="in" result="sh" />
            <feMerge>
              <feMergeNode in="sh" />
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="l" />
            </feMerge>
          </filter>
        </defs>
        <g filter={`url(#emb-${id})`} fill="#4d4535" stroke="#5c5341" strokeWidth="2">
          <ellipse cx="260" cy="190" rx="200" ry="150" fill="none" strokeWidth="5" />
          <ellipse cx="260" cy="190" rx="186" ry="137" fill="none" strokeWidth="1.5" />
          {scallops}
        </g>
      </svg>
      <h2 data-reveal="z">{title}</h2>
    </section>
  );
}
