// Original, simplified diagrams drawn as SVG so they work offline and scale on any screen.
// Replace or supplement with ChatGPT-made illustrations later (see IMAGE_REQUESTS.md).

const font = 'font-family="system-ui, sans-serif"';
const label = (x, y, text, anchor = 'middle', size = 13) =>
  `<text x="${x}" y="${y}" ${font} font-size="${size}" fill="#1f2937" text-anchor="${anchor}">${text}</text>`;
const line = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#374151" stroke-width="1.2"/>`;

function phospholipid(x, top, flip) {
  // head circle with two tails pointing toward the middle of the bilayer
  const dir = flip ? -1 : 1;
  const hy = top;
  const t1 = hy + dir * 6, t2 = hy + dir * 40;
  return `<circle cx="${x}" cy="${hy}" r="7" fill="#f59e0b" stroke="#b45309"/>` +
    `<path d="M${x - 3} ${t1} q -3 ${dir * 17} 0 ${dir * 34}" stroke="#6b7280" fill="none" stroke-width="2"/>` +
    `<path d="M${x + 3} ${t1} q 3 ${dir * 17} 0 ${dir * 34}" stroke="#6b7280" fill="none" stroke-width="2"/>` +
    (t2 ? '' : '');
}

function membrane() {
  let s = '';
  const skip = (x) => (x > 250 && x < 330) || (x > 420 && x < 450);
  for (let x = 40; x <= 600; x += 16) {
    if (skip(x)) continue;
    s += phospholipid(x, 90, false) + phospholipid(x, 178, true);
  }
  // channel protein
  s += `<rect x="256" y="72" width="70" height="124" rx="24" fill="#60a5fa" stroke="#1d4ed8"/>`;
  s += `<rect x="282" y="72" width="18" height="124" fill="#e0f2fe"/>`;
  // cholesterol
  s += `<rect x="426" y="100" width="20" height="32" rx="4" fill="#a78bfa" stroke="#6d28d9"/>`;
  // peripheral protein
  s += `<ellipse cx="160" cy="196" rx="28" ry="14" fill="#34d399" stroke="#047857"/>`;
  // glycoprotein: integral protein with sugar chain
  s += `<rect x="520" y="80" width="40" height="110" rx="14" fill="#60a5fa" stroke="#1d4ed8"/>`;
  s += `<path d="M540 80 l -8 -14 l 10 -12 l -6 -14 M540 80 l 10 -12" stroke="#db2777" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  s += label(40, 26, 'OUTSIDE the cell (extracellular fluid)', 'start');
  s += label(40, 250, 'INSIDE the cell (cytoplasm)', 'start');
  s += line(120, 60, 82, 86) + label(124, 56, 'hydrophilic head', 'start', 12);
  s += line(110, 128, 72, 118) + label(114, 136, 'hydrophobic tails', 'start', 12);
  s += line(291, 60, 291, 70) + label(291, 54, 'channel protein');
  s += line(436, 58, 436, 98) + label(436, 52, 'cholesterol');
  s += line(560, 44, 545, 56) + label(574, 38, 'glycoprotein', 'end', 12);
  s += line(160, 212, 160, 230) + label(220, 236, 'peripheral protein', 'middle', 12);
  return `<svg viewBox="0 0 640 260" role="img" aria-label="Diagram of the plasma membrane phospholipid bilayer">${s}</svg>`;
}

function rbc(cx, cy, kind) {
  if (kind === 'iso') {
    return `<ellipse cx="${cx}" cy="${cy}" rx="46" ry="46" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>` +
      `<ellipse cx="${cx}" cy="${cy}" rx="22" ry="22" fill="#f87171"/>`;
  }
  if (kind === 'hypo') {
    return `<circle cx="${cx}" cy="${cy}" r="58" fill="#fca5a5" stroke="#991b1b" stroke-width="2" stroke-dasharray="6 4"/>`;
  }
  // hyper: crenated (spiky) cell
  let d = '';
  const n = 14;
  for (let i = 0; i <= n * 2; i++) {
    const a = (Math.PI * i) / n;
    const r = i % 2 ? 30 : 40;
    d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)} `;
  }
  return `<path d="${d}Z" fill="#b91c1c" stroke="#7f1d1d" stroke-width="2"/>`;
}

function arrows(cx, cy, dir) {
  // dir: 'in', 'out', 'both'
  const out = [], pts = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  for (const [dx, dy] of pts) {
    const a = dir === 'out' ? 64 : 88, b = dir === 'out' ? 88 : 64;
    if (dir === 'both') {
      out.push(`<line x1="${cx + dx * 66}" y1="${cy + dy * 66}" x2="${cx + dx * 86}" y2="${cy + dy * 86}" stroke="#2563eb" stroke-width="3" marker-end="url(#ah)" marker-start="url(#ah)"/>`);
    } else {
      out.push(`<line x1="${cx + dx * a}" y1="${cy + dy * a}" x2="${cx + dx * b}" y2="${cy + dy * b}" stroke="#2563eb" stroke-width="3" marker-end="url(#ah)"/>`);
    }
  }
  return out.join('');
}

function tonicity() {
  const defs = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2563eb"/></marker></defs>`;
  const cols = [
    { x: 110, k: 'hyper', t: 'Hypertonic', s1: 'more solute outside', s2: 'water leaves: cell shrinks', s3: '(crenation)', a: 'out' },
    { x: 320, k: 'iso', t: 'Isotonic', s1: 'equal solute', s2: 'no net water movement', s3: 'normal shape', a: 'both' },
    { x: 530, k: 'hypo', t: 'Hypotonic', s1: 'less solute outside', s2: 'water enters: cell swells', s3: '(may burst: hemolysis)', a: 'in' },
  ];
  let s = defs;
  for (const c of cols) {
    s += `<rect x="${c.x - 100}" y="10" width="200" height="270" rx="14" fill="#eff6ff" stroke="#bfdbfe"/>`;
    s += label(c.x, 34, c.t, 'middle', 16);
    s += rbc(c.x, 135, c.k) + arrows(c.x, 135, c.a);
    s += label(c.x, 238, c.s1) + label(c.x, 256, c.s2) + label(c.x, 274, c.s3, 'middle', 12);
  }
  return `<svg viewBox="0 0 640 290" role="img" aria-label="Red blood cells in hypertonic, isotonic and hypotonic solutions">${s}</svg>`;
}

function cell() {
  let s = '';
  s += `<ellipse cx="320" cy="200" rx="300" ry="180" fill="#ecfeff" stroke="#0e7490" stroke-width="4"/>`;
  // nucleus
  s += `<circle cx="300" cy="200" r="70" fill="#c7d2fe" stroke="#4338ca" stroke-width="3"/>`;
  s += `<circle cx="315" cy="190" r="20" fill="#6366f1"/>`;
  // rough ER
  s += `<path d="M375 150 q 40 -10 50 20 q -40 0 -45 20 q 45 0 50 25 q -40 5 -50 25" fill="none" stroke="#7c3aed" stroke-width="6"/>`;
  for (let i = 0; i < 8; i++) s += `<circle cx="${385 + (i % 4) * 12}" cy="${150 + Math.floor(i / 4) * 40}" r="3" fill="#111827"/>`;
  // golgi
  for (let i = 0; i < 4; i++) s += `<path d="M150 ${245 + i * 11} q 40 -18 80 0" fill="none" stroke="#db2777" stroke-width="6" stroke-linecap="round"/>`;
  // mitochondria
  const mito = (x, y, r) => `<g transform="rotate(${r} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="40" ry="18" fill="#fdba74" stroke="#c2410c" stroke-width="2"/><path d="M${x - 30} ${y} l 8 -10 l 8 18 l 8 -18 l 8 18 l 8 -18 l 8 18 l 6 -10" fill="none" stroke="#c2410c" stroke-width="1.5"/></g>`;
  s += mito(480, 270, -15) + mito(170, 130, 20);
  // lysosome, peroxisome, ribosomes, centrosome
  s += `<circle cx="420" cy="320" r="16" fill="#86efac" stroke="#15803d" stroke-width="2"/>`;
  s += `<circle cx="230" cy="330" r="12" fill="#fde68a" stroke="#a16207" stroke-width="2"/>`;
  for (let i = 0; i < 6; i++) s += `<circle cx="${520 + (i % 3) * 10}" cy="${160 + Math.floor(i / 3) * 10}" r="3" fill="#111827"/>`;
  s += `<rect x="90" y="190" width="8" height="26" fill="#0f766e"/><rect x="100" y="210" width="26" height="8" fill="#0f766e"/>`;
  // labels
  s += label(300, 296, 'nucleus') + label(318, 228, 'nucleolus', 'middle', 11);
  s += label(440, 128, 'rough ER (with ribosomes)', 'start', 12);
  s += label(190, 300, 'Golgi apparatus', 'middle', 12);
  s += label(480, 306, 'mitochondrion', 'middle', 12);
  s += label(170, 100, 'mitochondrion', 'middle', 12);
  s += label(420, 352, 'lysosome', 'middle', 12);
  s += label(230, 362, 'peroxisome', 'middle', 12);
  s += label(530, 150, 'free ribosomes', 'middle', 12);
  s += label(110, 240, 'centrosome', 'middle', 12);
  s += label(320, 395, 'plasma membrane (outer edge) surrounds the cytoplasm', 'middle', 12);
  return `<svg viewBox="0 0 640 405" role="img" aria-label="Simplified animal cell with labeled organelles">${s}</svg>`;
}

function mitosis() {
  const stages = [
    { t: 'Prophase', draw: (x) => `<circle cx="${x}" cy="90" r="40" fill="#e0e7ff" stroke="#4338ca" stroke-dasharray="5 4"/>` + [[-12, -8], [10, 6], [-4, 14], [12, -14]].map(([dx, dy]) => `<path d="M${x + dx - 8} ${90 + dy - 6} l 16 12 M${x + dx + 8} ${90 + dy - 6} l -16 12" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>`).join('') },
    { t: 'Metaphase', draw: (x) => [ -24, -8, 8, 24 ].map((dy) => `<path d="M${x - 8} ${90 + dy - 6} l 16 12 M${x + 8} ${90 + dy - 6} l -16 12" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>`).join('') + `<path d="M${x - 50} 90 L${x} 66 M${x - 50} 90 L${x} 114 M${x + 50} 90 L${x} 66 M${x + 50} 90 L${x} 114" stroke="#9ca3af"/>` },
    { t: 'Anaphase', draw: (x) => [ -24, -8, 8, 24 ].map((dy) => `<path d="M${x - 24} ${90 + dy} l -10 -6 M${x - 24} ${90 + dy} l -10 6 M${x + 24} ${90 + dy} l 10 -6 M${x + 24} ${90 + dy} l 10 6" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>`).join('') + `<path d="M${x - 55} 90 L${x - 26} 70 M${x - 55} 90 L${x - 26} 110 M${x + 55} 90 L${x + 26} 70 M${x + 55} 90 L${x + 26} 110" stroke="#9ca3af"/>` },
    { t: 'Telophase + cytokinesis', draw: (x) => `<circle cx="${x - 28}" cy="90" r="26" fill="#e0e7ff" stroke="#4338ca"/><circle cx="${x + 28}" cy="90" r="26" fill="#e0e7ff" stroke="#4338ca"/>` },
  ];
  let s = '';
  stages.forEach((st, i) => {
    const x = 80 + i * 160;
    s += `<rect x="${x - 72}" y="20" width="144" height="140" rx="70" fill="#f0fdfa" stroke="#0f766e" stroke-width="2"/>`;
    s += st.draw(x);
    s += label(x, 184, st.t, 'middle', 13);
  });
  return `<svg viewBox="0 0 640 200" role="img" aria-label="The stages of mitosis">${s}</svg>`;
}

function dogma() {
  const box = (x, t, sub, fill) => `<rect x="${x}" y="40" width="150" height="70" rx="12" fill="${fill}" stroke="#374151"/>` + label(x + 75, 72, t, 'middle', 18) + label(x + 75, 94, sub, 'middle', 12);
  let s = `<defs><marker id="ah2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#374151"/></marker></defs>`;
  s += box(20, 'DNA', 'in the nucleus', '#c7d2fe') + box(245, 'mRNA', 'travels to ribosome', '#fbcfe8') + box(470, 'Protein', 'built at ribosome', '#bbf7d0');
  s += `<line x1="172" y1="75" x2="240" y2="75" stroke="#374151" stroke-width="3" marker-end="url(#ah2)"/>`;
  s += `<line x1="397" y1="75" x2="465" y2="75" stroke="#374151" stroke-width="3" marker-end="url(#ah2)"/>`;
  s += label(207, 132, 'transcription', 'middle', 13) + label(432, 132, 'translation', 'middle', 13);
  s += `<path d="M60 40 q 35 -36 70 0" fill="none" stroke="#374151" stroke-width="2" marker-end="url(#ah2)"/>` + label(95, 18, 'replication', 'middle', 12);
  return `<svg viewBox="0 0 640 145" role="img" aria-label="DNA is transcribed into mRNA, which is translated into protein">${s}</svg>`;
}


function epithelium() {
  // 2 rows (simple, stratified) x 3 columns (squamous, cuboidal, columnar)
  const shapes = { squamous: [40, 12], cuboidal: [26, 26], columnar: [18, 46] };
  const cols = ['squamous', 'cuboidal', 'columnar'];
  let s = '';
  cols.forEach((shape, ci) => {
    const x0 = 120 + ci * 175;
    s += label(x0 + 70, 24, shape[0].toUpperCase() + shape.slice(1), 'middle', 14);
    [0, 1].forEach((ri) => {
      const base = 150 + ri * 150; // y of basement membrane
      s += `<rect x="${x0}" y="${base}" width="140" height="6" fill="#a8a29e"/>`;
      const [w, h] = shapes[shape];
      const layers = ri === 0 ? 1 : 4;
      for (let L = 0; L < layers; L++) {
        // in stratified epithelium deeper layers are cuboidal-ish, the top layer has the named shape
        const top = L === layers - 1;
        const [cw, ch] = ri === 1 && !top ? [20, 18] : [w, h];
        const y = base - (ri === 1 && !top ? (L + 1) * ch : (ri === 1 ? 3 * 18 : 0) + ch);
        for (let x = x0; x + cw <= x0 + 140 + 0.1; x += cw) {
          s += `<rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="3" fill="${ri ? '#fbcfe8' : '#bfdbfe'}" stroke="#475569"/>`;
          s += `<ellipse cx="${x + cw / 2}" cy="${y + ch / 2}" rx="${Math.min(cw, ch) / 4}" ry="${Math.min(cw, ch) / 5}" fill="#4338ca"/>`;
        }
      }
    });
  });
  s += label(60, 135, 'SIMPLE', 'middle', 13) + label(60, 152, '(1 layer)', 'middle', 11);
  s += label(60, 285, 'STRATIFIED', 'middle', 13) + label(60, 302, '(many layers)', 'middle', 11);
  s += label(320, 330, 'Grey bar = basement membrane. Stratified types are named for the shape of the TOP layer.', 'middle', 12);
  return `<svg viewBox="0 0 660 340" role="img" aria-label="Epithelium classified by layers and cell shape">${s}</svg>`;
}


function skin() {
  let s = '';
  // layers
  s += `<rect x="40" y="40" width="440" height="50" fill="#fde68a" stroke="#a16207"/>`;
  for (let i = 0; i < 5; i++) s += `<line x1="40" y1="${48 + i * 9}" x2="480" y2="${48 + i * 9}" stroke="#d97706" stroke-width="0.8"/>`;
  s += `<path d="M40 90 ${Array.from({ length: 11 }, (_, i) => `Q ${60 + i * 40} 108 ${80 + i * 40} 90`).join(' ')}" fill="#fecdd3" stroke="#be123c"/>`;
  s += `<rect x="40" y="96" width="440" height="134" fill="#fecdd3"/>`;
  s += `<rect x="40" y="230" width="440" height="80" fill="#fef3c7" stroke="#ca8a04"/>`;
  for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) s += `<circle cx="${70 + i * 48 + j * 20}" cy="${252 + j * 34}" r="15" fill="#fde68a" stroke="#ca8a04"/>`;
  // hair follicle + shaft + sebaceous + arrector
  s += `<path d="M150 210 Q150 120 160 60 L166 60 Q160 120 168 210 Z" fill="#78350f"/>`;
  s += `<line x1="163" y1="62" x2="175" y2="10" stroke="#78350f" stroke-width="4"/>`;
  s += `<ellipse cx="185" cy="130" rx="14" ry="10" fill="#fef08a" stroke="#a16207"/>`;
  s += `<line x1="162" y1="160" x2="215" y2="110" stroke="#dc2626" stroke-width="4"/>`;
  s += `<ellipse cx="159" cy="212" rx="14" ry="10" fill="#78350f"/>`;
  // sweat gland
  s += `<path d="M330 40 L330 120 Q 318 180 340 200 q 20 10 10 -12 q -10 -14 6 -18 q 14 6 4 22" fill="none" stroke="#2563eb" stroke-width="4"/>`;
  // vessels
  s += `<path d="M40 215 C 150 200 300 230 480 210" stroke="#dc2626" stroke-width="5" fill="none"/>`;
  s += `<path d="M40 222 C 150 212 300 238 480 220" stroke="#2563eb" stroke-width="5" fill="none"/>`;
  // labels
  const L = (y, t, sub) => label(492, y, t, 'start', 13) + (sub ? label(492, y + 15, sub, 'start', 11) : '');
  s += L(62, 'Epidermis', '(stratified squamous)');
  s += L(150, 'Dermis', '(papillary + reticular)');
  s += L(268, 'Hypodermis', '(fat, not true skin)');
  s += label(120, 22, 'hair shaft', 'middle', 11) + label(215, 135, 'sebaceous gland', 'start', 11);
  s += label(222, 104, 'arrector pili', 'start', 11) + label(126, 230, 'hair bulb', 'middle', 11);
  s += label(372, 170, 'sweat gland', 'start', 11) + label(260, 32, 'sweat pore', 'middle', 11) + line(272, 34, 326, 42);
  s += label(420, 200, 'blood vessels', 'middle', 11);
  return `<svg viewBox="0 0 640 320" role="img" aria-label="Cross-section of the skin">${s}</svg>`;
}

function ruleOfNines() {
  const body = (cx) => `
    <circle cx="${cx}" cy="45" r="25" fill="#fde68a" stroke="#92400e"/>
    <rect x="${cx - 40}" y="75" width="80" height="120" rx="14" fill="#fed7aa" stroke="#92400e"/>
    <rect x="${cx - 70}" y="80" width="26" height="115" rx="12" fill="#bfdbfe" stroke="#1e40af"/>
    <rect x="${cx + 44}" y="80" width="26" height="115" rx="12" fill="#bfdbfe" stroke="#1e40af"/>
    <rect x="${cx - 38}" y="200" width="34" height="140" rx="14" fill="#bbf7d0" stroke="#166534"/>
    <rect x="${cx + 4}" y="200" width="34" height="140" rx="14" fill="#bbf7d0" stroke="#166534"/>`;
  let s = body(170) + body(470);
  s += label(170, 50, '4.5%') + label(470, 50, '4.5%');
  s += label(170, 140, '18%', 'middle', 16) + label(470, 140, '18%', 'middle', 16);
  s += label(113, 140, '4.5', 'middle', 11) + label(227, 140, '4.5', 'middle', 11) + label(413, 140, '4.5', 'middle', 11) + label(527, 140, '4.5', 'middle', 11);
  s += label(149, 275, '9%', 'middle', 12) + label(191, 275, '9%', 'middle', 12) + label(449, 275, '9%', 'middle', 12) + label(491, 275, '9%', 'middle', 12);
  s += label(170, 198, '1%', 'middle', 10);
  s += label(170, 370, 'FRONT', 'middle', 14) + label(470, 370, 'BACK', 'middle', 14);
  s += label(320, 395, 'Totals: head 9, each arm 9, each leg 18, front trunk 18, back trunk 18, perineum 1 = 100%', 'middle', 12);
  return `<svg viewBox="0 0 640 405" role="img" aria-label="Rule of nines for estimating burn size in adults">${s}</svg>`;
}

export const FIGURES = {
  membrane: { svg: membrane(), caption: 'The plasma membrane: a phospholipid bilayer with proteins, cholesterol and sugar chains (glycocalyx). Original diagram.' },
  tonicity: { svg: tonicity(), caption: 'What happens to a red blood cell in solutions of different tonicity. Arrows show net water movement. Original diagram.' },
  cell: { svg: cell(), caption: 'A simplified animal cell. Not to scale. Original diagram.' },
  mitosis: { svg: mitosis(), caption: 'Mitosis in four stages (red Xs are duplicated chromosomes, grey lines are spindle fibers). Original diagram.' },
  epithelium: { svg: epithelium(), caption: 'Epithelium is named by number of layers (simple or stratified) and cell shape (squamous, cuboidal, columnar). Original diagram.' },
  skin: { svg: skin(), caption: 'Cross-section of skin: epidermis, dermis with hair follicle, glands and vessels, and the hypodermis. Original diagram, not to scale.' },
  ruleOfNines: { svg: ruleOfNines(), caption: 'Rule of nines (adults). Each arm is 9% total (4.5% front, 4.5% back); each leg is 18% total (9% front, 9% back). Original diagram.' },
  dogma: { svg: dogma(), caption: 'The "central dogma": DNA makes RNA makes protein. Original diagram.' },
};
