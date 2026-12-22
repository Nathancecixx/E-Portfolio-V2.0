/*
  My workstation seen through its glass side, laid out from a photo. The back of the case is on the left.
  Parts inside the scaled group have their own units. Outside it one unit is a millimetre, the same as the
  rack, so a case fan comes out at 120. The red cable comes from RackElevation.js and has to meet the plug here.
*/
const row = (count, from, step) => Array.from({ length: count }, (_, i) => from + i * step);
const blade = 'M0-13C9-22 10-34 2-42C-8-40-14-28-9-10z';

const Fan = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect className="ws-part" x="-51" y="-51" width="102" height="102" rx="4" />
    <circle className="rk-hole" r="47" />
    <g className="ws-blades">{row(7, 0, 360 / 7).map(turn => <path key={turn} d={blade} transform={`rotate(${turn})`} />)}</g>
    <path className="ws-light" d="M-33.23 33.23A47 47 0 0 1 33.23-33.23" />
    <path className="ws-light green" d="M33.23-33.23A47 47 0 0 1-33.23 33.23" />
    <circle className="ws-part" r="13" />
  </g>
);

// The fans at the back and on the floor are edge on, so the blades show through the sides of the frame. The lit side faces in.
const EdgeFan = ({ x, y, turn = 0, light = 'ws-light green' }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`}>
    <rect className="ws-part" x="-51" y="-10" width="102" height="20" rx="2" />
    <path className="rk-hole" d="M-42-2H42V7H-42z" />
    <path className="ws-seam" d={[-38, -30, -22, 15, 23, 31].map(x => `M${x} 6l7-7`).join('')} />
    <rect className="ws-part" x="-11" y="-2" width="22" height="9" />
    <path className={light} d="M-42-6H42" />
  </g>
);

// A graphics card from the side: bracket, backplate, a window onto the fins, and the name on either side of the post.
const POST = 188;
const Card = ({ y, width, height }) => {
  const end = 56 + width, low = y + height, text = { className: 'ws-name', y: y + height / 2 + 3.5, fontSize: 10 };
  return (
    <>
      <path className="rk-metal" d={`M52 ${y - 4}h4v${height + 8}h-4z`} />
      <path className="ws-card" d={`M56 ${y}H${end - 8}l8 8V${low}H56z`} />
      <path className="ws-seam" d={`M56 ${y + 7}H${end - 1}M56 ${low - 7}h58l5-5H${end}`} />
      <path className="rk-hole" d={`M66 ${y + 12}h48v${height - 24}H66z`} />
      <path className="ws-seam" d={row(11, 70, 4).map(x => `M${x} ${y + 12}v${height - 24}`).join('')} />
      <text {...text} x={POST - 6} textAnchor="end">GEFORCE</text>
      <text {...text} x={POST + 6}>RTX</text>
    </>
  );
};

// Four wires from a card's power socket to the rubber slot beside the motherboard.
const Power = ({ x, y, bend: [y1, x2, y2], to }) => (
  <>
    {row(4, 0, 3.2).map(i => <path key={i} className="ws-wire" d={`M${x + i} ${y}C${x + i} ${y1 + i} ${x2} ${y2 + i} 299 ${to + i}`} />)}
    <rect className="rk-metal" x={x - 3} y={y - 2} width="15.6" height="7" rx="1" />
  </>
);

const TUBES = ['M383 92C385 142 330 146 290 150S238 161 216 161', 'M366 92C367 124 322 130 284 134S238 144 216 144'];

export default function Workstation({ link, on }) {
  return (
    <svg className="tower" viewBox="0 0 474 451" role="img" aria-label="Drawing of my Proxmox workstation with its glass side">
      <path className="rk-floor wide-only" d="M-344 446.5H474" /><path className="rk-floor narrow-only" d="M0 446.5H474" />
      <a {...link}>
        <g transform="translate(-27.7 -31.3) scale(1.176)">
          {/* Feet and case */}
          <path className="ws-part" d="M62 398h44v8H62zM362 398h44v8h-44z" />
          <rect className="ws-case" x="44" y="30" width="380" height="368" rx="4" />
          <path className="rk-hole" d="M52 54H416V390H52z" />

          {/* Motherboard: cover with the lit logo, heatsinks, memory and slots */}
          <rect className="ws-board" x="82" y="92" width="204" height="256" />
          <path className="ws-part" d="M86 96h34l8 8v88H86zM136 96h76v17h-76zM258 300h24v34h-24z" />
          <path className="ws-seam" d={row(9, 142, 8).map(x => `M${x} 99v11`).join('') + row(5, 152, 8).map(y => `M92 ${y}h30`).join('')} />
          <path className="ws-glow" d="M90 133C96 119 108 112 125 111C121 124 111 132 98 133C104 130 109 126 112 120C103 121 96 126 90 133z" />
          {row(4, 231, 10).map(x => <rect key={x} className="ws-stick" x={x} y="107" width="6.5" height="106" />)}
          <path className="rk-metal" d="M229 104h41v4h-41zM229 212h41v4h-41z" />
          <path className="rk-print" d="M90 204h128v4H90zM90 217h84v3H90z" />

          {/* Radiator and case fans */}
          <path className="rk-metal" d="M94 54h12v6H94zM368 54h12v6h-12z" />
          <rect className="ws-part" x="82" y="60" width="310" height="27" rx="2" />
          <path className="ws-seam" d={row(35, 101, 8).map(x => `M${x} 64v19`).join('')} />
          <Fan x={362} y={170} /><Fan x={362} y={276} />
          <EdgeFan x={62} y={144} turn={90} light="ws-light" />
          {[130, 246, 362].map(x => <EdgeFan key={x} x={x} y={380} />)}

          {/* Two graphics cards, their power leads, and the post that holds them up from the floor of the case */}
          <Card y={236} width={166} height={46} /><Card y={296} width={190} height={42} />
          <rect className="ws-part" x="289" y="206" width="18" height="58" rx="8" />
          <Power x={198} y={234} bend={[220, 238, 220]} to={226} /><Power x={224} y={294} bend={[262, 250, 246]} to={244} />
          {/* The wires go in at the slit, behind the far half of the rubber. */}
          <path className="ws-part" d="M299 206a8 8 0 0 1 8 8v42a8 8 0 0 1-8 8z" />
          <path className="rk-hole" d="M296.5 206.5h3v57h-3z" />
          <path className="ws-post" d={`M${POST - 30} 282h28v4h-28zM${POST - 30} 338h28v4h-28z`} />
          <path className="ws-post" d={`M${POST - 5} 228h10v4h-2.500v154h2v4h-9v-4h2V232h-2.500z`} />

          {/* Water cooling */}
          {TUBES.map(d => <g key={d}><path className="ws-tube" d={d} /><path className="ws-tube inner" d={d} /><path className="ws-tube shine" d={d} transform="translate(-1 -2)" /></g>)}
          <path className="rk-metal" d="M360 86h12v7h-12zM377 86h12v7h-12zM211 138h7v12h-7zM211 155h7v12h-7z" />
          <rect className="ws-part" x="158" y="125" width="54" height="54" rx="9" />
          <path className="ws-light" d="M164 147v-9a7 7 0 0 1 7-7h28a7 7 0 0 1 7 7v24" />
          <path className="ws-light green" d="M206 162v4a7 7 0 0 1-7 7h-28a7 7 0 0 1-7-7v-19" />

          <path className="ws-shine" d="M296 54h46L174 390h-46zM354 54h12L198 390h-12z" />
          <path className="ws-glass" d="M52 54H416V390H52z" />
        </g>
        <path className="rk-metal" d="M21 204h4v28h-4z" />
      </a>
      <path className="rk-plug red" d="M12 215.200h3.500v-1.700H22v9h-6.500v-1.700H12z" />
      <path className={on ? 'rk-line is-on side-only' : 'rk-line side-only'} d="M471 225.500h29" />
    </svg>
  );
}
