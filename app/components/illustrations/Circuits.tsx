const routes = [
  'M-8 55H48L108 115V229L145 266V325',
  'M-8 80H40L88 128V252L125 289V410L65 470H-8',
  'M-8 253H24L68 297V366L35 399H-8',
  'M-8 610H42L98 554V502L159 441V385',
  'M-8 635H50L118 567V509L178 449V276',
  'M-8 810H46L137 719V634L165 606V545',
  'M-8 835H54L157 732V688',
];
export function Circuits() {
  return (
    <div aria-hidden="true" className="rails">
      {['left', 'right'].map((side) => (
        <svg
          key={side}
          className={side}
          viewBox="0 0 216 870"
          preserveAspectRatio="none"
        >
          {routes.map((d, i) => (
            <g key={d}>
              <path d={d} className="trace" />
              {(i === 1 || i === 5) && (
                <path
                  d={d}
                  pathLength="100"
                  className={i === 1 ? 'pulse' : 'pulse second'}
                />
              )}
            </g>
          ))}
          {[
            [145, 325],
            [159, 385],
            [178, 276],
            [165, 545],
            [157, 688],
            [88, 175],
            [68, 336],
            [98, 521],
            [137, 672],
          ].map(([x, y]) => (
            <circle key={y} cx={x} cy={y} r="4" />
          ))}
          <g className="glyph">
            <text x="31" y="203">
              {side === 'left' ? '</>' : '{ }'}
            </text>
            <text x="52" y="704">
              {side === 'left' ? 'λ' : '01'}
            </text>
          </g>
        </svg>
      ))}
    </div>
  );
}
