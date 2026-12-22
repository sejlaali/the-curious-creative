/* Sejla at a desk in New York, with the things from "Outside of work" around the room. */

const c = {
  wall: "oklch(0.4 0.085 258)",
  wallShade: "oklch(0.36 0.085 258)",
  cream: "oklch(0.95 0.025 85)",
  sky: "oklch(0.88 0.055 55)",
  skyLow: "oklch(0.92 0.045 80)",
  sun: "oklch(0.76 0.15 48)",
  far: "oklch(0.8 0.055 35)",
  mid: "oklch(0.64 0.075 260)",
  near: "oklch(0.47 0.085 260)",
  lit: "oklch(0.9 0.12 88)",
  desk: "oklch(0.77 0.115 76)",
  deskFront: "oklch(0.66 0.11 68)",
  deskLine: "oklch(0.71 0.115 72)",
  ink: "oklch(0.24 0.03 262)",
  inkSoft: "oklch(0.32 0.035 262)",
  hair: "oklch(0.58 0.15 42)",
  hairDark: "oklch(0.49 0.135 38)",
  hairLight: "oklch(0.68 0.145 50)",
  skin: "oklch(0.84 0.06 55)",
  green: "oklch(0.5 0.09 155)",
  greenDark: "oklch(0.4 0.07 160)",
  greenLight: "oklch(0.64 0.1 145)",
  red: "oklch(0.62 0.17 32)",
  pink: "oklch(0.8 0.08 25)",
};

function Leaf({
  x,
  y,
  angle,
  length,
  fill,
}: {
  x: number;
  y: number;
  angle: number;
  length: number;
  fill: string;
}) {
  const w = length * 0.24;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path
        d={`M0 0C${-w * 1.3} ${-length * 0.35} ${-w} ${-length * 0.8} 0 ${-length}C${w} ${-length * 0.8} ${w * 1.3} ${-length * 0.35} 0 0Z`}
        fill={fill}
      />
      <path
        d={`M0 0V${-length * 0.85}`}
        stroke={c.wallShade}
        strokeOpacity={0.45}
        strokeWidth={1.5}
        fill="none"
      />
    </g>
  );
}

function CityView() {
  return (
    <>
      <rect x="300" y="30" width="560" height="310" fill={c.sky} />
      <path d="M300 210C420 180 520 226 640 200S800 190 860 206V340H300Z" fill={c.skyLow} />
      <circle cx="742" cy="138" r="44" fill={c.sun} />
      <path
        d="M330 104c14-20 38-18 46-4c14-10 36-4 38 12c12 0 18 6 18 12H322c-4-10 0-18 8-20Z"
        fill={c.cream}
      />
      <path d="M612 82c10-12 26-10 32 0c12-6 26 0 28 10h-66c-2-4 0-10 6-10Z" fill={c.cream} />
      <path
        d="M556 76q7-8 12 0q6-8 13-1M534 98q5-6 9 0q5-6 10-1"
        stroke={c.near}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Far buildings */}
      <path
        d="M300 340V226h34v-20h30v32h22v-54h36v40h28v-26h34v44h30v-70h32v52h34v-30h26v24h30v-52h40v66h28v-34h36v50h26v-64h34v156Z"
        fill={c.far}
      />
      {/* Middle buildings, with the Empire State Building */}
      <path
        d="M300 340v-76h42v-22h38v36h32v-62l38-22v84h34v-24h38v24h14v-88h12v-18h10v-20h8v-44l3-22l3 22v44h8v20h10v18h12v88h26v-40h44v28h30v-58h40v44h32v-26h46v116Z"
        fill={c.mid}
      />
      {/* Nearest rooftops and water towers */}
      <path
        d="M300 340v-40h66v14h54v-30h58v34h90v-22h62v14h56v-34h66v26h50v-16h58v54Z"
        fill={c.near}
      />
      <path
        d="M436 286v-16h-3v-24l16-13l16 13v24h-3v16h-4v-16h-18v16ZM700 278v-14h-3v-22l15-12l15 12v22h-3v14h-4v-14h-16v14Z"
        fill={c.near}
      />
      <g fill={c.lit}>
        <path d="M322 276h7v9h-7ZM352 256h7v9h-7ZM352 274h7v9h-7ZM424 232h7v9h-7ZM424 252h7v9h-7ZM592 218h6v8h-6ZM606 218h6v8h-6ZM592 236h6v8h-6ZM606 254h6v8h-6ZM660 262h7v9h-7ZM678 262h7v9h-7ZM756 238h7v9h-7ZM756 256h7v9h-7ZM774 256h7v9h-7ZM820 258h7v9h-7Z" />
        <path d="M320 314h9v7h-9ZM440 300h9v7h-9ZM460 300h9v7h-9ZM690 296h9v7h-9ZM722 296h9v7h-9ZM806 304h9v7h-9Z" />
      </g>
    </>
  );
}

function WaterfallPrint({ id }: { id: string }) {
  return (
    <>
      <rect x="70" y="48" width="136" height="170" rx="2" fill={c.cream} />
      <g clipPath={`url(#${id}-print-view)`}>
        <rect x="80" y="58" width="116" height="150" fill="oklch(0.86 0.035 225)" />
        <path
          d="M80 96C100 84 112 92 124 90L128 206H80ZM196 78C176 74 164 86 152 88L148 206h48Z"
          fill={c.green}
        />
        <path
          d="M80 130C96 120 108 130 118 126l4 80H80ZM196 118c-16-4-26 8-36 6l-6 82h42Z"
          fill={c.greenDark}
        />
        <path d="M123 88c10-5 20-5 30-1c-2 40 2 74 8 118h-48c8-44 12-78 10-117Z" fill={c.cream} />
        <path
          d="M132 98c-1 34-3 62-7 88M144 98c0 34 2 62 5 84"
          stroke="oklch(0.8 0.045 225)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M80 190c22-10 44 4 62-2s36-4 54 2v18H80Z" fill={c.inkSoft} />
        <path d="M112 192v-14c0-6 9-6 9 0v14Z" fill={c.ink} />
        <circle cx="116.500" cy="171" r="4.500" fill={c.hair} />
      </g>
    </>
  );
}

function ConcertPoster({ id }: { id: string }) {
  return (
    <>
      <rect x="898" y="40" width="116" height="146" rx="2" fill={c.cream} />
      <g clipPath={`url(#${id}-poster-view)`}>
        <rect x="906" y="48" width="100" height="130" fill={c.ink} />
        <path d="M932 48L912 150h16ZM956 48l-10 102h20ZM980 48l4 102h18Z" fill={c.greenLight} />
        <path
          d="M906 178v-30c6-9 14-9 18 0c4-10 14-10 18 0c4-11 16-11 20 0c4-9 14-9 18 0c4-10 14-8 26 0v30Z"
          fill={c.red}
        />
      </g>
    </>
  );
}

function ShelfBooks() {
  return (
    <>
      <path d="M1046 196v-62h15v62Z" fill={c.red} />
      <path d="M1063 196v-52h12v52Z" fill={c.cream} />
      <path d="M1077 196v-68h17v68Z" fill={c.greenLight} />
      <path d="M1098 196l14-56l13 3l-13 53Z" fill={c.pink} />
    </>
  );
}

function Plant() {
  return (
    <>
      <Leaf x={222} y={302} angle={-62} length={92} fill={c.greenDark} />
      <Leaf x={226} y={302} angle={58} length={84} fill={c.greenDark} />
      <Leaf x={222} y={302} angle={-34} length={120} fill={c.green} />
      <Leaf x={228} y={302} angle={30} length={112} fill={c.greenLight} />
      <Leaf x={225} y={302} angle={-4} length={134} fill={c.greenLight} />
      <path d="M190 298h70l-9 62h-52Z" fill={c.red} />
      <path d="M186 292h78v14h-78Z" fill="oklch(0.68 0.16 36)" />
    </>
  );
}

function BooksAndMug() {
  return (
    <>
      <path d="M52 346h112v16H52Z" fill={c.greenDark} />
      <path d="M62 331h94v15H62Z" fill={c.cream} />
      <path d="M56 317h84v14H56Z" fill={c.pink} />
      {/* Mug */}
      <path d="M84 291h32v26H84Z" fill={c.lit} />
      <path d="M116 296c12-2 12 15 0 14" stroke={c.lit} strokeWidth="5" fill="none" />
      <path
        d="M94 283c-5-8 5-11 0-20M106 283c-5-8 5-11 0-20"
        stroke={c.cream}
        strokeOpacity="0.7"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
}

function Monitor() {
  return (
    <>
      <path d="M694 330h34v28h-34ZM668 354h86v9h-86Z" fill={c.inkSoft} />
      <rect x="596" y="196" width="230" height="142" rx="7" fill={c.ink} />
      <rect x="605" y="205" width="212" height="122" rx="2" fill={c.cream} />
      <rect x="605" y="205" width="48" height="122" fill="oklch(0.88 0.035 255)" />
      <path
        d="M613 220h30M613 234h22M613 248h27"
        stroke={c.mid}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect x="726" y="216" width="80" height="24" rx="6" fill={c.wall} />
      <path d="M736 228h56" stroke={c.cream} strokeWidth="4" strokeLinecap="round" />
      <path
        d="M668 256h92M668 269h110M668 282h70"
        stroke={c.mid}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <rect
        x="664"
        y="300"
        width="142"
        height="17"
        rx="4"
        fill="none"
        stroke={c.mid}
        strokeWidth="3"
      />
    </>
  );
}

function RecordPlayer() {
  return (
    <>
      <path d="M884 324h164v32H884Z" fill={c.red} />
      <path d="M894 356h16v7h-16ZM1022 356h16v7h-16Z" fill={c.ink} />
      <ellipse cx="954" cy="321" rx="60" ry="10" fill={c.ink} />
      <ellipse cx="954" cy="320" rx="19" ry="3.500" fill={c.lit} />
      <path
        d="M1032 322v-22l-46 14"
        stroke={c.cream}
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="1030" cy="341" r="5" fill={c.cream} />
      <circle cx="1012" cy="341" r="5" fill={c.cream} />
    </>
  );
}

function MusicNote() {
  return (
    <>
      <path d="M938 292v-24l18-5v23" stroke={c.cream} strokeWidth="4" fill="none" />
      <ellipse cx="933" cy="293" rx="7" ry="5" fill={c.cream} />
      <ellipse cx="951" cy="287" rx="7" ry="5" fill={c.cream} />
    </>
  );
}

function Dumbbell() {
  return (
    <>
      <path d="M1090 346h36" stroke={c.cream} strokeWidth="7" />
      <path
        d="M1074 330h12v32h-12ZM1086 335h8v22h-8ZM1130 330h12v32h-12ZM1122 335h8v22h-8Z"
        fill={c.ink}
      />
    </>
  );
}

function Sejla() {
  return (
    <>
      <path
        d="M384 470c-2-62 14-108 58-122c18-6 34-8 50-8s34 2 52 8c40 14 58 46 66 122Z"
        fill={c.ink}
      />
      <path d="M560 366c40 2 66-4 92-10l6 18c-30 16-60 22-92 20Z" fill={c.ink} />
      <path d="M648 356c10-6 26-8 36-3c4 4 0 9-6 9c-8 6-18 10-26 10Z" fill={c.skin} />
      <path
        d="M412 470c0-34 4-54 10-68M586 470c-2-30-6-50-14-66"
        stroke={c.wall}
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M494 200c-42 0-60 32-58 72c2 34-10 56-18 84c-6 24 2 40 18 48c10 14 24 12 32 8c8 12 24 16 34 6c12 8 26 2 32-8c14 2 26-6 32-18c12-18 2-42-6-62c-10-22-8-38-8-58c0-42-16-72-58-72Z"
        fill={c.hair}
      />
      <path
        d="M462 236c-14 30-4 62-14 94c-6 20-10 34-6 52M500 222c-6 44 6 84-2 122c-4 20-4 36 2 56M532 240c12 32 2 58 10 88c5 20 6 34 0 52"
        stroke={c.hairDark}
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M480 224c-12 38-2 72-10 112c-4 18-8 32-6 50M516 224c4 36-2 70 4 106c4 20 4 34 2 52"
        stroke={c.hairLight}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      {/* Headphones */}
      <path
        d="M434 270c-4-46 22-74 60-74s62 28 58 74"
        stroke={c.cream}
        strokeWidth="11"
        fill="none"
        strokeLinecap="round"
      />
      <rect x="421" y="252" width="22" height="44" rx="10" fill={c.lit} />
      <rect x="543" y="252" width="22" height="44" rx="10" fill={c.lit} />
    </>
  );
}

function Defs({
  id,
  city,
}: {
  id: string;
  city: { x: number; y: number; width: number; height: number };
}) {
  return (
    <defs>
      {/* Slightly uneven edges, so shapes look cut by hand. */}
      <filter id={`${id}-hand-cut`} x="0" y="0" width="100%" height="100%">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.018"
          numOctaves="1"
          seed="4"
          result="noise"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="noise"
          scale="5"
          xChannelSelector="R"
          yChannelSelector="G"
        />
      </filter>
      <clipPath id={`${id}-window-view`}>
        <rect {...city} />
      </clipPath>
      <clipPath id={`${id}-print-view`}>
        <rect x="82" y="60" width="112" height="146" />
      </clipPath>
      <clipPath id={`${id}-poster-view`}>
        <rect x="908" y="50" width="96" height="126" />
      </clipPath>
    </defs>
  );
}

const label =
  "Illustration of Sejla from behind, long red hair and headphones on, working at a desk by a window that looks out on the New York skyline";

/** Wide scene, for phones and tablets. */
function WideScene() {
  const id = "wide";
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 1152 460"
      preserveAspectRatio="xMidYMax slice"
      className="block h-56 w-full rounded-md sm:h-auto lg:hidden"
    >
      <Defs id={id} city={{ x: 312, y: 44, width: 528, height: 280 }} />
      <rect width="1152" height="460" fill={c.wall} />
      <g filter={`url(#${id}-hand-cut)`}>
        <rect x="296" y="28" width="560" height="312" rx="4" fill={c.cream} />
        <g clipPath={`url(#${id}-window-view)`}>
          <CityView />
        </g>
        <path d="M484 40V330M668 40V330" stroke={c.cream} strokeWidth="11" />
        <rect x="282" y="322" width="588" height="18" rx="3" fill={c.cream} />
        <WaterfallPrint id={id} />
        <ConcertPoster id={id} />
        <rect x="1030" y="196" width="130" height="10" fill={c.desk} />
        <ShelfBooks />
        <rect x="-10" y="352" width="1172" height="120" fill={c.deskFront} />
        <rect x="-10" y="340" width="1172" height="42" fill={c.desk} />
        <path
          d="M20 354h150M300 366h110M820 352h120M960 368h160M700 370h60"
          stroke={c.deskLine}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <Plant />
        <BooksAndMug />
        <Monitor />
        <RecordPlayer />
        <MusicNote />
        <Dumbbell />
        <Sejla />
      </g>
    </svg>
  );
}

/** The same room arranged vertically, for desktop. */
function TallScene() {
  const id = "tall";
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 480 600"
      className="hidden w-full rounded-md lg:block"
    >
      <Defs id={id} city={{ x: 407, y: 98, width: 396, height: 230 }} />
      <rect width="480" height="600" fill={c.wall} />
      <g filter={`url(#${id}-hand-cut)`}>
        <g transform="translate(-34 -24)">
          <WaterfallPrint id={id} />
        </g>
        <g transform="translate(-704 -6)">
          <ConcertPoster id={id} />
        </g>
        <rect x="344" y="86" width="150" height="9" fill={c.desk} />
        <g transform="translate(-690 -110)">
          <ShelfBooks />
        </g>
        <rect x="344" y="186" width="150" height="9" fill={c.desk} />
        <g transform="translate(274 20.400) scale(0.46)">
          <Plant />
        </g>
        <g transform="translate(-668 -176)">
          <Dumbbell />
        </g>
        <g transform="translate(-365 130)">
          <rect x="393" y="84" width="424" height="256" rx="4" fill={c.cream} />
          <g clipPath={`url(#${id}-window-view)`}>
            <g transform="translate(0 28)">
              <CityView />
            </g>
          </g>
          <path d="M540 90V330M670 90V330" stroke={c.cream} strokeWidth="10" />
          <rect x="381" y="322" width="448" height="18" rx="3" fill={c.cream} />
        </g>
        <rect x="-10" y="470" width="500" height="140" fill={c.desk} />
        <rect x="-10" y="574" width="500" height="40" fill={c.deskFront} />
        <path
          d="M250 500h40M400 482h60M256 566h90"
          stroke={c.deskLine}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <g transform="translate(-365 130)">
          <Monitor />
        </g>
        <g transform="translate(-590 198)">
          <RecordPlayer />
        </g>
        <g transform="translate(-365 130)">
          <Sejla />
        </g>
      </g>
    </svg>
  );
}

export function StudioIllustration() {
  return (
    <>
      <WideScene />
      <TallScene />
    </>
  );
}
