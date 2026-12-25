// A small, Hyderabad skyline for the profile masthead.
export function Skyline() {
  return (
    <svg className="sky" viewBox="0 0 360 190" aria-hidden="true">
      <defs>
        <g id="minaret" fill="currentColor">
          <path d="M-7 0V-61H7V0M-9-63H9V-59H-9ZM-8-48H8V-45H-8ZM-8-32H8V-29H-8ZM-6-65Q-10-72 0-78Q10-72 6-65Z" />
          <path d="M0-83V-76" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M-3-55V-51M2-55V-51M-3-41V-36M2-41V-36"
            stroke="var(--bg)"
            strokeWidth="2"
          />
        </g>
        <g id="tree">
          <path d="M0 0V-22" stroke="currentColor" strokeWidth="3" />
          <circle cy="-23" r="10" />
          <circle cx="-7" cy="-18" r="7" />
          <circle cx="7" cy="-17" r="7" />
        </g>
      </defs>
      <g className="day">
        <circle cx="226" cy="80" r="55" fill="#f58061" />
        <path
          fill="var(--bg)"
          d="M154 89h90v2h-90zm10 10h120v3H164zm0 10h120v5H164z"
        />
      </g>
      <g className="night" fill="#ffe4ae">
        <path d="M251 30a35 35 0 1 0 32 47 37 37 0 0 1-32-47" />
        {[
          [50, 65],
          [108, 25],
          [171, 40],
          [221, 18],
          [306, 48],
          [284, 100],
          [70, 108],
          [191, 78],
          [320, 82],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="1.6" />
        ))}
        <path d="M55 145h5v6h-5zm14-9h4v6h-4zm190 6h5v6h-5zm18-15h5v6h-5zm24 11h4v6h-4z" />
      </g>
      <path
        fill="currentColor"
        opacity=".13"
        d="M0 164Q40 157 86 129T170 123Q220 147 260 122T360 138V180H0Z"
      />
      <path
        fill="currentColor"
        opacity=".28"
        d="M23 180v-25h27v-16h14v-11h13v26h7v-16h22v-17h15v26h26v-12h86v12h14v-34h9v21h12v-14h20v29h8v-19h12v26h28v24Z"
      />
      <g fill="currentColor">
        <path
          d="M111 178v-54h18v54m-19-55q-3-10 10-16 13 6 10 16m-10-20v7"
          stroke="currentColor"
        />
        <path d="M143 177v-73h82v73h-19v-22q0-17-22-26-22 9-22 26v22z" />
        <path d="M140 101h88v6h-88zM152 96h64v4h-64z" />
        {Array.from({ length: 9 }, (_, i) => (
          <path
            key={i}
            d={`M${154 + i * 7} 118v-6q2-5 4 0v6z`}
            fill="var(--bg)"
          />
        ))}
        <path d="M154 121h60" stroke="var(--bg)" strokeWidth="2" />
        <use href="#minaret" x="146" y="137" />
        <use href="#minaret" x="222" y="137" />
        <path d="M139 136h14v41h-14zm76 0h14v41h-14z" />
        <use href="#tree" x="80" y="177" />
        <use href="#tree" x="98" y="183" />
        <use href="#tree" x="264" y="177" />
        <use href="#tree" x="285" y="184" />
        <path d="M0 181q95-14 178-3 98-9 182 3Z" />
      </g>
      <path
        className="birds"
        d="M80 71q5-2 10 3 4-7 11-7m-1-18q4 0 7 3 3-5 8-5m174 22q6 0 9 4 4-6 10-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
