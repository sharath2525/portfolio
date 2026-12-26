// Reference coordinates, with vertical padding to retain the original 360:190 hero ratio.
const row = (
  count: number,
  start: number,
  pitch: number,
  draw: (x: number) => React.ReactNode,
) => Array.from({ length: count }, (_, i) => draw(start + i * pitch));

function Tower() {
  return (
    <g fill="var(--stone)">
      <path d="M-31 759V574L-43 555V490L-26 482V428L-36 416V384L-24 376V331L-32 320V295L-23 290V270Q-40 246 0 231Q40 246 23 270V290L32 295V320L24 331V376L36 384V416L26 428V482L43 490V555L31 574V759Z" />
      <path
        d="M0 205V235"
        stroke="var(--stone)"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cy="223" r="6" />
      <path
        d="M13 240Q26 256 13 273V486L24 497V758H31V574L43 555V490L26 482V428L36 416V384L24 376V331L32 320V295L23 290V270Q36 253 13 240"
        fill="#000"
        opacity=".16"
      />
      {[
        [273, 22, 3, 16],
        [296, 30, 5, 18],
        [336, 20, 3, 37],
        [389, 34, 5, 20],
        [436, 21, 3, 45],
        [496, 40, 5, 21],
        [528, 40, 5, 22],
      ].map(([y, w, n, h]) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path
            d={`M-${w + 3} 4 Q0 -5 ${w + 3} 4`}
            fill="none"
            stroke="var(--trim)"
            strokeWidth="3"
          />
          {row(n, -w + w / n, (2 * w) / n, (x) => (
            <use
              key={x}
              href="#niche"
              transform={`translate(${x} ${Math.abs(x) * 0.1}) scale(${(w / n) * 0.73} ${h * 0.1})`}
            />
          ))}
        </g>
      ))}
      {[290, 318, 380, 414, 486, 522, 556, 580].map((y, i) => {
        const w = [32, 34, 39, 39, 44, 45, 45, 31][i];
        return (
          <g key={y} transform={`translate(0 ${y})`}>
            <path
              d={`M-${w} 5Q0 -7 ${w} 5`}
              stroke="var(--stone)"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d={`M-${w} 2Q0 -9 ${w} 2`}
              stroke="var(--trim)"
              strokeWidth="3"
              fill="none"
            />
          </g>
        );
      })}
      <path
        d="M-15 754V614Q-15 605 0 597Q15 605 15 614V754"
        stroke="var(--trim)"
        strokeWidth="3"
        fill="none"
      />
      <use href="#niche" transform="translate(0 611) scale(7 2.2)" />
      <use href="#niche" transform="translate(0 683) scale(7 2.6)" />
    </g>
  );
}

function Charminar() {
  return (
    <g fill="var(--stone)">
      <title>Charminar</title>
      <g clipPath="url(#rear)">
        <use href="#tower" transform="translate(767 149) scale(.8)" />
      </g>
      <use href="#tower" transform="translate(1051 149) scale(.8)" />
      <path d="M960 470L1088 548V608L1078 610V760H960Z" />
      <g transform="translate(996 530) skewY(30) scale(.6 1)">
        {row(8, 7, 18, (x) => (
          <use
            key={x}
            href="#niche"
            transform={`translate(${x} 0) scale(6 2.6)`}
          />
        ))}
        <path d="M0 35H150M0 -9H150" stroke="var(--trim)" strokeWidth="4" />
      </g>
      <path
        d="M1002 588L1056 619V759H1052V674Q1050 659 1043 648Q1037 653 1036 672V759H1032V666Q1030 649 1020 632Q1010 641 1010 664V759H1002Z"
        fill="var(--trim)"
      />
      <path d="M656 760V452H966V760H881V676Q881 641 811 600Q741 641 741 676V760Z" />
      <path d="M741 760V676Q741 641 811 600L856 631Q784 663 784 691V760Z" />
      <path
        d="M732 758V662Q732 619 811 579Q890 619 890 662V758M739 758V668Q739 626 811 589Q883 626 883 668V758M691 482H934M691 559H934M692 565H933M731 575V631M891 575V631"
        fill="none"
        stroke="var(--trim)"
        strokeWidth="4"
      />
      {row(12, 709, 20, (x) => (
        <use
          key={x}
          href="#niche"
          transform={`translate(${x} 464) scale(6 1.6)`}
        />
      ))}
      {row(7, 711, 33, (x) => (
        <g key={x}>
          <path
            d="M-16 0H16V24Q13 14 0 7Q-13 14-16 24Z"
            transform={`translate(${x} 499)`}
            fill="var(--trim)"
          />
          <use
            href="#niche"
            transform={`translate(${x + 15} 532) scale(7 2.2)`}
          />
        </g>
      ))}
      {[708, 913].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <circle cy="588" r="6" fill="var(--trim)" />
          {[609, 674].map((y) => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path
                d="M-13 59V12L0 0 13 12V59"
                fill="none"
                stroke="var(--trim)"
                strokeWidth="3"
              />
              <use href="#niche" transform="translate(0 11) scale(9 4)" />
            </g>
          ))}
        </g>
      ))}
      {[750, 871].map((x) => (
        <circle
          key={x}
          cx={x}
          cy="592"
          r="7"
          stroke="var(--trim)"
          strokeWidth="3"
        />
      ))}
      <use href="#tower" x="657" />
      <use href="#tower" x="965" />
    </g>
  );
}

function Buddha() {
  return (
    <g fill="var(--stone)" strokeLinecap="round" strokeLinejoin="round">
      <title>Hussain Sagar Buddha</title>
      <ellipse cx="287" cy="376" rx="11" ry="10" />
      <path d="M265 399C263 370 309 369 310 399Q317 398 309 419L310 429Q306 434 303 418L301 435C347 447 344 445 353 512Q335 607 335 679L329 685L339 692H235L249 681Q260 655 246 554L247 515Q222 532 224 487L226 448Q230 419 235 426Q239 414 244 423Q250 419 248 441Q256 428 254 445L273 434V417Q270 440 265 426L264 413Q257 395 265 399Z" />
      <path
        d="M248 515Q300 490 327 452Q321 517 291 559Q265 592 248 565Z"
        fill="#fff"
        opacity=".055"
      />
      <g fill="none" stroke="var(--trim)" strokeWidth="2.6">
        <path d="M271 399Q285 392 287 409L287 414H283M290 403Q295 394 303 399M275 404Q280 407 283 405M292 405Q297 407 300 404M282 419H292M285 423H290M272 425Q287 439 302 425M272 438Q289 451 304 437" />
        <path d="M233 463Q224 451 231 443L245 442M232 431V442M238 426V441M244 426V442M250 438Q254 459 237 466L232 463M237 457Q238 447 249 444M250 466Q261 503 247 517" />
        <path d="M259 486Q294 470 308 441M259 501Q294 480 307 455M257 517Q275 510 290 492M253 568Q277 581 295 521M254 598Q290 611 308 512M257 630Q291 647 314 514M259 660Q297 667 309 563M298 659Q312 610 314 552M255 673Q291 672 320 655" />
        <path d="M320 679Q321 605 335 513Q333 491 322 489Q313 472 298 478Q290 482 297 484Q289 487 296 490Q290 495 298 496Q314 492 327 514M296 484Q304 481 313 484M296 490Q306 486 313 490M321 475L324 461M254 688H326" />
      </g>
      {row(7, 271, 5, (x) => (
        <circle
          key={x}
          cx={x}
          cy={389 - Math.sin(((x - 271) / 30) * Math.PI) * 6}
          r="1.2"
          fill="var(--trim)"
        />
      ))}
      <path d="M172 775V756H186Q181 735 202 729L197 711Q197 694 245 689H334Q382 694 383 711L378 729Q399 735 394 756H409V775Z" />
      <path
        d="M173 758H408M191 733Q290 724 390 733M203 707Q290 697 377 707M221 697Q290 687 358 697"
        fill="none"
        stroke="var(--trim)"
        strokeWidth="3"
      />
      {[711, 736].map((y, i) => (
        <g key={y}>
          {row(i ? 11 : 9, i ? 199 : 214, 19, (x) => (
            <path
              key={x}
              transform={`translate(${x} ${y})`}
              d="M-8 15Q-9 1 0 0Q9 1 8 15M-4 14Q-5 7 0 4Q5 7 4 14"
              stroke="var(--trim)"
              strokeWidth="2.6"
              fill="none"
            />
          ))}
        </g>
      ))}
    </g>
  );
}

function Temple() {
  return (
    <g
      stroke="var(--edge)"
      strokeWidth="4"
      strokeLinejoin="round"
      fill="var(--marble)"
    >
      <title>Birla Mandir</title>
      <path
        d="M1157 764L1215 663 1353 600 1603 618Q1698 664 1712 725L1741 771Z"
        fill="var(--hill)"
        stroke="none"
      />
      <path
        d="M1390 709L1446 662 1511 642 1587 713 1501 681 1477 692 1522 683 1622 770H1412ZM1529 643Q1595 637 1692 742L1624 715Z"
        fill="var(--marble)"
        opacity=".34"
        stroke="none"
      />
      <path d="M1220 677V638H1229V600H1289V558H1421V532H1463Q1464 469 1493 428H1536Q1572 460 1573 568H1624V639L1426 625V662L1397 656 1344 765H1205L1278 651Z" />
      <path d="M1491 432Q1487 422 1497 421Q1515 391 1535 421L1541 431ZM1516 382V408M1495 420H1536" />
      <circle cx="1516" cy="399" r="5" fill="var(--stone)" />
      <path
        d="M1475 531Q1479 466 1499 438M1486 531Q1488 470 1507 436M1521 435Q1538 479 1539 543M1530 435Q1551 479 1555 552M1495 533Q1494 488 1506 485Q1521 497 1518 542M1505 475V487"
        fill="none"
      />
      <path d="M1410 535H1493L1577 557V570L1493 555H1410ZM1420 570H1492L1576 580H1629V569H1576L1492 554H1420ZM1589 566Q1606 526 1623 566ZM1606 536V548M1223 599H1291V587H1223ZM1232 588V570" />
      <path
        fill="var(--stone)"
        d="M1422 571H1490L1575 581H1622V608L1422 604ZM1232 604H1291V636H1232Z"
      />
      {row(10, 1431, 20, (x) => (
        <rect
          key={x}
          x={x}
          y={x > 1491 ? 578 : 570}
          width="7"
          height={x > 1491 ? 29 : 35}
          strokeWidth="2"
        />
      ))}
      {row(4, 1232, 16, (x) => (
        <rect key={x} x={x} y="603" width="7" height="34" strokeWidth="2" />
      ))}
      <path d="M1419 607L1627 610V622L1419 618ZM1292 554L1324 463H1395L1432 558Z" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(1354 ${460 + i * 21})`}>
          <path
            d={`M-${34 + i * 8} 0H${35 + i * 6}L${43 + i * 8} 10H-${38 + i * 8}Z`}
          />
          <path d="M-9 10Q0 -6 9 10V20H-9Z" />
          <path d="M-5 20V13H5V20" fill="var(--stone)" />
        </g>
      ))}
      {row(5, 1325, 17, (x) => (
        <circle key={x} cx={x} cy="453" r="3" />
      ))}
      <path d="M1296 566H1413V641H1296Z" fill="var(--stone)" />
      <path d="M1285 569V556H1430V569Z" />
      {[1291, 1317, 1373, 1402].map((x) => (
        <path
          key={x}
          transform={`translate(${x} 570)`}
          d="M-9 0H10V8L6 12V60L10 65V72H-9V65L-5 60V12L-9 8Z"
          strokeWidth="2.5"
        />
      ))}
      <path
        d="M1390 462L1432 556V636L1410 643 1414 557Z M1517 411Q1567 452 1576 554V615L1490 606V537L1538 550Z"
        fill="var(--stone)"
        opacity=".25"
        stroke="none"
      />
      <path d="M1297 643H1392L1335 759H1222Z" />
      {row(13, 0, 1, (i) => (
        <path
          key={i}
          d={`M${1295 - i * 5.7} ${648 + i * 8.6}h${92 + i * 1.5}`}
          strokeWidth="4.8"
        />
      ))}
    </g>
  );
}

export function Skyline() {
  return (
    <svg className="sky" viewBox="0 -25 1774 936.28" aria-hidden="true">
      <defs>
        <clipPath id="rear">
          <rect width="900" height="455" />
        </clipPath>
        <path id="niche" fill="var(--trim)" d="M-1 10V3Q-1 1 0 0Q1 1 1 3V10Z" />
        <g id="tower">
          <Tower />
        </g>
        <g id="grove" fill="currentColor">
          <path d="M-5 0V-21L-42-55-32-55-4-32-6-72H4L3-28 33-57 41-53 5-17 4 0Z" />
          <circle cy="-70" r="32" />
          <circle cx="-32" cy="-56" r="25" />
          <circle cx="31" cy="-63" r="26" />
          <ellipse cx="49" cy="-51" rx="22" ry="20" />
          <ellipse cx="-52" cy="-51" rx="20" ry="19" />
        </g>
      </defs>
      <g className="day">
        <circle cx="910" cy="312" r="203" fill="#fa7758" />
        <path
          d="M718 395H910M811 429H1083"
          stroke="var(--bg)"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </g>
      <g className="night">
        <g className="moon">
          <circle cx="910" cy="312" r="195" fill="#efeee6" />
          <g fill="#caccca" opacity=".59">
            {[
              [815, 210, 29],
              [850, 164, 13],
              [1015, 244, 18],
              [967, 331, 37],
              [831, 353, 13],
              [775, 280, 11],
              [1053, 292, 8],
              [896, 318, 10],
            ].map(([x, y, r]) => (
              <circle key={x} cx={x} cy={y} r={r} />
            ))}
          </g>
        </g>
        {[
          [110, 364],
          [180, 162],
          [353, 205],
          [437, 388],
          [587, 94],
          [735, 145],
          [1184, 138],
          [1168, 391],
          [1352, 109],
          [1451, 307],
          [1599, 185],
          [1678, 402],
          [405, 82],
          [83, 224],
          [1259, 462],
          [1548, 51],
        ].map(([x, y], i) => (
          <circle
            className="spark"
            key={x}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 6 : 4}
            fill="#fff3d8"
            style={{ animationDelay: -i * 0.73 + 's' }}
          />
        ))}
      </g>
      <g className="birds">
        {[
          [552, 230],
          [1246, 285],
        ].map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <g className={i ? 'flight later' : 'flight'}>
              <path
                className="wing"
                d="M0 3Q-20-13-39-10Q-20-23-2-9Q9-29 36-24Q12-19 3 3Z"
                fill="currentColor"
              />
            </g>
          </g>
        ))}
      </g>
      <g fill="var(--city)">
        <path d="M60 768V697H103V665H132V677H153V644H186V662H229V710H355V659H395V636H430V660H444V650H469V617H500V634H520V612Q520 594 547 583L549 568 552 584Q577 595 577 612V638H596V628H641V763L785 729H797V716H815V725H825V705H849V718H872V714H1092V624H1120V638H1131V609H1151V583H1190V636H1204V615H1230V766Z" />
      </g>
      <g className="night citylights" fill="#fbdba0">
        {[117, 166, 190, 370, 407, 480, 553, 603, 1107, 1143, 1168, 1181].map(
          (x) => (
            <path
              key={x}
              d={`M${x} ${x < 400 ? 693 : 651}h7v10h-7zm0 20h7v9h-7z`}
            />
          ),
        )}
      </g>
      <use href="#grove" transform="translate(1653 672) scale(.7 .9)" />
      <use href="#grove" transform="translate(1184 689) scale(.47 .52)" />
      <Temple />
      <Charminar />
      <Buddha />
      {[
        [536, 768, 1],
        [1151, 769, 0.87],
        [1464, 769, 0.79],
      ].map(([x, y, k]) => (
        <use
          key={x}
          href="#grove"
          transform={`translate(${x} ${y}) scale(${k})`}
        />
      ))}
      <path
        fill="var(--edge)"
        d="M72 766Q87 742 112 753Q129 697 174 744L172 765ZM411 764Q447 720 466 751Q487 746 500 764ZM1304 763Q1350 704 1408 764ZM1518 768Q1557 714 1619 768Z"
      />
      <path
        d="M52 767H172M410 767H1616"
        stroke="currentColor"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <g stroke="var(--water)" strokeWidth="5" strokeLinecap="round">
        {[
          [79, 781, 405],
          [130, 794, 68],
          [218, 792, 139],
          [379, 795, 64],
          [255, 801, 79],
          [230, 817, 81],
        ].map(([x, y, w], i) => (
          <path
            className="ripple"
            key={x}
            style={{ animationDelay: -i * 1.3 + 's' }}
            d={`M${x} ${y}h${w}`}
          />
        ))}
      </g>
    </svg>
  );
}
