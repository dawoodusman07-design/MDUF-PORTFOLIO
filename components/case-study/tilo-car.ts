// @ts-nocheck -- copied from public/car.js in the Tilo prototype's repository; change it there first, then copy it here.
/* The car on the stage. Four drawn bodies, picked from the model.
   Side view on a 612 x 220 box, wheels standing on y = 200, nose to the right. */
export type Stage = { show(model: string, still: boolean): void; drive(still: boolean): void };
export const TiloCar: { banner(host: HTMLElement): Stage } = (() => {
  const BODY = {
    'Land Cruiser': 'offroad', Prado: 'offroad', Patrol: 'offroad', Pajero: 'offroad',
    RAV4: 'suv', 'X-Trail': 'suv', 'CR-V': 'suv', Tucson: 'suv', Sportage: 'suv', ASX: 'suv', Outlander: 'suv',
    Picanto: 'hatch'
  };
  /* top: outline from tail to nose. The wheel arches and sill are added by outline(). */
  const SHAPE = {
    sedan: {
      r: 37, w: [146, 470], sill: 177, tail: 'M34 166C27 152 25 122 33 102', nose: 'C586 132 588 152 581 168',
      top: 'C42 94 62 91 88 89C132 62 178 43 240 38C300 34 344 42 376 57C402 69 426 83 448 95C502 98 552 107 574 121',
      glass: 'M118 88C152 66 192 51 240 47C294 43 334 50 362 63C384 73 402 83 416 94L130 92Z', belt: 'M112 92L420 97',
      pillars: ['M270 40L282 40L288 100L274 100Z', 'M168 40L174 40L160 100L150 100Z'], doors: ['M281 97C283 122 283 150 279 172', 'M412 97C420 118 419 146 408 164', 'M160 94C152 108 158 116 176 126'],
      crease: 'M34 112C160 101 420 104 572 124', low: 'M196 160C280 152 360 152 420 158', handles: [[222, 109], [352, 111]],
      head: 'M524 109C548 112 566 118 575 126L577 133C558 133 538 128 526 120Z', tailL: 'M33 104L76 98C76 106 70 113 58 115L30 119Z', mirror: [402, 88], seats: [[214, 60], [322, 60]], fin: [214, 40]
    },
    hatch: {
      r: 35, w: [168, 440], sill: 177, tail: 'M88 166C80 150 80 116 90 92', nose: 'C552 134 554 152 547 168',
      top: 'C98 70 116 48 150 40C200 31 262 30 310 36C348 42 378 60 408 88C462 92 516 102 540 122',
      glass: 'M124 84C132 64 146 52 168 48C212 41 262 40 304 45C336 50 360 64 384 90L128 86Z', belt: 'M118 86L390 93',
      pillars: ['M248 34L260 34L266 98L252 98Z', 'M172 34L182 34L160 98L144 98Z'], doors: ['M259 91C261 118 261 148 257 172', 'M380 92C388 114 388 144 378 162', 'M172 88C168 104 176 116 194 126'],
      crease: 'M84 110C190 99 400 101 540 124', low: 'M214 160C270 152 340 152 396 158', handles: [[202, 107], [326, 109]],
      head: 'M490 102C514 106 532 114 542 126L544 135C526 134 506 126 494 116Z', tailL: 'M94 84L112 82C114 98 110 112 100 120L82 122C82 106 86 94 94 84Z', mirror: [370, 86], seats: [[204, 58], [298, 58]], fin: [160, 38]
    },
    suv: {
      r: 41, w: [146, 468], sill: 172, tail: 'M42 162C34 146 34 112 44 88', nose: 'C588 122 590 146 582 164', clad: 1,
      top: 'C56 60 76 36 112 29C178 19 286 18 334 24C378 31 412 54 440 82C500 85 556 94 576 110',
      glass: 'M88 76C98 56 112 42 134 38C186 30 286 29 328 34C364 40 392 58 414 84L92 80Z', belt: 'M80 80L420 88',
      pillars: ['M270 22L283 22L290 92L275 92Z', 'M152 22L163 22L150 92L136 92Z'], doors: ['M282 87C284 112 284 144 280 164', 'M410 88C420 110 419 140 406 156', 'M150 82C146 96 156 108 176 118'],
      crease: 'M40 104C160 92 420 94 576 114', low: 'M204 150C280 143 360 143 414 148', handles: [[220, 100], [352, 103]], rail: 'M124 22C190 13 280 13 338 20',
      head: 'M524 96C548 99 566 105 576 113L578 121C558 121 538 116 526 107Z', tailL: 'M46 84L82 80C82 90 76 98 64 100L40 106Z', mirror: [398, 80], seats: [[212, 50], [326, 50]], fin: [118, 27]
    },
    offroad: {
      r: 45, w: [148, 464], sill: 168, tail: 'M44 158C39 140 39 104 44 82', nose: 'C586 104 588 140 582 158', clad: 1, spare: 1,
      top: 'C46 48 56 26 84 21C170 14 296 14 350 19C376 24 396 44 416 72C482 73 548 77 574 88',
      glass: 'M64 68C66 44 74 33 92 31C170 25 290 25 342 29C362 33 378 49 394 74L66 70Z', belt: 'M58 71L402 77',
      pillars: ['M268 14L281 14L286 82L272 82Z', 'M150 14L162 14L156 82L143 82Z'], doors: ['M280 76C282 104 282 136 278 160', 'M394 77C402 100 402 132 390 150', 'M150 72C148 88 158 100 178 108'],
      crease: 'M42 98C160 90 420 91 584 100', low: 'M208 144C280 138 350 138 408 143', handles: [[214, 90], [340, 92]], rail: 'M98 13C180 5 280 5 342 11',
      head: 'M536 84L576 90C582 96 584 106 583 114L548 111C540 104 536 94 536 84Z', tailL: 'M44 78L60 78L60 116L41 116Z', mirror: [382, 68], seats: [[206, 42], [318, 42]], fin: [92, 19]
    }
  };

  const archR = s => s.r + 8;
  function outline(s) {
    const R = archR(s), cy = 200 - s.r, h = Math.sqrt(R * R - (s.sill - cy) ** 2), [a, b] = s.w;
    const arc = x => `L${x + h} ${s.sill}A${R} ${R} 0 1 0 ${x - h} ${s.sill}`;
    return `${s.tail}${s.top}${s.nose}C578 ${s.sill - 2} 570 ${s.sill} 560 ${s.sill}${arc(b)}${arc(a)}L52 ${s.sill}C42 ${s.sill} 37 ${s.sill - 4} 34 166Z`
      .replace('C578', s === SHAPE.hatch ? 'C544' : 'C578').replace(/570 (\d+) 560/, s === SHAPE.hatch ? '538 $1 528' : '570 $1 560')
      .replace(/L52 (\d+)C42 \d+ 37 (\d+) 34 166Z/, s === SHAPE.hatch ? 'L104 $1C95 $1 91 $2 88 166Z' : 'L52 $1C42 $1 37 $2 $3Z')
      .replace('$3', s.tail.match(/M(\d+ \d+)/)[1]);
  }

  function defs(p) {
    const g = (id, stops, v = 'x1="0" y1="0" x2="0" y2="1"') => `<linearGradient id="${p}${id}" ${v}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
    const r = (id, stops, x = '') => `<radialGradient id="${p}${id}" ${x}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`;
    return `<defs>
      ${g('paint', [[0, '#FFFFFF'], [.42, '#F7F9FB'], [.6, '#D5DBE3'], [.8, '#B3BCC8'], [1, '#7F8896']])}
      ${g('side', [[0, '#5A6472', .55], [.08, '#8D97A5', .18], [.3, '#FFFFFF', 0], [.78, '#FFFFFF', 0], [.94, '#FFB45E', .35], [1, '#D9740A', .55]], '')}
      ${g('under', [[0, '#5B6573', .5], [.5, '#8E98A6', .15], [1, '#FFFFFF', 0]])}
      ${g('glass', [[0, '#5D6B7A'], [.35, '#2B343F'], [1, '#12171D']])}
      ${g('sheen', [[0, '#FFFFFF', .55], [1, '#FFFFFF', .02]])}
      ${g('sunset', [[0, '#FFB45E', 0], [1, '#FFB45E', .6]], '')}
      ${g('rim', [[0, '#FFFFFF'], [.5, '#C9D0D9'], [1, '#7E8794']])}
      ${r('tyre', [[0, '#2B2F35'], [.72, '#2B2F35'], [.8, '#15171A'], [.93, '#23272C'], [1, '#0C0D0F']])}
      ${r('disc', [[0, '#8B939E'], [.7, '#5F6771'], [1, '#2C3138']])}
      ${g('lamp', [[0, '#FFFFFF'], [1, '#BFD3E6']])}
      ${g('red', [[0, '#FF5B3D'], [1, '#A31512']])}
      ${r('shade', [[0, '#0B0C0E', .75], [.6, '#0B0C0E', .45], [1, '#0B0C0E', 0]])}
      ${g('beam', [[0, '#FFF3D6', .6], [1, '#FFF3D6', 0]], '')}
    </defs>`;
  }

  function wheel(p, x, r, off) {
    const k = r * .72, n = off ? 6 : 5;
    const spoke = off
      ? `<path d="M-5 -6L-6 ${-k + 1}H6L5 -6Z"/>`
      : `<path d="M-3 -5L-9 ${-k + 2}L-4 ${-k + .5}L0 ${-k * .45}L4 ${-k + .5}L9 ${-k + 2}L3 -5Z"/>`;
    return `<g transform="translate(${x} ${200 - r})"><circle r="${r}" fill="url(#${p}tyre)"/><circle r="${r - 3}" fill="none" stroke="#4A5058" stroke-width=".8" opacity=".7"/>
      <circle r="${k + 1.5}" fill="#0E1013"/><circle r="${k * .62}" fill="url(#${p}disc)"/><path d="M${k * .3} ${-k * .56}A${k * .64} ${k * .64} 0 0 1 ${k * .56} ${k * .3}L${k * .36} ${k * .2}A${k * .4} ${k * .4} 0 0 0 ${k * .2} ${-k * .36}Z" fill="#E5800F"/>
      <g class="spin"><g fill="url(#${p}rim)">${Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n})">${spoke}</g>`).join('')}</g><circle r="${k}" fill="none" stroke="url(#${p}rim)" stroke-width="2.6"/><circle r="5.5" fill="#D8DDE4"/><circle r="3" fill="#23272C"/>${Array.from({ length: 5 }, (_, i) => `<circle cx="0" cy="-8.2" r="1.1" fill="#3A4048" transform="rotate(${i * 72 + 36})"/>`).join('')}</g></g>`;
  }

  function art(body, p) {
    const s = SHAPE[body], d = outline(s), black = '#1B1F24';
    const seat = ([x, y]) => `<path d="M${x} ${y}q9 -5 16 0l3 14q-1 4 -5 4l4 30h-34l6 -30q-2 -2 0 -6Z" fill="#0B0E12" opacity=".85"/>`;
    return `<clipPath id="${p}b"><path d="${d}"/></clipPath><clipPath id="${p}g"><path d="${s.glass}"/></clipPath>
      ${s.spare ? `<rect x="24" y="62" width="22" height="76" rx="9" fill="#22262B"/><rect x="24" y="62" width="9" height="76" rx="4.5" fill="#3A4048"/>` : ''}
      ${s.w.map(x => `<circle cx="${x}" cy="${200 - s.r}" r="${archR(s) + 1}" fill="#0B0C0E"/>`).join('')}
      <path d="M${s.w[0]} ${s.sill - 6}H${s.w[1]}V${s.sill + 6}H${s.w[0]}Z" fill="#0B0C0E"/>
      ${s.rail ? `<path d="${s.rail}" fill="none" stroke="#3A4048" stroke-width="4" stroke-linecap="round"/>` : ''}
      <path d="M${s.fin[0]} ${s.fin[1]}l6 -9q6 1 12 8Z" fill="#C9D0D9"/>
      <path d="${d}" fill="url(#${p}paint)"/>
      <g clip-path="url(#${p}b)">
        <path d="${s.crease}V148H20V112Z" fill="url(#${p}under)"/>
        <path d="${s.crease}" fill="none" stroke="#FFFFFF" stroke-width="3" transform="translate(0 -2)"/>
        <path d="${s.crease}" fill="none" stroke="#77818F" stroke-width="1.2"/>
        <path d="${s.low}" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".7"/>
        <path d="${s.low}" fill="none" stroke="#6D7785" stroke-width="1.4" transform="translate(0 4)" opacity=".8"/>
        <rect x="20" width="575" height="200" fill="url(#${p}side)"/>
        <rect y="${s.sill - (s.clad ? 14 : 7)}" width="612" height="40" fill="${black}"/>
        ${s.clad ? s.w.map(x => `<circle cx="${x}" cy="${200 - s.r}" r="${archR(s) + 4}" fill="none" stroke="${black}" stroke-width="9"/>`).join('') : s.w.map(x => `<circle cx="${x}" cy="${200 - s.r}" r="${archR(s) + 2}" fill="none" stroke="#FFFFFF" stroke-width="2.5" opacity=".75"/>`).join('')}
        <path d="${s.head}" fill="#0E1318" stroke="#0E1318" stroke-width="3" stroke-linejoin="round"/>
        <g transform="translate(${body === 'offroad' ? '4 3' : '3 1'}) "><path d="${s.head}" fill="url(#${p}lamp)" opacity=".92" transform="translate(${body === 'hatch' ? 104 : 112} 24) scale(.8)"/></g>
        <path transform="translate(${body === 'hatch' ? -34 : body === 'offroad' ? 2 : 0} ${body === 'offroad' ? -14 : 0})" d="M546 149L580 144L576 158L550 162Z" fill="#1B1F24"/>
        <path d="${s.tailL}" fill="url(#${p}red)" stroke="#6E0E0C" stroke-width="1"/>
      </g>
      <path d="${s.glass}" fill="url(#${p}glass)"/>
      <g clip-path="url(#${p}g)">${s.seats.map(seat).join('')}
        <rect x="300" width="130" height="110" fill="url(#${p}sunset)" opacity=".55"/>
        <path d="M352 0L262 120H300L390 0ZM240 0L150 120H164L254 0Z" fill="url(#${p}sheen)" opacity=".5"/>
        ${s.pillars.map(x => `<path d="${x}" fill="#0B0E12"/>`).join('')}</g>
      <path d="${s.glass}" fill="none" stroke="#2A3038" stroke-width="2.5"/>
      <path d="${s.belt}" stroke="#E9EDF2" stroke-width="2.6" stroke-linecap="round"/><path d="${s.belt}" stroke="#7B8593" stroke-width="1" transform="translate(0 2)"/>
      <g fill="none" stroke="#5F6976" stroke-width="1.5">${s.doors.map(x => `<path d="${x}"/><path d="${x}" stroke="#FFFFFF" stroke-width="1" transform="translate(1.6 0)" opacity=".8"/>`).join('')}</g>
      ${s.handles.map(([x, y]) => `<rect x="${x}" y="${y + 2}" width="30" height="6" rx="3" fill="#7F8896"/><rect x="${x}" y="${y}" width="30" height="5.5" rx="2.7" fill="#F4F6F9" stroke="#97A0AD" stroke-width=".8"/>`).join('')}
      <path d="M${s.mirror[0]} ${s.mirror[1] + 5}l-2 -10q0 -8 9 -8l12 1q5 2 4 9q-1 8 -8 8Z" fill="url(#${p}paint)" stroke="#8791A0" stroke-width="1"/><path d="M${s.mirror[0] + 1} ${s.mirror[1] + 3}l20 1q-3 3 -8 3l-10 0Z" fill="${black}"/>
      ${s.w.map(x => wheel(p, x, s.r, !!s.spare)).join('')}`;
  }
  const shadow = p => `<ellipse cx="308" cy="200" rx="300" ry="13" fill="url(#${p}shade)"/>`;

  /* before a model is picked: the outline of a car, waiting to be filled in */
  function ghost() {
    const s = SHAPE.sedan;
    return `<path d="${outline(s)}" fill="#FFFFFF" fill-opacity=".32"/><g fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1 8"><path d="${outline(s)}"/><path d="${s.glass}"/>${s.w.map(x => `<circle cx="${x}" cy="${200 - s.r}" r="${s.r}"/>`).join('')}</g>`;
  }

  /* ---------- the road ---------- */
  const PERIOD = 1200;
  const FAR = [[0, 120, 40], [46, 178, 30], [84, 96, 54], [150, 214, 26], [184, 142, 44], [240, 104, 60], [312, 190, 34], [352, 128, 48], [410, 158, 30], [452, 88, 62], [528, 200, 28], [562, 134, 50], [622, 170, 34], [668, 100, 58], [740, 224, 26], [774, 150, 40], [826, 112, 56], [892, 184, 32], [932, 126, 50], [992, 160, 36], [1036, 94, 60], [1104, 146, 40], [1152, 110, 44]];
  const far = FAR.map(([x, h, w], i) => `<path d="M${x} 640V${622 - h}${['h' + w, `l${w / 2} -24l${w / 2} 24`, `q${w / 2} -26 ${w} 0`, `l${w} -26`][i % 4]}V640Z"/>`).join('');
  const windows = (x, y, w, h, n) => { let o = ''; for (let c = x + 6, i = n; c < x + w - 6; c += 9) for (let r = y + 10; r < y + h - 14; r += 13) { i = (i * 73 + 41) % 97; if (i < 40) o += `M${c} ${r}h4v6h-4z`; } return `<path d="${o}" fill="#FFD48F"/>`; };
  const tower = (x, h, w, top = '') => `<path d="M${x} 640V${622 - h}${top || 'h' + w}V640Z" fill="url(#w-near)"/>${windows(x, 622 - h, w, h, x + 7)}`;
  /* skyline silhouettes that nod to a Gulf city: a stepped spire, a sail, angled towers, a frame */
  const near = tower(20, 96, 52) + tower(80, 142, 38, 'l38 -20') +
    `<path class="spire" d="M184 640V470h6V400h6V334h5V270h2l2 -62l2 62h2v64h5v66h6v70h6v170z" fill="url(#w-near)"/>` +
    tower(250, 84, 70) + tower(384, 120, 40, 'q20 -26 40 0') + `<path d="M474 640V452C520 480 546 540 550 640Z" fill="url(#w-near)"/><path d="M474 452V440" stroke="#C96A08" stroke-width="3"/>` +
    tower(596, 74, 64) + tower(676, 164, 36, 'l36 -26') + tower(720, 150, 36, 'v-26l36 26') + tower(800, 90, 58) +
    `<path d="M890 640V478H968V640H952V494H906V640Z" fill="url(#w-near)"/>` + tower(1000, 128, 42) + tower(1060, 80, 66) + tower(1146, 108, 36, 'l18 -18l18 18');
  const palm = (x, k = 1) => `<g transform="translate(${x} 632) scale(${k})"><path d="M-3 0C-1 -34 0 -62 5 -92L10 -91C7 -60 6 -32 5 0Z" fill="#7A3B05"/><g fill="none" stroke="#8A4508" stroke-width="5" stroke-linecap="round"><path d="M7 -92C-6 -112 -24 -110 -36 -94"/><path d="M7 -92C-2 -122 -20 -126 -34 -118"/><path d="M7 -92C6 -120 16 -130 30 -130"/><path d="M7 -92C20 -114 38 -112 50 -98"/><path d="M7 -92C22 -100 36 -92 42 -76"/><path d="M7 -92C-8 -98 -22 -88 -26 -72"/></g></g>`;
  const lamp = x => `<path d="M${x} 632V476q0 -12 12 -12h34" fill="none" stroke="#6B3405" stroke-width="4"/><path d="M${x + 34} 462h22v5h-22z" fill="#FFF0CF"/>`;
  const side = palm(70, .95) + palm(118, .7) + lamp(250) + palm(420, 1.05) + palm(690, .8) + lamp(850) + palm(960, 1) + palm(1010, .72);
  const tile = (cls, a) => `<g class="${cls}">${[-1, 0, 1].map(i => `<g transform="translate(${i * PERIOD} 0)">${a}</g>`).join('')}</g>`;

  const bodyOf = m => m ? (BODY[m] || 'sedan') : '';
  const inner = (model, p) => bodyOf(model) ? defs(p) + shadow(p) + `<path class="beam" d="M580 122L900 176L900 214L560 160Z" fill="url(#${p}beam)" opacity=".55"/><g class="sus">${art(bodyOf(model), p)}</g>` : ghost();
  const STAGE = 'translate(22 478) scale(.905)';
  /* id keeps gradient names apart when two scenes share the page; top is where the sky starts */
  function scene(id, view, top) {
    return `<svg viewBox="${view}" aria-hidden="true" focusable="false"><defs>
      <linearGradient id="w-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7941D"/><stop offset=".45" stop-color="#F99F30"/><stop offset="1" stop-color="#FFD08A"/></linearGradient>
      <linearGradient id="w-near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C96A08"/><stop offset="1" stop-color="#E08A2B"/></linearGradient>
      <linearGradient id="w-road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4A4643"/><stop offset=".25" stop-color="#34363A"/><stop offset="1" stop-color="#1D1F23"/></linearGradient>
      <radialGradient id="w-sun"><stop offset="0" stop-color="#FFF6E2"/><stop offset=".6" stop-color="#FFE3AE"/><stop offset="1" stop-color="#FFD08A"/></radialGradient></defs>
      <rect x="-900" y="${top}" width="2400" height="${640 - top}" fill="url(#w-sky)"/>
      <circle cx="440" cy="448" r="190" fill="#FFE3AE" opacity=".28"/><circle cx="440" cy="448" r="146" fill="#FFE3AE" opacity=".35"/><circle cx="440" cy="448" r="104" fill="url(#w-sun)"/>
      <g fill="#F2A44C">${tile('far', far)}</g>${tile('near', near)}
      <rect x="-900" y="618" width="2400" height="22" fill="#B9650F"/>${tile('side', side)}
      <path d="M-900 622H1500V640H-900Z" fill="#F3E4CF"/><path d="M-900 622H1500" stroke="#FFFFFF" stroke-width="2"/><path d="M-900 634H1500V640H-900Z" fill="#C9AE8B"/>
      <g class="joints" stroke="#BFA27D" stroke-width="2"><path class="dash" d="M-900 631H1500" stroke-width="18" stroke-dasharray="2 118"/></g>
      <rect x="-900" y="640" width="2400" height="170" fill="url(#w-road)"/>
      <path d="M-900 654H1500" stroke="#F4EFE6" stroke-width="4" opacity=".9"/>
      <path class="dash" d="M-900 752H1500" stroke="#F4EFE6" stroke-width="9" stroke-dasharray="80 60"/>
      <g class="cars" transform="${STAGE}"></g></svg>`.replace(/(["#])w-/g, `$1${id}-`);
  }

  /* ---------- motion: the world slides past, the wheels turn with it ---------- */
  function world(host, id, view, top) {
    host.innerHTML = scene(id, view, top);
    const q = s => host.querySelector(s), cars = q('.cars'), NS = 'http://www.w3.org/2000/svg';
    const layers = [[q('.far'), .06], [q('.near'), .16], [q('.side'), .55]], dash = [...host.querySelectorAll('.dash')];
    let pos = 0, raf = 0, n = 0, cur = null, body = null;
    const paint = () => {
      layers.forEach(([el, k]) => el.setAttribute('transform', `translate(${-(pos * k % PERIOD)} 0)`));
      dash.forEach((d, i) => d.setAttribute('stroke-dashoffset', i ? pos % 140 : pos * .55 % 120));
      host.querySelectorAll('.spin').forEach(w => w.setAttribute('transform', `rotate(${pos * 1.35 % 360})`));
    };
    const ease = t => 1 - (1 - t) ** 3;
    function run(ms, dist, frame) {
      cancelAnimationFrame(raf); const from = pos, t0 = performance.now();
      const step = now => { const t = Math.min(1, (now - t0) / ms), e = ease(t); pos = from + dist * e; paint(); frame && frame(e, t); if (t < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }
    const put = (g, x) => g.setAttribute('transform', `translate(${x} 0)`);
    let old = null;
    const settle = () => { if (old) { old.remove(); old = null; } if (cur) put(cur, 0); };
    return {
      /* swap the car: the old one pulls away, the new one drives in */
      show(model, still) {
        const b = bodyOf(model); if (b === body) return; settle();
        const first = body === null; body = b; old = cur;
        cur = document.createElementNS(NS, 'g'); cur.setAttribute('class', 'car'); cur.dataset.body = b || 'none'; cur.innerHTML = inner(model, `${id}${++n}-`); cars.append(cur);
        if (still || first || !b) { settle(); paint(); return; }
        const ghosted = old && old.dataset.body === 'none'; put(cur, -760);
        run(1500, 1500, (e, t) => { put(cur, -760 * (1 - e)); if (old) { ghosted ? old.setAttribute('opacity', Math.max(0, 1 - t * 4)) : put(old, 1100 * Math.min(1, t * 2) ** 2); } if (t === 1) settle(); });
      },
      /* one answer, one short stretch of road */
      drive(still) { if (still || !body || old) return; run(1200, 520, (e, t) => { const s = cur.querySelector('.sus'); s && s.setAttribute('transform', `translate(0 ${(Math.sin(t * 14) * 1.6 * (1 - t)).toFixed(2)})`); }); }
    };
  }
  /* wide strip for the case study; "slice" keeps the car centred when the strip is narrow */
  const banner = host => {
    const s = world(host, 'tl', '-300 312 1200 400', 300);
    host.querySelector('svg').setAttribute('preserveAspectRatio', 'xMidYMax slice');
    return s;
  };
  return { banner };
})();
