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

function longBone() {
  let s = '';
  // epiphyses + shaft outline (vertical femur-like bone)
  s += `<path d="M120 30 C 60 30 60 110 120 120 L 140 120 L 140 360 L 120 360 C 60 370 60 450 120 450 L 220 450 C 280 450 280 370 220 360 L 200 360 L 200 120 L 220 120 C 280 110 280 30 220 30 Z" fill="#f5f5f4" stroke="#57534e" stroke-width="2"/>`;
  // spongy bone in epiphyses
  for (let i = 0; i < 26; i++) {
    const x = 95 + (i % 7) * 25, y = 45 + Math.floor(i / 7) * 18;
    s += `<circle cx="${x}" cy="${y}" r="6" fill="#fecaca" stroke="#b91c1c" stroke-width="0.8"/>`;
    s += `<circle cx="${x}" cy="${y + 343}" r="6" fill="#fecaca" stroke="#b91c1c" stroke-width="0.8"/>`;
  }
  // articular cartilage caps
  s += `<path d="M95 38 C 120 18 220 18 245 38" fill="none" stroke="#60a5fa" stroke-width="7"/>`;
  s += `<path d="M95 442 C 120 462 220 462 245 442" fill="none" stroke="#60a5fa" stroke-width="7"/>`;
  // epiphyseal lines
  s += `<line x1="92" y1="112" x2="248" y2="112" stroke="#a16207" stroke-width="3" stroke-dasharray="6 4"/>`;
  // medullary cavity with yellow marrow
  s += `<rect x="152" y="130" width="36" height="220" rx="10" fill="#fef08a" stroke="#ca8a04"/>`;
  // periosteum
  s += `<line x1="137" y1="130" x2="137" y2="350" stroke="#7c3aed" stroke-width="2"/>`;
  s += `<line x1="203" y1="130" x2="203" y2="350" stroke="#7c3aed" stroke-width="2"/>`;
  // nutrient artery
  s += `<path d="M260 250 L 200 245 L 172 240" stroke="#dc2626" stroke-width="3" fill="none"/>`;
  const R = (y, t, x2, y2) => label(300, y, t, 'start', 13) + line(296, y - 4, x2, y2);
  s += R(28, 'Articular cartilage', 240, 30);
  s += R(70, 'Spongy bone (red marrow)', 235, 70);
  s += R(110, 'Epiphyseal line', 248, 112);
  s += R(160, 'Compact bone', 198, 165);
  s += R(195, 'Periosteum', 205, 200);
  s += R(230, 'Medullary cavity (yellow marrow)', 185, 220);
  s += R(270, 'Nutrient artery', 262, 250);
  s += label(40, 80, 'Proximal', 'middle', 12) + label(40, 96, 'epiphysis', 'middle', 12);
  s += label(40, 240, 'Diaphysis', 'middle', 12) + label(40, 256, '(shaft)', 'middle', 12);
  s += label(40, 400, 'Distal', 'middle', 12) + label(40, 416, 'epiphysis', 'middle', 12);
  return `<svg viewBox="0 0 560 470" role="img" aria-label="Parts of a long bone">${s}</svg>`;
}

function spine() {
  let s = '';
  const regions = [
    { n: 7, h: 14, color: '#bfdbfe', stroke: '#1d4ed8', name: 'Cervical (C1 to C7)', curve: 'lordotic (curves forward)', dir: -1 },
    { n: 12, h: 17, color: '#bbf7d0', stroke: '#15803d', name: 'Thoracic (T1 to T12)', curve: 'kyphotic (curves back)', dir: 1 },
    { n: 5, h: 24, color: '#fde68a', stroke: '#a16207', name: 'Lumbar (L1 to L5)', curve: 'lordotic (curves forward)', dir: -1 },
  ];
  let y = 30;
  for (const r of regions) {
    const y0 = y, span = r.n * r.h;
    for (let i = 0; i < r.n; i++) {
      const x = 230 + r.dir * 30 * Math.sin(Math.PI * (i + 0.5) / r.n);
      s += `<rect x="${(x - 28).toFixed(1)}" y="${y}" width="56" height="${r.h - 3}" rx="4" fill="${r.color}" stroke="${r.stroke}"/>`;
      y += r.h;
    }
    s += label(340, y0 + span / 2, r.name, 'start', 13) + label(340, y0 + span / 2 + 16, r.curve, 'start', 11);
  }
  // sacrum and coccyx, angled backward (kyphotic)
  s += `<path d="M198 ${y} L 262 ${y} L 268 ${y + 66} L 248 ${y + 72} Z" fill="#fecaca" stroke="#b91c1c"/>`;
  s += `<path d="M250 ${y + 76} L 264 ${y + 72} L 262 ${y + 94} L 256 ${y + 94} Z" fill="#e9d5ff" stroke="#7e22ce"/>`;
  s += label(340, y + 35, 'Sacrum (5 fused)', 'start', 13) + label(340, y + 51, 'kyphotic (curves back)', 'start', 11);
  s += label(340, y + 90, 'Coccyx (3 to 5 fused)', 'start', 13);
  s += `<line x1="150" y1="18" x2="100" y2="18" stroke="#374151" stroke-width="2" marker-end="url(#sp-arrow)"/>`;
  s += `<defs><marker id="sp-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#374151"/></marker></defs>`;
  s += label(92, 22, 'Front', 'end', 11) + label(160, 22, 'Back', 'start', 11);
  s += label(300, y + 122, 'Primary curves (thoracic, sacral) are present at birth.', 'middle', 11);
  s += label(300, y + 138, 'Secondary curves (cervical, lumbar) form as a baby lifts its head and walks.', 'middle', 11);
  return `<svg viewBox="0 0 600 ${y + 150}" role="img" aria-label="Vertebral column regions and curves, side view, front to the left">${s}</svg>`;
}

function upperLimb() {
  let s = '';
  const bone = (x1, y1, x2, y2, w, fill = '#f5f5f4') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#57534e" stroke-width="${w + 3}" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${fill}" stroke-width="${w}" stroke-linecap="round"/>`;
  s += bone(60, 40, 190, 55, 12, '#bfdbfe'); // clavicle
  s += `<path d="M170 50 L 230 60 L 215 170 Z" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>`; // scapula
  s += bone(205, 70, 205, 240, 18, '#fde68a'); // humerus
  s += bone(195, 255, 185, 395, 10, '#fecaca'); // radius (lateral, thumb side)
  s += bone(218, 255, 228, 395, 10, '#e9d5ff'); // ulna
  // carpals
  for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) s += `<rect x="${178 + i * 14}" y="${405 + j * 14}" width="12" height="12" rx="3" fill="#fed7aa" stroke="#9a3412"/>`;
  // metacarpals and phalanges
  for (let f = 0; f < 5; f++) {
    const x = 172 + f * 15;
    s += bone(x + (f === 0 ? -6 : 0), 437, x + (f === 0 ? -18 : 0), 480, 5);
    s += bone(x + (f === 0 ? -20 : 0), 487, x + (f === 0 ? -28 : 0), 515, 4);
    if (f > 0) s += bone(x, 522, x, 540, 3);
  }
  const R = (x, y, t, x2, y2, a = 'start') => label(x, y, t, a, 13) + line(a === 'start' ? x - 4 : x + 4, y - 4, x2, y2);
  s += R(50, 40, 'Clavicle', 90, 50, 'end');
  s += R(300, 110, 'Scapula', 222, 110);
  s += R(300, 170, 'Humerus', 212, 170);
  s += R(170, 330, 'Radius (thumb side)', 186, 330, 'end');
  s += R(300, 330, 'Ulna (pinky side)', 228, 330);
  s += R(300, 418, 'Carpals (8)', 236, 415);
  s += R(300, 465, 'Metacarpals (5)', 232, 465);
  s += R(300, 515, 'Phalanges (14)', 232, 520);
  return `<svg viewBox="-60 0 540 560" role="img" aria-label="Bones of the pectoral girdle and upper limb">${s}</svg>`;
}

function pelvis() {
  const one = (cx, female) => {
    const w = female ? 1.12 : 0.95;
    let p = '';
    p += `<path d="M${cx - 120 * w} 70 C ${cx - 140 * w} 20 ${cx - 40} 20 ${cx - 25} 70 L ${cx - 25} 130 L ${cx + 25} 130 L ${cx + 25} 70 C ${cx + 40} 20 ${cx + 140 * w} 20 ${cx + 120 * w} 70 C ${cx + 110 * w} 130 ${cx + 90} 170 ${cx + 70} 200 L ${cx + (female ? 30 : 14)} 230 L ${cx - (female ? 30 : 14)} 230 L ${cx - 70} 200 C ${cx - 90} 170 ${cx - 110 * w} 130 ${cx - 120 * w} 70 Z" fill="#f5f5f4" stroke="#57534e" stroke-width="2"/>`;
    // sacrum
    p += `<path d="M${cx - 25} 70 L ${cx + 25} 70 L ${cx + 12} 140 L ${cx - 12} 140 Z" fill="#fecaca" stroke="#b91c1c"/>`;
    // inlet
    p += female ? `<ellipse cx="${cx}" cy="140" rx="55" ry="40" fill="#fff" stroke="#2563eb" stroke-width="2"/>`
      : `<path d="M${cx} 175 C ${cx - 60} 150 ${cx - 50} 100 ${cx} 115 C ${cx + 50} 100 ${cx + 60} 150 ${cx} 175 Z" fill="#fff" stroke="#2563eb" stroke-width="2"/>`;
    // acetabula
    p += `<circle cx="${cx - 85}" cy="175" r="16" fill="#e7e5e4" stroke="#57534e"/><circle cx="${cx + 85}" cy="175" r="16" fill="#e7e5e4" stroke="#57534e"/>`;
    // subpubic angle
    const spread = female ? 48 : 24;
    p += `<path d="M${cx - spread} 275 L ${cx} 232 L ${cx + spread} 275" fill="none" stroke="#dc2626" stroke-width="3"/>`;
    p += label(cx, 300, female ? 'Wide subpubic angle (about 90+ degrees)' : 'Narrow subpubic angle (under 70 degrees)', 'middle', 11);
    p += label(cx, 325, female ? 'FEMALE: oval inlet, flared ilia' : 'MALE: heart-shaped inlet, taller ilia', 'middle', 13);
    return p;
  };
  let s = one(160, false) + one(480, true);
  s += label(320, 18, 'Anterior view. Blue = pelvic inlet (pelvic brim). Pink = sacrum. Grey circles = acetabula.', 'middle', 11);
  return `<svg viewBox="0 0 640 340" role="img" aria-label="Male and female pelvis compared">${s}</svg>`;
}

function synovialJoint() {
  let s = '';
  // bones
  s += `<path d="M150 20 L 290 20 L 290 120 C 290 160 150 160 150 120 Z" fill="#f5f5f4" stroke="#57534e" stroke-width="2"/>`;
  s += `<path d="M150 300 L 290 300 L 290 210 C 290 175 150 175 150 210 Z" fill="#f5f5f4" stroke="#57534e" stroke-width="2"/>`;
  // articular cartilage
  s += `<path d="M152 122 C 155 158 285 158 288 122" fill="none" stroke="#60a5fa" stroke-width="8"/>`;
  s += `<path d="M152 208 C 155 178 285 178 288 208" fill="none" stroke="#60a5fa" stroke-width="8"/>`;
  // capsule: fibrous outer + synovial membrane inner
  s += `<path d="M135 90 C 110 165 110 165 135 240" fill="none" stroke="#7c2d12" stroke-width="7"/>`;
  s += `<path d="M305 90 C 330 165 330 165 305 240" fill="none" stroke="#7c2d12" stroke-width="7"/>`;
  s += `<path d="M144 95 C 122 165 122 165 144 235" fill="none" stroke="#f472b6" stroke-width="3"/>`;
  s += `<path d="M296 95 C 318 165 318 165 296 235" fill="none" stroke="#f472b6" stroke-width="3"/>`;
  // joint cavity fluid
  s += `<path d="M160 150 C 200 170 240 170 280 150 C 300 160 300 175 280 185 C 240 172 200 172 160 185 C 140 175 140 160 160 150 Z" fill="#bae6fd" opacity="0.8"/>`;
  // ligament
  s += `<line x1="120" y1="70" x2="120" y2="260" stroke="#a3a3a3" stroke-width="6"/>`;
  const R = (y, t, x2, y2) => label(360, y, t, 'start', 13) + line(356, y - 4, x2, y2);
  s += R(40, 'Bone', 290, 50);
  s += R(110, 'Articular cartilage (hyaline)', 286, 132);
  s += R(160, 'Joint cavity with synovial fluid', 285, 165);
  s += R(205, 'Synovial membrane', 312, 200);
  s += R(250, 'Fibrous capsule', 318, 225);
  s += label(100, 166, 'Ligament', 'end', 12) + line(104, 162, 117, 162);
  return `<svg viewBox="0 0 600 320" role="img" aria-label="Structure of a typical synovial joint">${s}</svg>`;
}

function muscleLevels() {
  let s = '';
  // whole muscle (spindle) with tendon
  s += `<path d="M20 120 L 50 120 C 70 60 180 60 200 120 C 180 180 70 180 50 120 Z" fill="#fca5a5" stroke="#991b1b" stroke-width="2"/>`;
  s += `<line x1="200" y1="120" x2="230" y2="120" stroke="#e5e7eb" stroke-width="8"/>`;
  s += label(120, 30, 'Muscle', 'middle', 13) + label(120, 46, '(epimysium)', 'middle', 11);
  s += label(215, 150, 'tendon', 'middle', 11);
  // fascicle cross-section
  s += `<circle cx="320" cy="120" r="55" fill="#fecaca" stroke="#991b1b" stroke-width="2"/>`;
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    s += `<circle cx="${320 + 30 * Math.cos(a)}" cy="${120 + 30 * Math.sin(a)}" r="14" fill="#f87171" stroke="#7f1d1d"/>`;
  }
  s += `<circle cx="320" cy="120" r="14" fill="#f87171" stroke="#7f1d1d"/>`;
  s += label(320, 30, 'Fascicles', 'middle', 13) + label(320, 46, '(perimysium)', 'middle', 11);
  // fiber
  s += `<rect x="410" y="95" width="120" height="50" rx="25" fill="#fca5a5" stroke="#991b1b" stroke-width="2"/>`;
  for (let i = 0; i < 4; i++) s += `<ellipse cx="${430 + i * 28}" cy="98" rx="7" ry="3" fill="#1e3a8a"/>`;
  for (let i = 0; i < 4; i++) s += `<line x1="${418}" y1="${108 + i * 9}" x2="${522}" y2="${108 + i * 9}" stroke="#7f1d1d" stroke-width="2" stroke-dasharray="4 3"/>`;
  s += label(470, 30, 'Muscle fiber', 'middle', 13) + label(470, 46, '(one cell; endomysium)', 'middle', 11);
  s += label(470, 170, 'many nuclei at edge', 'middle', 11);
  // myofibril
  s += `<rect x="560" y="105" width="140" height="30" fill="#fee2e2" stroke="#991b1b"/>`;
  for (let i = 0; i < 4; i++) { s += `<rect x="${566 + i * 34}" y="105" width="18" height="30" fill="#b91c1c" opacity="0.65"/>`; }
  for (let i = 0; i <= 4; i++) s += `<line x1="${560 + i * 34 + (i ? 0 : 0)}" y1="100" x2="${560 + i * 34}" y2="140" stroke="#111827" stroke-width="1.5"/>`;
  s += label(630, 30, 'Myofibril', 'middle', 13) + label(630, 46, '(chain of sarcomeres)', 'middle', 11);
  s += label(630, 160, 'dark A bands, light I bands', 'middle', 11);
  // arrows
  for (const x of [245, 385, 540]) s += `<path d="M${x} 120 l 14 0 m -6 -6 l 6 6 l -6 6" stroke="#374151" stroke-width="2" fill="none"/>`;
  return `<svg viewBox="0 0 720 190" role="img" aria-label="Levels of skeletal muscle organization from whole muscle to myofibril">${s}</svg>`;
}

function sarcomere() {
  let s = '';
  const top = 60, bot = 200;
  const draw = (x0, w, y0, mid, title) => {
    let p = '';
    const h = 110;
    // thin filaments from each Z
    const thinLen = w * 0.38 + (mid ? w * 0.08 : 0);
    for (let r = 0; r < 4; r++) {
      const y = y0 + 15 + r * 26;
      p += `<line x1="${x0}" y1="${y}" x2="${x0 + thinLen}" y2="${y}" stroke="#2563eb" stroke-width="3"/>`;
      p += `<line x1="${x0 + w}" y1="${y}" x2="${x0 + w - thinLen}" y2="${y}" stroke="#2563eb" stroke-width="3"/>`;
      if (r < 3) {
        const yt = y + 13; const thick = 150;
        p += `<line x1="${x0 + w / 2 - thick / 2}" y1="${yt}" x2="${x0 + w / 2 + thick / 2}" y2="${yt}" stroke="#dc2626" stroke-width="7"/>`;
        for (let k = 0; k < 6; k++) {
          const hx = x0 + w / 2 - thick / 2 + 8 + k * 11; const hx2 = x0 + w / 2 + thick / 2 - 8 - k * 11;
          p += `<line x1="${hx}" y1="${yt - 3}" x2="${hx - 5}" y2="${yt - 8}" stroke="#dc2626" stroke-width="2"/><line x1="${hx2}" y1="${yt - 3}" x2="${hx2 + 5}" y2="${yt - 8}" stroke="#dc2626" stroke-width="2"/>`;
        }
      }
    }
    p += `<line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 + h}" stroke="#111827" stroke-width="4"/>`;
    p += `<line x1="${x0 + w}" y1="${y0}" x2="${x0 + w}" y2="${y0 + h}" stroke="#111827" stroke-width="4"/>`;
    p += `<line x1="${x0 + w / 2}" y1="${y0 + 5}" x2="${x0 + w / 2}" y2="${y0 + h - 5}" stroke="#6b7280" stroke-width="1.5" stroke-dasharray="3 3"/>`;
    p += label(x0 - 30, y0 + 60, title, 'end', 13);
    return p;
  };
  s += draw(140, 360, top - 40, false, 'Relaxed');
  s += draw(190, 260, bot - 20, true, 'Contracted');
  // band labels for relaxed
  const y = 145;
  s += `<line x1="245" y1="${y}" x2="395" y2="${y}" stroke="#111827" stroke-width="1.5"/>` + label(320, y + 15, 'A band (thick filament length, unchanged)', 'middle', 11);
  s += `<line x1="140" y1="${y - 128}" x2="245" y2="${y - 128}" stroke="#111827" stroke-width="1.5"/>` + label(192, y - 132, 'I band', 'middle', 11);
  s += label(320, y - 132, 'H zone', 'middle', 11) + `<line x1="277" y1="${y - 128}" x2="363" y2="${y - 128}" stroke="#111827" stroke-width="1.5"/>`;
  s += label(190, 312, 'Z disc', 'middle', 11) + label(320, 312, 'M line', 'middle', 11) + label(450, 312, 'Z disc', 'middle', 11);
  s += label(540, 230, 'I bands and H zone shrink;', 'start', 11) + label(540, 246, 'Z discs move closer;', 'start', 11) + label(540, 262, 'A band stays the same.', 'start', 11);
  s += label(620, 40, 'Blue: thin (actin)', 'middle', 11) + label(620, 56, 'Red: thick (myosin)', 'middle', 11);
  return `<svg viewBox="0 0 720 320" role="img" aria-label="Sarcomere relaxed and contracted showing bands">${s}</svg>`;
}

function nmj() {
  let s = '';
  // axon terminal
  s += `<path d="M40 20 L 160 20 L 160 50 C 260 50 280 70 280 110 C 280 150 230 160 170 160 C 110 160 60 150 60 110 C 60 80 80 60 120 55 L 40 55 Z" fill="#ddd6fe" stroke="#5b21b6" stroke-width="2"/>`;
  for (let i = 0; i < 9; i++) s += `<circle cx="${110 + (i % 5) * 30}" cy="${90 + Math.floor(i / 5) * 30}" r="10" fill="#fff" stroke="#7c3aed"/>`;
  for (let i = 0; i < 9; i++) s += `<circle cx="${110 + (i % 5) * 30}" cy="${90 + Math.floor(i / 5) * 30}" r="3" fill="#7c3aed"/>`;
  // ACh in cleft
  for (let i = 0; i < 14; i++) s += `<circle cx="${80 + i * 14}" cy="${176 + (i % 2) * 6}" r="3" fill="#7c3aed"/>`;
  // muscle membrane with junctional folds
  let path = 'M20 200';
  for (let i = 0; i < 6; i++) path += ` L ${50 + i * 40} 200 L ${60 + i * 40} 240 L ${70 + i * 40} 200`;
  path += ' L 320 200 L 320 300 L 20 300 Z';
  s += `<path d="${path}" fill="#fecaca" stroke="#991b1b" stroke-width="2"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${44 + i * 40}" y="194" width="10" height="8" fill="#16a34a"/>`;
  s += `<rect x="290" y="186" width="24" height="10" fill="#f59e0b"/>`;
  const R = (y, t, x2, y2) => label(350, y, t, 'start', 13) + line(346, y - 4, x2, y2);
  s += R(40, 'Motor neuron axon terminal', 160, 40);
  s += R(100, 'Synaptic vesicles with ACh', 240, 100);
  s += R(160, 'Synaptic cleft (ACh diffusing)', 260, 178);
  s += R(205, 'ACh receptors (Na+ channels)', 54, 196);
  s += R(235, 'Acetylcholinesterase', 312, 192);
  s += R(275, 'Motor end plate (muscle fiber)', 280, 270);
  return `<svg viewBox="0 0 640 310" role="img" aria-label="Neuromuscular junction">${s}</svg>`;
}

function smoothMuscle() {
  const cell = (cx, cy, rx, color) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="14" fill="${color}" stroke="#9d174d"/><ellipse cx="${cx}" cy="${cy}" rx="10" ry="4" fill="#1e3a8a"/>`;
  let s = '';
  s += label(150, 22, 'Relaxed', 'middle', 13) + label(480, 22, 'Contracted', 'middle', 13);
  for (let i = 0; i < 3; i++) s += cell(150, 60 + i * 34, 110, '#fbcfe8');
  for (let i = 0; i < 3; i++) s += `<path d="M${410} ${52 + i * 34} C 440 ${32 + i * 34} 520 ${72 + i * 34} 550 ${52 + i * 34} L 550 ${70 + i * 34} C 520 ${90 + i * 34} 440 ${50 + i * 34} 410 ${70 + i * 34} Z" fill="#f9a8d4" stroke="#9d174d"/><ellipse cx="480" cy="${61 + i * 34}" rx="8" ry="5" fill="#1e3a8a"/>`;
  // dense bodies and filaments in an enlarged cell
  s += `<ellipse cx="320" cy="215" rx="260" ry="45" fill="#fdf2f8" stroke="#9d174d" stroke-width="2"/>`;
  const dots = [[150, 200], [230, 235], [300, 190], [380, 240], [450, 205], [520, 225], [110, 225], [260, 200], [410, 195]];
  for (let i = 0; i < dots.length - 1; i++) s += `<line x1="${dots[i][0]}" y1="${dots[i][1]}" x2="${dots[i + 1][0]}" y2="${dots[i + 1][1]}" stroke="#2563eb" stroke-width="2"/>`;
  for (const [x, y] of dots) s += `<circle cx="${x}" cy="${y}" r="6" fill="#111827"/>`;
  s += `<ellipse cx="330" cy="215" rx="26" ry="9" fill="#1e3a8a"/>`;
  s += label(320, 285, 'Enlarged: filaments run diagonally between dense bodies (black dots), so the cell twists as it contracts.', 'middle', 11);
  s += label(320, 160, 'Spindle-shaped cells, one central nucleus, no striations', 'middle', 11);
  return `<svg viewBox="0 0 640 300" role="img" aria-label="Smooth muscle cells relaxed and contracted, with dense bodies">${s}</svg>`;
}

function injectionSites() {
  let s = '';
  // deltoid panel
  s += `<rect x="20" y="40" width="190" height="300" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>`;
  s += `<path d="M60 70 C 60 60 160 60 175 80 L 175 320 L 85 320 L 85 110 C 70 100 60 85 60 70 Z" fill="#fde68a" stroke="#92400e"/>`;
  s += `<path d="M80 92 C 110 80 160 85 172 100 L 150 190 L 105 190 Z" fill="#fca5a5" stroke="#991b1b"/>`;
  s += `<circle cx="125" cy="74" r="5" fill="#111827"/>` + label(150, 64, 'acromion', 'start', 10);
  s += `<line x1="100" y1="80" x2="100" y2="125" stroke="#374151" stroke-dasharray="3 3"/>` + label(56, 108, '2 to 3', 'middle', 10) + label(56, 120, 'fingers', 'middle', 10);
  s += `<circle cx="127" cy="138" r="7" fill="#16a34a"/>`;
  s += label(115, 30, 'Deltoid', 'middle', 14);
  s += label(115, 210, 'Inject in the center', 'middle', 11) + label(115, 224, 'of the muscle, above', 'middle', 11) + label(115, 238, 'the armpit level', 'middle', 11);
  // ventrogluteal panel
  s += `<rect x="225" y="40" width="190" height="300" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>`;
  s += `<path d="M250 80 C 300 60 380 60 395 120 L 380 320 L 270 320 L 255 160 Z" fill="#fde68a" stroke="#92400e"/>`;
  s += `<path d="M262 100 C 300 80 360 80 385 110" fill="none" stroke="#7c2d12" stroke-width="3"/>` + label(320, 76, 'iliac crest', 'middle', 10);
  s += `<circle cx="372" cy="118" r="6" fill="#111827"/>` + label(392, 140, 'ASIS', 'end', 10);
  s += `<circle cx="300" cy="230" r="10" fill="#111827"/>` + label(300, 256, 'greater trochanter', 'middle', 10);
  s += `<line x1="300" y1="230" x2="370" y2="122" stroke="#2563eb" stroke-width="4"/>`;
  s += `<line x1="300" y1="230" x2="318" y2="98" stroke="#2563eb" stroke-width="4"/>`;
  s += `<circle cx="333" cy="145" r="7" fill="#16a34a"/>`;
  s += label(320, 30, 'Ventrogluteal', 'middle', 14);
  s += label(320, 285, 'Palm on trochanter, index', 'middle', 11) + label(320, 299, 'on ASIS, middle finger', 'middle', 11) + label(320, 313, 'on crest; inject in the V', 'middle', 11);
  // vastus lateralis panel
  s += `<rect x="430" y="40" width="190" height="300" rx="14" fill="#f8fafc" stroke="#cbd5e1"/>`;
  s += `<path d="M470 60 L 580 60 L 565 320 L 495 320 Z" fill="#fde68a" stroke="#92400e"/>`;
  s += `<line x1="465" y1="135" x2="590" y2="135" stroke="#374151" stroke-dasharray="4 3"/>` + `<line x1="465" y1="245" x2="590" y2="245" stroke="#374151" stroke-dasharray="4 3"/>`;
  s += `<rect x="540" y="135" width="30" height="110" fill="#fca5a5" opacity="0.8"/>`;
  s += `<circle cx="555" cy="190" r="7" fill="#16a34a"/>`;
  s += label(525, 30, 'Vastus lateralis', 'middle', 14);
  s += label(525, 90, 'greater trochanter', 'middle', 10) + label(525, 300, 'knee', 'middle', 10);
  s += label(500, 195, 'middle', 'middle', 10) + label(500, 207, 'third,', 'middle', 10) + label(500, 219, 'outer side', 'middle', 10);
  s += label(320, 360, 'Green dot = injection spot. Dorsogluteal (upper outer buttock) is no longer recommended.', 'middle', 11);
  return `<svg viewBox="0 0 640 372" role="img" aria-label="Intramuscular injection sites: deltoid, ventrogluteal and vastus lateralis">${s}</svg>`;
}

function neuron() {
  let s = '';
  // dendrites
  const dend = [[60, 60], [40, 120], [60, 190], [110, 40], [110, 210]];
  for (const [x, y] of dend) s += `<path d="M130 125 Q ${(x + 130) / 2} ${(y + 125) / 2 + 10} ${x} ${y}" stroke="#7c3aed" stroke-width="5" fill="none"/>` + `<path d="M${x} ${y} l -14 -8 M${x} ${y} l -10 12" stroke="#7c3aed" stroke-width="3"/>`;
  s += `<circle cx="140" cy="125" r="38" fill="#ddd6fe" stroke="#5b21b6" stroke-width="2"/>`;
  s += `<circle cx="140" cy="125" r="13" fill="#5b21b6"/>`;
  s += `<path d="M176 115 L 200 120 L 200 130 L 176 135 Z" fill="#c4b5fd"/>`;
  // axon with myelin
  s += `<line x1="200" y1="125" x2="600" y2="125" stroke="#5b21b6" stroke-width="5"/>`;
  for (let i = 0; i < 6; i++) s += `<rect x="${222 + i * 60}" y="111" width="48" height="28" rx="12" fill="#fef3c7" stroke="#b45309"/>`;
  // terminals
  for (const dy of [-40, 0, 40]) s += `<path d="M600 125 Q 625 ${125 + dy / 2} 650 ${125 + dy}" stroke="#5b21b6" stroke-width="4" fill="none"/><circle cx="654" cy="${125 + dy}" r="8" fill="#a78bfa" stroke="#5b21b6"/>`;
  s += `<path d="M300 175 l 160 0 m -10 -6 l 10 6 l -10 6" stroke="#dc2626" stroke-width="2.5" fill="none"/>` + label(380, 195, 'direction of impulse', 'middle', 11);
  s += label(60, 28, 'Dendrites', 'middle', 13) + label(185, 180, 'Cell body', 'start', 13) + label(185, 195, '(soma, nucleus)', 'start', 11);
  s += label(200, 95, 'Axon hillock', 'middle', 11) + line(200, 98, 196, 118);
  s += label(276, 95, 'Myelin sheath', 'middle', 12) + line(276, 98, 270, 111);
  s += label(363, 95, 'Node of Ranvier', 'middle', 12) + line(363, 98, 366, 120);
  s += label(500, 95, 'Axon', 'middle', 13);
  s += label(655, 28, 'Axon', 'middle', 12) + label(655, 43, 'terminals', 'middle', 12);
  return `<svg viewBox="0 0 700 215" role="img" aria-label="Parts of a multipolar neuron">${s}</svg>`;
}

function actionPotential() {
  let s = '';
  const X = (ms) => 80 + ms * 100, Y = (mv) => 230 - (mv + 90) * 1.8;
  // axes
  s += `<line x1="80" y1="20" x2="80" y2="240" stroke="#374151"/><line x1="80" y1="240" x2="620" y2="240" stroke="#374151"/>`;
  for (const mv of [30, 0, -55, -70, -90]) s += label(72, Y(mv) + 4, `${mv}`, 'end', 11) + `<line x1="78" y1="${Y(mv)}" x2="620" y2="${Y(mv)}" stroke="#e5e7eb" stroke-dasharray="${mv === -55 ? '6 4' : '2 4'}"/>`;
  s += label(30, 130, 'mV', 'middle', 12) + label(350, 262, 'Time (milliseconds)', 'middle', 12);
  const pts = [[0, -70], [0.8, -70], [1.2, -55], [1.5, 0], [1.8, 30], [2.1, 0], [2.6, -70], [3.0, -82], [3.8, -76], [4.6, -70], [5.4, -70]];
  s += `<polyline points="${pts.map(([t, v]) => `${X(t)},${Y(v)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>`;
  s += label(X(0.4), Y(-70) - 8, 'Resting', 'middle', 11);
  s += label(X(1.2) - 6, Y(-55) - 6, 'Threshold', 'end', 11);
  s += label(X(1.4) - 6, Y(5), 'Depolarization', 'end', 11) + label(X(1.4) - 6, Y(5) + 14, '(Na+ in)', 'end', 11);
  s += label(X(2.4) + 6, Y(5), 'Repolarization', 'start', 11) + label(X(2.4) + 6, Y(5) + 14, '(K+ out)', 'start', 11);
  s += label(X(3.0), Y(-82) + 22, 'Hyperpolarization', 'middle', 11);
  s += label(X(1.8), Y(30) - 6, 'Peak +30', 'middle', 11);
  return `<svg viewBox="0 0 640 275" role="img" aria-label="Graph of an action potential">${s}</svg>`;
}

function brain() {
  let s = '';
  // cerebrum lobes as colored regions
  s += `<path d="M120 190 C 90 120 140 40 250 35 L 300 35 L 300 210 L 190 230 C 160 225 130 215 120 190 Z" fill="#bfdbfe" stroke="#1e3a8a"/>`;
  s += `<path d="M300 35 C 380 35 440 60 460 110 L 360 150 L 300 150 Z" fill="#bbf7d0" stroke="#14532d"/>`;
  s += `<path d="M460 110 C 490 150 480 200 450 220 L 390 215 L 360 150 Z" fill="#fde68a" stroke="#713f12"/>`;
  s += `<path d="M190 230 L 300 210 L 300 150 L 360 150 L 390 215 L 360 260 C 300 285 220 270 190 230 Z" fill="#fecaca" stroke="#7f1d1d"/>`;
  // cerebellum
  s += `<path d="M390 230 C 420 220 470 225 470 255 C 470 285 420 290 385 275 Z" fill="#e9d5ff" stroke="#581c87"/>`;
  for (let i = 0; i < 4; i++) s += `<path d="M395 ${240 + i * 10} Q 430 ${234 + i * 10} 465 ${244 + i * 10}" stroke="#7e22ce" fill="none"/>`;
  // brainstem
  s += `<path d="M330 255 L 370 255 L 365 330 L 340 330 Z" fill="#fed7aa" stroke="#7c2d12"/>`;
  s += `<line x1="300" y1="35" x2="300" y2="150" stroke="#111827" stroke-width="2" stroke-dasharray="4 3"/>`;
  s += label(210, 130, 'Frontal', 'middle', 15) + label(210, 148, 'planning, movement,', 'middle', 10) + label(210, 160, 'personality, speech', 'middle', 10);
  s += label(375, 95, 'Parietal', 'middle', 15) + label(375, 112, 'touch, body sense', 'middle', 10);
  s += label(430, 175, 'Occipital', 'middle', 13) + label(430, 190, 'vision', 'middle', 10);
  s += label(285, 235, 'Temporal', 'middle', 15) + label(285, 251, 'hearing, memory', 'middle', 10);
  s += label(500, 262, 'Cerebellum', 'start', 13) + label(500, 277, 'balance, coordination', 'start', 10) + line(496, 258, 470, 255);
  s += label(500, 315, 'Brainstem', 'start', 13) + label(500, 330, 'breathing, heart rate', 'start', 10) + line(496, 312, 366, 305);
  s += label(300, 22, 'Central sulcus', 'middle', 10);
  s += label(60, 50, 'Front', 'middle', 11) + label(600, 50, 'Back', 'middle', 11);
  return `<svg viewBox="0 0 660 340" role="img" aria-label="Lobes of the brain, cerebellum and brainstem, side view">${s}</svg>`;
}

function spinalCord() {
  let s = '';
  s += `<ellipse cx="250" cy="170" rx="150" ry="120" fill="#f8fafc" stroke="#475569" stroke-width="2"/>`;
  // gray matter (H / butterfly)
  s += `<path d="M250 152 L 236 148 L 215 85 L 200 78 L 198 90 L 215 150 L 190 175 L 170 225 L 175 258 L 205 260 L 230 210 L 250 188 L 250 188 L 270 210 L 295 260 L 325 258 L 330 225 L 310 175 L 285 150 L 302 90 L 300 78 L 285 85 L 264 148 L 250 152 Z" fill="#9ca3af" stroke="#374151" stroke-linejoin="round"/>`;
  s += `<circle cx="250" cy="170" r="5" fill="#fff" stroke="#374151"/>`;
  // roots
  s += `<path d="M190 75 C 140 40 90 40 40 60" stroke="#2563eb" stroke-width="6" fill="none"/>`;
  s += `<ellipse cx="100" cy="47" rx="18" ry="11" fill="#93c5fd" stroke="#1d4ed8"/>`;
  s += `<path d="M190 255 C 140 260 90 230 40 120" stroke="#dc2626" stroke-width="6" fill="none"/>`;
  s += `<path d="M40 60 L 40 120" stroke="#7c3aed" stroke-width="7"/>`;
  // tract dots
  s += `<circle cx="250" cy="90" r="22" fill="#bfdbfe" opacity="0.8"/>` + `<circle cx="340" cy="190" r="20" fill="#fecaca" opacity="0.8"/>` + `<circle cx="320" cy="250" r="18" fill="#fde68a" opacity="0.8"/>`;
  const R = (y, t, x2, y2) => label(430, y, t, 'start', 12) + line(426, y - 4, x2, y2);
  s += R(40, 'Dorsal (posterior) horn: sensory', 300, 90);
  s += R(80, 'Dorsal column: fine touch, vibration', 266, 86);
  s += R(130, 'Gray matter (cell bodies)', 300, 150);
  s += R(185, 'Lateral corticospinal: motor', 358, 190);
  s += R(235, 'Spinothalamic: pain, temperature', 336, 250);
  s += R(275, 'Ventral (anterior) horn: motor', 305, 255);
  s += label(100, 30, 'Dorsal root ganglion', 'middle', 11);
  s += label(50, 92, 'Spinal nerve', 'start', 11);
  s += label(110, 285, 'Ventral root (motor)', 'middle', 11);
  s += label(250, 310, 'Central canal in the middle; white matter (tracts) around the outside', 'middle', 11);
  return `<svg viewBox="0 0 700 320" role="img" aria-label="Cross-section of the spinal cord with roots and tracts">${s}</svg>`;
}

function reflexArc() {
  let s = '';
  // cord cross-section small
  s += `<ellipse cx="480" cy="140" rx="90" ry="75" fill="#f8fafc" stroke="#475569" stroke-width="2"/>`;
  s += `<path d="M480 127 L 470 124 L 455 79 L 444 74 L 443 82 L 455 126 L 437 144 L 422 180 L 426 203 L 448 205 L 466 169 L 480 153 L 480 153 L 494 169 L 512 205 L 534 203 L 538 180 L 523 144 L 505 126 L 517 82 L 516 74 L 505 79 L 490 124 L 480 127 Z" fill="#d1d5db" stroke="#374151" stroke-linejoin="round"/>`;
  // receptor in skin (hand)
  s += `<rect x="20" y="40" width="80" height="50" rx="12" fill="#fde68a" stroke="#92400e"/>` + label(60, 70, 'Receptor', 'middle', 12);
  s += `<path d="M30 30 l 10 -15 l 10 15 l 10 -15 l 10 15" stroke="#ef4444" stroke-width="3" fill="none"/>` + label(110, 24, 'stimulus (heat)', 'start', 11);
  // sensory neuron
  s += `<path d="M100 65 C 250 40 360 40 440 95" stroke="#2563eb" stroke-width="4" fill="none"/>`;
  s += `<ellipse cx="330" cy="50" rx="14" ry="9" fill="#93c5fd" stroke="#1d4ed8"/>`;
  s += label(230, 38, '2. Sensory neuron', 'middle', 12);
  // interneuron
  s += `<path d="M445 100 C 470 130 470 160 455 180" stroke="#7c3aed" stroke-width="4" fill="none"/>` + label(600, 140, '3. Integration center', 'start', 12) + label(600, 155, '(interneuron in cord)', 'start', 11) + line(596, 138, 470, 140);
  // motor neuron
  s += `<path d="M455 185 C 380 240 250 240 110 215" stroke="#dc2626" stroke-width="4" fill="none"/>`;
  s += label(280, 250, '4. Motor neuron', 'middle', 12);
  // effector muscle
  s += `<ellipse cx="70" cy="215" rx="55" ry="25" fill="#fca5a5" stroke="#991b1b"/>` + label(70, 220, 'Effector', 'middle', 12) + label(70, 258, '5. Muscle contracts', 'middle', 11);
  s += label(60, 112, '1.', 'middle', 12);
  s += label(480, 240, 'Spinal cord', 'middle', 12);
  return `<svg viewBox="0 0 760 270" role="img" aria-label="Five parts of a withdrawal reflex arc">${s}</svg>`;
}

function ansCompare() {
  let s = '';
  s += `<rect x="20" y="20" width="300" height="250" rx="14" fill="#fef2f2" stroke="#dc2626"/>`;
  s += `<rect x="340" y="20" width="300" height="250" rx="14" fill="#eff6ff" stroke="#2563eb"/>`;
  s += label(170, 48, 'SYMPATHETIC', 'middle', 15) + label(170, 66, 'fight or flight', 'middle', 12);
  s += label(490, 48, 'PARASYMPATHETIC', 'middle', 15) + label(490, 66, 'rest and digest', 'middle', 12);
  const rows = [['Pupils dilate', 'Pupils constrict'], ['Heart rate up', 'Heart rate down'], ['Airways open', 'Airways narrow'], ['Digestion slows', 'Digestion speeds up'], ['Dry mouth', 'Saliva flows'], ['Bladder holds', 'Bladder empties'], ['Glucose released', 'Energy stored']];
  rows.forEach(([a, b], i) => { s += label(170, 98 + i * 23, a, 'middle', 12) + label(490, 98 + i * 23, b, 'middle', 12); });
  s += label(170, 262, 'Thoracolumbar (T1 to L2); NE', 'middle', 11) + label(490, 262, 'Craniosacral; ACh', 'middle', 11);
  // pathway bars
  s += label(330, 300, 'Two-neuron chains (ganglion = circle):', 'middle', 12);
  s += `<line x1="40" y1="325" x2="110" y2="325" stroke="#dc2626" stroke-width="4"/><circle cx="115" cy="325" r="7" fill="#dc2626"/><line x1="120" y1="325" x2="300" y2="325" stroke="#dc2626" stroke-width="4" stroke-dasharray="8 4"/>`;
  s += label(170, 348, 'short pre, long post (ACh, then NE)', 'middle', 11);
  s += `<line x1="360" y1="325" x2="560" y2="325" stroke="#2563eb" stroke-width="4"/><circle cx="565" cy="325" r="7" fill="#2563eb"/><line x1="570" y1="325" x2="620" y2="325" stroke="#2563eb" stroke-width="4" stroke-dasharray="8 4"/>`;
  s += label(490, 348, 'long pre, short post (ACh, then ACh)', 'middle', 11);
  return `<svg viewBox="0 0 660 360" role="img" aria-label="Sympathetic versus parasympathetic effects and pathways">${s}</svg>`;
}

function eye() {
  let s = '';
  s += `<circle cx="300" cy="170" r="130" fill="#fff" stroke="#475569" stroke-width="3"/>`;
  s += `<path d="M300 40 A 130 130 0 0 1 300 300" fill="none" stroke="#dc2626" stroke-width="6"/>`; // retina at back (right)
  s += `<path d="M300 44 A 126 126 0 0 1 300 296" fill="none" stroke="#7c2d12" stroke-width="3"/>`; // choroid
  s += `<path d="M178 120 C 150 150 150 190 178 220" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>`; // cornea
  s += `<rect x="190" y="95" width="10" height="45" fill="#16a34a"/><rect x="190" y="200" width="10" height="45" fill="#16a34a"/>`; // iris
  s += `<ellipse cx="220" cy="170" rx="18" ry="45" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>`; // lens
  s += `<rect x="415" y="155" width="80" height="22" fill="#fde68a" stroke="#a16207"/>`; // optic nerve
  s += `<circle cx="428" cy="200" r="5" fill="#f59e0b"/>`; // fovea
  // light rays
  s += `<path d="M60 130 L 220 150 L 428 200" stroke="#eab308" stroke-width="1.5" fill="none"/><path d="M60 210 L 220 190 L 428 200" stroke="#eab308" stroke-width="1.5" fill="none"/>`;
  const L2 = (x, y, t, x2, y2, a = 'middle') => label(x, y, t, a, 12) + line(x, y + 4, x2, y2);
  s += L2(130, 90, 'Cornea', 165, 135);
  s += L2(205, 60, 'Iris', 195, 95);
  s += L2(245, 30, 'Lens', 222, 125);
  s += label(110, 300, 'Pupil (opening in iris)', 'middle', 11) + line(140, 290, 192, 175);
  s += L2(330, 30, 'Sclera', 340, 45);
  s += label(520, 80, 'Retina (rods, cones)', 'start', 12) + line(516, 84, 425, 110);
  s += label(520, 160, 'Optic nerve (CN II)', 'start', 12);
  s += label(520, 210, 'Fovea (sharpest vision)', 'start', 12) + line(516, 206, 434, 200);
  s += label(520, 240, 'Optic disc = blind spot', 'start', 12) + line(516, 236, 418, 170);
  s += label(300, 250, 'Vitreous humor', 'middle', 12);
  s += label(160, 330, 'Aqueous humor fills the space in front of the lens', 'start', 11);
  return `<svg viewBox="0 0 700 345" role="img" aria-label="Cross-section of the eye">${s}</svg>`;
}

function ear() {
  let s = '';
  // outer ear + canal
  s += `<path d="M30 60 C 80 20 110 80 90 120 C 80 150 110 170 90 210 C 70 240 30 220 30 180 Z" fill="#fed7aa" stroke="#9a3412" stroke-width="2"/>`;
  s += `<rect x="90" y="125" width="130" height="30" fill="#fff7ed" stroke="#9a3412"/>`;
  s += `<line x1="222" y1="110" x2="222" y2="170" stroke="#1d4ed8" stroke-width="5"/>`; // eardrum
  // middle ear space + ossicles
  s += `<rect x="226" y="95" width="90" height="85" rx="10" fill="#f1f5f9" stroke="#64748b"/>`;
  s += `<path d="M226 132 L 250 120 L 262 132" stroke="#57534e" stroke-width="6" fill="none"/>`;
  s += `<path d="M262 132 L 280 125 L 290 138" stroke="#78716c" stroke-width="6" fill="none"/>`;
  s += `<path d="M290 138 L 305 132 L 315 140" stroke="#a8a29e" stroke-width="6" fill="none"/>`;
  s += `<path d="M260 180 L 300 260" stroke="#64748b" stroke-width="10"/>`; // eustachian
  // inner ear: cochlea + canals
  s += `<path d="M360 160 m -30 0 a 30 30 0 1 0 60 0 a 22 22 0 1 0 -44 0 a 14 14 0 1 0 28 0 a 7 7 0 1 0 -14 0" fill="none" stroke="#7c3aed" stroke-width="7"/>`;
  s += `<circle cx="330" cy="105" r="25" fill="none" stroke="#16a34a" stroke-width="6"/><circle cx="360" cy="90" r="22" fill="none" stroke="#16a34a" stroke-width="6"/><ellipse cx="345" cy="78" rx="28" ry="12" fill="none" stroke="#16a34a" stroke-width="6"/>`;
  s += `<path d="M390 150 L 450 140" stroke="#f59e0b" stroke-width="6"/>`; // nerve
  s += label(60, 260, 'OUTER', 'middle', 13) + label(270, 290, 'MIDDLE', 'middle', 13) + label(380, 230, 'INNER', 'middle', 13);
  const R = (y, t, x2, y2) => label(480, y, t, 'start', 12) + line(476, y - 4, x2, y2);
  s += R(40, 'Semicircular canals: rotation', 372, 72);
  s += R(110, 'Ossicles: malleus, incus, stapes', 300, 130);
  s += R(140, 'Vestibulocochlear nerve (CN VIII)', 450, 140);
  s += R(185, 'Cochlea: hearing', 385, 170);
  s += R(255, 'Auditory (eustachian) tube', 295, 250);
  s += label(222, 92, 'Eardrum', 'middle', 11);
  s += label(150, 118, 'Ear canal', 'middle', 11);
  return `<svg viewBox="0 0 720 300" role="img" aria-label="Outer, middle and inner ear">${s}</svg>`;
}

function endocrineGlands() {
  let s = '';
  // body outline
  s += `<ellipse cx="200" cy="55" rx="34" ry="40" fill="#fde7d4" stroke="#9a6b4f"/>`;
  s += `<rect x="186" y="92" width="28" height="22" fill="#fde7d4" stroke="#9a6b4f"/>`;
  s += `<path d="M130 114 L270 114 L262 300 L230 420 L170 420 L138 300 Z" fill="#fde7d4" stroke="#9a6b4f"/>`;
  const gland = (cx, cy, rx, ry, c) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" stroke="#374151"/>`;
  s += gland(200, 48, 6, 5, '#a78bfa');   // hypothalamus
  s += gland(200, 62, 5, 4, '#7c3aed');   // pituitary
  s += gland(210, 38, 4, 3, '#c4b5fd');   // pineal
  s += gland(200, 104, 13, 6, '#f97316'); // thyroid
  s += `<circle cx="190" cy="108" r="2.5" fill="#b91c1c"/><circle cx="210" cy="108" r="2.5" fill="#b91c1c"/>`;
  s += gland(200, 150, 12, 14, '#fcd34d'); // thymus
  s += gland(170, 248, 10, 6, '#16a34a');  // adrenal L
  s += gland(230, 248, 10, 6, '#16a34a');  // adrenal R
  s += `<ellipse cx="170" cy="268" rx="11" ry="17" fill="#e5e7eb" stroke="#9ca3af"/><ellipse cx="230" cy="268" rx="11" ry="17" fill="#e5e7eb" stroke="#9ca3af"/>`;
  s += `<path d="M168 278 q 34 -16 70 -2 q -32 12 -70 2 Z" fill="#facc15" stroke="#a16207"/>`; // pancreas (in front of kidneys)
  s += gland(172, 345, 8, 6, '#ec4899') + gland(228, 345, 8, 6, '#ec4899'); // ovaries
  const tag = (x1, y1, x2, y2, text, anchor) => line(x1, y1, x2, y2) + label(x2 + (anchor === 'start' ? 4 : -4), y2 + 4, text, anchor, 12);
  s += tag(194, 48, 110, 30, 'Hypothalamus', 'end');
  s += tag(196, 64, 110, 66, 'Pituitary', 'end');
  s += tag(214, 37, 290, 28, 'Pineal', 'start');
  s += tag(212, 104, 290, 92, 'Thyroid', 'start');
  s += tag(210, 108, 290, 116, 'Parathyroids (back)', 'start');
  s += tag(188, 150, 110, 150, 'Thymus', 'end');
  s += tag(240, 248, 290, 250, 'Adrenals (on kidneys)', 'start');
  s += tag(236, 276, 290, 290, 'Pancreas (islets)', 'start');
  s += tag(164, 345, 110, 345, 'Ovaries (female)', 'end');
  s += tag(214, 420, 290, 410, 'Testes (male, below)', 'start');
  return `<svg viewBox="0 0 420 440" role="img" aria-label="Major endocrine glands of the body">${s}</svg>`;
}

function pituitary() {
  let s = '';
  s += `<rect x="40" y="20" width="420" height="80" rx="16" fill="#ede9fe" stroke="#7c3aed"/>`;
  s += label(250, 44, 'HYPOTHALAMUS', 'middle', 15);
  s += label(150, 70, 'Releasing hormones', 'middle', 11) + label(150, 85, '(into portal blood)', 'middle', 11);
  s += label(350, 70, 'Makes ADH + oxytocin', 'middle', 11) + label(350, 85, '(sent down axons)', 'middle', 11);
  // stalk
  s += `<rect x="232" y="100" width="36" height="50" fill="#ddd6fe" stroke="#7c3aed"/>`;
  s += line(268, 125, 372, 125) + label(376, 129, 'Stalk', 'start', 11) + label(376, 143, '(infundibulum)', 'start', 10);
  // anterior lobe
  s += `<path d="M120 150 Q 110 250 210 260 L 248 260 L 248 150 Z" fill="#fca5a5" stroke="#b91c1c"/>`;
  // posterior lobe
  s += `<path d="M252 150 L 252 260 L 300 260 Q 380 250 370 150 Z" fill="#bfdbfe" stroke="#1d4ed8"/>`;
  // portal vessels
  s += `<path d="M150 100 C 150 130, 170 140, 180 170" stroke="#b91c1c" stroke-width="2.5" fill="none" stroke-dasharray="5 3"/>`;
  // axons
  s += `<path d="M345 100 C 330 120, 280 130, 300 200" stroke="#1d4ed8" stroke-width="2.5" fill="none"/>`;
  s += label(184, 195, 'ANTERIOR', 'middle', 13) + label(184, 212, '(adenohypophysis)', 'middle', 11) + label(184, 228, 'true gland', 'middle', 11);
  s += label(312, 195, 'POSTERIOR', 'middle', 13) + label(312, 212, '(neurohypophysis)', 'middle', 11) + label(312, 228, 'stores + releases', 'middle', 11);
  s += label(184, 290, 'GH, TSH, ACTH,', 'middle', 13) + label(184, 308, 'FSH, LH, PRL', 'middle', 13);
  s += label(184, 328, '"FLAT PiG"', 'middle', 12);
  s += label(312, 290, 'ADH, Oxytocin', 'middle', 13);
  s += label(312, 310, '(made upstairs)', 'middle', 11);
  return `<svg viewBox="0 0 500 340" role="img" aria-label="Anterior and posterior pituitary and their hormones">${s}</svg>`;
}

function thyroid() {
  let s = '';
  // front view
  s += label(150, 24, 'Front view', 'middle', 13);
  s += `<rect x="135" y="35" width="30" height="230" rx="10" fill="#e5e7eb" stroke="#6b7280"/>`;
  s += label(150, 282, 'Trachea', 'middle', 11);
  s += `<path d="M150 150 C 120 160, 85 150, 82 110 C 80 70, 112 64, 128 100 C 134 116, 140 140, 150 150 Z" fill="#f97316" stroke="#9a3412"/>`;
  s += `<path d="M150 150 C 180 160, 215 150, 218 110 C 220 70, 188 64, 172 100 C 166 116, 160 140, 150 150 Z" fill="#f97316" stroke="#9a3412"/>`;
  s += `<rect x="128" y="138" width="44" height="16" rx="6" fill="#fb923c" stroke="#9a3412"/>`;
  s += line(90, 100, 40, 80) + label(36, 76, 'Lobe', 'end', 11);
  s += line(172, 146, 240, 175) + label(244, 179, 'Isthmus', 'start', 11);
  // follicle closeup
  s += label(470, 24, 'Follicles (close-up)', 'middle', 13);
  const fol = (cx, cy, r) => {
    let f = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fde68a" stroke="#b45309"/>`;
    for (let a = 0; a < 360; a += 30) {
      const x = cx + Math.cos(a * Math.PI / 180) * r, y = cy + Math.sin(a * Math.PI / 180) * r;
      f += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7" fill="#fb923c" stroke="#9a3412"/>`;
    }
    return f;
  };
  s += fol(420, 100, 42) + fol(525, 110, 36) + fol(460, 205, 40);
  s += `<circle cx="508" cy="175" r="8" fill="#60a5fa" stroke="#1d4ed8"/><circle cx="395" cy="160" r="8" fill="#60a5fa" stroke="#1d4ed8"/>`;
  s += line(420, 100, 330, 60) + label(326, 56, 'Colloid (stores T3/T4)', 'end', 11);
  s += line(560, 92, 590, 70) + label(594, 66, 'Follicular cells', 'start', 11);
  s += line(516, 180, 590, 225) + label(594, 229, 'C cells', 'start', 11) + label(594, 245, '(calcitonin)', 'start', 11);
  s += label(470, 285, 'Parathyroids sit on the back of the lobes', 'middle', 11);
  return `<svg viewBox="0 0 680 300" role="img" aria-label="Thyroid gland front view and follicle close-up">${s}</svg>`;
}

function adrenal() {
  let s = '';
  // kidney
  s += `<path d="M150 170 C 80 170, 80 330, 150 330 C 200 330, 205 290, 185 250 C 205 210, 200 170, 150 170 Z" fill="#e5e7eb" stroke="#9ca3af"/>`;
  s += label(140, 260, 'Kidney', 'middle', 12);
  // adrenal triangle on top
  s += `<path d="M95 175 L 150 95 L 205 175 Z" fill="#facc15" stroke="#a16207"/>`;
  s += line(150, 130, 250, 60) + label(254, 64, 'Adrenal gland', 'start', 12);
  // cross-section layers
  const cx = 470, cy = 190;
  const ring = (r, c, st) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" stroke="${st}"/>`;
  s += ring(140, '#e7e5e4', '#78716c');
  s += ring(132, '#fde68a', '#b45309');
  s += ring(108, '#fcd34d', '#b45309');
  s += ring(72, '#fbbf24', '#b45309');
  s += ring(52, '#dc2626', '#7f1d1d');
  s += label(cx, cy - 4, 'MEDULLA', 'middle', 12) + label(cx, cy + 12, 'Epi, NE', 'middle', 11);
  s += label(cx, cy - 116, 'Capsule', 'middle', 10);
  s += label(cx, cy - 92, 'G: Glomerulosa: aldosterone (salt)', 'middle', 11);
  s += label(cx, cy - 64, 'F: Fasciculata: cortisol (sugar)', 'middle', 11);
  s += label(cx, cy + 66, 'R: Reticularis: androgens (sex)', 'middle', 11);
  s += label(cx, cy + 156, 'Cortex = "salt, sugar, sex" going deeper', 'middle', 12);
  s += label(cx, cy + 174, '"The deeper you go, the sweeter it gets"', 'middle', 11);
  s += label(cx, 24, 'Cross-section', 'middle', 13);
  return `<svg viewBox="0 0 640 380" role="img" aria-label="Adrenal gland layers: cortex zones and medulla with their hormones">${s}</svg>`;
}

function glucoseBalance() {
  let s = '';
  // central gauge
  s += `<rect x="250" y="150" width="140" height="60" rx="12" fill="#f3f4f6" stroke="#374151"/>`;
  s += label(320, 175, 'Blood glucose', 'middle', 13) + label(320, 195, 'about 70 to 110 mg/dL', 'middle', 11);
  // high branch
  s += `<rect x="30" y="20" width="260" height="100" rx="12" fill="#eff6ff" stroke="#2563eb"/>`;
  s += label(160, 42, 'Glucose HIGH (after a meal)', 'middle', 13);
  s += label(160, 62, 'Beta cells release INSULIN', 'middle', 12);
  s += label(160, 80, 'Cells take up glucose (GLUT4)', 'middle', 11);
  s += label(160, 96, 'Liver stores glycogen', 'middle', 11);
  s += label(160, 112, 'Glucose falls', 'middle', 11);
  // low branch
  s += `<rect x="350" y="240" width="260" height="100" rx="12" fill="#fff7ed" stroke="#ea580c"/>`;
  s += label(480, 262, 'Glucose LOW (fasting)', 'middle', 13);
  s += label(480, 282, 'Alpha cells release GLUCAGON', 'middle', 12);
  s += label(480, 300, 'Liver breaks down glycogen', 'middle', 11);
  s += label(480, 316, 'and makes new glucose', 'middle', 11);
  s += label(480, 332, 'Glucose rises', 'middle', 11);
  // arrows
  const arr = (d, c) => `<path d="${d}" stroke="${c}" stroke-width="3" fill="none" marker-end="url(#ga-${c.slice(1)})"/>`;
  s += `<defs><marker id="ga-2563eb" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#2563eb"/></marker><marker id="ga-ea580c" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#ea580c"/></marker></defs>`;
  s += arr('M290 70 C 340 70, 350 110, 340 145', '#2563eb');
  s += arr('M420 238 C 420 205, 415 185, 396 181', '#ea580c');
  s += label(80, 200, 'Insulin: "key"', 'middle', 12) + label(80, 218, 'lets sugar in', 'middle', 11);
  s += label(560, 180, 'Glucagon: "glucose', 'middle', 12) + label(560, 198, 'is gone"', 'middle', 11);
  return `<svg viewBox="0 0 640 360" role="img" aria-label="Insulin and glucagon keep blood glucose in balance">${s}</svg>`;
}

function bloodComposition() {
  let s = '';
  // test tube
  s += `<path d="M80 30 L80 300 Q80 340 120 340 Q160 340 160 300 L160 30" fill="none" stroke="#374151" stroke-width="2"/>`;
  s += `<rect x="81" y="60" width="78" height="125" fill="#fde68a"/>`;
  s += `<rect x="81" y="185" width="78" height="8" fill="#f9fafb" stroke="#d1d5db"/>`;
  s += `<path d="M81 193 L159 193 L159 300 Q159 339 120 339 Q81 339 81 300 Z" fill="#b91c1c"/>`;
  s += line(160, 120, 200, 120) + label(206, 116, 'Plasma about 55%', 'start', 13) + label(206, 133, 'water, proteins, solutes', 'start', 11);
  s += line(160, 189, 200, 189) + label(206, 186, 'Buffy coat under 1%', 'start', 13) + label(206, 202, 'WBCs and platelets', 'start', 11);
  s += line(160, 270, 200, 270) + label(206, 266, 'Red cells about 45%', 'start', 13) + label(206, 283, '= hematocrit', 'start', 11);
  // cells legend
  const x0 = 430;
  s += label(x0 + 70, 40, 'Formed elements', 'middle', 13);
  s += `<ellipse cx="${x0}" cy="80" rx="20" ry="20" fill="#dc2626"/><ellipse cx="${x0}" cy="80" rx="9" ry="9" fill="#f87171"/>`;
  s += label(x0 + 32, 76, 'Erythrocyte (RBC)', 'start', 12) + label(x0 + 32, 92, 'no nucleus; carries O2', 'start', 11);
  s += `<circle cx="${x0}" cy="150" r="22" fill="#ede9fe" stroke="#7c3aed"/>`;
  s += `<circle cx="${x0 - 8}" cy="146" r="7" fill="#7c3aed"/><circle cx="${x0 + 6}" cy="144" r="7" fill="#7c3aed"/><circle cx="${x0}" cy="158" r="7" fill="#7c3aed"/>`;
  s += label(x0 + 32, 146, 'Leukocyte (WBC)', 'start', 12) + label(x0 + 32, 162, 'nucleus; defense', 'start', 11);
  s += `<ellipse cx="${x0 - 8}" cy="215" rx="7" ry="4" fill="#a78bfa"/><ellipse cx="${x0 + 6}" cy="222" rx="6" ry="4" fill="#a78bfa"/><ellipse cx="${x0 - 2}" cy="230" rx="5" ry="3" fill="#a78bfa"/>`;
  s += label(x0 + 32, 218, 'Platelets', 'start', 12) + label(x0 + 32, 234, 'cell fragments; clotting', 'start', 11);
  return `<svg viewBox="0 0 640 350" role="img" aria-label="Centrifuged blood in a tube showing plasma, buffy coat and red cells, with formed elements">${s}</svg>`;
}

function rbcCycle() {
  let s = '';
  const box = (x, y, w, h, c, st, lines) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${c}" stroke="${st}"/>` + lines.map((t, i) => label(x + w / 2, y + 22 + i * 17, t, 'middle', i ? 11 : 13)).join('');
  s += `<defs><marker id="rc-a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#374151"/></marker></defs>`;
  const arr = (d) => `<path d="${d}" stroke="#374151" stroke-width="2" fill="none" marker-end="url(#rc-a)"/>`;
  s += box(20, 20, 170, 62, '#ede9fe', '#7c3aed', ['Kidney senses low O2', 'releases EPO']);
  s += box(245, 14, 170, 74, '#fee2e2', '#dc2626', ['Red bone marrow', 'makes RBCs', 'needs iron, B12, folate']);
  s += box(470, 20, 150, 62, '#fecaca', '#b91c1c', ['Circulating RBCs', 'about 120 days']);
  s += box(470, 150, 150, 62, '#e5e7eb', '#6b7280', ['Spleen and liver', 'macrophages eat old RBCs']);
  s += box(245, 150, 170, 62, '#fef3c7', '#b45309', ['Iron', 'transferrin → marrow']);
  s += box(245, 255, 170, 62, '#fef9c3', '#a16207', ['Heme → bilirubin', 'liver → bile']);
  s += box(20, 255, 170, 62, '#f5f5f4', '#78716c', ['Intestine', 'stercobilin (brown stool)']);
  s += box(20, 150, 170, 62, '#dcfce7', '#16a34a', ['Globin', 'amino acids reused']);
  s += arr('M190 51 L240 51') + arr('M415 51 L465 51') + arr('M545 82 L545 145');
  s += arr('M470 170 L420 170') + arr('M330 150 C 330 120, 330 100, 330 88');
  s += arr('M490 212 C 470 250, 440 280, 420 285') + arr('M245 286 L195 286') + arr('M470 200 C 330 230, 250 210, 195 195');
  return `<svg viewBox="0 0 640 330" role="img" aria-label="Red blood cell life cycle from EPO to breakdown and recycling">${s}</svg>`;
}

function wbcTypes() {
  let s = '';
  const cells = [
    ['Neutrophil', '50 to 70%', (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="32" fill="#fdf2f8" stroke="#9d174d"/>` + [[-12, -6], [0, 6], [12, -4], [4, -14]].map(([dx, dy]) => `<circle cx="${cx + dx}" cy="${cy + dy}" r="8" fill="#7c3aed"/>`).join('') + `<path d="M${cx - 12} ${cy - 6} L${cx} ${cy + 6} L${cx + 12} ${cy - 4}" stroke="#7c3aed" stroke-width="3" fill="none"/>`],
    ['Lymphocyte', '20 to 40%', (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="26" fill="#dbeafe" stroke="#1d4ed8"/><circle cx="${cx}" cy="${cy}" r="21" fill="#4338ca"/>`],
    ['Monocyte', '2 to 8%', (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="38" fill="#e0e7ff" stroke="#4338ca"/><path d="M${cx - 26} ${cy - 16} q 26 36 52 0 q 2 26 -26 32 q -28 -6 -26 -32 Z" fill="#6d28d9"/>`],
    ['Eosinophil', '1 to 4%', (cx, cy) => { let g = `<circle cx="${cx}" cy="${cy}" r="32" fill="#fff7ed" stroke="#c2410c"/>`; for (let i = 0; i < 22; i++) { const a = i * 2.4, r = 8 + (i % 4) * 5; g += `<circle cx="${(cx + Math.cos(a) * r).toFixed(1)}" cy="${(cy + Math.sin(a) * r).toFixed(1)}" r="3" fill="#ef4444"/>`; } return g + `<circle cx="${cx - 10}" cy="${cy}" r="9" fill="#7c3aed"/><circle cx="${cx + 10}" cy="${cy}" r="9" fill="#7c3aed"/>`; }],
    ['Basophil', 'under 1%', (cx, cy) => { let g = `<circle cx="${cx}" cy="${cy}" r="30" fill="#f5f3ff" stroke="#4c1d95"/>`; for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 5 + (i % 5) * 4.5; g += `<circle cx="${(cx + Math.cos(a) * r).toFixed(1)}" cy="${(cy + Math.sin(a) * r).toFixed(1)}" r="3.5" fill="#1e1b4b"/>`; } return g; }],
  ];
  cells.forEach(([name, pct, draw], i) => {
    const cx = 70 + i * 125, cy = 80;
    s += draw(cx, cy) + label(cx, 145, name, 'middle', 13) + label(cx, 162, pct, 'middle', 11);
  });
  s += `<line x1="15" y1="180" x2="125" y2="180" stroke="#9d174d" stroke-width="3"/><line x1="380" y1="180" x2="625" y2="180" stroke="#9d174d" stroke-width="3"/>`;
  s += `<line x1="140" y1="180" x2="365" y2="180" stroke="#1d4ed8" stroke-width="3"/>`;
  s += label(70, 198, 'Granulocyte', 'middle', 11) + label(500, 198, 'Granulocytes', 'middle', 11) + label(252, 198, 'Agranulocytes', 'middle', 11);
  return `<svg viewBox="0 0 640 210" role="img" aria-label="Five types of white blood cells with their percentages">${s}</svg>`;
}

function coagulation() {
  let s = '';
  // three steps across the top
  const step = (x, n, title, sub, draw) => `<rect x="${x}" y="15" width="190" height="120" rx="12" fill="#f9fafb" stroke="#9ca3af"/>` + label(x + 95, 36, `${n}. ${title}`, 'middle', 13) + draw(x) + label(x + 95, 126, sub, 'middle', 11);
  s += step(15, 1, 'Vascular spasm', 'vessel narrows', (x) => `<path d="M${x + 20} 60 Q ${x + 95} 85 ${x + 170} 60" stroke="#b91c1c" stroke-width="4" fill="none"/><path d="M${x + 20} 108 Q ${x + 95} 83 ${x + 170} 108" stroke="#b91c1c" stroke-width="4" fill="none"/>`);
  s += step(225, 2, 'Platelet plug', 'platelets stick and pile up', (x) => `<line x1="${x + 20}" y1="60" x2="${x + 170}" y2="60" stroke="#b91c1c" stroke-width="4"/><line x1="${x + 20}" y1="108" x2="${x + 80}" y2="108" stroke="#b91c1c" stroke-width="4"/><line x1="${x + 110}" y1="108" x2="${x + 170}" y2="108" stroke="#b91c1c" stroke-width="4"/>` + [[85, 100], [95, 104], [105, 100], [90, 92], [100, 92], [95, 84]].map(([dx, dy]) => `<ellipse cx="${x + dx}" cy="${dy}" rx="6" ry="4" fill="#a78bfa"/>`).join(''));
  s += step(435, 3, 'Coagulation', 'fibrin mesh traps cells', (x) => { let g = ''; for (let i = 0; i < 6; i++) g += `<line x1="${x + 40 + i * 20}" y1="55" x2="${x + 70 + i * 12}" y2="110" stroke="#ca8a04" stroke-width="1.5"/><line x1="${x + 30}" y1="${60 + i * 9}" x2="${x + 160}" y2="${55 + i * 10}" stroke="#ca8a04" stroke-width="1.2"/>`; return g + [[70, 80], [110, 70], [130, 96], [90, 100]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${dy}" r="8" fill="#dc2626"/>`).join(''); });
  // cascade
  const box = (x, y, w, t, c) => `<rect x="${x}" y="${y}" width="${w}" height="30" rx="8" fill="${c}" stroke="#374151"/>` + label(x + w / 2, y + 20, t, 'middle', 12);
  s += `<defs><marker id="co-a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#374151"/></marker></defs>`;
  const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#374151" stroke-width="1.8" marker-end="url(#co-a)"/>`;
  s += box(40, 160, 230, 'Extrinsic: tissue factor + VII', '#fee2e2');
  s += box(370, 160, 230, 'Intrinsic: XII, XI, IX, VIII', '#dbeafe');
  s += box(230, 215, 180, 'Factor X → Xa', '#fef3c7');
  s += box(185, 265, 270, 'Prothrombin (II) → Thrombin', '#fde68a');
  s += box(185, 315, 270, 'Fibrinogen (I) → Fibrin', '#fcd34d');
  s += box(200, 365, 240, 'XIII cross-links: stable clot', '#fbbf24');
  s += arr(155, 190, 260, 213) + arr(485, 190, 380, 213) + arr(320, 245, 320, 262) + arr(320, 295, 320, 312) + arr(320, 345, 320, 362);
  s += label(470, 285, 'Needs Ca2+ throughout', 'start', 11) + label(470, 302, 'Vitamin K: II, VII, IX, X', 'start', 11);
  return `<svg viewBox="0 0 640 410" role="img" aria-label="Three steps of hemostasis and a simplified coagulation cascade">${s}</svg>`;
}

function bloodTypes() {
  let s = '';
  const types = [
    ['A', ['A'], 'Anti-B', '#dc2626'],
    ['B', ['B'], 'Anti-A', '#dc2626'],
    ['AB', ['A', 'B'], 'None', '#dc2626'],
    ['O', [], 'Anti-A, Anti-B', '#dc2626'],
  ];
  types.forEach(([t, ags, abs], i) => {
    const cx = 85 + i * 157, cy = 95;
    s += label(cx, 28, `Type ${t}`, 'middle', 15);
    s += `<circle cx="${cx}" cy="${cy}" r="38" fill="#dc2626" stroke="#7f1d1d"/>`;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2, x = cx + Math.cos(a) * 38, y = cy + Math.sin(a) * 38;
      const ag = ags.length ? ags[k % ags.length] : null;
      if (ag === 'A') s += `<polygon points="${(x + Math.cos(a) * 12).toFixed(1)},${(y + Math.sin(a) * 12).toFixed(1)} ${(x - Math.sin(a) * 6).toFixed(1)},${(y + Math.cos(a) * 6).toFixed(1)} ${(x + Math.sin(a) * 6).toFixed(1)},${(y - Math.cos(a) * 6).toFixed(1)}" fill="#2563eb"/>`;
      if (ag === 'B') s += `<circle cx="${(x + Math.cos(a) * 7).toFixed(1)}" cy="${(y + Math.sin(a) * 7).toFixed(1)}" r="6" fill="#16a34a"/>`;
    }
    s += label(cx, 160, 'Antigens: ' + (ags.length ? ags.join(' + ') : 'none'), 'middle', 12);
    s += label(cx, 180, 'Plasma: ' + abs, 'middle', 12);
  });
  s += `<polygon points="40,215 52,209 52,221" fill="#2563eb"/>` + label(60, 220, 'A antigen', 'start', 11);
  s += `<circle cx="150" cy="215" r="6" fill="#16a34a"/>` + label(162, 220, 'B antigen', 'start', 11);
  s += label(620, 220, 'O = universal RBC donor; AB = universal recipient', 'end', 11);
  return `<svg viewBox="0 0 640 235" role="img" aria-label="ABO blood types showing antigens on red cells and antibodies in plasma">${s}</svg>`;
}

function heart() {
  let s = '';
  s += `<defs><marker id="hf-b" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#1d4ed8"/></marker><marker id="hf-r" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#b91c1c"/></marker></defs>`;
  // outline: viewer's left = patient's right
  s += `<path d="M150 90 Q 120 90 115 140 L 120 250 Q 150 380 300 420 Q 450 370 470 250 L 470 140 Q 465 90 430 90 Z" fill="#fde7e7" stroke="#7f1d1d" stroke-width="2"/>`;
  // septum
  s += `<path d="M292 100 L 292 400" stroke="#7f1d1d" stroke-width="10"/>`;
  s += `<line x1="120" y1="215" x2="470" y2="215" stroke="#7f1d1d" stroke-width="3" stroke-dasharray="1 0"/>`;
  // chambers fill
  s += `<path d="M125 105 L 286 105 L 286 210 L 122 210 Z" fill="#c7d2fe"/><path d="M298 105 L 462 105 L 465 210 L 298 210 Z" fill="#fecaca"/>`;
  s += `<path d="M122 220 L 286 220 L 286 395 Q 160 360 125 250 Z" fill="#c7d2fe"/><path d="M298 220 L 465 220 Q 455 350 298 400 Z" fill="#fecaca"/>`;
  s += label(205, 165, 'Right atrium', 'middle', 13) + label(380, 165, 'Left atrium', 'middle', 13);
  s += label(210, 300, 'Right', 'middle', 13) + label(210, 317, 'ventricle', 'middle', 13);
  s += label(385, 300, 'Left', 'middle', 13) + label(385, 317, 'ventricle', 'middle', 13) + label(385, 334, '(thickest wall)', 'middle', 11);
  // valves
  const valve = (x, y, t) => `<rect x="${x - 22}" y="${y - 5}" width="44" height="10" rx="4" fill="#f59e0b" stroke="#92400e"/>` + label(x, y + 22, t, 'middle', 11);
  s += valve(205, 215, 'Tricuspid') + valve(385, 215, 'Mitral');
  // vessels
  s += `<rect x="150" y="20" width="40" height="80" fill="#93c5fd" stroke="#1d4ed8"/>` + label(130, 40, 'Superior', 'end', 12) + label(130, 56, 'vena cava', 'end', 12);
  s += `<rect x="70" y="180" width="52" height="26" fill="#93c5fd" stroke="#1d4ed8"/>` + label(66, 190, 'Inferior', 'end', 12) + label(66, 206, 'vena cava', 'end', 12);
  s += `<path d="M260 100 Q 250 60 300 60 L 520 70" stroke="#60a5fa" stroke-width="18" fill="none"/>` + label(530, 75, 'Pulmonary trunk (to lungs)', 'start', 12);
  s += `<path d="M330 100 Q 330 30 400 30 L 520 30" stroke="#dc2626" stroke-width="26" fill="none"/>` + label(530, 35, 'Aorta (to body)', 'start', 12);
  s += `<rect x="470" y="120" width="60" height="16" fill="#f87171" stroke="#b91c1c"/><rect x="470" y="150" width="60" height="16" fill="#f87171" stroke="#b91c1c"/>` + label(540, 148, 'Pulmonary veins', 'start', 12) + label(540, 164, '(from lungs)', 'start', 11);
  // flow arrows
  s += `<path d="M170 105 L 190 190" stroke="#1d4ed8" stroke-width="3" fill="none" marker-end="url(#hf-b)"/>`;
  s += `<path d="M210 240 Q 230 330 265 260 L 270 115" stroke="#1d4ed8" stroke-width="3" fill="none" marker-end="url(#hf-b)"/>`;
  s += `<path d="M465 145 L 400 190" stroke="#b91c1c" stroke-width="3" fill="none" marker-end="url(#hf-r)"/>`;
  s += `<path d="M380 240 Q 360 360 330 250 L 320 115" stroke="#b91c1c" stroke-width="3" fill="none" marker-end="url(#hf-r)"/>`;
  s += label(300, 448, 'Front view: the heart\'s right side is on the viewer\'s left', 'middle', 11);
  return `<svg viewBox="0 0 700 460" role="img" aria-label="Four chambers, valves and great vessels of the heart with the path of blood flow">${s}</svg>`;
}

function coronary() {
  let s = '';
  s += `<path d="M200 70 Q 140 80 140 160 Q 150 290 300 350 Q 440 290 450 170 Q 450 80 390 70 Z" fill="#fde7e7" stroke="#7f1d1d" stroke-width="2"/>`;
  s += `<path d="M300 20 L 300 70" stroke="#dc2626" stroke-width="30"/>` + label(330, 30, 'Aorta', 'start', 12);
  // RCA (viewer left)
  s += `<path d="M290 75 Q 200 90 170 160 Q 160 240 230 300" stroke="#dc2626" stroke-width="6" fill="none"/>`;
  s += label(120, 150, 'Right coronary', 'end', 12) + label(120, 166, 'artery (RCA)', 'end', 12) + line(124, 156, 168, 160);
  s += label(120, 220, 'SA and AV nodes', 'end', 11) + label(120, 236, '(in most people)', 'end', 11);
  // Left main
  s += `<path d="M310 75 Q 340 85 350 100" stroke="#dc2626" stroke-width="7" fill="none"/>`;
  s += `<path d="M350 100 Q 330 200 300 340" stroke="#dc2626" stroke-width="6" fill="none"/>` + label(470, 240, 'Left anterior', 'start', 12) + label(470, 256, 'descending (LAD)', 'start', 12) + line(466, 246, 324, 230);
  s += `<path d="M350 100 Q 420 110 440 180" stroke="#dc2626" stroke-width="6" fill="none"/>` + label(470, 140, 'Circumflex', 'start', 12) + line(466, 136, 430, 140);
  s += label(470, 92, 'Left main', 'start', 12) + line(466, 88, 332, 84);
  s += label(300, 385, 'Front view. Arteries fill mainly during diastole.', 'middle', 11);
  return `<svg viewBox="0 0 640 400" role="img" aria-label="Coronary arteries: right coronary, left main, LAD and circumflex">${s}</svg>`;
}

function conduction() {
  let s = '';
  s += `<path d="M150 70 Q 110 70 108 130 L 115 230 Q 140 350 290 390 Q 430 345 455 230 L 455 130 Q 450 70 410 70 Z" fill="#fef2f2" stroke="#7f1d1d" stroke-width="2"/>`;
  s += `<line x1="110" y1="190" x2="455" y2="190" stroke="#9ca3af" stroke-width="2"/>`;
  s += label(180, 130, 'RA', 'middle', 13) + label(380, 130, 'LA', 'middle', 13) + label(185, 290, 'RV', 'middle', 13) + label(395, 290, 'LV', 'middle', 13);
  const y = '#f59e0b';
  s += `<circle cx="140" cy="95" r="12" fill="${y}" stroke="#92400e"/>`;
  s += `<path d="M150 100 Q 200 140 265 180 M150 100 Q 250 100 330 120" stroke="${y}" stroke-width="2" stroke-dasharray="4 3" fill="none"/>`;
  s += `<circle cx="270" cy="185" r="10" fill="${y}" stroke="#92400e"/>`;
  s += `<path d="M275 192 L 285 225" stroke="${y}" stroke-width="6"/>`;
  s += `<path d="M283 225 Q 270 300 250 345 M287 225 Q 300 300 330 348" stroke="${y}" stroke-width="4" fill="none"/>`;
  s += `<path d="M250 345 Q 190 330 150 260 M250 345 Q 230 370 210 360 M330 348 Q 400 330 430 250 M330 348 Q 350 370 370 360" stroke="${y}" stroke-width="2" fill="none"/>`;
  const tag = (x1, y1, x2, y2, t, a, t2) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12) + (t2 ? label(x2 + (a === 'start' ? 4 : -4), y2 + 20, t2, a, 11) : '');
  s += tag(128, 92, 90, 40, '1. SA node', 'end', 'pacemaker, 60 to 100');
  s += tag(262, 190, 90, 205, '2. AV node', 'end', 'delay, 40 to 60');
  s += tag(288, 210, 520, 185, '3. Bundle of His', 'start');
  s += tag(318, 300, 520, 255, '4. Bundle branches', 'start');
  s += tag(415, 300, 520, 320, '5. Purkinje fibers', 'start', '20 to 40');
  return `<svg viewBox="-50 0 730 410" role="img" aria-label="Cardiac conduction system from SA node to Purkinje fibers">${s}</svg>`;
}

function ecg() {
  let s = '';
  // grid
  for (let x = 20; x <= 620; x += 10) s += `<line x1="${x}" y1="20" x2="${x}" y2="220" stroke="${x % 50 === 20 ? '#fca5a5' : '#fee2e2'}" stroke-width="${x % 50 === 20 ? 1.2 : 0.6}"/>`;
  for (let y = 20; y <= 220; y += 10) s += `<line x1="20" y1="${y}" x2="620" y2="${y}" stroke="${(y - 20) % 50 === 0 ? '#fca5a5' : '#fee2e2'}" stroke-width="${(y - 20) % 50 === 0 ? 1.2 : 0.6}"/>`;
  const base = 150;
  const beat = (x) => `M${x} ${base} L${x + 30} ${base} Q ${x + 42} ${base - 22} ${x + 54} ${base} L${x + 78} ${base} L${x + 84} ${base + 12} L${x + 94} ${base - 105} L${x + 104} ${base + 25} L${x + 110} ${base} L${x + 140} ${base} Q ${x + 165} ${base - 40} ${x + 190} ${base} L${x + 260} ${base}`;
  s += `<path d="${beat(20)} ${beat(280).replace('M', 'L')}" stroke="#111827" stroke-width="2.2" fill="none"/>`;
  s += label(62, 118, 'P', 'middle', 14) + label(114, 40, 'R', 'middle', 14) + label(100, 178, 'Q', 'middle', 12) + label(126, 190, 'S', 'middle', 12) + label(185, 100, 'T', 'middle', 14);
  // intervals
  s += `<line x1="50" y1="200" x2="98" y2="200" stroke="#2563eb" stroke-width="2"/>` + label(74, 214, 'PR 0.12 to 0.20 s', 'middle', 11);
  s += `<line x1="98" y1="232" x2="130" y2="232" stroke="#16a34a" stroke-width="2"/>` + label(114, 246, 'QRS under 0.12 s', 'middle', 11);
  s += `<line x1="130" y1="${base - 8}" x2="160" y2="${base - 8}" stroke="#ca8a04" stroke-width="2"/>` + label(205, 130, 'ST segment', 'start', 11);
  // R-R
  s += `<line x1="114" y1="30" x2="374" y2="30" stroke="#6b7280" stroke-dasharray="4 3"/>` + label(244, 26, 'R to R: 300 ÷ big boxes = rate', 'middle', 11);
  s += label(300, 270, 'P: atria depolarize. QRS: ventricles depolarize. T: ventricles repolarize.', 'middle', 12);
  s += label(300, 288, 'Small box 0.04 s; big box 0.20 s', 'middle', 11);
  return `<svg viewBox="0 0 640 300" role="img" aria-label="Normal ECG waves and intervals on grid paper">${s}</svg>`;
}

function cardiacCycle() {
  let s = '';
  const X = (t) => 70 + t * 560; // t from 0 to 1 (one cycle)
  // axes
  s += line(70, 30, 70, 250) + line(70, 250, 630, 250);
  s += label(40, 140, 'mmHg', 'middle', 11);
  const Y = (p) => 250 - p * 1.7; // 0..120 mmHg
  // aortic pressure
  s += `<path d="M${X(0)} ${Y(80)} L${X(0.12)} ${Y(80)} Q ${X(0.25)} ${Y(122)} ${X(0.38)} ${Y(100)} L${X(0.4)} ${Y(94)} L${X(0.41)} ${Y(98)} Q ${X(0.7)} ${Y(88)} ${X(1)} ${Y(80)}" stroke="#dc2626" stroke-width="2.5" fill="none"/>`;
  // LV pressure
  s += `<path d="M${X(0)} ${Y(8)} L${X(0.05)} ${Y(12)} L${X(0.08)} ${Y(8)} Q ${X(0.1)} ${Y(40)} ${X(0.12)} ${Y(80)} Q ${X(0.25)} ${Y(125)} ${X(0.38)} ${Y(100)} Q ${X(0.43)} ${Y(30)} ${X(0.48)} ${Y(6)} L${X(1)} ${Y(8)}" stroke="#7c3aed" stroke-width="2.5" fill="none"/>`;
  // LA pressure
  s += `<path d="M${X(0)} ${Y(6)} L${X(0.05)} ${Y(12)} L${X(0.1)} ${Y(5)} Q ${X(0.3)} ${Y(10)} ${X(0.47)} ${Y(15)} L${X(0.55)} ${Y(6)} L${X(1)} ${Y(8)}" stroke="#2563eb" stroke-width="2" fill="none"/>`;
  s += label(X(0.6), Y(92), 'Aortic pressure', 'start', 12) + label(X(0.26), Y(70), 'Left ventricle', 'middle', 12) + label(X(0.7), Y(20), 'Left atrium', 'start', 12);
  // events
  const ev = (t, txt, row) => `<line x1="${X(t)}" y1="30" x2="${X(t)}" y2="${256 + row * 24}" stroke="#9ca3af" stroke-dasharray="3 3"/>` + label(X(t), 270 + row * 24, txt, 'middle', 11);
  s += ev(0.08, 'AV valves close (S1)', 0) + ev(0.12, 'Aortic valve opens', 1) + ev(0.4, 'Aortic valve closes (S2)', 0) + ev(0.48, 'AV valves open', 1);
  s += label(X(0.25), 45, 'SYSTOLE', 'middle', 12) + label(X(0.74), 45, 'DIASTOLE (filling)', 'middle', 12);
  s += label(X(0.03), 300, '', 'middle', 10);
  return `<svg viewBox="0 0 660 305" role="img" aria-label="Pressures in the left atrium, left ventricle and aorta over one cardiac cycle with valve events">${s}</svg>`;
}

function vesselWalls() {
  let s = '';
  const ring = (cx, cy, r, w, c, st) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>` + (st ? `<circle cx="${cx}" cy="${cy}" r="${r + w / 2}" fill="none" stroke="${st}" stroke-width="0.8"/>` : '');
  // artery
  let cx = 110, cy = 110;
  s += `<circle cx="${cx}" cy="${cy}" r="70" fill="#fde68a" stroke="#a16207"/>` + `<circle cx="${cx}" cy="${cy}" r="58" fill="#f87171" stroke="#991b1b"/>` + `<circle cx="${cx}" cy="${cy}" r="34" fill="#fef2f2" stroke="#9ca3af"/>` + `<circle cx="${cx}" cy="${cy}" r="30" fill="#dc2626"/>`;
  s += label(cx, 205, 'Artery', 'middle', 14) + label(cx, 223, 'thick muscular wall,', 'middle', 11) + label(cx, 238, 'round, small lumen', 'middle', 11);
  // vein
  cx = 330;
  s += `<ellipse cx="${cx}" cy="${cy}" rx="78" ry="55" fill="#fde68a" stroke="#a16207"/>` + `<ellipse cx="${cx}" cy="${cy}" rx="62" ry="40" fill="#fca5a5" stroke="#991b1b"/>` + `<ellipse cx="${cx}" cy="${cy}" rx="56" ry="34" fill="#fef2f2" stroke="#9ca3af"/>` + `<ellipse cx="${cx}" cy="${cy}" rx="53" ry="31" fill="#7f1d1d"/>`;
  s += `<path d="M${cx - 30} ${cy - 28} Q ${cx - 10} ${cy} ${cx - 2} ${cy + 4} M${cx + 30} ${cy - 28} Q ${cx + 10} ${cy} ${cx + 2} ${cy + 4}" stroke="#fef2f2" stroke-width="3" fill="none"/>`;
  s += label(cx, 205, 'Vein', 'middle', 14) + label(cx, 223, 'thin wall, wide lumen,', 'middle', 11) + label(cx, 238, 'valves (shown)', 'middle', 11);
  // capillary
  cx = 520;
  s += `<circle cx="${cx}" cy="${cy}" r="18" fill="#fef2f2" stroke="#6b7280" stroke-width="3"/><circle cx="${cx}" cy="${cy}" r="9" fill="#dc2626"/>`;
  s += label(cx, 205, 'Capillary', 'middle', 14) + label(cx, 223, 'endothelium only,', 'middle', 11) + label(cx, 238, 'one RBC wide', 'middle', 11);
  // layer key
  const key = (y, c, t) => `<rect x="420" y="${y}" width="14" height="14" fill="${c}" stroke="#374151"/>` + label(440, y + 12, t, 'start', 11);
  s += key(260, '#fef2f2', 'Tunica intima (endothelium)') + key(280, '#f87171', 'Tunica media (smooth muscle)') + key(300, '#fde68a', 'Tunica externa (collagen)');
  s += label(30, 280, 'Arteries: media thickest.', 'start', 12) + label(30, 298, 'Veins: externa thickest.', 'start', 12);
  return `<svg viewBox="0 0 640 320" role="img" aria-label="Cross-sections of an artery, vein and capillary showing the three tunics">${s}</svg>`;
}

function capillaryExchange() {
  let s = '';
  s += `<defs><marker id="ce-o" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#2563eb"/></marker><marker id="ce-i" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#16a34a"/></marker></defs>`;
  s += `<rect x="40" y="110" width="560" height="60" rx="30" fill="#fee2e2" stroke="#b91c1c" stroke-width="2"/>`;
  s += `<rect x="40" y="110" width="200" height="60" rx="30" fill="#fecaca"/>`;
  s += label(90, 145, 'Arterial end', 'middle', 12) + label(550, 145, 'Venous end', 'middle', 12) + label(320, 145, 'blood flow →', 'middle', 12);
  const out = (x) => `<line x1="${x}" y1="108" x2="${x}" y2="60" stroke="#2563eb" stroke-width="3" marker-end="url(#ce-o)"/>`;
  const inn = (x) => `<line x1="${x}" y1="230" x2="${x}" y2="176" stroke="#16a34a" stroke-width="3" marker-end="url(#ce-i)"/>`;
  s += out(130) + out(170) + out(210) + out(300) + inn(420) + inn(480) + inn(330);
  s += label(170, 30, 'Hydrostatic (blood) pressure pushes OUT', 'middle', 12) + label(170, 46, '35 mmHg at arterial end', 'middle', 11);
  s += label(450, 250, 'Oncotic pressure (albumin) pulls IN', 'middle', 12) + label(450, 266, 'about 25 mmHg all along', 'middle', 11);
  // lymph vessel
  s += `<path d="M470 95 Q 520 40 600 60 Q 630 70 640 40" stroke="#7c3aed" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="470" cy="95" r="5" fill="#7c3aed"/>` + label(560, 30, 'Lymph capillary takes the extra', 'middle', 11);
  s += label(320, 300, 'Net: a little more leaves than returns; lymph carries the rest back.', 'middle', 12);
  s += label(320, 318, 'Edema: pressure too high, protein too low, leaky walls, or blocked lymph.', 'middle', 11);
  return `<svg viewBox="0 0 660 330" role="img" aria-label="Capillary exchange: hydrostatic pressure pushes fluid out, oncotic pressure pulls it in, lymph returns the excess">${s}</svg>`;
}

function raas() {
  let s = '';
  s += `<defs><marker id="ra-a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#374151"/></marker></defs>`;
  const box = (x, y, w, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="${sub ? 46 : 32}" rx="10" fill="${c}" stroke="#374151"/>` + label(x + w / 2, y + 21, t, 'middle', 12) + (sub ? label(x + w / 2, y + 38, sub, 'middle', 10) : '');
  const arr = (x1, y1, x2, y2, t) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#374151" stroke-width="1.8" marker-end="url(#ra-a)"/>` + (t ? label((x1 + x2) / 2 + 8, (y1 + y2) / 2 + 4, t, 'start', 10) : '');
  s += box(20, 20, 190, 'Low BP or low volume', 'sensed by the kidney', '#fee2e2');
  s += box(250, 20, 150, 'Kidney releases', 'RENIN', '#ede9fe');
  s += box(440, 20, 180, 'Angiotensinogen', '(from the liver)', '#f3f4f6');
  s += box(440, 110, 180, 'Angiotensin I', '', '#e0f2fe');
  s += box(440, 190, 180, 'ANGIOTENSIN II', '', '#bae6fd');
  s += arr(210, 43, 245, 43) + arr(400, 43, 435, 43) + arr(530, 66, 530, 106, 'renin acts') + arr(530, 142, 530, 186, 'ACE (lungs)');
  s += box(20, 270, 180, 'Vasoconstriction', 'raises resistance', '#fef3c7');
  s += box(220, 270, 200, 'Adrenal: ALDOSTERONE', 'keep Na+ and water, lose K+', '#fef3c7');
  s += box(440, 270, 180, 'Pituitary: ADH + thirst', 'keep water, drink more', '#fef3c7');
  s += arr(470, 222, 120, 266) + arr(530, 222, 320, 266) + arr(570, 222, 560, 266);
  s += box(160, 350, 320, 'Blood pressure and volume RISE', 'negative feedback shuts renin off', '#dcfce7');
  s += arr(110, 316, 240, 346) + arr(320, 316, 320, 346) + arr(530, 316, 400, 346);
  s += label(320, 418, 'Drugs: ACE inhibitors (-pril) block ACE; ARBs (-sartan) block the angiotensin II receptor.', 'middle', 11);
  return `<svg viewBox="0 0 640 430" role="img" aria-label="Renin-angiotensin-aldosterone system cascade">${s}</svg>`;
}

function pulsePoints() {
  let s = '';
  // simple body outline
  s += `<ellipse cx="200" cy="55" rx="30" ry="36" fill="#fde7d4" stroke="#9a6b4f"/>`;
  s += `<rect x="186" y="88" width="28" height="18" fill="#fde7d4" stroke="#9a6b4f"/>`;
  s += `<path d="M140 106 L260 106 L255 270 L145 270 Z" fill="#fde7d4" stroke="#9a6b4f"/>`;
  s += `<path d="M140 110 L95 250 L80 300 L98 304 L120 250 L150 160" fill="#fde7d4" stroke="#9a6b4f"/>`;
  s += `<path d="M260 110 L305 250 L320 300 L302 304 L280 250 L250 160" fill="#fde7d4" stroke="#9a6b4f"/>`;
  s += `<path d="M145 270 L150 420 L140 500 L175 505 L185 420 L198 280 L202 280 L215 420 L225 505 L260 500 L250 420 L255 270 Z" fill="#fde7d4" stroke="#9a6b4f"/>`;
  const pt = (x, y, t, side) => `<circle cx="${x}" cy="${y}" r="6" fill="#dc2626" stroke="#7f1d1d"/>` + line(x, y, side === 'L' ? 70 : 330, y) + label(side === 'L' ? 66 : 334, y + 4, t, side === 'L' ? 'end' : 'start', 12);
  s += pt(176, 45, 'Temporal', 'L');
  s += pt(190, 98, 'Carotid', 'L');
  s += pt(224, 150, 'Apical (heart)', 'R');
  s += pt(283, 205, 'Brachial', 'R');
  s += pt(96, 285, 'Radial', 'L');
  s += pt(220, 285, 'Femoral', 'R');
  s += pt(168, 410, 'Popliteal (behind knee)', 'L');
  s += pt(242, 488, 'Posterior tibial', 'R');
  s += pt(156, 498, 'Dorsalis pedis', 'L');
  return `<svg viewBox="-120 0 620 520" role="img" aria-label="Pulse points of the body">${s}</svg>`;
}

function fetalCirculation() {
  let s = '';
  s += `<defs><marker id="fc-a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#374151"/></marker></defs>`;
  const box = (x, y, w, h, t, c, sub) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${c}" stroke="#374151"/>` + label(x + w / 2, y + h / 2 + (sub ? -2 : 4), t, 'middle', 12) + (sub ? label(x + w / 2, y + h / 2 + 14, sub, 'middle', 10) : '');
  const arr = (d, c = '#374151') => `<path d="${d}" stroke="${c}" stroke-width="2.2" fill="none" marker-end="url(#fc-a)"/>`;
  s += box(20, 330, 120, 50, 'Placenta', '#fbcfe8', 'gas + nutrient exchange');
  s += box(200, 300, 120, 40, 'Liver', '#e7e5e4');
  s += box(220, 190, 120, 40, 'Right atrium', '#c7d2fe');
  s += box(400, 190, 120, 40, 'Left atrium', '#fecaca');
  s += box(220, 100, 120, 40, 'Right ventricle', '#c7d2fe');
  s += box(400, 100, 120, 40, 'Left ventricle', '#fecaca');
  s += box(220, 20, 120, 36, 'Pulmonary trunk', '#c7d2fe');
  s += box(400, 20, 120, 36, 'Aorta', '#fecaca');
  s += box(560, 100, 80, 40, 'Lungs', '#f3f4f6', '(little flow)');
  s += arr('M140 345 C 180 345, 190 330, 195 320', '#db2777') + label(150, 300, 'Umbilical vein', 'start', 11) + label(150, 314, '(O2-rich)', 'start', 10);
  s += arr('M320 310 C 360 290, 330 250, 300 236') + label(345, 280, '1. Ductus venosus', 'start', 12) + label(345, 294, '(skips liver)', 'start', 10);
  s += arr('M340 210 L 395 210', '#b91c1c') + label(368, 166, '2. Foramen ovale', 'middle', 12) + label(368, 180, '(skips lungs)', 'middle', 10);
  s += arr('M280 190 L 280 145') + arr('M460 190 L 460 145');
  s += arr('M280 100 L 280 60') + arr('M460 100 L 460 60');
  s += arr('M340 38 L 395 38', '#b91c1c') + label(368, 76, '3. Ductus arteriosus', 'middle', 12) + label(368, 90, '(skips lungs)', 'middle', 10);
  s += arr('M520 38 C 670 38, 670 380, 145 372', '#6b7280') + label(590, 300, 'Umbilical arteries', 'end', 11) + label(590, 314, '(O2-poor, back to placenta)', 'end', 10);
  return `<svg viewBox="0 0 680 400" role="img" aria-label="Fetal circulation with its three shunts">${s}</svg>`;
}

function lymphatic() {
  let s = '';
  s += `<ellipse cx="200" cy="55" rx="30" ry="36" fill="#fde7d4" stroke="#9a6b4f"/>`;
  s += `<rect x="186" y="88" width="28" height="18" fill="#fde7d4" stroke="#9a6b4f"/>`;
  s += `<path d="M140 106 L260 106 L255 290 L145 290 Z" fill="#fde7d4" stroke="#9a6b4f"/>`;
  s += `<path d="M140 110 L95 250 L80 300 L98 304 L120 250 L150 160" fill="#fde7d4" stroke="#9a6b4f"/>`;
  s += `<path d="M260 110 L305 250 L320 300 L302 304 L280 250 L250 160" fill="#fde7d4" stroke="#9a6b4f"/>`;
  s += `<path d="M145 290 L150 440 L175 445 L198 300 L202 300 L225 445 L250 440 L255 290 Z" fill="#fde7d4" stroke="#9a6b4f"/>`;
  // right lymphatic territory shading (viewer's left = body's right): right arm, right head/chest
  s += `<path d="M140 106 L200 106 L200 180 L150 180 Z" fill="#bfdbfe" opacity="0.6"/><path d="M140 110 L95 250 L80 300 L98 304 L120 250 L150 160 Z" fill="#bfdbfe" opacity="0.6"/><path d="M200 19 A30 36 0 0 0 200 91 Z" fill="#bfdbfe" opacity="0.6"/><rect x="186" y="88" width="14" height="18" fill="#bfdbfe" opacity="0.6"/>`;
  // vessels
  const g = '#16a34a';
  s += `<path d="M205 260 L 205 130 Q 205 112 222 110" stroke="${g}" stroke-width="4" fill="none"/>`;
  s += `<ellipse cx="205" cy="262" rx="7" ry="10" fill="${g}"/>`;
  s += `<path d="M175 300 L 195 262 M225 300 L 213 262 M170 420 L 180 330 M230 420 L 220 330" stroke="${g}" stroke-width="2" fill="none"/>`;
  s += `<path d="M120 240 L 165 120 M280 240 L 235 120" stroke="${g}" stroke-width="2" fill="none"/>`;
  const node = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4" fill="#15803d" stroke="#052e16"/>`;
  [[180, 92], [220, 92], [175, 100], [225, 100], [158, 128], [242, 128], [152, 136], [248, 136], [178, 300], [222, 300], [183, 310], [217, 310]].forEach(([x, y]) => { s += node(x, y); });
  s += `<ellipse cx="200" cy="125" rx="14" ry="10" fill="#fde047" stroke="#a16207"/>`;
  s += `<ellipse cx="248" cy="225" rx="14" ry="9" fill="#a855f7" stroke="#6b21a8"/>`;
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12);
  s += tag(175, 92, 70, 70, 'Cervical nodes', 'end');
  s += tag(214, 125, 340, 110, 'Thymus', 'start');
  s += tag(152, 136, 70, 140, 'Axillary nodes', 'end');
  s += tag(205, 200, 340, 165, 'Thoracic duct', 'start');
  s += tag(262, 225, 340, 225, 'Spleen', 'start');
  s += tag(205, 266, 340, 270, 'Cisterna chyli', 'start');
  s += tag(183, 310, 70, 320, 'Inguinal nodes', 'end');
  s += `<rect x="-60" y="400" width="14" height="14" fill="#bfdbfe" stroke="#1d4ed8"/>` + label(-40, 412, 'Right lymphatic duct drains', 'start', 11) + label(-40, 427, 'the shaded area (right arm,', 'start', 11) + label(-40, 442, 'right head and chest)', 'start', 11);
  s += label(300, 412, 'Thoracic duct drains', 'start', 11) + label(300, 427, 'everything else', 'start', 11);
  return `<svg viewBox="-70 0 530 460" role="img" aria-label="Lymphatic system: nodes, thymus, spleen and ducts">${s}</svg>`;
}

function inflammation() {
  let s = '';
  s += `<defs><marker id="in-a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#374151"/></marker></defs>`;
  // tissue
  s += `<rect x="20" y="40" width="600" height="250" rx="10" fill="#fef3c7" stroke="#d97706"/>`;
  s += `<path d="M40 70 L 70 50 L 90 75 L 60 95 Z" fill="#6b7280"/>` + label(70, 115, 'Splinter + bacteria', 'middle', 11);
  for (const [x, y] of [[95, 80], [102, 92], [88, 98]]) s += `<circle cx="${x}" cy="${y}" r="3" fill="#16a34a"/>`;
  s += `<circle cx="180" cy="80" r="18" fill="#c4b5fd" stroke="#6d28d9"/>`;
  for (const [x, y] of [[172, 74], [186, 78], [178, 88], [190, 88]]) s += `<circle cx="${x}" cy="${y}" r="3" fill="#4c1d95"/>`;
  s += label(180, 115, 'Mast cell', 'middle', 11) + label(180, 129, 'releases histamine', 'middle', 10);
  // capillary
  s += `<rect x="40" y="190" width="560" height="50" rx="25" fill="#fecaca" stroke="#b91c1c" stroke-width="2"/>`;
  s += label(500, 220, 'Capillary dilates', 'middle', 12);
  s += `<path d="M260 188 L 270 150 M330 188 L 320 150" stroke="#2563eb" stroke-width="2" marker-end="url(#in-a)"/>` + label(295, 140, 'Fluid leaks out (swelling)', 'middle', 11);
  // neutrophils
  const neu = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#fdf2f8" stroke="#9d174d"/><circle cx="${x - 4}" cy="${y - 2}" r="3.5" fill="#7c3aed"/><circle cx="${x + 4}" cy="${y}" r="3.5" fill="#7c3aed"/><circle cx="${x}" cy="${y + 5}" r="3.5" fill="#7c3aed"/>`;
  s += neu(410, 215) + neu(380, 178) + neu(330, 110) + neu(140, 95);
  s += `<path d="M400 168 Q 370 130 345 118" stroke="#374151" stroke-width="1.5" fill="none" marker-end="url(#in-a)"/>`;
  s += label(430, 160, 'Neutrophils squeeze out', 'start', 11) + label(430, 174, '(diapedesis) and follow', 'start', 11) + label(430, 188, 'signals (chemotaxis)', 'start', 11);
  s += label(320, 275, 'Red + hot (more blood) · Swollen (leaky) · Painful (pressure, chemicals) · Loss of function', 'middle', 12);
  return `<svg viewBox="0 0 640 300" role="img" aria-label="Inflammation: mast cells release histamine, capillaries dilate and leak, neutrophils move to the injury">${s}</svg>`;
}

function adaptiveResponse() {
  let s = '';
  s += `<defs><marker id="ar-a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#374151"/></marker></defs>`;
  const box = (x, y, w, t, sub, c) => `<rect x="${x}" y="${y}" width="${w}" height="50" rx="12" fill="${c}" stroke="#374151"/>` + label(x + w / 2, y + 22, t, 'middle', 12) + label(x + w / 2, y + 39, sub, 'middle', 10);
  const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#374151" stroke-width="1.8" marker-end="url(#ar-a)"/>`;
  s += box(220, 15, 200, 'Dendritic cell', 'presents antigen on MHC II', '#fef3c7');
  s += box(220, 105, 200, 'Helper T cell (CD4)', 'activated, releases cytokines', '#dbeafe');
  s += arr(320, 65, 320, 100);
  s += box(20, 205, 250, 'Cytotoxic T cell (CD8)', 'CELL-MEDIATED', '#fee2e2');
  s += box(370, 205, 250, 'B cell', 'HUMORAL', '#dcfce7');
  s += arr(280, 155, 160, 200) + arr(360, 155, 480, 200);
  s += box(20, 295, 120, 'Kills infected', 'cells (MHC I)', '#fecaca');
  s += box(150, 295, 120, 'Memory T', 'cells', '#f3f4f6');
  s += box(370, 295, 120, 'Plasma cells', 'make antibodies', '#bbf7d0');
  s += box(500, 295, 120, 'Memory B', 'cells', '#f3f4f6');
  s += arr(100, 255, 80, 290) + arr(180, 255, 210, 290) + arr(460, 255, 430, 290) + arr(540, 255, 560, 290);
  s += label(320, 375, 'Memory cells make the second exposure fast and strong (the basis of vaccines).', 'middle', 11);
  return `<svg viewBox="0 0 640 385" role="img" aria-label="Adaptive immune response: antigen presentation, helper T cells, cytotoxic T cells and B cells">${s}</svg>`;
}

function antibody() {
  let s = '';
  // Y shape: heavy chains (blue) and light chains (green)
  s += `<path d="M300 300 L300 170 L230 80" stroke="#2563eb" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M330 300 L330 170 L400 80" stroke="#2563eb" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M268 175 L205 95" stroke="#16a34a" stroke-width="14" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M362 175 L425 95" stroke="#16a34a" stroke-width="14" fill="none" stroke-linecap="round"/>`;
  s += `<line x1="300" y1="190" x2="330" y2="190" stroke="#f59e0b" stroke-width="3"/><line x1="300" y1="202" x2="330" y2="202" stroke="#f59e0b" stroke-width="3"/>`;
  // variable tips
  s += `<circle cx="215" cy="82" r="20" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/><circle cx="415" cy="82" r="20" fill="none" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>`;
  s += `<polygon points="215,40 228,58 202,58" fill="#dc2626"/><polygon points="415,40 428,58 402,58" fill="#dc2626"/>`;
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12);
  s += tag(203, 52, 120, 30, 'Antigen', 'end');
  s += tag(196, 90, 120, 90, 'Antigen-binding site', 'end') + label(116, 108, '(variable region, Fab)', 'end', 11);
  s += tag(235, 140, 120, 160, 'Light chain', 'end');
  s += tag(334, 250, 460, 250, 'Heavy chain', 'start');
  s += tag(330, 196, 460, 190, 'Disulfide bonds', 'start');
  s += tag(318, 290, 460, 300, 'Constant region (Fc)', 'start') + label(464, 318, 'sets the class: G, A, M, E, D', 'start', 11);
  return `<svg viewBox="0 0 640 340" role="img" aria-label="Antibody structure: two heavy and two light chains with antigen-binding sites">${s}</svg>`;
}

function respTract() {
  let s = '';
  // head profile
  s += `<path d="M150 30 Q 90 30 85 90 L 70 110 L 88 118 Q 85 150 115 160 L 150 165 L 150 230" fill="#fde7d4" stroke="#9a6b4f" stroke-width="1.5"/>`;
  s += `<path d="M150 30 Q 210 30 215 100 L 205 230" fill="none" stroke="#9a6b4f" stroke-width="1.5"/>`;
  s += `<path d="M100 95 Q 140 85 165 100 L 165 200" stroke="#60a5fa" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M120 135 Q 150 140 165 150" stroke="#f472b6" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  // trachea
  s += `<rect x="158" y="200" width="16" height="90" fill="#bfdbfe" stroke="#1d4ed8"/>`;
  for (let y = 205; y < 290; y += 10) s += `<line x1="158" y1="${y}" x2="174" y2="${y}" stroke="#1d4ed8" stroke-width="1"/>`;
  // bronchi
  s += `<path d="M166 290 L 140 320 L 110 350 M166 290 L 200 315 L 235 345" stroke="#1d4ed8" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M110 350 L 95 380 M110 350 L 120 385 M235 345 L 225 380 M235 345 L 255 378" stroke="#1d4ed8" stroke-width="3" fill="none"/>`;
  // lungs
  s += `<path d="M150 300 Q 60 300 55 420 Q 60 470 150 460 Z" fill="#fecdd3" stroke="#be123c" opacity="0.6"/>`;
  s += `<path d="M182 300 Q 270 300 280 420 Q 270 470 190 460 L 200 420 Q 215 400 190 380 Z" fill="#fecdd3" stroke="#be123c" opacity="0.6"/>`;
  s += `<line x1="62" y1="370" x2="148" y2="350" stroke="#be123c"/><line x1="60" y1="410" x2="148" y2="400" stroke="#be123c"/><line x1="198" y1="350" x2="275" y2="400" stroke="#be123c"/>`;
  // diaphragm
  s += `<path d="M40 470 Q 165 420 300 470" stroke="#7c2d12" stroke-width="4" fill="none"/>`;
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12);
  s += tag(105, 95, 40, 60, 'Nasal cavity', 'end');
  s += tag(165, 130, 330, 110, 'Pharynx', 'start');
  s += tag(166, 190, 330, 175, 'Larynx', 'start');
  s += tag(174, 245, 330, 240, 'Trachea', 'start');
  s += tag(205, 318, 330, 300, 'Primary bronchi', 'start');
  s += tag(255, 378, 330, 360, 'Bronchioles', 'start');
  s += tag(90, 380, 30, 330, 'Right lung (3 lobes)', 'end');
  s += tag(260, 430, 330, 430, 'Left lung (2 lobes)', 'start');
  s += tag(165, 445, 330, 470, 'Diaphragm', 'start');
  s += tag(140, 140, 40, 150, 'Oral cavity', 'end');
  return `<svg viewBox="-110 20 560 470" role="img" aria-label="Respiratory tract from nasal cavity to lungs and diaphragm">${s}</svg>`;
}

function alveolus() {
  let s = '';
  s += `<path d="M300 20 L 300 80" stroke="#1d4ed8" stroke-width="16" stroke-linecap="round"/>`;
  const sac = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>`;
  [[250, 130, 45], [350, 130, 45], [300, 190, 45], [215, 210, 40], [385, 210, 40]].forEach(([x, y, r]) => { s += sac(x, y, r); });
  // capillaries
  s += `<path d="M150 120 C 200 60, 400 60, 450 120 C 480 200, 440 270, 300 260 C 160 270, 120 200, 150 120" stroke="#dc2626" stroke-width="5" fill="none" opacity="0.7"/>`;
  s += `<path d="M170 170 C 260 240, 340 240, 430 170" stroke="#2563eb" stroke-width="5" fill="none" opacity="0.6"/>`;
  // close-up box
  s += `<rect x="470" y="40" width="160" height="230" rx="10" fill="#f9fafb" stroke="#9ca3af"/>`;
  s += label(550, 60, 'Respiratory membrane', 'middle', 12);
  s += `<rect x="490" y="80" width="120" height="50" fill="#e0f2fe"/>` + label(550, 110, 'Alveolar air', 'middle', 11);
  s += `<rect x="490" y="130" width="120" height="8" fill="#93c5fd"/><rect x="490" y="138" width="120" height="4" fill="#d1d5db"/><rect x="490" y="142" width="120" height="8" fill="#fca5a5"/>`;
  s += `<rect x="490" y="150" width="120" height="60" fill="#fee2e2"/>` + label(550, 185, 'Capillary blood', 'middle', 11);
  s += `<line x1="500" y1="88" x2="500" y2="195" stroke="#16a34a" stroke-width="2.5" marker-end="url(#al-a)"/>` + label(550, 232, 'Green: O2 into blood', 'middle', 10);
  s += `<line x1="600" y1="200" x2="600" y2="93" stroke="#6b7280" stroke-width="2.5" marker-end="url(#al-b)"/>` + label(550, 252, 'Gray: CO2 out to air', 'middle', 10);
  s += `<defs><marker id="al-a" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#16a34a"/></marker><marker id="al-b" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#6b7280"/></marker></defs>`;
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12);
  s += tag(300, 40, 180, 30, 'Terminal bronchiole', 'end');
  s += tag(215, 210, 90, 230, 'Alveolus', 'end');
  s += tag(160, 110, 90, 90, 'Capillary (O2-rich out)', 'end');
  s += tag(200, 205, 90, 170, 'Capillary (O2-poor in)', 'end');
  s += label(300, 300, 'Type I cells form the thin wall; type II cells make surfactant; macrophages clean.', 'middle', 11);
  return `<svg viewBox="-40 0 690 310" role="img" aria-label="Alveoli with surrounding capillaries and a close-up of the respiratory membrane">${s}</svg>`;
}

function lungVolumes() {
  let s = '';
  const X = (t) => 60 + t * 380;
  const Y = (ml) => 290 - ml * 0.042; // 0..6000
  s += line(60, 30, 60, 290) + line(60, 290, 460, 290);
  s += label(30, 160, 'mL', 'middle', 11);
  for (const v of [0, 1200, 2400, 3600, 4800, 6000]) s += label(54, Y(v) + 4, String(v), 'end', 9) + `<line x1="60" y1="${Y(v)}" x2="460" y2="${Y(v)}" stroke="#f3f4f6"/>`;
  // trace: tidal between 2400 and 2900, then max inspire to 6000, max expire to 1200, back
  let d = `M${X(0)} ${Y(2400)}`;
  for (let i = 0; i < 3; i++) d += ` Q ${X(0.05 + i * 0.1)} ${Y(3100)} ${X(0.1 + i * 0.1)} ${Y(2400)}`;
  d += ` Q ${X(0.36)} ${Y(6400)} ${X(0.42)} ${Y(6000)} Q ${X(0.5)} ${Y(5800)} ${X(0.55)} ${Y(3000)} Q ${X(0.6)} ${Y(800)} ${X(0.65)} ${Y(1200)} Q ${X(0.7)} ${Y(1500)} ${X(0.75)} ${Y(2400)}`;
  for (let i = 0; i < 2; i++) d += ` Q ${X(0.8 + i * 0.1)} ${Y(3100)} ${X(0.85 + i * 0.1)} ${Y(2400)}`;
  s += `<path d="${d}" stroke="#2563eb" stroke-width="2.5" fill="none"/>`;
  // brackets on the right
  const br = (x, y1, y2, t, c) => `<line x1="${x}" y1="${Y(y1)}" x2="${x}" y2="${Y(y2)}" stroke="${c}" stroke-width="3"/>` + label(x + 6, (Y(y1) + Y(y2)) / 2 + 4, t, 'start', 11);
  s += br(470, 2400, 2900, 'TV 500', '#16a34a');
  s += br(470, 2900, 6000, 'IRV 3,100', '#f59e0b');
  s += br(470, 1200, 2400, 'ERV 1,200', '#a855f7');
  s += br(470, 0, 1200, 'RV 1,200', '#6b7280');
  s += br(560, 1200, 6000, 'VC 4,800', '#dc2626');
  s += br(620, 0, 6000, 'TLC 6,000', '#111827');
  s += label(260, 312, 'Normal breaths, then a maximal breath in and out (spirometer trace)', 'middle', 11);
  return `<svg viewBox="0 0 700 320" role="img" aria-label="Lung volumes and capacities on a spirometer trace">${s}</svg>`;
}

function o2Curve() {
  let s = '';
  const X = (p) => 70 + p * 4.6; // 0..100 mmHg
  const Y = (sat) => 270 - sat * 2.3;
  s += line(70, 30, 70, 270) + line(70, 270, 540, 270);
  for (const p of [0, 20, 40, 60, 80, 100]) s += label(X(p), 288, String(p), 'middle', 10);
  for (const v of [0, 25, 50, 75, 100]) s += label(64, Y(v) + 4, v + '%', 'end', 10);
  s += label(305, 306, 'PO2 (mmHg)', 'middle', 12) + label(70, 18, 'Hb O2 saturation', 'start', 11);
  const hill = (p50) => { let d = ''; for (let p = 1; p <= 100; p += 1) { const sat = 100 * Math.pow(p, 2.7) / (Math.pow(p, 2.7) + Math.pow(p50, 2.7)); d += (p === 1 ? 'M' : ' L') + X(p).toFixed(1) + ' ' + Y(sat).toFixed(1); } return d; };
  s += `<path d="${hill(19)}" stroke="#16a34a" stroke-width="2" fill="none" stroke-dasharray="5 4"/>`;
  s += `<path d="${hill(35)}" stroke="#dc2626" stroke-width="2" fill="none" stroke-dasharray="5 4"/>`;
  s += `<path d="${hill(26.8)}" stroke="#111827" stroke-width="3" fill="none"/>`;
  s += `<line x1="${X(60)}" y1="${Y(90)}" x2="${X(60)}" y2="270" stroke="#9ca3af" stroke-dasharray="3 3"/><line x1="70" y1="${Y(90)}" x2="${X(60)}" y2="${Y(90)}" stroke="#9ca3af" stroke-dasharray="3 3"/>`;
  s += label(X(62), Y(55), 'PO2 60 ≈ SpO2 90%', 'start', 11);
  s += `<circle cx="${X(40)}" cy="${Y(75)}" r="4" fill="#111827"/>` + label(X(41), Y(68), 'Tissues at rest: 75%', 'start', 11);
  s += `<circle cx="${X(100)}" cy="${Y(98)}" r="4" fill="#111827"/>` + label(X(100), Y(102), 'Lungs: 98%', 'end', 11);
  s += label(X(6), Y(92), 'Left shift: holds O2', 'start', 11) + label(X(6), Y(85), '(fetal Hb, cold, alkalosis, CO)', 'start', 10);
  s += label(X(52), Y(30), 'Right shift: releases O2', 'start', 11) + label(X(52), Y(23), '(CO2, acid, 2,3-BPG, exercise, heat)', 'start', 10);
  return `<svg viewBox="0 4 560 311" role="img" aria-label="Oxyhemoglobin dissociation curve with left and right shifts">${s}</svg>`;
}

function giTract() {
  let s = '';
  // body outline
  s += `<circle cx="237" cy="55" r="38" fill="#fef3e8" stroke="#9a6b4f" stroke-width="1.5"/>`;
  s += `<rect x="222" y="90" width="30" height="14" fill="#fef3e8"/>`;
  s += `<path d="M175 100 L 299 100 Q 322 112 322 160 L 316 470 Q 238 500 160 470 L 154 160 Q 152 112 175 100 Z" fill="#fef3e8" stroke="#9a6b4f" stroke-width="1.5"/>`;
  // mouth and salivary gland
  s += `<path d="M224 70 Q 237 80 250 70" stroke="#be123c" stroke-width="3" fill="none"/>`;
  s += `<ellipse cx="264" cy="72" rx="8" ry="6" fill="#c4b5fd" stroke="#6d28d9"/>`;
  // esophagus
  s += `<path d="M237 82 L 237 110 L 241 212" stroke="#f472b6" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  // liver (viewer's left) and gallbladder
  s += `<path d="M160 196 Q 175 176 252 188 Q 258 214 240 232 Q 200 250 160 238 Z" fill="#a0522d" opacity="0.85"/>`;
  s += `<ellipse cx="200" cy="245" rx="10" ry="7" fill="#84cc16" stroke="#3f6212"/>`;
  // stomach (viewer's right)
  s += `<path d="M241 210 C 290 192, 318 232, 300 268 C 285 294, 250 292, 240 278 C 252 264, 264 248, 241 230 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="1.5"/>`;
  // pancreas
  s += `<ellipse cx="262" cy="285" rx="36" ry="6" fill="#fde68a" stroke="#ca8a04" transform="rotate(-8 262 285)"/>`;
  // large intestine frame
  s += `<path d="M174 412 L 174 320 Q 174 310 184 310 L 286 310 Q 296 310 296 320 L 296 405 Q 296 428 268 432 Q 242 436 240 452 L 238 478" stroke="#d97706" stroke-width="13" fill="none" stroke-linejoin="round"/>`;
  s += `<path d="M172 416 Q 166 428 160 436" stroke="#d97706" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  // small intestine coils
  s += `<path d="M205 325 H 265 Q 279 334 265 343 H 205 Q 191 352 205 361 H 265 Q 279 370 265 379 H 205 Q 191 388 205 397 L 182 405" stroke="#fca5a5" stroke-width="8" fill="none" stroke-linejoin="round"/>`;
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12);
  s += tag(226, 73, 125, 70, 'Mouth', 'end');
  s += tag(239, 150, 125, 140, 'Esophagus', 'end');
  s += tag(180, 210, 125, 205, 'Liver', 'end');
  s += tag(192, 247, 125, 250, 'Gallbladder', 'end');
  s += tag(174, 350, 125, 340, 'Ascending colon', 'end');
  s += tag(174, 408, 125, 395, 'Cecum', 'end');
  s += tag(162, 433, 125, 440, 'Appendix', 'end');
  s += tag(270, 72, 345, 72, 'Salivary gland', 'start');
  s += tag(295, 240, 345, 225, 'Stomach', 'start');
  s += tag(290, 280, 345, 268, 'Pancreas', 'start');
  s += tag(286, 310, 345, 308, 'Transverse colon', 'start');
  s += tag(262, 360, 345, 345, 'Small intestine', 'start');
  s += tag(296, 385, 345, 390, 'Descending colon', 'start');
  s += tag(255, 433, 345, 432, 'Sigmoid colon', 'start');
  s += tag(239, 472, 345, 472, 'Rectum and anus', 'start');
  return `<svg viewBox="0 10 490 495" role="img" aria-label="Organs of the digestive system in a body outline">${s}</svg>`;
}

function stomachFig() {
  let s = '';
  s += `<rect x="240" y="8" width="20" height="80" fill="#fbcfe8" stroke="#be185d"/>`;
  s += `<path d="M250 78 C 262 30, 345 28, 352 90 C 366 180, 322 270, 222 276 C 172 279, 132 262, 110 246 L 92 242 L 92 210 L 110 212 C 140 216, 176 206, 192 182 C 212 152, 232 112, 240 88 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="4"/>`;
  s += `<rect x="236" y="78" width="28" height="9" rx="3" fill="#9d174d"/>`;
  s += `<rect x="84" y="206" width="12" height="40" rx="3" fill="#9d174d"/>`;
  // rugae
  for (const d of ['M170 236 Q 220 206 300 222', 'M205 200 Q 255 172 322 184', 'M232 160 Q 272 134 334 144', 'M150 244 Q 205 246 262 256']) s += `<path d="${d}" stroke="#db2777" stroke-width="2" fill="none" opacity="0.55"/>`;
  // region dividers
  s += `<line x1="246" y1="96" x2="354" y2="96" stroke="#6b7280" stroke-dasharray="4 4"/>`;
  s += `<line x1="192" y1="184" x2="214" y2="274" stroke="#6b7280" stroke-dasharray="4 4"/>`;
  // duodenum
  s += `<path d="M86 226 L 52 226 Q 32 226 32 248 L 32 320" stroke="#9d174d" stroke-width="26" fill="none"/>`;
  s += `<path d="M86 226 L 52 226 Q 32 226 32 248 L 32 320" stroke="#fecdd3" stroke-width="22" fill="none"/>`;
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12);
  s += tag(240, 40, 180, 30, 'Esophagus', 'end');
  s += tag(236, 83, 180, 70, 'Lower esophageal sphincter', 'end');
  s += tag(242, 108, 180, 112, 'Cardia', 'end');
  s += tag(196, 178, 150, 155, 'Lesser curvature', 'end');
  s += tag(84, 214, 60, 180, 'Pyloric sphincter', 'end');
  s += tag(32, 300, 70, 318, 'Duodenum', 'start');
  s += tag(150, 256, 170, 318, 'Pylorus (antrum)', 'start');
  s += tag(318, 64, 400, 50, 'Fundus', 'start');
  s += tag(334, 144, 400, 130, 'Rugae (folds)', 'start');
  s += tag(300, 200, 400, 190, 'Body', 'start');
  s += tag(340, 230, 400, 250, 'Greater curvature', 'start');
  // gastric gland key
  s += `<rect x="520" y="20" width="200" height="250" rx="10" fill="#f9fafb" stroke="#9ca3af"/>`;
  s += label(620, 44, 'Gastric gland cells', 'middle', 13);
  const key = [['#e0f2fe', 'Surface and mucous neck', 'cells: protective mucus'], ['#fecaca', 'Parietal cells: HCl', 'and intrinsic factor'], ['#c7d2fe', 'Chief cells: pepsinogen', 'and gastric lipase'], ['#bbf7d0', 'G cells: gastrin', '(mostly in the pylorus)']];
  key.forEach(([c, a, b], i) => { const y = 70 + i * 50; s += `<circle cx="540" cy="${y + 6}" r="9" fill="${c}" stroke="#6b7280"/>` + label(556, y + 3, a, 'start', 11) + label(556, y + 18, b, 'start', 11); });
  return `<svg viewBox="-70 0 800 340" role="img" aria-label="Regions of the stomach and the cells of the gastric glands">${s}</svg>`;
}

function villus() {
  let s = '';
  s += `<line x1="110" y1="320" x2="450" y2="320" stroke="#d97706" stroke-width="2"/>`;
  for (const cx of [178, 382]) s += `<path d="M${cx - 13} 320 L ${cx - 10} 352 Q ${cx} 366 ${cx + 10} 352 L ${cx + 13} 320 Z" fill="#fde68a" stroke="#d97706"/>`;
  s += `<path d="M230 320 L 230 110 A 50 50 0 0 1 330 110 L 330 320 Z" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>`;
  s += `<path d="M240 320 L 240 112 A 40 40 0 0 1 320 112 L 320 320 Z" fill="#ffedd5"/>`;
  // microvilli fuzz
  for (let y = 112; y <= 314; y += 8) s += `<line x1="230" y1="${y}" x2="223" y2="${y}" stroke="#f59e0b" stroke-width="2"/><line x1="330" y1="${y}" x2="337" y2="${y}" stroke="#f59e0b" stroke-width="2"/>`;
  for (let a = 190; a <= 350; a += 16) { const r = (a * Math.PI) / 180; s += `<line x1="${(280 + 50 * Math.cos(r)).toFixed(1)}" y1="${(110 + 50 * Math.sin(r)).toFixed(1)}" x2="${(280 + 57 * Math.cos(r)).toFixed(1)}" y2="${(110 + 57 * Math.sin(r)).toFixed(1)}" stroke="#f59e0b" stroke-width="2"/>`; }
  // capillaries
  for (const y of [150, 195, 240, 285]) s += `<line x1="248" y1="${y}" x2="312" y2="${y + 6}" stroke="#9333ea" stroke-width="1.5"/>`;
  s += `<path d="M248 320 L 248 118 A 32 32 0 0 1 280 86" stroke="#dc2626" stroke-width="4" fill="none"/>`;
  s += `<path d="M280 86 A 32 32 0 0 1 312 118 L 312 320" stroke="#2563eb" stroke-width="4" fill="none"/>`;
  // lacteal
  s += `<rect x="272" y="104" width="16" height="216" rx="8" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.5"/>`;
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12);
  s += tag(224, 150, 150, 120, 'Microvilli (brush border)', 'end');
  s += tag(234, 200, 150, 180, 'Absorptive epithelium', 'end');
  s += tag(248, 255, 150, 240, 'Capillary (from arteriole)', 'end');
  s += tag(172, 352, 150, 384, 'Intestinal crypt', 'end');
  s += tag(312, 76, 410, 50, 'Villus', 'start');
  s += tag(288, 180, 410, 140, 'Lacteal: fats to lymph', 'start');
  s += tag(312, 240, 410, 230, 'Venule: to portal vein', 'start');
  s += label(280, 408, 'Not to scale: microvilli are about 1 micrometer; a villus is about 0.5 to 1 mm.', 'middle', 11);
  return `<svg viewBox="0 30 570 390" role="img" aria-label="A villus with capillaries, a central lacteal and a brush border">${s}</svg>`;
}

function biliary() {
  let s = '';
  s += `<path d="M60 40 Q 300 0 430 60 Q 410 120 300 130 Q 200 140 60 112 Z" fill="#a0522d" opacity="0.8"/>`;
  // ducts
  const duct = (d) => `<path d="${d}" stroke="#16a34a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  s += duct('M185 110 L 222 142') + duct('M270 108 L 222 142') + duct('M222 142 L 222 182') + duct('M168 196 Q 200 196 222 184') + duct('M222 182 L 222 250 L 205 288');
  s += `<ellipse cx="148" cy="200" rx="32" ry="17" fill="#86efac" stroke="#15803d" stroke-width="1.5" transform="rotate(18 148 200)"/>`;
  // duodenum (C loop)
  const duo = 'M270 215 L 210 215 Q 185 215 185 240 L 185 320 Q 185 345 210 345 L 330 345';
  s += `<path d="${duo}" stroke="#be123c" stroke-width="28" fill="none"/><path d="${duo}" stroke="#fecdd3" stroke-width="24" fill="none"/>`;
  // pancreas
  s += `<path d="M210 262 Q 215 242 250 250 L 500 232 Q 532 238 520 258 L 300 282 Q 270 298 262 320 Q 222 332 210 300 Z" fill="#fde68a" stroke="#ca8a04" stroke-width="1.5"/>`;
  s += `<path d="M510 248 L 262 280 L 205 289" stroke="#a16207" stroke-width="3" fill="none"/>`;
  s += duct('M222 250 L 205 288');
  s += `<circle cx="201" cy="290" r="6" fill="#7c2d12"/>`;
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12);
  s += tag(360, 62, 470, 40, 'Liver', 'start');
  s += tag(250, 118, 470, 95, 'Right and left hepatic ducts', 'start');
  s += tag(222, 162, 470, 150, 'Common hepatic duct', 'start');
  s += tag(222, 225, 470, 200, 'Common bile duct', 'start');
  s += tag(400, 263, 470, 292, 'Pancreatic duct', 'start');
  s += tag(380, 268, 420, 325, 'Pancreas', 'start');
  s += tag(200, 190, 110, 140, 'Cystic duct', 'end');
  s += tag(132, 208, 100, 240, 'Gallbladder', 'end');
  s += tag(198, 290, 100, 285, 'Ampulla and sphincter (of Oddi)', 'end');
  s += tag(185, 330, 100, 330, 'Duodenum', 'end');
  return `<svg viewBox="-110 15 760 350" role="img" aria-label="Liver, gallbladder, bile ducts, pancreas and duodenum">${s}</svg>`;
}

function enzymeMap() {
  let s = '';
  const xs = [0, 100, 210, 320, 470, 610];
  const ws = [95, 105, 105, 145, 135, 155];
  const cell = (col, y, h, fill, text, bold) => {
    const lines = text.split('|');
    let t = `<rect x="${xs[col]}" y="${y}" width="${ws[col]}" height="${h}" rx="6" fill="${fill}" stroke="#d1d5db"/>`;
    const y0 = y + h / 2 - ((lines.length - 1) * 13) / 2 + 4;
    lines.forEach((ln, i) => { t += `<text x="${xs[col] + ws[col] / 2}" y="${y0 + i * 13}" ${font} font-size="11" ${bold ? 'font-weight="700"' : ''} fill="#1f2937" text-anchor="middle">${ln}</text>`; });
    return t;
  };
  ['Nutrient', 'Mouth', 'Stomach', 'Pancreas (into|small intestine)', 'Brush border|(small intestine)', 'End products|and route'].forEach((h, i) => { s += cell(i, 8, 36, '#f3f4f6', h, true); });
  const rows = [
    ['#fef3c7', ['Carbohydrates', 'Salivary|amylase', 'None', 'Pancreatic|amylase', 'Maltase, sucrase,|lactase, dextrinase', 'Monosaccharides|to blood (portal vein)']],
    ['#fee2e2', ['Proteins', 'None', 'Pepsin', 'Trypsin, chymotrypsin,|carboxypeptidase', 'Aminopeptidase,|dipeptidase', 'Amino acids|to blood (portal vein)']],
    ['#e0f2fe', ['Fats', 'Lingual lipase|(minor)', 'Gastric lipase|(minor)', 'Bile emulsifies, then|pancreatic lipase', 'None', 'Fatty acids and|monoglycerides|to lymph (lacteals)']],
    ['#ede9fe', ['Nucleic acids', 'None', 'None', 'Nucleases', 'Nucleosidases,|phosphatases', 'Sugars, bases,|phosphate to blood']],
  ];
  rows.forEach(([fill, cells], r) => { const y = 50 + r * 60; cells.forEach((t, c) => { s += cell(c, y, 56, fill, t, c === 0); }); });
  return `<svg viewBox="-4 2 773 290" role="img" aria-label="Table of digestive enzymes by nutrient, site and end product">${s}</svg>`;
}

function metabolismMap() {
  let s = '';
  s += `<defs><marker id="mm-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#374151"/></marker></defs>`;
  const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#374151" stroke-width="1.8" marker-end="url(#mm-a)"/>`;
  const box = (x, y, w, h, fill, lines) => { let t = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="#6b7280"/>`; const y0 = y + h / 2 - ((lines.length - 1) * 14) / 2 + 4; lines.forEach((ln, i) => { t += label(x + w / 2, y0 + i * 14, ln, 'middle', 12); }); return t; };
  s += `<rect x="215" y="175" width="420" height="215" rx="24" fill="#f0fdf4" stroke="#16a34a" stroke-dasharray="6 4"/>`;
  s += label(625, 194, 'Mitochondrion', 'end', 11) + label(40, 385, 'Cytoplasm', 'start', 11);
  s += label(105, 20, 'Carbohydrates', 'middle', 12) + label(350, 20, 'Fats (triglycerides)', 'middle', 12) + label(570, 20, 'Proteins', 'middle', 12);
  s += box(40, 30, 130, 32, '#fef3c7', ['Glucose']) + box(230, 30, 100, 32, '#e0f2fe', ['Glycerol']) + box(350, 30, 120, 32, '#e0f2fe', ['Fatty acids']) + box(510, 30, 120, 32, '#fee2e2', ['Amino acids']);
  s += box(40, 140, 130, 32, '#fef3c7', ['Pyruvate']);
  s += box(40, 240, 130, 34, '#fde2e2', ['Lactate (no O2)', 'only 2 ATP total']);
  s += box(250, 190, 120, 32, '#dcfce7', ['Acetyl CoA']);
  s += box(30, 318, 165, 40, '#f5f5f4', ['Ketone bodies', '(liver, low insulin)']);
  s += `<circle cx="320" cy="305" r="50" fill="#bbf7d0" stroke="#15803d"/>` + label(320, 296, 'Citric acid', 'middle', 12) + label(320, 310, 'cycle', 'middle', 12) + label(320, 326, '2 ATP, CO2 out', 'middle', 10);
  s += box(468, 276, 160, 62, '#fef9c3', ['Electron transport', 'chain: about 26 to 28', 'ATP; O2 + e- to H2O']);
  s += arr(105, 62, 105, 138) + label(98, 98, 'Glycolysis', 'end', 11) + label(98, 112, '(2 ATP)', 'end', 11);
  s += arr(270, 62, 118, 104);
  s += arr(410, 62, 334, 188) + label(382, 128, 'Beta-oxidation', 'start', 11);
  s += arr(570, 62, 368, 288) + label(500, 150, 'Deamination', 'start', 11) + label(500, 164, '(NH3 to urea)', 'start', 11);
  s += arr(170, 160, 248, 200) + label(205, 162, 'With O2', 'start', 10);
  s += arr(105, 172, 105, 238) + label(112, 210, 'No O2', 'start', 10);
  s += arr(262, 222, 175, 318);
  s += arr(312, 222, 316, 253);
  s += arr(370, 310, 466, 310) + label(418, 302, 'NADH, FADH2', 'middle', 10);
  s += label(330, 412, 'Total with oxygen: about 30 to 32 ATP per glucose', 'middle', 12);
  return `<svg viewBox="-30 4 680 418" role="img" aria-label="Map of cellular respiration showing where carbohydrates, fats and proteins enter">${s}</svg>`;
}

function kidney() {
  let s = '';
  s += `<path d="M200 40 C 300 40 332 120 320 160 C 300 180 300 230 320 250 C 332 300 292 370 200 370 C 100 370 70 290 70 205 C 70 120 100 40 200 40 Z" fill="#f4a582" stroke="#7c2d12" stroke-width="3"/>`;
  // pyramids
  const cx = 185, cy = 205, rx = 92, ry = 125, ax = 262;
  const apexes = [];
  for (const deg of [125, 152, 180, 208, 235]) {
    const t = (deg * Math.PI) / 180;
    const bx = cx + rx * Math.cos(t), by = cy + ry * Math.sin(t);
    const px = ax - (ax - bx) * 0.25, py = cy + (by - cy) * 0.3;
    const nx = -Math.sin(t) * 17, ny = Math.cos(t) * 17 * (ry / rx);
    s += `<path d="M${(bx + nx).toFixed(1)} ${(by + ny).toFixed(1)} L ${(bx - nx).toFixed(1)} ${(by - ny).toFixed(1)} L ${px.toFixed(1)} ${py.toFixed(1)} Z" fill="#b91c1c" opacity="0.55"/>`;
    apexes.push([px, py]);
  }
  // calyces and pelvis
  apexes.forEach(([x, y]) => { s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} L 282 205" stroke="#fde68a" stroke-width="11" stroke-linecap="round"/>`; });
  s += `<path d="M268 168 Q 296 180 308 200 L 308 214 Q 296 236 268 244 Q 284 205 268 168 Z" fill="#fde68a"/>`;
  s += `<path d="M306 214 Q 330 270 316 410" stroke="#eab308" stroke-width="11" fill="none"/>`;
  // vessels at hilum
  s += `<path d="M420 176 L 300 182" stroke="#2563eb" stroke-width="10"/>`;
  s += `<path d="M420 196 L 300 196" stroke="#dc2626" stroke-width="8"/>`;
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12);
  s += tag(110, 80, 40, 60, 'Renal capsule', 'end');
  s += tag(90, 270, 40, 300, 'Renal cortex', 'end');
  s += tag(135, 200, 40, 200, 'Renal pyramid (medulla)', 'end');
  s += tag((apexes[0][0] + 282) / 2, (apexes[0][1] + 205) / 2, 40, 105, 'Minor calyx', 'end');
  s += tag(292, 190, 440, 120, 'Renal pelvis', 'start');
  s += tag(410, 176, 440, 170, 'Renal vein', 'start');
  s += tag(410, 196, 440, 200, 'Renal artery', 'start');
  s += tag(320, 330, 440, 320, 'Ureter', 'start');
  s += tag(318, 232, 440, 240, 'Hilum', 'start');
  return `<svg viewBox="-120 30 760 390" role="img" aria-label="Frontal section of a kidney showing cortex, pyramids, calyces, pelvis and vessels">${s}</svg>`;
}

function nephron() {
  let s = '';
  s += `<rect x="-150" y="20" width="700" height="170" fill="#fef3c7"/><rect x="-150" y="190" width="700" height="225" fill="#fee2e2"/>`;
  s += label(-140, 180, 'Cortex', 'start', 12) + label(-140, 210, 'Medulla', 'start', 12);
  // vessels and corpuscle
  s += `<path d="M30 70 L 100 82" stroke="#dc2626" stroke-width="7"/><path d="M100 100 L 30 112" stroke="#dc2626" stroke-width="4"/>`;
  s += `<circle cx="125" cy="90" r="30" fill="#fff7ed" stroke="#b45309" stroke-width="3"/>`;
  for (const [x, y] of [[115, 82], [128, 78], [136, 90], [124, 98], [112, 94], [130, 102]]) s += `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#dc2626" stroke-width="3"/>`;
  // tubule
  s += `<path d="M154 92 C 170 60, 190 122, 210 90 S 250 58, 262 100 L 262 120" stroke="#f59e0b" stroke-width="9" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M262 300 L 262 375 Q 262 397 287 397 Q 312 397 312 375 L 312 290" stroke="#60a5fa" stroke-width="5" fill="none"/>`;
  s += `<path d="M312 290 L 312 150" stroke="#a855f7" stroke-width="9" fill="none"/>`;
  s += `<path d="M312 150 C 330 108, 352 170, 372 130 S 410 98, 432 120 L 456 120" stroke="#10b981" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M462 30 L 462 410" stroke="#6b7280" stroke-width="13"/>`;
  s += `<path d="M262 120 L 262 300" stroke="#60a5fa" stroke-width="5"/>`;
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12);
  s += tag(55, 75, 25, 45, 'Afferent arteriole', 'end');
  s += tag(55, 108, 25, 140, 'Efferent arteriole', 'end');
  s += tag(118, 84, 100, 30, 'Glomerulus', 'end');
  s += tag(144, 68, 170, 30, 'Glomerular (Bowman) capsule', 'start');
  s += tag(232, 72, 490, 60, 'Proximal convoluted tubule', 'start');
  s += tag(262, 250, 200, 260, 'Descending limb', 'end');
  s += tag(287, 397, 200, 400, 'Nephron loop (of Henle)', 'end');
  s += tag(312, 230, 490, 230, 'Thick ascending limb', 'start');
  s += tag(400, 108, 490, 100, 'Distal convoluted tubule', 'start');
  s += tag(462, 330, 490, 330, 'Collecting duct', 'start');
  return `<svg viewBox="-150 20 800 395" role="img" aria-label="A nephron with its renal corpuscle, tubule segments and collecting duct across cortex and medulla">${s}</svg>`;
}

function glomerulus() {
  let s = '';
  s += `<defs><marker id="gl-g" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#16a34a"/></marker><marker id="gl-r" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#dc2626"/></marker><marker id="gl-p" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#7c3aed"/></marker></defs>`;
  s += `<path d="M220 310 L 220 372" stroke="#f59e0b" stroke-width="22"/>`;
  s += `<circle cx="220" cy="190" r="120" fill="#fef3c7" stroke="#b45309" stroke-width="4"/>`;
  s += `<path d="M20 262 L 170 215" stroke="#dc2626" stroke-width="16"/><path d="M170 166 L 20 128" stroke="#dc2626" stroke-width="8"/>`;
  s += `<circle cx="220" cy="190" r="62" fill="#fecaca" stroke="#dc2626" stroke-width="3"/>`;
  s += label(220, 194, 'Glomerulus', 'middle', 12);
  s += `<line x1="262" y1="160" x2="330" y2="114" stroke="#16a34a" stroke-width="4" marker-end="url(#gl-g)"/>`;
  s += `<line x1="352" y1="190" x2="290" y2="190" stroke="#dc2626" stroke-width="4" marker-end="url(#gl-r)"/>`;
  s += `<line x1="330" y1="262" x2="272" y2="226" stroke="#7c3aed" stroke-width="4" marker-end="url(#gl-p)"/>`;
  s += label(340, 106, 'Blood pressure in glomerulus:', 'start', 12) + label(340, 121, '55 mmHg pushes fluid out', 'start', 12);
  s += label(360, 186, 'Capsular fluid pressure:', 'start', 12) + label(360, 201, '15 mmHg pushes back', 'start', 12);
  s += label(338, 268, 'Plasma protein (colloid osmotic)', 'start', 12) + label(338, 283, 'pull: 30 mmHg draws water back', 'start', 12);
  s += label(-50, 108, 'Efferent arteriole (narrow)', 'start', 12) + label(-50, 296, 'Afferent arteriole (wide)', 'start', 12);
  s += label(236, 358, 'Filtrate to proximal tubule', 'start', 12);
  s += `<rect x="60" y="384" width="500" height="34" rx="8" fill="#ecfdf5" stroke="#16a34a"/>` + label(310, 406, 'Net filtration pressure = 55 − (15 + 30) = about 10 mmHg outward', 'middle', 13);
  return `<svg viewBox="-60 30 660 395" role="img" aria-label="Pressures that drive and oppose glomerular filtration">${s}</svg>`;
}

function tubuleMap() {
  let s = '';
  const xs = [0, 130, 320, 460, 620];
  const ws = [125, 185, 135, 155, 150];
  const cell = (col, y, h, fill, text, bold) => {
    const lines = text.split('|');
    let t = `<rect x="${xs[col]}" y="${y}" width="${ws[col]}" height="${h}" rx="6" fill="${fill}" stroke="#d1d5db"/>`;
    const y0 = y + h / 2 - ((lines.length - 1) * 13) / 2 + 4;
    lines.forEach((ln, i) => { t += `<text x="${xs[col] + ws[col] / 2}" y="${y0 + i * 13}" ${font} font-size="11" ${bold ? 'font-weight="700"' : ''} fill="#1f2937" text-anchor="middle">${ln}</text>`; });
    return t;
  };
  ['Segment', 'Reabsorbs (to blood)', 'Secretes (to urine)', 'Hormones', 'Drugs acting here'].forEach((h, i) => { s += cell(i, 8, 30, '#f3f4f6', h, true); });
  const rows = [
    ['#fde68a', ['Proximal|convoluted tubule', 'About 65% of Na+ and water;|all glucose and amino acids;|most HCO3- and K+', 'H+, NH4+,|creatinine, drugs', 'Angiotensin II (more Na+);|PTH (less phosphate)', 'SGLT2 inhibitors,|acetazolamide']],
    ['#bfdbfe', ['Descending limb', 'Water only', 'None', 'None', 'Mannitol (osmotic,|keeps water in tubule)']],
    ['#e9d5ff', ['Thick|ascending limb', 'Na+, K+, 2 Cl- (about 25%|of Na+); no water, so|filtrate becomes dilute', 'None', 'None major', 'Loop diuretics|(furosemide)']],
    ['#a7f3d0', ['Distal|convoluted tubule', 'Na+ and Cl-;|Ca2+ (with PTH)', 'None major', 'PTH', 'Thiazides|(hydrochlorothiazide)']],
    ['#e5e7eb', ['Collecting duct', 'Water (with ADH);|Na+ (with aldosterone);|urea', 'K+ and H+', 'ADH, aldosterone;|ANP opposes', 'Spironolactone,|amiloride']],
  ];
  rows.forEach(([fill, cells], r) => { const y = 44 + r * 54; cells.forEach((t, c) => { s += cell(c, y, 50, c === 0 ? fill : '#ffffff', t, c === 0); }); });
  return `<svg viewBox="-4 2 778 316" role="img" aria-label="Table of what each tubule segment reabsorbs and secretes, with hormones and diuretics">${s}</svg>`;
}

function bladder() {
  let s = '';
  s += `<path d="M70 10 Q 100 80 152 172" stroke="#eab308" stroke-width="9" fill="none"/><path d="M370 10 Q 340 80 288 172" stroke="#eab308" stroke-width="9" fill="none"/>`;
  s += `<path d="M120 120 Q 110 40 220 40 Q 330 40 320 120 Q 330 230 250 262 L 238 274 L 202 274 L 190 262 Q 110 230 120 120 Z" fill="#fef9c3" stroke="#be185d" stroke-width="11"/>`;
  for (const d of ['M140 90 Q 155 80 170 90 T 200 90', 'M240 80 Q 255 70 270 80 T 300 80', 'M140 140 Q 155 130 170 140 T 200 140', 'M250 135 Q 265 125 280 135 T 305 135']) s += `<path d="${d}" stroke="#f9a8d4" stroke-width="2" fill="none"/>`;
  s += `<path d="M152 176 L 288 176 L 220 262 Z" fill="#fbcfe8" opacity="0.8"/>`;
  s += `<circle cx="152" cy="176" r="5" fill="#a16207"/><circle cx="288" cy="176" r="5" fill="#a16207"/>`;
  s += `<path d="M220 278 L 220 392" stroke="#be185d" stroke-width="16"/><path d="M220 278 L 220 392" stroke="#fbcfe8" stroke-width="10"/>`;
  s += `<rect x="198" y="266" width="44" height="12" rx="4" fill="#9d174d"/>`;
  s += `<line x1="110" y1="330" x2="330" y2="330" stroke="#92400e" stroke-dasharray="6 4"/>`;
  s += `<ellipse cx="220" cy="330" rx="24" ry="9" fill="#7c2d12"/>`;
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12);
  s += tag(92, 55, 40, 50, 'Ureter', 'end');
  s += tag(117, 150, 40, 140, 'Detrusor muscle (wall)', 'end');
  s += tag(150, 92, 40, 100, 'Rugae (folds)', 'end');
  s += tag(292, 176, 360, 170, 'Ureter opening', 'start');
  s += tag(238, 225, 360, 222, 'Trigone', 'start');
  s += tag(242, 272, 360, 268, 'Internal sphincter (involuntary)', 'start');
  s += tag(244, 330, 360, 322, 'External sphincter (voluntary)', 'start');
  s += tag(320, 330, 360, 345, 'Pelvic floor', 'start');
  s += tag(220, 380, 360, 385, 'Urethra', 'start');
  s += `<rect x="-200" y="190" width="290" height="170" rx="10" fill="#f9fafb" stroke="#9ca3af"/>`;
  const steps = ['Micturition reflex', '1. Bladder stretches (about 200 to 300 mL)', '2. Signals go to the sacral cord (S2 to S4)', '3. Parasympathetic nerves: detrusor', '    contracts, internal sphincter relaxes', '4. Brain (pons and cortex) decides when', '    the external sphincter relaxes'];
  steps.forEach((t, i) => { s += label(-188, 214 + i * 21, t, 'start', i === 0 ? 13 : 11); });
  return `<svg viewBox="-210 0 800 405" role="img" aria-label="Urinary bladder with ureters, trigone, sphincters and urethra, and the steps of the micturition reflex">${s}</svg>`;
}

function tableCells(xs, ws) {
  return (col, y, h, fill, text, bold) => {
    const lines = text.split('|');
    let t = `<rect x="${xs[col]}" y="${y}" width="${ws[col]}" height="${h}" rx="6" fill="${fill}" stroke="#d1d5db"/>`;
    const y0 = y + h / 2 - ((lines.length - 1) * 13) / 2 + 4;
    lines.forEach((ln, i) => { t += `<text x="${xs[col] + ws[col] / 2}" y="${y0 + i * 13}" ${font} font-size="11" ${bold ? 'font-weight="700"' : ''} fill="#1f2937" text-anchor="middle">${ln}</text>`; });
    return t;
  };
}

function fluidCompartments() {
  let s = '';
  s += label(340, 22, 'Total body water: about 42 L (60% of a 70 kg adult man)', 'middle', 13);
  s += `<path d="M40 50 L 40 42 L 438 42 L 438 50" stroke="#1d4ed8" fill="none"/>` + label(239, 37, 'ICF: about 28 L (40% of body weight)', 'middle', 12);
  s += `<path d="M442 50 L 442 42 L 640 42 L 640 50" stroke="#15803d" fill="none"/>` + label(541, 37, 'ECF: about 14 L (20%)', 'middle', 12);
  s += `<rect x="40" y="56" width="400" height="74" fill="#bfdbfe" stroke="#1d4ed8"/>` + label(240, 90, 'Intracellular fluid', 'middle', 14) + label(240, 108, 'inside about 30 trillion cells', 'middle', 11);
  s += `<rect x="440" y="56" width="150" height="74" fill="#bbf7d0" stroke="#15803d"/>` + label(515, 88, 'Interstitial', 'middle', 13) + label(515, 106, 'about 10.5 L', 'middle', 11);
  s += `<rect x="590" y="56" width="50" height="74" fill="#fecaca" stroke="#b91c1c"/>` + label(615, 88, 'Plasma', 'middle', 10) + label(615, 104, '3.5 L', 'middle', 10);
  s += `<line x1="440" y1="56" x2="440" y2="130" stroke="#111827" stroke-width="3" stroke-dasharray="5 3"/><line x1="590" y1="56" x2="590" y2="130" stroke="#111827" stroke-width="3" stroke-dasharray="5 3"/>`;
  s += line(440, 132, 400, 165) + label(400, 180, 'Cell membranes: water moves by osmosis', 'middle', 11);
  s += line(590, 132, 590, 200) + label(590, 214, 'Capillary walls: Starling forces', 'middle', 11);
  s += label(240, 250, 'Inside cells: K+, Mg2+, phosphate, proteins', 'middle', 12) + label(540, 250, 'Outside cells: Na+, Cl-, HCO3-', 'middle', 12);
  return `<svg viewBox="0 4 690 260" role="img" aria-label="Body water divided into intracellular fluid, interstitial fluid and plasma">${s}</svg>`;
}

function electrolyteTable() {
  let s = '';
  const xs = [0, 95, 215, 415, 615];
  const ws = [90, 115, 195, 195, 150];
  const cell = tableCells(xs, ws);
  ['Ion', 'Normal (adult)', 'Too LOW: signs', 'Too HIGH: signs', 'Main controls'].forEach((h, i) => { s += cell(i, 8, 30, '#f3f4f6', h, true); });
  const rows = [
    ['Sodium|(Na+)', '135 to 145|mEq/L', 'Confusion, headache,|seizures (SIADH, water excess)', 'Thirst, restlessness,|confusion (water loss)', 'ADH and thirst,|aldosterone, ANP'],
    ['Potassium|(K+)', '3.5 to 5.0|mEq/L', 'Weakness, cramps,|flat T waves, U waves', 'Peaked T waves, wide QRS,|arrhythmias, arrest', 'Aldosterone, insulin,|pH shifts'],
    ['Calcium|(Ca2+)', '8.5 to 10.5|mg/dL', 'Tetany, Chvostek and|Trousseau signs, long QT', 'Stones, bones, groans,|confusion, short QT', 'PTH, calcitriol,|calcitonin'],
    ['Magnesium|(Mg2+)', '1.5 to 2.5|mg/dL', 'Tremor, hyperreflexia,|torsades de pointes', 'Lost reflexes, slow|breathing, low BP', 'Kidneys; calcium|reverses high Mg'],
  ];
  rows.forEach((cells, r) => { const y = 44 + r * 54; cells.forEach((t, c) => { s += cell(c, y, 50, c === 2 ? '#eff6ff' : c === 3 ? '#fef2f2' : c === 0 ? '#fef9c3' : '#ffffff', t, c === 0); }); });
  s += label(382, 276, 'Ranges vary slightly between labs and textbooks.', 'middle', 11);
  return `<svg viewBox="-4 2 773 282" role="img" aria-label="Table of sodium, potassium, calcium and magnesium: normal ranges, signs of low and high levels, and controls">${s}</svg>`;
}

function phScale() {
  let s = '';
  s += `<defs><linearGradient id="ph-g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#ef4444"/><stop offset="0.3" stop-color="#f59e0b"/><stop offset="0.5" stop-color="#22c55e"/><stop offset="0.75" stop-color="#3b82f6"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>`;
  const X = (p) => 40 + (p * 600) / 14;
  s += `<rect x="40" y="34" width="600" height="22" rx="4" fill="url(#ph-g)"/>`;
  for (let p = 0; p <= 14; p++) s += label(X(p), 70, String(p), 'middle', 10);
  s += label(X(2), 26, 'Stomach acid (about 2)', 'middle', 10) + label(X(7), 26, 'Pure water (7)', 'middle', 10) + label(X(12.5), 26, 'Bleach (about 12.5)', 'middle', 10);
  s += label(X(0.2), 88, 'More acidic (more H+)', 'start', 11) + label(X(13.8), 88, 'More basic (fewer H+)', 'end', 11);
  const Z = (p) => 40 + (p - 6.8) * 600;
  s += `<line x1="${X(6.8)}" y1="76" x2="40" y2="110" stroke="#9ca3af" stroke-dasharray="3 3"/><line x1="${X(7.8)}" y1="76" x2="640" y2="110" stroke="#9ca3af" stroke-dasharray="3 3"/>`;
  s += `<rect x="${Z(6.8)}" y="110" width="${Z(7.35) - Z(6.8)}" height="30" fill="#fecaca"/>`;
  s += `<rect x="${Z(7.35)}" y="110" width="${Z(7.45) - Z(7.35)}" height="30" fill="#4ade80"/>`;
  s += `<rect x="${Z(7.45)}" y="110" width="${Z(7.8) - Z(7.45)}" height="30" fill="#bfdbfe"/>`;
  s += label((Z(6.8) + Z(7.35)) / 2, 130, 'Acidosis', 'middle', 13) + label((Z(7.45) + Z(7.8)) / 2, 130, 'Alkalosis', 'middle', 13);
  for (const p of [6.8, 7.0, 7.2, 7.35, 7.45, 7.6, 7.8]) s += line(Z(p), 140, Z(p), 146) + label(Z(p), 158, p.toFixed(p === 7.35 || p === 7.45 ? 2 : 1), 'middle', 10);
  s += label(Z(7.4), 102, 'Normal blood: 7.35 to 7.45', 'middle', 12);
  s += label(Z(6.8), 176, 'Below about 6.8: usually fatal', 'start', 10) + label(Z(7.8), 176, 'Above about 7.8: usually fatal', 'end', 10);
  s += `<rect x="20" y="196" width="640" height="122" rx="10" fill="#f9fafb" stroke="#9ca3af"/>`;
  s += label(340, 218, 'The bicarbonate buffer links the lungs and the kidneys', 'middle', 13);
  const sub = (t) => `<tspan baseline-shift="sub" font-size="11">${t}</tspan>`;
  const parts = [[150, `CO${sub('2')}`], [205, `+ H${sub('2')}O`], [262, '⇌'], [322, `H${sub('2')}CO${sub('3')}`], [384, '⇌'], [432, 'H+'], [470, '+'], [520, `HCO${sub('3')}-`]];
  parts.forEach(([x, t]) => { s += `<text x="${x}" y="256" ${font} font-size="17" fill="#111827" text-anchor="middle">${t}</text>`; });
  s += line(150, 264, 150, 284) + label(150, 300, 'Lungs adjust CO2 (minutes)', 'middle', 11);
  s += line(476, 264, 476, 284) + label(476, 300, 'Kidneys excrete H+ and make HCO3- (hours to days)', 'middle', 11);
  return `<svg viewBox="0 8 680 316" role="img" aria-label="The pH scale, the narrow normal range of blood pH, and the bicarbonate buffer equation">${s}</svg>`;
}

function abgSteps() {
  let s = '';
  s += `<defs><marker id="abg-a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 Z" fill="#374151"/></marker></defs>`;
  const steps = ['1. Check pH|below 7.35 = acidosis|above 7.45 = alkalosis', '2. PaCO2 (35 to 45)|moves OPPOSITE to pH?|Respiratory problem', '3. HCO3- (22 to 26)|moves SAME way as pH?|Metabolic problem', '4. Did the other value|move to fix pH? Compensating.|pH normal = fully'];
  const bx = [0, 186, 372, 558];
  const stepCell = tableCells(bx, [168, 168, 168, 168]);
  steps.forEach((t, i) => { s += stepCell(i, 10, 64, '#eef2ff', t, false); if (i < 3) s += `<line x1="${bx[i] + 170}" y1="42" x2="${bx[i + 1] - 4}" y2="42" stroke="#374151" stroke-width="2" marker-end="url(#abg-a)"/>`; });
  const xs = [0, 145, 220, 365, 510];
  const ws = [140, 70, 140, 140, 216];
  const cell = tableCells(xs, ws);
  ['Disorder', 'pH', 'PaCO2', 'HCO3-', 'Common causes'].forEach((h, i) => { s += cell(i, 96, 30, '#f3f4f6', h, true); });
  const P = '#fef08a';
  const rows = [
    ['Respiratory|acidosis', '↓', '↑ (primary)', 'Normal, or ↑|if compensating', 'Hypoventilation: COPD,|opioids, weak muscles', 2],
    ['Respiratory|alkalosis', '↑', '↓ (primary)', 'Normal, or ↓|if compensating', 'Hyperventilation: anxiety,|pain, fever, altitude', 2],
    ['Metabolic|acidosis', '↓', 'Normal, or ↓|if compensating', '↓ (primary)', 'DKA, kidney failure,|diarrhea, lactic acidosis', 3],
    ['Metabolic|alkalosis', '↑', 'Normal, or ↑|if compensating', '↑ (primary)', 'Vomiting, NG suction,|diuretics, antacids', 3],
  ];
  rows.forEach((r, i) => { const y = 132 + i * 50; for (let c = 0; c < 5; c++) s += cell(c, y, 46, c === r[5] ? P : c === 0 ? (i < 2 ? '#e0f2fe' : '#fce7f3') : '#ffffff', r[c], c === 0); });
  s += label(363, 348, 'ROME: Respiratory Opposite, Metabolic Equal (yellow = the primary problem)', 'middle', 12);
  return `<svg viewBox="-4 4 738 352" role="img" aria-label="Four steps to read an arterial blood gas and a table of the four acid-base disorders">${s}</svg>`;
}

function maleRepro() {
  let s = '';
  for (const cx of [210, 390]) s += `<ellipse cx="${cx}" cy="300" rx="42" ry="52" fill="#fef3e8" stroke="#9a6b4f" stroke-dasharray="4 3"/>`;
  s += `<ellipse cx="300" cy="80" rx="60" ry="45" fill="#fef9c3" stroke="#ca8a04" stroke-width="2"/>`;
  s += `<ellipse cx="240" cy="135" rx="22" ry="9" fill="#ddd6fe" stroke="#6d28d9" transform="rotate(30 240 135)"/><ellipse cx="360" cy="135" rx="22" ry="9" fill="#ddd6fe" stroke="#6d28d9" transform="rotate(-30 360 135)"/>`;
  s += `<path d="M195 335 C 150 320, 160 200, 200 110 C 215 80, 235 110, 255 140 L 296 160" stroke="#16a34a" stroke-width="4" fill="none"/>`;
  s += `<path d="M405 335 C 450 320, 440 200, 400 110 C 385 80, 365 110, 345 140 L 304 160" stroke="#16a34a" stroke-width="4" fill="none"/>`;
  s += `<rect x="284" y="198" width="32" height="150" rx="16" fill="#fde2e2" stroke="#be185d" stroke-width="1.5"/><ellipse cx="300" cy="350" rx="21" ry="14" fill="#fbcfe8" stroke="#be185d"/>`;
  s += `<ellipse cx="300" cy="160" rx="30" ry="24" fill="#fbcfe8" stroke="#be185d" stroke-width="1.5"/>`;
  s += `<circle cx="282" cy="206" r="6" fill="#a7f3d0" stroke="#047857"/><circle cx="318" cy="206" r="6" fill="#a7f3d0" stroke="#047857"/>`;
  s += `<path d="M300 122 L 300 360" stroke="#f59e0b" stroke-width="5"/>`;
  for (const [cx, side] of [[210, -1], [390, 1]]) {
    s += `<ellipse cx="${cx}" cy="300" rx="24" ry="34" fill="#fecaca" stroke="#b91c1c" stroke-width="1.5"/>`;
    s += `<path d="M${cx + side * 18} 270 Q ${cx + side * 36} 300 ${cx + side * 18} 336" stroke="#a16207" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  }
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12);
  s += tag(250, 70, 130, 55, 'Urinary bladder', 'end');
  s += tag(224, 140, 130, 125, 'Seminal vesicle', 'end');
  s += tag(166, 240, 130, 215, 'Ductus (vas) deferens', 'end');
  s += tag(205, 300, 130, 300, 'Testis', 'end');
  s += tag(200, 348, 130, 365, 'Scrotum', 'end');
  s += tag(326, 150, 470, 120, 'Ejaculatory duct (in prostate)', 'start');
  s += tag(330, 168, 470, 158, 'Prostate gland', 'start');
  s += tag(323, 206, 470, 200, 'Bulbourethral gland', 'start');
  s += tag(300, 250, 470, 240, 'Urethra', 'start');
  s += tag(408, 300, 470, 300, 'Epididymis', 'start');
  s += tag(318, 352, 470, 360, 'Penis (glans)', 'start');
  return `<svg viewBox="-40 20 700 365" role="img" aria-label="Front view schematic of the male reproductive system">${s}</svg>`;
}

function femaleRepro() {
  let s = '';
  for (const side of [-1, 1]) {
    const x = (v) => 300 + side * v;
    s += `<path d="M${x(48)} 118 Q ${x(100)} 95 ${x(140)} 110 Q ${x(170)} 125 ${x(180)} 150" stroke="#f472b6" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    for (const a of [-40, -15, 10, 35]) { const r = (a * Math.PI) / 180; s += `<line x1="${x(180)}" y1="150" x2="${(x(180) + side * 14 * Math.cos(r)).toFixed(1)}" y2="${(150 + 14 * Math.sin(r) + 8).toFixed(1)}" stroke="#f472b6" stroke-width="3" stroke-linecap="round"/>`; }
    s += `<line x1="${x(150)}" y1="172" x2="${x(52)}" y2="140" stroke="#9ca3af" stroke-width="2"/>`;
    s += `<ellipse cx="${x(160)}" cy="178" rx="28" ry="18" fill="#fde68a" stroke="#ca8a04" stroke-width="1.5"/>`;
    for (const [dx, dy, r] of [[-12, -4, 4], [0, 5, 6], [12, -3, 3]]) s += `<circle cx="${x(160) + dx}" cy="${178 + dy}" r="${r}" fill="#fff7ed" stroke="#ca8a04"/>`;
  }
  s += `<path d="M250 110 Q 300 88 350 110 Q 362 172 320 232 L 316 262 L 284 262 L 280 232 Q 238 172 250 110 Z" fill="#fbcfe8" stroke="#be185d" stroke-width="6"/>`;
  s += `<path d="M268 122 Q 300 112 332 122 Q 326 172 306 222 L 294 222 Q 274 172 268 122 Z" fill="#fff1f2" stroke="#e11d48" stroke-width="4"/>`;
  s += `<rect x="282" y="264" width="36" height="92" rx="8" fill="#fde2e2" stroke="#be185d" stroke-width="1.5"/>`;
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 12);
  s += line(300, 98, 300, 54) + label(300, 48, 'Fundus', 'middle', 12);
  s += tag(200, 100, 80, 80, 'Uterine (fallopian) tube', 'end');
  s += tag(118, 155, 80, 135, 'Fimbriae', 'end');
  s += tag(124, 184, 80, 205, 'Ovary (with follicles)', 'end');
  s += tag(272, 165, 200, 238, 'Endometrium', 'end');
  s += tag(253, 185, 200, 262, 'Myometrium', 'end');
  s += tag(284, 248, 200, 288, 'Cervix', 'end');
  s += tag(283, 320, 200, 322, 'Vagina', 'end');
  s += tag(380, 104, 510, 62, 'Isthmus', 'start');
  s += tag(430, 109, 510, 90, 'Ampulla (fertilization)', 'start');
  s += tag(468, 132, 510, 122, 'Infundibulum', 'start');
  s += tag(332, 172, 510, 222, 'Body of uterus', 'start');
  return `<svg viewBox="-70 30 730 335" role="img" aria-label="Front view of the female reproductive organs">${s}</svg>`;
}

function gametogenesis() {
  let s = '';
  const cell = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="#374151" stroke-width="1.2"/>`;
  const arr = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#6b7280" stroke-width="1.5"/>`;
  s += label(160, 22, 'Spermatogenesis', 'middle', 14) + label(160, 38, 'from puberty, all life, in the testes', 'middle', 11);
  s += label(480, 22, 'Oogenesis', 'middle', 14) + label(480, 38, 'begins before birth, in the ovaries', 'middle', 11);
  s += label(320, 98, 'Mitosis', 'middle', 11) + label(320, 172, 'Meiosis I', 'middle', 12) + label(320, 252, 'Meiosis II', 'middle', 12);
  // sperm side
  s += cell(160, 62, 16, '#bfdbfe') + arr(160, 78, 160, 110) + cell(160, 128, 18, '#bfdbfe');
  s += arr(150, 145, 115, 192) + arr(170, 145, 205, 192) + cell(110, 205, 13, '#c7d2fe') + cell(210, 205, 13, '#c7d2fe');
  for (const [px, cx] of [[110, 80], [110, 132], [210, 188], [210, 240]]) { s += arr(px, 218, cx, 270); s += `<ellipse cx="${cx}" cy="282" rx="7" ry="10" fill="#e0e7ff" stroke="#374151"/><path d="M${cx} 292 q 4 10 0 18 q -4 8 0 14" stroke="#374151" fill="none"/>`; }
  s += label(60, 66, 'Spermatogonium (2n)', 'end', 11) + label(60, 132, 'Primary spermatocyte (2n)', 'end', 11) + label(60, 209, 'Secondary spermatocytes (n)', 'end', 11) + label(60, 286, 'Spermatids, then sperm (n)', 'end', 11);
  // egg side
  s += cell(480, 62, 16, '#fecdd3') + arr(480, 78, 480, 106) + cell(480, 128, 22, '#fecdd3');
  s += arr(480, 150, 480, 180) + cell(480, 205, 24, '#fda4af') + arr(498, 190, 528, 180) + cell(534, 177, 6, '#fde2e2');
  s += arr(480, 229, 480, 258) + cell(480, 284, 24, '#fb7185') + arr(500, 270, 528, 262) + cell(534, 260, 6, '#fde2e2');
  s += label(520, 66, 'Oogonium (2n), fetal ovary', 'start', 11);
  s += label(512, 124, 'Primary oocyte (2n): paused in', 'start', 11) + label(512, 138, 'prophase I from before birth to puberty', 'start', 11);
  s += label(548, 202, 'Secondary oocyte (n) + polar body:', 'start', 11) + label(548, 216, 'ovulated, paused in metaphase II', 'start', 11);
  s += label(548, 282, 'Ovum (n) + polar body: meiosis II', 'start', 11) + label(548, 296, 'finishes only if a sperm enters', 'start', 11);
  s += label(160, 344, 'Result: 4 sperm per cell', 'middle', 12) + label(480, 344, 'Result: 1 egg per cell (polar bodies break down)', 'middle', 12);
  return `<svg viewBox="-115 6 880 350" role="img" aria-label="Comparison of spermatogenesis and oogenesis">${s}</svg>`;
}

function menstrualCycle() {
  let s = '';
  const X = (d) => 130 + d * 18;
  const curve = (f, Y) => { let d = ''; for (let t = 0; t <= 28; t += 0.25) d += (t === 0 ? 'M' : ' L') + X(t).toFixed(1) + ' ' + Y(f(t)).toFixed(1); return d; };
  const g = (t, m, sd) => Math.exp(-((t - m) ** 2) / (2 * sd * sd));
  // panel labels
  s += label(10, 70, 'Pituitary', 'start', 12) + label(10, 160, 'Ovary', 'start', 12) + label(10, 240, 'Ovarian', 'start', 12) + label(10, 254, 'hormones', 'start', 12) + label(10, 330, 'Uterine', 'start', 12) + label(10, 344, 'lining', 'start', 12);
  for (const y of [120, 190, 290]) s += `<line x1="${X(0)}" y1="${y}" x2="${X(28)}" y2="${y}" stroke="#e5e7eb"/>`;
  // pituitary
  const Y1 = (v) => 112 - v * 0.85;
  s += `<path d="${curve((t) => 12 + 14 * g(t, 3, 3) + 20 * g(t, 13.8, 0.9) - 4 * g(t, 21, 3), Y1)}" stroke="#2563eb" stroke-width="2.5" fill="none"/>`;
  s += `<path d="${curve((t) => 8 + 82 * g(t, 13.8, 0.8), Y1)}" stroke="#dc2626" stroke-width="2.5" fill="none"/>`;
  s += label(X(15.2), 40, 'LH surge', 'start', 11) + label(X(2), 84, 'FSH', 'middle', 11);
  s += `<line x1="${X(22)}" y1="40" x2="${X(23.5)}" y2="40" stroke="#dc2626" stroke-width="3"/>` + label(X(23.8), 44, 'LH', 'start', 11);
  s += `<line x1="${X(22)}" y1="56" x2="${X(23.5)}" y2="56" stroke="#2563eb" stroke-width="3"/>` + label(X(23.8), 60, 'FSH', 'start', 11);
  // ovary events
  for (const [d, r] of [[2, 5], [6, 8], [10, 12]]) s += `<circle cx="${X(d)}" cy="155" r="${r}" fill="#fef3c7" stroke="#ca8a04"/><circle cx="${X(d) - r / 3}" cy="155" r="${Math.max(2, r / 3)}" fill="#fb7185"/>`;
  s += `<circle cx="${X(14)}" cy="155" r="13" fill="#fef3c7" stroke="#ca8a04" stroke-dasharray="3 2"/><circle cx="${X(15.2)}" cy="146" r="4" fill="#fb7185"/>`;
  for (const [d, r, f] of [[18, 12, '#facc15'], [22, 14, '#facc15'], [26, 9, '#fef9c3']]) s += `<circle cx="${X(d)}" cy="155" r="${r}" fill="${f}" stroke="#a16207"/>`;
  s += label(X(6), 183, 'Follicles grow', 'middle', 10) + label(X(22), 183, 'Corpus luteum', 'middle', 10) + label(X(26.6), 183, '(fades)', 'start', 9);
  // ovarian hormones
  const Y3 = (v) => 282 - v * 0.95;
  s += `<path d="${curve((t) => 12 + 62 * g(t, 12.6, 2.1) + 28 * g(t, 21, 3), Y3)}" stroke="#9333ea" stroke-width="2.5" fill="none"/>`;
  s += `<path d="${curve((t) => 4 + 70 * g(t, 21, 3.2), Y3)}" stroke="#ea580c" stroke-width="2.5" fill="none"/>`;
  s += label(X(8.5), 222, 'Estrogen', 'end', 11) + label(X(24.5), 214, 'Progesterone', 'start', 11);
  // endometrium
  const T = (t) => (t < 5 ? 26 - 3.6 * t : t < 14 ? 8 + 2.4 * (t - 5) : t < 26 ? 29.6 + 1.3 * (t - 14) : 45 - 15 * (t - 26));
  let d = `M${X(0)} 372`; for (let t = 0; t <= 28; t += 0.25) d += ` L ${X(t).toFixed(1)} ${(372 - T(t) * 1.3).toFixed(1)}`; d += ` L ${X(28)} 372 Z`;
  s += `<path d="${d}" fill="#fda4af" stroke="#be185d"/>`;
  for (let t = 0.5; t < 5; t += 1) s += `<circle cx="${X(t)}" cy="${(372 - T(t) * 1.3 - 6).toFixed(1)}" r="3" fill="#b91c1c"/>`;
  // ovulation line
  s += `<line x1="${X(14)}" y1="28" x2="${X(14)}" y2="372" stroke="#111827" stroke-dasharray="5 4"/>` + label(X(14), 22, 'Ovulation (about day 14)', 'middle', 11);
  // phase bands
  const band = (d0, d1, y, fill, t) => `<rect x="${X(d0)}" y="${y}" width="${X(d1) - X(d0)}" height="20" fill="${fill}" stroke="#ffffff"/>` + label((X(d0) + X(d1)) / 2, y + 14, t, 'middle', 11);
  s += label(10, 394, 'Ovarian cycle', 'start', 11) + band(0, 14, 380, '#dbeafe', 'Follicular phase') + band(14, 28, 380, '#fef3c7', 'Luteal phase');
  s += label(10, 416, 'Uterine cycle', 'start', 11) + band(0, 5, 402, '#fecaca', 'Menses') + band(5, 14, 402, '#fce7f3', 'Proliferative') + band(14, 28, 402, '#ede9fe', 'Secretory');
  for (const dd of [0, 7, 14, 21, 28]) s += label(X(dd), 438, 'Day ' + dd, 'middle', 10);
  return `<svg viewBox="0 8 650 438" role="img" aria-label="Hormones, ovarian events and uterine lining across a 28-day cycle">${s}</svg>`;
}

function embryoTimeline() {
  let s = '';
  s += `<rect x="520" y="40" width="140" height="232" rx="50" fill="#fecdd3" stroke="#be185d" stroke-width="8"/>`;
  s += `<rect x="540" y="70" width="86" height="172" rx="34" fill="#fff1f2"/>`;
  s += `<path d="M92 166 Q 118 112 200 115 L 470 115 Q 505 115 528 122" stroke="#fbcfe8" stroke-width="36" fill="none" stroke-linecap="round"/>`;
  s += `<ellipse cx="62" cy="190" rx="32" ry="21" fill="#fde68a" stroke="#ca8a04"/><circle cx="70" cy="186" r="7" fill="#fff7ed" stroke="#ca8a04"/>`;
  const zona = (x, y) => `<circle cx="${x}" cy="${y}" r="14" fill="#ffffff" stroke="#a855f7" stroke-width="2"/>`;
  // fertilization
  s += zona(140, 118) + `<circle cx="140" cy="118" r="10" fill="#fce7f3"/>`;
  for (const [x, y, a] of [[112, 104, 20], [116, 130, -20], [160, 98, 150]]) s += `<g transform="rotate(${a} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="3" ry="2" fill="#1d4ed8"/><path d="M${x - 3} ${y} q -5 -3 -10 0" stroke="#1d4ed8" fill="none"/></g>`;
  // zygote
  s += zona(210, 115) + `<circle cx="210" cy="115" r="10" fill="#fce7f3"/><circle cx="206" cy="115" r="3" fill="#7c3aed"/><circle cx="214" cy="115" r="3" fill="#2563eb"/>`;
  // 2-cell, 4-cell
  s += zona(280, 115) + `<circle cx="275" cy="115" r="5.5" fill="#fce7f3" stroke="#9d174d"/><circle cx="286" cy="115" r="5.5" fill="#fce7f3" stroke="#9d174d"/>`;
  s += zona(350, 115); for (const [dx, dy] of [[-5, -5], [5, -5], [-5, 5], [5, 5]]) s += `<circle cx="${350 + dx}" cy="${115 + dy}" r="4.6" fill="#fce7f3" stroke="#9d174d"/>`;
  // morula
  s += zona(430, 115); for (let i = 0; i < 12; i++) { const a = (i / 12) * 2 * Math.PI; const rr = i % 2 ? 7 : 4; s += `<circle cx="${(430 + rr * Math.cos(a)).toFixed(1)}" cy="${(115 + rr * Math.sin(a)).toFixed(1)}" r="3" fill="#fce7f3" stroke="#9d174d"/>`; }
  // blastocyst in cavity
  const blast = (x, y) => { let t = `<circle cx="${x}" cy="${y}" r="16" fill="#fefce8" stroke="#9d174d" stroke-width="3"/>`; t += `<circle cx="${x - 7}" cy="${y - 4}" r="7" fill="#f9a8d4" stroke="#9d174d"/>`; return t; };
  s += blast(575, 120);
  s += blast(628, 200);
  const tag = (x1, y1, x2, y2, t, a) => line(x1, y1, x2, y2) + label(x2 + (a === 'start' ? 4 : -4), y2 + 4, t, a, 11);
  s += label(62, 228, 'Ovulation', 'middle', 11);
  const stage = (x, a, b) => label(x, 160, a, 'middle', 11) + label(x, 174, b, 'middle', 10);
  s += stage(140, 'Fertilization', 'ampulla, day 0') + stage(210, 'Zygote', 'day 1') + stage(280, '2 cells', 'about day 2') + stage(350, '4 to 8 cells', 'day 2 to 3') + stage(430, 'Morula', 'day 3 to 4');
  s += tag(575, 136, 575, 300, 'Blastocyst, day 5', 'middle');
  s += tag(640, 210, 690, 250, 'Implantation begins,', 'start') + label(694, 268, 'about day 6 to 7', 'start', 11);
  s += tag(612, 116, 690, 120, 'Inner cell mass', 'start');
  s += tag(590, 128, 690, 160, 'Trophoblast', 'start');
  s += tag(655, 80, 690, 70, 'Endometrium', 'start');
  s += label(300, 60, 'Uterine tube: cleavage as the embryo travels (about 4 days)', 'middle', 12);
  return `<svg viewBox="10 40 800 272" role="img" aria-label="Path of the early embryo from fertilization in the uterine tube to implantation in the uterus">${s}</svg>`;
}

export const FIGURES = {
  membrane: { svg: membrane(), caption: 'The plasma membrane: a phospholipid bilayer with proteins, cholesterol and sugar chains (glycocalyx). Original diagram.' },
  tonicity: { svg: tonicity(), caption: 'What happens to a red blood cell in solutions of different tonicity. Arrows show net water movement. Original diagram.' },
  cell: { svg: cell(), caption: 'A simplified animal cell. Not to scale. Original diagram.' },
  mitosis: { svg: mitosis(), caption: 'Mitosis in four stages (red Xs are duplicated chromosomes, grey lines are spindle fibers). Original diagram.' },
  epithelium: { svg: epithelium(), caption: 'Epithelium is named by number of layers (simple or stratified) and cell shape (squamous, cuboidal, columnar). Original diagram.' },
  skin: { svg: skin(), caption: 'Cross-section of skin: epidermis, dermis with hair follicle, glands and vessels, and the hypodermis. Original diagram, not to scale.' },
  ruleOfNines: { svg: ruleOfNines(), caption: 'Rule of nines (adults). Each arm is 9% total (4.5% front, 4.5% back); each leg is 18% total (9% front, 9% back). Original diagram.' },
  longBone: { svg: longBone(), caption: 'Parts of a long bone (like the femur), cut lengthwise. Original diagram, not to scale.' },
  spine: { svg: spine(), caption: 'The vertebral column from the side: 7 cervical, 12 thoracic, 5 lumbar, then the sacrum and coccyx. Original diagram.' },
  upperLimb: { svg: upperLimb(), caption: 'Pectoral girdle and upper limb bones, simplified. Original diagram, not to scale.' },
  pelvis: { svg: pelvis(), caption: 'Male versus female pelvis. The female pelvis is wider, with an oval inlet and a wider subpubic angle. Original diagram.' },
  synovialJoint: { svg: synovialJoint(), caption: 'A typical synovial joint. Original diagram, not to scale.' },
  muscleLevels: { svg: muscleLevels(), caption: 'Skeletal muscle is bundles within bundles: muscle, fascicles, fibers (cells) and myofibrils. Original diagram, not to scale.' },
  sarcomere: { svg: sarcomere(), caption: 'A sarcomere relaxed and contracted. Thin filaments slide toward the M line; the A band does not change length. Original diagram.' },
  nmj: { svg: nmj(), caption: 'The neuromuscular junction. ACh released from the axon terminal binds receptors on the motor end plate. Original diagram.' },
  smoothMuscle: { svg: smoothMuscle(), caption: 'Smooth muscle cells shorten and twist as diagonal filaments pull on dense bodies. Original diagram.' },
  injectionSites: { svg: injectionSites(), caption: 'Adult IM injection sites. For infants under 1 year, use the vastus lateralis. Original diagram; always confirm landmarks on the client.' },
  neuron: { svg: neuron(), caption: 'A multipolar neuron. Signals flow from dendrites to cell body to axon to axon terminals. Original diagram, not to scale.' },
  actionPotential: { svg: actionPotential(), caption: 'An action potential: threshold, depolarization (Na+ in), repolarization (K+ out), then a brief hyperpolarization. Original diagram.' },
  brain: { svg: brain(), caption: 'Lobes of the cerebrum with the cerebellum and brainstem, left side view. Original diagram, simplified.' },
  spinalCord: { svg: spinalCord(), caption: 'Spinal cord cross-section. Tracts are shown on one side only for clarity; they exist on both sides. Original diagram.' },
  reflexArc: { svg: reflexArc(), caption: 'A withdrawal reflex arc: receptor, sensory neuron, integration center, motor neuron, effector. Original diagram.' },
  ansCompare: { svg: ansCompare(), caption: 'Sympathetic vs parasympathetic effects and pathways (solid = preganglionic, dashed = postganglionic). Original diagram.' },
  eye: { svg: eye(), caption: 'The eye in cross-section, with light focused onto the fovea. Original diagram, not to scale.' },
  ear: { svg: ear(), caption: 'The outer, middle and inner ear. Original diagram, simplified and not to scale.' },
  endocrineGlands: { svg: endocrineGlands(), caption: 'Major endocrine glands. Ovaries and testes are both shown for reference. Original diagram, not to scale.' },
  pituitary: { svg: pituitary(), caption: 'The pituitary has two parts: the anterior lobe makes its own hormones; the posterior lobe stores and releases hormones made in the hypothalamus. Original diagram.' },
  thyroid: { svg: thyroid(), caption: 'The thyroid wraps the front of the trachea. Follicles store thyroid hormone in colloid; C cells make calcitonin. Original diagram.' },
  adrenal: { svg: adrenal(), caption: 'The adrenal gland sits on the kidney. Cortex zones from outside in: glomerulosa, fasciculata, reticularis ("GFR"). Original diagram.' },
  glucoseBalance: { svg: glucoseBalance(), caption: 'Insulin lowers blood glucose; glucagon raises it. A classic negative feedback pair. Original diagram.' },
  bloodComposition: { svg: bloodComposition(), caption: 'Spun blood separates into plasma, a thin buffy coat and packed red cells. Original diagram.' },
  rbcCycle: { svg: rbcCycle(), caption: 'Life cycle of red blood cells: EPO drives production; old cells are recycled into iron, amino acids and bilirubin. Original diagram.' },
  wbcTypes: { svg: wbcTypes(), caption: 'The five leukocytes as they look on a stained smear, most to least common. Original diagram, not to scale.' },
  coagulation: { svg: coagulation(), caption: 'Hemostasis in three steps, with a simplified coagulation cascade. Original diagram.' },
  bloodTypes: { svg: bloodTypes(), caption: 'ABO blood types: antigens on the red cell, antibodies in the plasma. Rh (D) is a separate antigen. Original diagram.' },
  heart: { svg: heart(), caption: 'The four chambers, AV valves and great vessels. Blue arrows: oxygen-poor blood; red arrows: oxygen-rich blood. The pulmonary and aortic valves sit where the pulmonary trunk and aorta leave the ventricles. Original diagram, simplified.' },
  coronary: { svg: coronary(), caption: 'Coronary arteries on the front of the heart. The circumflex wraps around to the back. Original diagram, simplified.' },
  conduction: { svg: conduction(), caption: 'The cardiac conduction system with the intrinsic rate of each pacemaker site. Original diagram.' },
  ecg: { svg: ecg(), caption: 'A normal ECG on standard paper (25 mm/s). Original diagram.' },
  cardiacCycle: { svg: cardiacCycle(), caption: 'Left heart pressures through one cycle. Valves open and close where the pressure lines cross. Original diagram, simplified.' },
  vesselWalls: { svg: vesselWalls(), caption: 'Artery, vein and capillary in cross-section (not to scale). Original diagram.' },
  capillaryExchange: { svg: capillaryExchange(), caption: 'Capillary exchange: blood pressure pushes fluid out, albumin pulls it back, and lymph returns the rest. Original diagram, simplified.' },
  raas: { svg: raas(), caption: 'The renin-angiotensin-aldosterone system raises blood pressure and volume. Original diagram.' },
  pulsePoints: { svg: pulsePoints(), caption: 'Common pulse points used in assessment. Original diagram, not to scale.' },
  fetalCirculation: { svg: fetalCirculation(), caption: 'Fetal circulation: three shunts route blood around the liver and lungs. They close after birth. Original diagram, simplified.' },
  lymphatic: { svg: lymphatic(), caption: 'Major lymph node groups, lymphoid organs and drainage regions. Original diagram, not to scale.' },
  inflammation: { svg: inflammation(), caption: 'The inflammatory response at an injury. Original diagram, simplified.' },
  adaptiveResponse: { svg: adaptiveResponse(), caption: 'Adaptive immunity: helper T cells activate both the cell-mediated and humoral branches. Original diagram.' },
  antibody: { svg: antibody(), caption: 'An IgG antibody: two heavy and two light chains form two identical antigen-binding sites. Original diagram.' },
  respTract: { svg: respTract(), caption: 'The respiratory tract from the nose to the lungs. Original diagram, simplified and not to scale.' },
  alveolus: { svg: alveolus(), caption: 'Alveoli wrapped in capillaries, with a close-up of the thin respiratory membrane. Original diagram.' },
  lungVolumes: { svg: lungVolumes(), caption: 'Lung volumes and capacities (typical adult male values in mL). Original diagram.' },
  o2Curve: { svg: o2Curve(), caption: 'The oxyhemoglobin dissociation curve (solid) with left (green) and right (red) shifts. Original diagram.' },
  giTract: { svg: giTract(), caption: 'Organs of the digestive system: the alimentary canal and accessory organs. Original diagram, simplified and not to scale.' },
  stomach: { svg: stomachFig(), caption: 'Regions of the stomach and the main cells of the gastric glands. Original diagram.' },
  villus: { svg: villus(), caption: 'A villus of the small intestine: capillaries carry sugars and amino acids to the portal vein, and the lacteal carries fats to lymph. Original diagram.' },
  biliary: { svg: biliary(), caption: 'Bile flows from the liver and gallbladder, and pancreatic juice from the pancreas, into the duodenum. Original diagram.' },
  enzymeMap: { svg: enzymeMap(), caption: 'Where each nutrient is digested, by which enzymes, and where the products are absorbed. Original diagram.' },
  metabolismMap: { svg: metabolismMap(), caption: 'How carbohydrates, fats and proteins feed into cellular respiration. Original diagram.' },
  kidney: { svg: kidney(), caption: 'Frontal section of a kidney: cortex, pyramids of the medulla, calyces, pelvis and the vessels at the hilum. Original diagram.' },
  nephron: { svg: nephron(), caption: 'A juxtamedullary nephron from glomerulus to collecting duct, spanning the cortex and medulla. Original diagram, simplified.' },
  glomerulus: { svg: glomerulus(), caption: 'Three pressures set the net filtration pressure in the glomerulus. Original diagram.' },
  tubuleMap: { svg: tubuleMap(), caption: 'What each part of the tubule reabsorbs and secretes, the hormones that act there, and the diuretics that target it. Original diagram.' },
  bladder: { svg: bladder(), caption: 'The urinary bladder (front view, cut open) and the micturition reflex. Original diagram, simplified.' },
  fluidCompartments: { svg: fluidCompartments(), caption: 'Where body water is: two-thirds inside cells, one-third outside (interstitial fluid and plasma). Original diagram.' },
  electrolyteTable: { svg: electrolyteTable(), caption: 'The four electrolytes nurses watch most closely: normal ranges, signs of imbalance and controls. Original diagram.' },
  phScale: { svg: phScale(), caption: 'The pH scale, the narrow normal range of blood pH, and the bicarbonate buffer that links lungs and kidneys. Original diagram.' },
  abgSteps: { svg: abgSteps(), caption: 'Reading an arterial blood gas in four steps, and the pattern of each acid-base disorder. Original diagram.' },
  maleRepro: { svg: maleRepro(), caption: 'Male reproductive organs, front view schematic: testes, ducts, glands and penis. Original diagram, simplified and not to scale.' },
  femaleRepro: { svg: femaleRepro(), caption: 'Female reproductive organs, front view: ovaries, uterine tubes, uterus and vagina. Original diagram, simplified.' },
  gametogenesis: { svg: gametogenesis(), caption: 'Spermatogenesis makes four sperm from each cell; oogenesis makes one egg plus polar bodies, with two long pauses. Original diagram.' },
  menstrualCycle: { svg: menstrualCycle(), caption: 'A typical 28-day cycle: pituitary hormones, ovarian events, ovarian hormones and the uterine lining. Original diagram, idealized.' },
  embryoTimeline: { svg: embryoTimeline(), caption: 'The first week: fertilization, cleavage down the uterine tube, the blastocyst and implantation. Original diagram, not to scale.' },
  dogma: { svg: dogma(), caption: 'The "central dogma": DNA makes RNA makes protein. Original diagram.' },
};
