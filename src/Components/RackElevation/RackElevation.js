import { useState } from 'react';
import { lab } from '../../Data/lab';
import Workstation from './Workstation';

/*
  The rack from the front, about one unit to the millimetre, so one rack unit (U) is 44 tall.
  The workstation is a separate tower (Workstation.js), drawn to the same scale and cabled to the 2.5Gb switch.

  The names are `name` and `short` in src/Data/lab.js. Each one is level with the line that
  leaves the drawing for it: y = 51, 149.5 and 270.5, or 44, 149.5 and 270.5 on phones. The rows of names in
  src/App.css match those, so if a device moves, its line and its row move with it.
  Phones have the names on the right and the tower below. Wider screens have the names on the left and the
  tower on the right. Shapes marked `narrow` and `wide` belong to one or the other.
*/
const place = id => [...lab.path, ...lab.hosts].find(item => item.id === id);
const IN_RACK = ['lilred', 'services-pi', 'switches'].map(place);

const row = (count, from, step) => Array.from({ length: count }, (_, i) => from + i * step);
const top = unit => 30 + (8 - unit) * 44;

// Horizontal centres of the Pi bays and of the ports on each device.
const BAYS = [67, 117, 167, 217];
const GIGABIT = [82, 98, 114, 130, 152];
const FAST = [100, 116, 132, 148, 168];
const PATCH = row(12, 46.5, 17.4);

const Plate = ({ y, height, screws = [7, height - 7] }) => (
  <>
    <rect className="rk-plate" x="13.5" y={y + 0.5} width="257" height={height - 1} />
    {screws.map(dy => <path key={dy} className="rk-screw" d={`M18 ${y + dy}h3.6M262.4 ${y + dy}h3.6`} />)}
  </>
);
const Port = ({ x, y }) => <path className="rk-port" d={`M${x - 6} ${y - 5}h12v7.5h-2.7v2.5h-6.6v-2.5h-2.7z`} />;
const Plug = ({ x, y, red }) => <rect className={red ? 'rk-plug red' : 'rk-plug'} x={x - 3.6} y={y - 3} width="7.2" height="7.5" />;
const Lead = ({ from, to, y, drop, red }) => (
  <path className={red ? 'rk-cable red' : 'rk-cable'} d={`M${from} ${y}C${from - 5} ${y + drop * 0.4} ${to - 5} ${y + drop * 0.6} ${to} ${y + drop}`} />
);

// Lights come on one after another when the page opens. With `every` set, one then flickers like real traffic.
const Led = ({ x, y, at, every, amber }) => (
  <rect className={`led${amber ? ' amber' : ''}${every ? ' busy' : ''}`} x={x - 1.4} y={y - 1.4} width="2.8" height="2.8" style={{ '--at': `${at}s`, '--every': every && `${every}s` }} />
);

// A Raspberry Pi on its side: network jack above two stacks of USB ports.
const Board = ({ x, at, every }) => (
  <>
    <rect className="rk-bay" x={x - 21} y="80" width="42" height="66" />
    <rect className="rk-board" x={x - 11} y="83" width="2.2" height="60" />
    <rect className="rk-metal" x={x - 8.8} y="85" width="15" height="17" />
    <Port x={x - 1.3} y={93.5} />
    {[105, 124].map(y => (
      <g key={y}>
        <rect className="rk-metal" x={x - 8.8} y={y} width="18" height="16" />
        <path className="rk-hole" d={`M${x - 6.4} ${y + 2.5}h4.6v11h-4.6zM${x + 2.4} ${y + 2.5}h4.6v11h-4.6z`} />
      </g>
    ))}
    <Plug x={x - 1.3} y={93.5} />
    <Led x={x + 11.5} y={88} at={at} every={every} />
    <Led x={x + 11.5} y={94} at={at + 0.1} amber />
  </>
);

const hexagon = (x, y, r = 3.1) => {
  const w = r * 0.866;
  return `M${x} ${y - r}l${w} ${r / 2}v${r}l${-w} ${r / 2}l${-w} ${-r / 2}v${-r}z`;
};
const mesh = [[3.46, 4], [0, 10], [6.93, 10], [0, -2], [6.93, -2]].map(([x, y]) => hexagon(x, y)).join('');

export default function RackElevation() {
  const [on, setOn] = useState(null);
  const hover = id => ({ onPointerEnter: () => setOn(id), onPointerLeave: () => setOn(null) });
  const mark = (name, id) => (on === id ? `${name} is-on` : name);
  // The shapes repeat the links beside the drawing, so the keyboard skips them.
  const device = id => ({ className: mark('rk-device', id), href: `#lab-${id}`, tabIndex: -1, ...hover(id) });

  const label = ({ id, name, short }) => (
    <a className={mark('rack-label', id)} href={`#lab-${id}`} {...hover(id)} onFocus={() => setOn(id)} onBlur={() => setOn(null)}>
      <strong>{name}</strong> <span>{short}</span>
    </a>
  );
  // Lines out to the names. `edge` is the side they are on, and the bracket takes in all four switch panels.
  const lines = (size, edge, lift, bracket) => (
    <g className={size}>
      <path className={mark('rk-line', 'lilred')} d={`M${BAYS[1]} 80V${lift}H${edge}`} />
      <path className={mark('rk-line', 'services-pi')} d={`M${BAYS[2]} 146v3.5H${edge}`} />
      <path className={mark('rk-line', 'switches')} d={bracket} />
    </g>
  );

  return (
    <div className="machines">
      <ul className="rack-labels" aria-label="In the rack">{IN_RACK.map(item => <li key={item.id}>{label(item)}</li>)}</ul>

      <svg className="rack" viewBox="-25 0 334 408" role="img" aria-label="Drawing of my home lab rack from the front">
        <defs><pattern id="rack-mesh" width="6.93" height="12" patternUnits="userSpaceOnUse"><path className="rk-hole" d={mesh} /></pattern></defs>
        <path className="rk-floor narrow-only" d="M-8 403.500H292" />
        <path className="rk-frame" d="M0 6h284v391h-16v6h-24v-6H40v6H16v-6H0z" />
        <rect className="rk-strip" x="44" y="15" width="196" height="3" />
        <rect className="rk-hole" x="11" y="29" width="262" height="354" />
        <path className="rk-hole" d={row(8, 1, 1).flatMap(unit => [6, 20.5, 35].map(dy => `M4 ${top(unit) + dy}h3v3h-3zM277 ${top(unit) + dy}h3v3h-3z`)).join('')} />

        <Plate y={top(8)} height={44} />
        <Plate y={top(7)} height={88} />
        <rect className="rk-bay" x={BAYS[0] - 21} y="80" width="42" height="66" />
        <a {...device('lilred')}><Board x={BAYS[1]} at={0.3} every={3.1} /></a>
        <a {...device('services-pi')}><Board x={BAYS[2]} at={0.45} every={2.3} /></a>
        <Board x={BAYS[3]} at={0.6} />

        <Plate y={top(5)} height={44} />
        <rect fill="url(#rack-mesh)" x="28" y={top(5) + 5} width="228" height="34" />

        <a {...device('switches')}>
          <rect className="rk-hole" x="13" y="250" width="258" height="88" />
          <Plate y={top(4)} height={44} />
          <path className="rk-print" d="M26 216h26v3.4H26zM26 222.500h17v2H26z" />
          {GIGABIT.slice(1, 4).map((x, i) => <Led key={x} x={34.4 + i * 7} y={231} at={0.75 + i * 0.09} amber />)}
          {GIGABIT.map((x, i) => <Led key={x} x={27.4 + i * 7} y={237} at={0.8 + i * 0.09} every={1.7 + i * 0.45} />)}
          {GIGABIT.map(x => <g key={x}><Port x={x} y={220} /><Port x={x} y={236} /></g>)}
          <path className="rk-metal" d="M166 213h15v11h-15zM166 229h15v11h-15z" />
          <path className="rk-hole" d="M168 215.500h11v6h-11zM168 231.500h11v6h-11z" />
          <path className="rk-hole" d={row(8, 200, 7).map(x => `M${x} 216h2.600v24h-2.600z`).join('')} />

          <Plate y={257} height={22} screws={[11]} />
          {PATCH.map(x => <Port key={x} x={x} y={268} />)}

          <Plate y={280} height={32} />
          <path className="rk-print" d="M26 291h22v3.400H26zM26 297.500h14v2H26z" />
          {FAST.map((x, i) => (
            <g key={x}>
              <Port x={x} y={299} />
              <Led x={x - 3.2} y={288} at={1.1 + i * 0.1} every={1.3 + i * 0.37} />
              <Led x={x + 3.2} y={288} at={1.15 + i * 0.1} amber />
            </g>
          ))}
          <path className="rk-metal" d="M186 292h17v12h-17z" />
          <path className="rk-hole" d="M188 294.500h13v7h-13z" />
          {[236, 243].map(x => <Led key={x} x={x} y={298} at={1.8} />)}

          <Plate y={313} height={22} screws={[11]} />
          {PATCH.map(x => <Port key={x} x={x} y={324} />)}

          {/* The workstation's cable leaves the 2.5Gb switch behind the short patch leads and runs all the way to the
              workstation's plug, past the edge of this drawing. The space between the two is set in App.css. */}
          <path className="rk-cable red wide-only" d="M168 301C168 314 184 319 204 322S252 330 268 334C286 338.5 294 346 296 362C298 382 304 401.9 320 401.9H325C341 401.9 344 382 343 354C342 322 335 262 335 218C335 190 339 175 353 175" />
          <path className="rk-cable red narrow-only" d="M168 301C168 314 150 319 126 322S50 331 22 334.5C-2 337.5-17 343-20 360C-21 366-21 372-21 380V644C-21 657-20 663.9-13 663.9" />
          <Plug x={168} y={299} red />
          {GIGABIT.map((x, i) => <g key={x}><Lead from={x} to={PATCH[i + 2]} y={238} drop={30} /><Plug x={x} y={236} /><Plug x={PATCH[i + 2]} y={268} /></g>)}
          {FAST.slice(0, 4).map((x, i) => <g key={x}><Lead from={x} to={PATCH[i + 3]} y={301} drop={23} /><Plug x={x} y={299} /><Plug x={PATCH[i + 3]} y={324} /></g>)}
        </a>

        <Plate y={top(1)} height={44} />
        {lines('wide-only', -25, 51, 'M-4 210h-6v121h6M-10 270.5h-15')}
        {lines('narrow-only', 309, 44, 'M288 210h6v121h-6M294 270.5h15')}

        {/* The gigabit switch powers the Pis over their network cables, which pass in front of the lines above. */}
        <g className="rk-over">
          {BAYS.slice(1).map((x, i) => {
            const port = GIGABIT[i + 1], path = `M${x - 1.3} 95C${x - 22} 104 ${x - 25} 125 ${x - 25} 150C${x - 25} 185 ${port} 180 ${port} 219`;
            return <g key={x}><path className="rk-cable gap" d={path} /><path className="rk-cable" d={path} /><Plug x={x - 1.3} y={93.5} /><Plug x={port} y={220} /></g>;
          })}
        </g>
        <circle className={mark('rk-dot', 'lilred')} cx={BAYS[1]} cy="80" r="2.6" />
        <circle className={mark('rk-dot', 'services-pi')} cx={BAYS[2]} cy="146" r="2.6" />
      </svg>

      <Workstation link={device('proxmox')} on={on === 'proxmox'} />
      <div className="tower-label">{label(place('proxmox'))}</div>
    </div>
  );
}
