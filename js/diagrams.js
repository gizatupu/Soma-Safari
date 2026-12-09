/* Hand-drawn SVG illustration library (no external images) */
import { esc } from './util.js?v=25';

const INK = '#1E1B4B';
const st = (o = {}) => `font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="${o.w || 800}" font-size="${o.s || 12}" fill="${o.c || INK}" text-anchor="${o.a || 'middle'}" stroke="#fff" stroke-width="${o.h || ((o.s || 12) <= 10 ? 2 : 2.6)}" paint-order="stroke"`;
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" ${st(o)}>${esc(s)}</text>`;
const L = (x1, y1, x2, y2, c = '#6C4DF6', w = 2.4) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

function arr(x1, y1, x2, y2, c = '#6C4DF6', w = 2.6) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 8;
  const p = (ang) => `${x2 - h * Math.cos(a + ang)},${y2 - h * Math.sin(a + ang)}`;
  return `${L(x1, y1, x2, y2, c, w)}<polygon points="${x2},${y2} ${p(0.45)} ${p(-0.45)}" fill="${c}"/>`;
}
const sun = (x, y, r = 20) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#FFC53D"/><circle cx="${x}" cy="${y}" r="${r * 0.68}" fill="#FFD96A"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(d => `<line x1="${x + Math.cos(d * Math.PI / 180) * (r + 4)}" y1="${y + Math.sin(d * Math.PI / 180) * (r + 4)}" x2="${x + Math.cos(d * Math.PI / 180) * (r + 11)}" y2="${y + Math.sin(d * Math.PI / 180) * (r + 11)}" stroke="#FFB020" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`;
const cloud = (x, y, s = 1, fill = '#E8F1FF', stroke = '#B9D4F5') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 8c-9 0-16-6-16-14s7-14 16-14c2-9 10-15 20-15 12 0 21 8 22 19 9 1 16 8 16 16 0 9-7 15-16 15z" fill="${fill}" stroke="${stroke}" stroke-width="2"/></g>`;
const tree = (x, y, s = 1, c = '#3BB273') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-4" width="10" height="26" rx="4" fill="#9A6B3F"/><circle cx="0" cy="-14" r="20" fill="${c}"/><circle cx="-13" cy="-4" r="14" fill="${c}"/><circle cx="13" cy="-4" r="14" fill="${c}"/></g>`;
const person = (x, y, s = 1, skin = '#8D5524', shirt = '#6C4DF6') => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-26" r="11" fill="${skin}"/><path d="M-13 0c0-14 6-20 13-20s13 6 13 20z" fill="${shirt}"/><rect x="-10" y="0" width="7" height="18" rx="3" fill="#3B3663"/><rect x="3" y="0" width="7" height="18" rx="3" fill="#3B3663"/></g>`;
const bulb = (x, y, s = 1, on = true) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-6" r="16" fill="${on ? '#FFE07A' : '#EFECFB'}" stroke="${on ? '#F5A623' : '#C9C2EA'}" stroke-width="2.5"/><path d="M-6 8h12v5h-12z" fill="#B9B2D6"/><path d="M-4 14h8v4h-8z" fill="#8C86AC"/>${on ? '<path d="M0-14v10M-6-9l6 5 6-5" stroke="#F5A623" stroke-width="2" fill="none" stroke-linecap="round"/>' : ''}</g>`;

/* ---------------------------------------------------------------- life */
function plant(lb) {
  return `<ellipse cx="200" cy="206" rx="120" ry="14" fill="#E7DFFF"/>
  <path d="M200 200V92" stroke="#3BB273" stroke-width="7" stroke-linecap="round"/>
  <path d="M200 150c-34 2-54-10-60-30 26-6 48 2 60 30z" fill="#59C98A" stroke="#2E9E67" stroke-width="2"/>
  <path d="M200 128c30-2 50-14 54-34-24-4-44 4-54 34z" fill="#59C98A" stroke="#2E9E67" stroke-width="2"/>
  <g transform="translate(200 82)">
    ${[0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="${Math.cos(a * Math.PI / 180) * 13}" cy="${Math.sin(a * Math.PI / 180) * 13}" rx="11" ry="8" fill="#FF8FB1" transform="rotate(${a} ${Math.cos(a * Math.PI / 180) * 13} ${Math.sin(a * Math.PI / 180) * 13})"/>`).join('')}
    <circle r="8" fill="#FFC53D"/>
  </g>
  <path d="M200 198c-16 14-24 26-20 34M200 198c4 16 16 24 26 26M200 198c-4 10-2 22 4 30" stroke="#B07B4F" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${T(200, 232, lb[0] || 'Flower', { s: 11 })}${T(300, 140, lb[1] || 'Leaf', { s: 11 })}${T(126, 96, lb[2] || 'Stem', { s: 11 })}${T(268, 226, lb[3] || 'Roots', { s: 11 })}${T(96, 210, lb[4] || 'Soil', { s: 11, c: '#6B7280' })}`;
}

function seed(lb) {
  const stage = (x, y, kind, label) => {
    let art = '';
    if (kind === 0) art = `<ellipse cx="0" cy="0" rx="13" ry="9" fill="#B07B4F"/>`;
    if (kind === 1) art = `<ellipse cx="0" cy="4" rx="12" ry="8" fill="#B07B4F"/><path d="M0 4V-12" stroke="#3BB273" stroke-width="3"/><path d="M0-10c-9 0-13-6-13-10 8-1 13 3 13 10z" fill="#59C98A"/>`;
    if (kind === 2) art = `<ellipse cx="0" cy="8" rx="12" ry="7" fill="#B07B4F"/><path d="M0 8V-24" stroke="#3BB273" stroke-width="3.5"/><path d="M0-16c-12 0-18-8-18-14 11-1 18 4 18 14zM0-8c12 0 18-8 18-14-11-1-18 4-18 14z" fill="#59C98A"/>`;
    if (kind === 3) art = `<ellipse cx="0" cy="10" rx="12" ry="7" fill="#B07B4F"/><path d="M0 10V-34" stroke="#3BB273" stroke-width="4"/><path d="M0-22c-14 0-21-9-21-16 13-1 21 5 21 16zM0-12c14 0 21-9 21-16-13-1-21 5-21 16z" fill="#59C98A"/><circle cy="-40" r="7" fill="#FF8FB1"/>`;
    return `<g transform="translate(${x} ${y})">${art}${T(0, 40, label, { s: 10 })}</g>`;
  };
  return `<rect x="30" y="150" width="340" height="60" rx="12" fill="#C9A27A"/>
  <rect x="30" y="150" width="340" height="12" rx="6" fill="#A9815A"/>
  ${stage(80, 140, 0, lb[0] || 'Seed')}${stage(160, 140, 1, lb[1] || 'Sprout')}${stage(240, 140, 2, lb[2] || 'Leaves')}${stage(320, 140, 3, lb[3] || 'Plant')}
  ${arr(105, 60, 135, 60, '#8B6CFF')}${arr(185, 60, 215, 60, '#8B6CFF')}${arr(265, 60, 295, 60, '#8B6CFF')}
  ${T(200, 40, lb[4] || 'How a seed grows', { s: 13 })}`;
}

function waterCycle(lb) {
  return `<rect x="0" y="150" width="400" height="90" fill="#BFE6FF"/>
  <path d="M0 150c40-10 70 8 110 0s70-10 110 0 70 10 110 0 50-8 70 0v90H0z" fill="#4FA8E0" opacity=".7"/>
  <path d="M40 150l70-70 60 70z" fill="#8FA9C4"/><path d="M90 88l20-18 20 18z" fill="#E8F1FF"/>
  ${sun(330, 46, 22)}
  ${cloud(150, 70, 1.1)}
  ${[0, 1, 2, 3].map(i => `<line x1="${126 + i * 14}" y1="${96 + (i % 2) * 6}" x2="${122 + i * 14}" y2="${124 + (i % 2) * 6}" stroke="#3DA5F4" stroke-width="3" stroke-linecap="round"/>`).join('')}
  ${arr(160, 122, 120, 146, '#3DA5F4')}
  ${arr(100, 150, 96, 120, '#FF7A59')}
  ${arr(118, 112, 130, 88, '#FF7A59')}
  ${T(330, 84, lb[0] || 'Sun heats water', { s: 10 })}
  ${T(150, 58, lb[1] || 'Cloud', { s: 11 })}
  ${T(186, 118, lb[2] || 'Rain', { s: 10.5 })}
  ${T(64, 176, lb[3] || 'Sea / lake', { s: 11, c: '#0B4A6F' })}
  ${T(300, 200, lb[4] || 'Water returns', { s: 10, c: '#0B4A6F' })}`;
}

function foodChain(lb) {
  return `<rect x="0" y="180" width="400" height="60" fill="#DDF3E4"/>
  ${[60, 140, 220, 300].map((x, i) => `<g transform="translate(${x} 150)"><path d="M0 24c-4-14 2-28 0-40" stroke="#3BB273" stroke-width="3"/>${[-8, 0, 8].map(d => `<path d="M${d} 4c-6-10-2-20 0-26 6 8 8 18 0 26z" fill="#59C98A" transform="rotate(${d * 3} ${d} 4)"/>`).join('')}</g>`).join('')}
  <g transform="translate(140 120)"><ellipse rx="30" ry="20" fill="#F4F1FF" stroke="#B9B2D6" stroke-width="2"/><circle cx="-24" cy="-14" r="4" fill="#B9B2D6"/><circle cx="10" cy="-18" r="4" fill="#B9B2D6"/><circle cx="-14" cy="-8" r="3" fill="#6C4DF6"/><circle cx="18" cy="-10" r="3" fill="#6C4DF6"/><path d="M-10 6q10 8 20 0" stroke="#B9B2D6" stroke-width="2" fill="none"/></g>
  <g transform="translate(230 116)"><ellipse rx="34" ry="24" fill="#FFD9A0" stroke="#E09B3D" stroke-width="2"/><circle cx="-30" cy="-20" r="5" fill="#E09B3D"/><circle cx="0" cy="-26" r="5" fill="#E09B3D"/><circle cx="24" cy="-18" r="5" fill="#E09B3D"/><circle cx="-16" cy="-6" r="3" fill="#6B4300"/><circle cx="8" cy="-6" r="3" fill="#6B4300"/><path d="M-10 10q10 6 20 0" stroke="#6B4300" stroke-width="2" fill="none"/></g>
  <g transform="translate(320 112)"><circle r="26" fill="#FFB86B" stroke="#D97706" stroke-width="2"/><circle cx="-9" cy="-8" r="3" fill="#6B4300"/><circle cx="9" cy="-8" r="3" fill="#6B4300"/><path d="M-8 6q8 8 16 0" stroke="#6B4300" stroke-width="2.5" fill="none"/><path d="M-24-10l-10-6M-24-2l-11 2M24-10l10-6M24-2l11 2" stroke="#D97706" stroke-width="2.5" stroke-linecap="round"/></g>
  ${arr(78, 116, 106, 116, '#FF7A59')}${arr(172, 112, 196, 112, '#FF7A59')}${arr(266, 108, 290, 108, '#FF7A59')}
  ${T(60, 196, lb[0] || 'Grass', { s: 11 })}${T(140, 196, lb[1] || 'Zebra', { s: 11 })}${T(230, 196, lb[2] || 'Gazelle', { s: 11 })}${T(320, 196, lb[3] || 'Lion', { s: 11 })}
  ${T(200, 30, lb[4] || 'Energy moves along the chain', { s: 12 })}`;
}

function digestive(lb) {
  return `<g transform="translate(200 120)">
  <ellipse cx="0" cy="-84" rx="26" ry="30" fill="#F2C9A0" stroke="#C98A5A" stroke-width="2"/>
  <path d="M-24 20c0-44 10-64 24-64s24 20 24 64c0 30-12 46-24 46S-24 50-24 20z" fill="#FBE3CC" stroke="#D9A57C" stroke-width="2"/>
  <ellipse cx="-8" cy="-56" rx="7" ry="4" fill="#E07A5F"/><ellipse cx="8" cy="-56" rx="7" ry="4" fill="#E07A5F"/>
  <path d="M-4-46v-26" stroke="#E07A5F" stroke-width="5" stroke-linecap="round"/>
  <path d="M0-70c-16 4-26 16-26 30 0 12 10 20 24 20 12 0 18-8 18-16 0-10-8-14-14-14" fill="none" stroke="#E07A5F" stroke-width="3"/>
  <ellipse cx="4" cy="0" rx="20" ry="14" fill="#F4A261" stroke="#D97706" stroke-width="2"/>
  <path d="M-16 6c-2 22 6 40 20 46M12 8c4 18 0 32-8 40" stroke="#E07A5F" stroke-width="8" fill="none" stroke-linecap="round"/>
  ${T(-100, -60, lb[0] || 'Mouth', { s: 11, a: 'end' })}${L(-100, -64, -30, -62, '#C98A5A', 1.6)}
  ${T(96, -22, lb[1] || 'Food pipe', { s: 11, a: 'start' })}${L(70, -26, 6, -34, '#C98A5A', 1.6)}
  ${T(92, 0, lb[2] || 'Stomach', { s: 11, a: 'start' })}${L(68, 2, 24, 2, '#C98A5A', 1.6)}
  ${T(96, 44, lb[3] || 'Intestines', { s: 11, a: 'start' })}${L(72, 42, 20, 34, '#C98A5A', 1.6)}
  </g>${T(200, 224, lb[4] || 'The digestive system breaks food into nutrients', { s: 10, c: '#6B7280' })}`;
}

function skeleton(lb) {
  return `<g transform="translate(200 118)" stroke="#8C86AC" fill="none" stroke-linecap="round">
  <circle cx="0" cy="-86" r="21" fill="#EFECFB" stroke-width="3"/>
  <circle cx="-8" cy="-90" r="4" fill="#8C86AC"/><circle cx="8" cy="-90" r="4" fill="#8C86AC"/>
  <path d="M-10-78q10 8 20 0" stroke-width="2.5"/>
  <path d="M0-64v70" stroke-width="5"/>
  ${[-46, -30, -14, 2, 18].map(y => `<path d="M-26 ${y}q26-14 52 0" stroke-width="3"/>`).join('')}
  <path d="M-4-58l-30 34M4-58l30 34" stroke-width="4"/>
  <path d="M-34-24l-8 30M34-24l8 30" stroke-width="4"/>
  <path d="M-4 6l-16 46M4 6l16 46" stroke-width="5"/>
  <path d="M-20 52l-8 10M20 52l8 10" stroke-width="4"/>
  ${T(-72, -88, lb[0] || 'Skull', { s: 11, a: 'end', c: INK })}${T(58, -34, lb[1] || 'Rib cage', { s: 11, a: 'start', c: INK })}
  ${T(-64, 40, lb[2] || 'Legs', { s: 11, a: 'end', c: INK })}${T(64, -60, lb[3] || 'Arms', { s: 11, a: 'start', c: INK })}${T(0, 86, lb[4] || 'Spine', { s: 11, c: INK })}
  </g>`;
}

function teeth(lb) {
  const tooth = (x, y, w, h, c) => `<path d="M${x} ${y}h${w}v${h * 0.55}c0 ${h * 0.45} -${w * 0.18} ${h * 0.45} -${w * 0.25} ${h * 0.2}L${x + w * 0.5} ${y + h * 0.95}l-${w * 0.25} ${h * 0.05}c-${w * 0.1} ${h * 0.2} -${w * 0.2} ${h * 0.2} -${w * 0.25} 0L${x + w * 0.18} ${y + h * 0.75}c-${w * 0.06} ${h * 0.2} -${w * 0.18} ${h * 0.2} -${w * 0.18} 0z" fill="${c}" stroke="#D9D3F0" stroke-width="1.5"/>`;
  return `<path d="M60 90q140-70 280 0v40q-140 70-280 0z" fill="#FFD1DC" stroke="#F4A0B8" stroke-width="2"/>
  ${[0, 1, 2, 3].map(i => tooth(76 + i * 28, 86, 22, 44, '#fff')).join('')}
  ${[0, 1, 2, 3].map(i => tooth(224 + i * 28, 86, 22, 44, '#fff')).join('')}
  ${[0, 1, 2, 3].map(i => tooth(112 + i * 24, 120, 20, 34, '#FFF7E0')).join('')}
  ${[0, 1, 2, 3].map(i => tooth(216 + i * 24, 120, 20, 34, '#FFF7E0')).join('')}
  ${T(200, 44, lb[0] || 'Inside your mouth', { s: 13 })}
  ${T(70, 196, lb[1] || 'Front teeth cut food', { s: 11 })}${T(330, 196, lb[2] || 'Back teeth grind food', { s: 11 })}
  ${T(200, 222, lb[3] || 'Brush twice every day', { s: 11, c: '#B45309' })}`;
}

function lungsHeart(lb) {
  return `<g transform="translate(200 118)">
  <path d="M0-58c-18-26-54-14-54 14 0 30 34 54 54 68 20-14 54-38 54-68 0-28-36-40-54-14z" fill="#F87171" stroke="#DC2626" stroke-width="2"/>
  <path d="M-6-40v40M-6-10c-14-8-24 4-20 16M-6-18c10-6 18 2 16 12" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M-58-30c-26 8-30 44-12 62 10 10 26 12 38 6" fill="#FBCFE8" stroke="#F472B6" stroke-width="2"/>
  <path d="M58-30c26 8 30 44 12 62-10 10-26 12-38 6" fill="#FBCFE8" stroke="#F472B6" stroke-width="2"/>
  <path d="M-14-58v-12M14-58v-12" stroke="#F472B6" stroke-width="5" stroke-linecap="round"/>
  ${T(-104, -22, lb[0] || 'Lungs', { s: 11, a: 'end' })}${T(104, -22, lb[1] || 'Heart', { s: 11, a: 'start' })}
  ${T(0, 84, lb[2] || 'Heart pumps blood', { s: 11 })}
  </g>`;
}

function butterflyCycle(lb) {
  const stage = (x, y, art, label) => `<g transform="translate(${x} ${y})">${art}${T(0, 46, label, { s: 10 })}</g>`;
  return `<circle cx="200" cy="118" r="92" fill="none" stroke="#EDE7FF" stroke-width="2" stroke-dasharray="6 8"/>
  ${stage(78, 118, `<circle r="9" fill="#FFF3C4" stroke="#E0B400" stroke-width="2"/>`, lb[0] || 'Egg')}
  ${stage(160, 92, `<g><circle cx="-12" cy="-2" r="8" fill="#8AC926"/><circle cx="0" cy="-6" r="9" fill="#8AC926"/><circle cx="12" cy="-2" r="8" fill="#8AC926"/><circle cx="-4" cy="4" r="9" fill="#8AC926"/><circle cx="6" cy="4" r="9" fill="#8AC926"/><circle cx="0" cy="-6" r="3" fill="#fff"/></g>`, lb[1] || 'Caterpillar')}
  ${stage(160, 162, `<path d="M-10 8c-8-12-6-26 10-30 16 4 18 18 10 30z" fill="#C4B5FD" stroke="#8B5CF6" stroke-width="2"/>`, lb[2] || 'Pupa')}
  ${stage(300, 118, `<g><path d="M0 0c-22-18-40-6-36 10 4 14 24 14 36 2 12 12 32 12 36-2 4-16-14-28-36-10z" fill="#FF8FB1" stroke="#F43F5E" stroke-width="2"/><rect x="-3" y="-12" width="6" height="26" rx="3" fill="#4A4670"/><path d="M0-12c-4-8-10-10-14-8M0-12c4-8 10-10 14-8" stroke="#4A4670" stroke-width="2" fill="none"/></g>`, lb[3] || 'Butterfly')}
  ${arr(96, 92, 128, 84, '#8B6CFF')}${arr(182, 116, 182, 140, '#8B6CFF')}${arr(196, 150, 262, 132, '#8B6CFF')}
  ${T(200, 226, lb[4] || 'A butterfly changes completely as it grows', { s: 10, c: '#6B7280' })}`;
}

function frogCycle(lb) {
  const stage = (x, y, art, label) => `<g transform="translate(${x} ${y})">${art}${T(0, 44, label, { s: 10 })}</g>`;
  return `<rect x="0" y="176" width="400" height="64" fill="#D9F0FF"/>
  ${stage(60, 140, `<g>${[0, 1, 2, 3, 4].map(i => `<circle cx="${(i - 2) * 9}" cy="${Math.abs(i - 2) * 3}" r="5" fill="#BFDBFE" stroke="#60A5FA" stroke-width="1.5"/><circle cx="${(i - 2) * 9}" cy="${Math.abs(i - 2) * 3}" r="2" fill="#3B82F6"/>`).join('')}</g>`, lb[0] || 'Eggs')}
  ${stage(160, 136, `<g><ellipse rx="16" ry="10" fill="#86EFAC" stroke="#22C55E" stroke-width="2"/><path d="M-16 0q-10 6-14-2 8-8 14 2z" fill="#86EFAC" stroke="#22C55E" stroke-width="2"/><circle cx="4" cy="-3" r="2" fill="#14532D"/></g>`, lb[1] || 'Tadpole')}
  ${stage(250, 132, `<g><ellipse rx="18" ry="13" fill="#6EE7B7" stroke="#10B981" stroke-width="2"/><circle cx="-5" cy="-8" r="4" fill="#6EE7B7" stroke="#10B981" stroke-width="1.5"/><circle cx="6" cy="-8" r="4" fill="#6EE7B7" stroke="#10B981" stroke-width="1.5"/><circle cx="-5" cy="-8" r="1.5" fill="#064E3B"/><circle cx="6" cy="-8" r="1.5" fill="#064E3B"/><path d="M-14 10l-6 8M0 12v8M14 10l6 8" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"/></g>`, lb[2] || 'Froglet')}
  ${stage(336, 126, `<g><ellipse rx="20" ry="14" fill="#34D399" stroke="#059669" stroke-width="2"/><circle cx="-6" cy="-9" r="5" fill="#34D399" stroke="#059669" stroke-width="1.5"/><circle cx="7" cy="-9" r="5" fill="#34D399" stroke="#059669" stroke-width="1.5"/><circle cx="-6" cy="-9" r="2" fill="#064E3B"/><circle cx="7" cy="-9" r="2" fill="#064E3B"/><path d="M-12 12l-8 10M0 14v10M12 12l8 10" stroke="#059669" stroke-width="3" stroke-linecap="round"/></g>`, lb[3] || 'Adult frog')}
  ${arr(84, 148, 130, 146, '#3DA5F4')}${arr(186, 142, 220, 138, '#3DA5F4')}${arr(276, 136, 306, 132, '#3DA5F4')}
  ${T(200, 42, lb[4] || 'Frogs are amphibians: they live in water and on land', { s: 10 })}`;
}

function fish(lb) {
  return `<g transform="translate(200 118)">
  <ellipse rx="78" ry="42" fill="#7DD3FC" stroke="#0284C7" stroke-width="2.5"/>
  <path d="M70 0l42-30v60z" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
  <path d="M-10-42c14-16 30-18 40-12-8 8-14 16-16 24z" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>
  <path d="M-24 10q18 26 40 8" stroke="#0284C7" stroke-width="2" fill="none"/>
  <circle cx="-40" cy="-10" r="9" fill="#fff"/><circle cx="-38" cy="-10" r="4" fill="#0C4A6E"/>
  <path d="M-70 8q10 8 20 2" stroke="#0284C7" stroke-width="2.5" fill="none"/>
  ${T(-40, -46, lb[0] || 'Eye', { s: 10 })}${T(96, 0, lb[1] || 'Tail fin', { s: 10, a: 'start' })}
  ${T(4, -52, lb[2] || 'Back fin', { s: 10 })}${T(-6, 44, lb[3] || 'Scales', { s: 10 })}${T(-4, 74, lb[4] || 'Gills take oxygen from water', { s: 10, c: '#0C4A6E' })}
  ${[0, 1, 2].map(r => [0, 1, 2].map(c => `<circle cx="${-24 + c * 20 + r * 10}" cy="${-14 + r * 16}" r="8" fill="none" stroke="#7DD3FC" stroke-width="1.5"/>`).join('')).join('')}
  </g>`;
}

function bird(lb) {
  return `<g transform="translate(200 118)">
  <ellipse rx="58" ry="38" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>
  <circle cx="-44" cy="-26" r="24" fill="#FCD34D" stroke="#D97706" stroke-width="2.5"/>
  <path d="M-66-26l-20 8 20 8z" fill="#F97316"/>
  <circle cx="-50" cy="-32" r="5" fill="#78350F"/>
  <path d="M-8-16c30-26 62-18 66 8-18 14-48 16-66-8z" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>
  <path d="M30-10c20 4 26 18 18 30-12 2-22-8-26-20z" fill="#F59E0B" stroke="#D97706" stroke-width="2"/>
  <path d="M-18 30l-6 20M10 32l4 18" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
  ${T(6, -56, lb[0] || 'Wing', { s: 11 })}${T(-84, -50, lb[1] || 'Beak', { s: 11 })}${T(56, 28, lb[2] || 'Tail', { s: 11 })}
  ${T(0, 84, lb[3] || 'Feathers keep birds warm', { s: 11 })}
  </g>`;
}

/* ---------------------------------------------------------------- earth & space */
function solarSystem(lb) {
  const planets = [
    [80, '#C084FC', 5], [104, '#F472B6', 7], [132, '#38BDF8', 8.5], [162, '#FB923C', 6.5], [196, '#FBBF24', 14], [232, '#E5C07B', 11], [272, '#7DD3FC', 9], [310, '#60A5FA', 8],
  ];
  return `<rect x="0" y="0" width="400" height="240" fill="#0B1035"/>
  ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 390 + 4}" cy="${(i * 53) % 210 + 8}" r="${i % 4 === 0 ? 1.6 : 1}" fill="#fff" opacity="${0.4 + (i % 3) * 0.2}"/>`).join('')}
  <circle cx="34" cy="120" r="30" fill="#FFC53D"/><circle cx="34" cy="120" r="22" fill="#FFE07A"/>
  ${planets.map(([x, c, r]) => `<circle cx="${x}" cy="120" r="${r}" fill="${c}"/>`).join('')}
  <path d="M58 156q142 26 262 0" stroke="#3B4B8C" stroke-width="1.3" stroke-dasharray="4 4" fill="none"/>
  ${T(200, 28, lb[0] || 'Our Solar System', { s: 13, c: '#fff' })}
  ${T(34, 176, lb[1] || 'Sun', { s: 11, c: '#FFE07A' })}
  <line x1="132" y1="86" x2="132" y2="108" stroke="#7DD3FC" stroke-width="1.4"/>
  <circle cx="132" cy="86" r="2" fill="#7DD3FC"/>
  ${T(132, 78, 'Earth', { s: 9, c: '#7DD3FC' })}
  ${T(200, 206, lb[2] || 'Planets orbit the Sun', { s: 9, c: '#C7D2FE' })}
  ${T(200, 234, lb[3] || 'Earth is the third planet', { s: 9, c: '#C7D2FE' })}`;
}

function moonPhases(lb) {
  const phase = (x, k) => {
    const c = ['#F8FAFC', '#E2E8F0', '#94A3B8'];
    if (k === 0) return `<circle cx="${x}" cy="118" r="26" fill="#0B1035" stroke="#64748B" stroke-width="2"/>`;
    if (k === 1) return `<circle cx="${x}" cy="118" r="26" fill="#0B1035" stroke="#64748B" stroke-width="2"/><path d="M${x} 92a26 26 0 0 1 0 52z" fill="#F8FAFC"/>`;
    if (k === 2) return `<circle cx="${x}" cy="118" r="26" fill="#F8FAFC"/>`;
    if (k === 3) return `<circle cx="${x}" cy="118" r="26" fill="#F8FAFC"/><path d="M${x} 92a26 26 0 0 0 0 52z" fill="#0B1035"/>`;
    return `<circle cx="${x}" cy="118" r="26" fill="#F8FAFC"/><circle cx="${x}" cy="118" r="26" fill="none" stroke="${c[2]}" stroke-width="2"/>`;
  };
  const names = lb.length ? lb : ['New moon', 'First quarter', 'Full moon', 'Last quarter'];
  return `<rect width="400" height="240" fill="#0B1035"/>
  ${[0, 1, 2, 3].map(i => `<g>${phase(58 + i * 95, i === 3 ? 3 : i)}${T(58 + i * 95, 178, names[i] || '', { s: 9.5, c: '#C7D2FE' })}</g>`).join('')}
  ${T(200, 34, lb[4] || 'The Moon seems to change shape each week', { s: 12, c: '#fff' })}
  ${T(200, 214, 'Phases of the Moon', { s: 10, c: '#94A3B8' })}`;
}

function weather(lb) {
  return `<rect width="400" height="240" fill="#EAF6FF"/>
  ${sun(80, 66, 26)}
  ${cloud(300, 58, 1.2)}
  ${[0, 1, 2, 3, 4].map(i => `<line x1="${272 + i * 15}" y1="${86 + (i % 2) * 6}" x2="${266 + i * 15}" y2="${116 + (i % 2) * 6}" stroke="#3DA5F4" stroke-width="3.5" stroke-linecap="round"/>`).join('')}
  <path d="M110 150q14-16 28 0M170 150q14-16 28 0M230 150q14-16 28 0" stroke="#93C5FD" stroke-width="3" fill="none" stroke-linecap="round"/>
  <rect x="30" y="168" width="340" height="50" rx="12" fill="#DBEAFE"/>
  ${T(80, 108, lb[0] || 'Sunny', { s: 11 })}${T(300, 138, lb[1] || 'Rainy', { s: 11 })}
  ${T(160, 146, lb[2] || 'Windy', { s: 11 })}${T(200, 198, lb[3] || 'Weather changes every day', { s: 12 })}
  ${T(346, 198, lb[4] || '☁ ☀ 🌧', { s: 14 })}`;
}

function soilLayers(lb) {
  return `<rect x="30" y="34" width="340" height="176" rx="14" fill="#F5E6D3"/>
  <rect x="30" y="34" width="340" height="46" rx="14" fill="#8B5E34"/>
  <rect x="30" y="80" width="340" height="56" fill="#A97142"/>
  <rect x="30" y="136" width="340" height="42" fill="#C99A6B"/>
  <rect x="30" y="178" width="340" height="32" fill="#9CA3AF"/>
  ${[0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${60 + i * 54}" cy="${62 + (i % 2) * 8}" rx="9" ry="4" fill="#6B4423" opacity=".5"/>`).join('')}
  ${[0, 1, 2].map(i => `<path d="M${120 + i * 70} 178v-26" stroke="#7C5A3A" stroke-width="3"/><circle cx="${120 + i * 70}" cy="150" r="4" fill="#7C5A3A"/>`).join('')}
  ${T(200, 60, lb[0] || 'Top soil (humus)', { s: 11, c: '#fff' })}
  ${T(200, 112, lb[1] || 'Subsoil', { s: 11, c: '#fff' })}
  ${T(200, 160, lb[2] || 'Weathered rock', { s: 11 })}
  ${T(200, 200, lb[3] || 'Bedrock', { s: 10, c: '#fff' })}
  ${T(200, 26, lb[4] || 'Soil has layers', { s: 12 })}`;
}

function rockCycle(lb) {
  return `<circle cx="200" cy="118" r="84" fill="#F4F1FF" stroke="#DDD6FE" stroke-width="2"/>
  <path d="M200 52l34 24-12 40h-44l-12-40z" fill="#A78BFA" stroke="#7C3AED" stroke-width="2"/>
  <circle cx="122" cy="166" r="24" fill="#FB923C" stroke="#EA580C" stroke-width="2"/>
  <circle cx="278" cy="166" r="24" fill="#94A3B8" stroke="#475569" stroke-width="2"/>
  ${arr(160, 62, 214, 44, '#6C4DF6')}${arr(290, 140, 250, 110, '#6C4DF6')}${arr(130, 142, 160, 96, '#6C4DF6')}
  ${T(200, 84, lb[0] || 'Igneous', { s: 10 })}${T(122, 202, lb[1] || 'Magma', { s: 10 })}${T(278, 202, lb[2] || 'Sediment', { s: 10 })}
  ${T(200, 26, lb[3] || 'The rock cycle', { s: 12 })}
  ${T(200, 226, lb[4] || 'Heat and pressure change rocks', { s: 10, c: '#6B7280' })}`;
}

function circuit(lb) {
  return `<rect x="60" y="56" width="280" height="128" rx="18" fill="#FFF9E6" stroke="#FDE68A" stroke-width="2"/>
  <path d="M120 184V152h160v32" fill="none" stroke="#6B7280" stroke-width="4" stroke-linejoin="round"/>
  <path d="M120 56v32h160V56" fill="none" stroke="#6B7280" stroke-width="4"/>
  <rect x="86" y="94" width="34" height="52" rx="6" fill="#34D399" stroke="#059669" stroke-width="2"/>
  <rect x="90" y="84" width="8" height="12" rx="3" fill="#6B7280"/>
  <rect x="108" y="84" width="8" height="12" rx="3" fill="#6B7280"/>
  ${bulb(280, 120, 1.3, true)}
  <path d="M160 152h26" stroke="#6B7280" stroke-width="4"/>
  <path d="M186 152l16-18" stroke="#6B7280" stroke-width="4"/>
  <circle cx="202" cy="132" r="4" fill="#6B7280"/>
  <path d="M202 132l18 10" stroke="#6B7280" stroke-width="4"/>
  ${T(103, 172, lb[0] || 'Battery', { s: 10 })}${T(280, 180, lb[1] || 'Bulb', { s: 10 })}
  ${T(202, 116, lb[2] || 'Switch', { s: 10 })}${T(200, 36, lb[3] || 'A simple circuit', { s: 12 })}
  ${T(200, 218, lb[4] || 'Electricity flows in a loop', { s: 10, c: '#6B7280' })}`;
}

function magnet(lb) {
  return `<rect x="112" y="86" width="80" height="40" rx="8" fill="#EF4444" stroke="#B91C1C" stroke-width="2"/>
  <rect x="192" y="86" width="80" height="40" rx="8" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2"/>
  <rect x="112" y="86" width="80" height="40" rx="8" fill="none" stroke="#7F1D1D" stroke-width="2"/>
  ${T(152, 112, 'N', { s: 16, c: '#fff' })}${T(232, 112, 'S', { s: 16, c: '#fff' })}
  ${[0, 1, 2].map(i => `<path d="M${120 + i * 10} ${132 + i * 6}c0 34 30 52 60 52s60-18 60-52" fill="none" stroke="#8B5CF6" stroke-width="1.6" opacity="${0.8 - i * 0.18}"/>`).join('')}
  <g transform="translate(300 168)"><rect x="-16" y="-8" width="32" height="8" rx="3" fill="#9CA3AF"/><rect x="-16" y="0" width="32" height="8" rx="3" fill="#6B7280"/><rect x="-16" y="8" width="32" height="8" rx="3" fill="#9CA3AF"/></g>
  ${arr(280, 150, 262, 128, '#FF7A59')}
  ${T(200, 34, lb[0] || 'A magnet has two poles', { s: 12 })}
  ${T(104, 72, lb[1] || 'North pole', { s: 10 })}${T(296, 72, lb[2] || 'South pole', { s: 10 })}
  ${T(320, 200, lb[3] || 'It attracts iron', { s: 10 })}
  ${T(200, 224, lb[4] || 'Like poles repel, unlike poles attract', { s: 10, c: '#6B7280' })}`;
}

function statesMatter(lb) {
  const box = (x, title, c) => `<g transform="translate(${x} 40)"><rect width="104" height="140" rx="14" fill="#fff" stroke="#E5E1F5" stroke-width="2"/><rect width="104" height="30" rx="14" fill="${c}"/><text x="52" y="20" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="800" font-size="11" fill="#fff" text-anchor="middle">${title}</text></g>`;
  return `${box(34, lb[0] || 'Solid', '#38BDF8')}${box(148, lb[1] || 'Liquid', '#3B82F6')}${box(262, lb[2] || 'Gas', '#8B5CF6')}
  ${[0, 1, 2].map(i => `<rect x="${46 + i * 20}" y="${96 + (i % 2) * 10}" width="16" height="16" rx="3" fill="#7DD3FC" stroke="#0284C7" stroke-width="1.5"/>`).join('')}
  <path d="M160 118q10-12 20 0t20 0 20 0 20 0v26q-10 12-20 0t-20 0-20 0-20 0z" fill="#60A5FA" opacity=".8"/>
  ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${272 + (i % 3) * 26}" cy="${94 + Math.floor(i / 3) * 30}" r="7" fill="#C4B5FD"/>`).join('')}
  ${T(200, 208, lb[3] || 'Heat can change the state of matter', { s: 11 })}
  ${T(200, 228, lb[4] || 'ice → water → steam', { s: 10, c: '#6B7280' })}`;
}

function waterSources(lb) {
  return `<rect width="400" height="240" fill="#F0F9FF"/>
  ${cloud(80, 54, .9)}${[0, 1, 2, 3].map(i => `<line x1="${58 + i * 14}" y1="${78 + (i % 2) * 4}" x2="${54 + i * 14}" y2="${104 + (i % 2) * 4}" stroke="#3DA5F4" stroke-width="3" stroke-linecap="round"/>`).join('')}
  <path d="M160 150c-20-26-10-48 20-50 6-26 44-26 52-4 26-4 38 18 24 36-6 10-16 18-30 18z" fill="#BFE6FF" stroke="#60A5FA" stroke-width="2"/>
  <rect x="30" y="160" width="340" height="56" rx="10" fill="#DBEAFE"/>
  ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${40 + i * 60} 200c10-12 20-12 30 0" stroke="#60A5FA" stroke-width="3" fill="none" stroke-linecap="round"/>`).join('')}
  <g transform="translate(330 128)"><rect x="-16" y="0" width="32" height="40" rx="4" fill="#9CA3AF"/><rect x="-20" y="-6" width="40" height="10" rx="4" fill="#6B7280"/><path d="M0 4v28" stroke="#E5E7EB" stroke-width="3"/></g>
  ${T(80, 126, lb[0] || 'Rain', { s: 10 })}${T(196, 100, lb[1] || 'River / lake', { s: 10 })}${T(330, 106, lb[2] || 'Well', { s: 10 })}
  ${T(200, 190, lb[3] || 'Water sources in our community', { s: 11 })}${T(200, 232, lb[4] || 'Keep water clean and covered', { s: 10, c: '#0C4A6E' })}`;
}

function energy(lb) {
  return `<rect width="400" height="240" fill="#FFFBEB"/>
  ${sun(64, 56, 24)}
  <g transform="translate(200 150)"><rect x="-6" y="-60" width="12" height="86" rx="6" fill="#D1D5DB"/><circle cy="-60" r="5" fill="#6B7280"/>
  ${[0, 120, 240].map(a => `<path d="M0-60l${Math.cos(a * Math.PI / 180) * 40} ${Math.sin(a * Math.PI / 180) * 40}l${Math.cos((a + 20) * Math.PI / 180) * 8} ${Math.sin((a + 20) * Math.PI / 180) * 8}z" fill="#fff" stroke="#9CA3AF" stroke-width="2" transform="translate(${Math.cos(a * Math.PI / 180) * 20} ${Math.sin(a * Math.PI / 180) * 20})"/>`).join('')}
  </g>
  <g transform="translate(320 160)"><path d="M-20 20c0-16 8-26 20-26s20 10 20 26z" fill="#FB923C"/><path d="M0-8c-6-10 4-18 0-26 10 6 12 18 0 26z" fill="#F97316"/></g>
  ${T(64, 92, lb[0] || 'Sun', { s: 10 })}${T(200, 66, lb[1] || 'Wind', { s: 10 })}${T(320, 202, lb[2] || 'Fire', { s: 10 })}
  ${T(200, 214, lb[3] || 'Sources of energy', { s: 11 })}${T(200, 232, lb[4] || 'We use energy to cook, light and move', { s: 9.5, c: '#92400E' })}`;
}

function sound(lb) {
  return `<g transform="translate(120 130)">
  <ellipse rx="46" ry="14" fill="#E5E7EB"/><path d="M-46 0v-34c0-12 20-20 46-20s46 8 46 20V0z" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>
  <ellipse cy="-34" rx="46" ry="14" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
  <path d="M-30-38l8 8M-8-40l6 10M16-40l-6 10M34-38l-8 8" stroke="#D97706" stroke-width="2"/>
  ${[0, 1, 2, 3].map(i => `<path d="M${58 + i * 18} ${-30 + i * 4}a${24 + i * 14} ${24 + i * 14} 0 0 1 0 ${60 - i * 8}" fill="none" stroke="#8B5CF6" stroke-width="2.5" opacity="${0.8 - i * 0.15}"/>`).join('')}
  </g>
  ${T(120, 178, lb[0] || 'Drum', { s: 11 })}${T(230, 130, lb[1] || 'Sound travels in waves', { s: 11 })}
  ${T(200, 216, lb[2] || 'Vibrations make sound', { s: 10, c: '#6B7280' })}
  ${T(200, 34, lb[3] || 'Sound and hearing', { s: 12 })}`;
}

function lightShadow(lb) {
  return `<rect width="400" height="240" fill="#FFF9E6"/>
  ${sun(70, 54, 24)}
  <g transform="translate(210 130)"><rect x="-22" y="-34" width="44" height="68" rx="8" fill="#8B5CF6"/><circle cy="-44" r="14" fill="#8B5CF6"/></g>
  <ellipse cx="300" cy="186" rx="60" ry="14" fill="#6B7280" opacity=".45"/>
  ${[0, 1, 2].map(i => `<line x1="${104 + i * 12}" y1="${72 + i * 8}" x2="${172 + i * 12}" y2="${116 + i * 8}" stroke="#FBBF24" stroke-width="2" stroke-dasharray="5 5"/>`).join('')}
  ${T(70, 92, lb[0] || 'Light source', { s: 10 })}${T(210, 206, lb[1] || 'Object', { s: 10 })}${T(318, 172, lb[2] || 'Shadow', { s: 10 })}
  ${T(200, 36, lb[3] || 'Light travels in straight lines', { s: 11 })}
  ${T(200, 228, lb[4] || 'A shadow forms when light is blocked', { s: 10, c: '#92400E' })}`;
}

function lever(lb) {
  return `<rect x="0" y="176" width="400" height="64" fill="#F1F5F9"/>
  <rect x="40" y="92" width="300" height="12" rx="6" fill="#B07B4F"/>
  <path d="M186 176l14-60 14 60z" fill="#64748B"/>
  <rect x="60" y="60" width="46" height="32" rx="6" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
  ${arr(320, 120, 320, 156, '#EF4444')}
  ${T(83, 52, lb[0] || 'Load', { s: 10 })}${T(200, 196, lb[1] || 'Fulcrum', { s: 10 })}${T(320, 172, lb[2] || 'Effort', { s: 10 })}
  ${T(200, 30, lb[3] || 'A lever is a simple machine', { s: 12 })}
  ${T(200, 224, lb[4] || 'It helps us lift heavy loads easily', { s: 10, c: '#475569' })}`;
}

function force(lb) {
  return `<rect width="400" height="240" fill="#F5F3FF"/>
  <rect x="150" y="96" width="100" height="72" rx="10" fill="#A78BFA" stroke="#6D28D9" stroke-width="2"/>
  ${arr(60, 132, 138, 132, '#EF4444', 3.5)}
  ${arr(340, 132, 262, 132, '#3B82F6', 3.5)}
  <g transform="translate(200 180)"><path d="M-20 0h40" stroke="#94A3B8" stroke-width="3"/><path d="M-30 0h6M24 0h6" stroke="#94A3B8" stroke-width="2"/></g>
  ${T(92, 120, lb[0] || 'Push', { s: 11 })}${T(308, 120, lb[1] || 'Pull', { s: 11 })}
  ${T(200, 70, lb[2] || 'Forces can push or pull', { s: 12 })}
  ${T(200, 216, lb[3] || 'Friction slows moving objects', { s: 10, c: '#6B7280' })}
  ${T(200, 236, lb[4] || 'Gravity pulls things to the ground', { s: 10, c: '#6B7280' })}`;
}

/* ---------------------------------------------------------------- maths */
function shapes2d(lb) {
  const names = lb.length ? lb : ['Circle', 'Triangle', 'Square', 'Rectangle', 'Pentagon'];
  return `<g>
  <circle cx="60" cy="96" r="34" fill="#FFD1DC" stroke="#F43F5E" stroke-width="2.5"/>
  <path d="M160 62l36 64h-72z" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/>
  <rect x="216" y="62" width="64" height="64" rx="4" fill="#BFDBFE" stroke="#2563EB" stroke-width="2.5"/>
  <rect x="296" y="70" width="80" height="48" rx="4" fill="#BBF7D0" stroke="#16A34A" stroke-width="2.5"/>
  <path d="M120 132l22-52 30 14-10 34z" fill="#E9D5FF" stroke="#7C3AED" stroke-width="2.5" transform="translate(0 34)"/>
  ${T(60, 146, names[0], { s: 10.5 })}${T(160, 146, names[1], { s: 10.5 })}${T(248, 146, names[2], { s: 10.5 })}
  ${T(336, 136, names[3], { s: 10.5 })}${T(142, 196, names[4], { s: 10.5 })}
  ${T(200, 30, lb[5] || 'Flat shapes have sides and corners', { s: 12 })}
  ${T(200, 222, lb[6] || 'Count the sides of each shape', { s: 10, c: '#6B7280' })}</g>`;
}

function shapes3d(lb) {
  const names = lb.length ? lb : ['Cube', 'Sphere', 'Cylinder', 'Cone'];
  return `<g>
  <g transform="translate(58 108)"><path d="M-30-24l30-14 30 14v48l-30 14-30-14z" fill="#C7D2FE" stroke="#4F46E5" stroke-width="2.5"/><path d="M-30-24l30 14 30-14M0-10v48" stroke="#4F46E5" stroke-width="2" fill="none"/></g>
  <g transform="translate(160 116)"><circle r="34" fill="#FBCFE8" stroke="#DB2777" stroke-width="2.5"/><ellipse cx="-9" cy="-10" rx="10" ry="7" fill="#fff" opacity=".55"/></g>
  <g transform="translate(252 108)"><ellipse cy="-30" rx="30" ry="11" fill="#FDE68A" stroke="#D97706" stroke-width="2.5"/><path d="M-30-30v48c0 6 13 11 30 11s30-5 30-11v-48" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/></g>
  <g transform="translate(338 110)"><path d="M0-42l30 62h-60z" fill="#BBF7D0" stroke="#15803D" stroke-width="2.5"/><ellipse cy="20" rx="30" ry="10" fill="#DCFCE7" stroke="#15803D" stroke-width="2.5"/></g>
  ${T(58, 176, names[0], { s: 10.5 })}${T(160, 172, names[1], { s: 10.5 })}${T(252, 176, names[2], { s: 10.5 })}${T(338, 176, names[3], { s: 10.5 })}
  ${T(200, 30, lb[4] || 'Solid shapes have faces, edges and corners', { s: 12 })}
  ${T(200, 214, lb[5] || 'A cube has 6 square faces', { s: 10, c: '#6B7280' })}</g>`;
}

function fractions(lb) {
  const seg = (cx, cy, r, from, to, fill) => {
    const a1 = (from - 90) * Math.PI / 180, a2 = (to - 90) * Math.PI / 180;
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    return `<path d="M${cx} ${cy}L${x1} ${y1}A${r} ${r} 0 0 1 ${x2} ${y2}z" fill="${fill}" stroke="#fff" stroke-width="2"/>`;
  };
  return `<circle cx="110" cy="112" r="62" fill="#fff" stroke="#6C4DF6" stroke-width="3"/>
  ${[0, 90, 180, 270].map((a, i) => seg(110, 112, 60, a, a + 90, i < 3 ? '#A78BFA' : '#F1EDFF')).join('')}
  ${T(110, 208, lb[0] || '3 out of 4 = 3/4', { s: 11 })}
  <rect x="220" y="66" width="150" height="46" rx="8" fill="#F1EDFF" stroke="#6C4DF6" stroke-width="2.5"/>
  ${[1, 2, 3, 4].map(i => `<rect x="${220 + i * 30}" y="66" width="30" height="46" fill="${i < 3 ? '#34D399' : 'none'}" stroke="#fff" stroke-width="1.5"/>`).join('')}
  ${T(295, 140, lb[1] || '2 out of 5 shaded', { s: 11 })}
  ${T(200, 30, lb[2] || 'A fraction is part of a whole', { s: 12 })}
  ${T(200, 228, lb[3] || 'The bottom number tells how many equal parts', { s: 10, c: '#6B7280' })}`;
}

function numberLine(lb) {
  return `<rect width="400" height="240" fill="#FBFAFF"/>
  <line x1="30" y1="140" x2="370" y2="140" stroke="#4A4670" stroke-width="3" stroke-linecap="round"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `<line x1="${36 + i * 32.4}" y1="132" x2="${36 + i * 32.4}" y2="148" stroke="#4A4670" stroke-width="2"/><text x="${36 + i * 32.4}" y="168" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="800" font-size="11" fill="#4A4670" text-anchor="middle">${i}</text>`).join('')}
  <circle cx="${36 + 6 * 32.4}" cy="140" r="9" fill="#FF7A59" stroke="#fff" stroke-width="3"/>
  ${T(200, 60, lb[0] || 'A number line helps us count and compare', { s: 12 })}
  ${T(230, 106, lb[1] || 'The dot is at 6', { s: 11, c: '#C2410C' })}
  ${T(200, 210, lb[2] || 'Numbers to the right are greater', { s: 10, c: '#6B7280' })}`;
}

function placeValue(lb) {
  const grid = Array.from({ length: 9 }, (_, i) => `<line x1="${(i + 1) * 3.4}" y1="0" x2="${(i + 1) * 3.4}" y2="34" stroke="#fff" stroke-width=".7" opacity=".45"/><line x1="0" y1="${(i + 1) * 3.4}" x2="34" y2="${(i + 1) * 3.4}" stroke="#fff" stroke-width=".7" opacity=".45"/>`).join('');
  return `<rect width="400" height="240" fill="#FBFAFF"/>
  ${T(200, 26, lb[3] || 'Place value: hundreds, tens and ones', { s: 12.5 })}
  ${[0, 1, 2].map(i => `<g transform="translate(${44 + i * 42} 78)"><rect width="36" height="36" rx="5" fill="#8B5CF6"/>${grid}</g>`).join('')}
  ${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${196 + i * 15} 78)"><rect width="11" height="36" rx="3" fill="#22C7A9"/><line x1="5.5" y1="4" x2="5.5" y2="32" stroke="#fff" stroke-width="1" opacity=".55"/></g>`).join('')}
  ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${312 + (i % 3) * 17}" y="${78 + Math.floor(i / 3) * 17}" width="12" height="12" rx="3" fill="#FFC53D" stroke="#fff" stroke-width="1"/>`).join('')}
  ${T(105, 140, lb[0] || 'Hundreds', { s: 10, c: '#5B21B6' })}
  ${T(228, 140, lb[1] || 'Tens', { s: 10, c: '#0F766E' })}
  ${T(335, 140, lb[2] || 'Ones', { s: 10, c: '#B45309' })}
  ${T(200, 166, lb[4] || 'The position of a digit gives its value', { s: 9.5, c: '#6B7280' })}
  ${T(200, 196, lb[5] || '356 = 300 + 50 + 6', { s: 12.5, c: '#5B21B6' })}`;
}

function clock(lb) {
  return `<circle cx="140" cy="118" r="76" fill="#fff" stroke="#6C4DF6" stroke-width="4"/>
  ${Array.from({ length: 12 }, (_, i) => { const a = (i * 30 - 90) * Math.PI / 180; const r1 = i % 3 === 0 ? 58 : 64; return `<line x1="${140 + Math.cos(a) * r1}" y1="${118 + Math.sin(a) * r1}" x2="${140 + Math.cos(a) * 70}" y2="${118 + Math.sin(a) * 70}" stroke="#4A4670" stroke-width="${i % 3 === 0 ? 3 : 1.5}" stroke-linecap="round"/><text x="${140 + Math.cos(a) * 46}" y="${118 + Math.sin(a) * 46 + 4}" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="800" font-size="11" fill="#4A4670" text-anchor="middle">${i === 0 ? 12 : i}</text>`; }).join('')}
  <line x1="140" y1="118" x2="140" y2="70" stroke="#1E1B4B" stroke-width="5" stroke-linecap="round" transform="rotate(90 140 118)"/>
  <line x1="140" y1="118" x2="140" y2="58" stroke="#FF7A59" stroke-width="3.5" stroke-linecap="round" transform="rotate(180 140 118)"/>
  <circle cx="140" cy="118" r="5" fill="#6C4DF6"/>
  ${T(270, 78, lb[0] || 'Hour hand', { s: 11, a: 'start' })}${T(270, 112, lb[1] || 'Minute hand', { s: 11, a: 'start' })}
  ${T(270, 150, lb[2] || 'The clock shows 9:30', { s: 11, a: 'start', c: '#C2410C' })}
  ${T(200, 218, lb[3] || '60 minutes = 1 hour', { s: 11 })}
  ${T(200, 34, lb[4] || 'Telling the time', { s: 12 })}`;
}

function money(lb) {
  return `<rect width="400" height="240" fill="#F0FDF4"/>
  <g transform="translate(40 70) rotate(-6)"><rect width="160" height="76" rx="8" fill="#BBF7D0" stroke="#16A34A" stroke-width="2"/><rect x="8" y="8" width="144" height="60" rx="4" fill="none" stroke="#16A34A" stroke-width="1.5"/><text x="80" y="40" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="900" font-size="22" fill="#14532D" text-anchor="middle">KSh 50</text><text x="80" y="58" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="700" font-size="8" fill="#14532D" text-anchor="middle">CENTRAL BANK OF KENYA</text></g>
  <g transform="translate(210 62) rotate(4)"><rect width="150" height="70" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><text x="75" y="38" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="900" font-size="20" fill="#78350F" text-anchor="middle">KSh 100</text><text x="75" y="56" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="700" font-size="8" fill="#78350F" text-anchor="middle">KENYA</text></g>
  <g transform="translate(60 164)"><circle r="26" fill="#FBBF24" stroke="#B45309" stroke-width="3"/><text y="6" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="900" font-size="15" fill="#78350F" text-anchor="middle">10</text></g>
  <g transform="translate(120 164)"><circle r="26" fill="#CBD5E1" stroke="#475569" stroke-width="3"/><text y="6" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="900" font-size="15" fill="#1E293B" text-anchor="middle">5</text></g>
  <g transform="translate(180 164)"><circle r="26" fill="#FCA5A5" stroke="#B91C1C" stroke-width="3"/><text y="6" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="900" font-size="15" fill="#7F1D1D" text-anchor="middle">1</text></g>
  ${T(320, 176, lb[0] || 'Save money', { s: 11 })}${T(320, 196, lb[1] || 'Spend wisely', { s: 11 })}
  ${T(200, 30, lb[2] || 'Kenyan money', { s: 12 })}
  ${T(200, 226, lb[3] || '100 cents = 1 shilling', { s: 10, c: '#14532D' })}`;
}

function barChart(lb) {
  const data = [4, 7, 5, 9];
  const labels = lb.length ? lb.slice(0, 4) : ['Mon', 'Tue', 'Wed', 'Thu'];
  return `<g>
  <line x1="40" y1="180" x2="370" y2="180" stroke="#4A4670" stroke-width="2"/>
  <line x1="40" y1="180" x2="40" y2="40" stroke="#4A4670" stroke-width="2"/>
  ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => `<line x1="36" y1="${180 - v * 13}" x2="370" y2="${180 - v * 13}" stroke="#EFECFB" stroke-width="1"/>`).join('')}
  ${data.map((v, i) => `<rect x="${62 + i * 78}" y="${180 - v * 13}" width="46" height="${v * 13}" rx="6" fill="${['#8B5CF6', '#22C7A9', '#FFC53D', '#FF7A59'][i]}"/><text x="${85 + i * 78}" y="${172 - v * 13}" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="900" font-size="12" fill="#1E1B4B" text-anchor="middle">${v}</text>`).join('')}
  ${labels.map((l, i) => T(85 + i * 78, 198, l, { s: 10 })).join('')}
  ${T(200, 30, lb[4] || 'A bar chart shows amounts', { s: 12 })}
  ${T(200, 222, lb[5] || 'Taller bars show bigger numbers', { s: 10, c: '#6B7280' })}</g>`;
}


function symmetry(lb) {
  return `<line x1="200" y1="24" x2="200" y2="210" stroke="#FF7A59" stroke-width="2" stroke-dasharray="6 6"/>
  <g transform="translate(200 116)">
    <path d="M-6 0C-34-34-76-34-76-4c0 26 36 34 76 16z" fill="#F9A8D4" stroke="#DB2777" stroke-width="2"/>
    <path d="M6 0C34-34 76-34 76-4c0 26-36 34-76 16z" fill="#C4B5FD" stroke="#7C3AED" stroke-width="2"/>
    <circle cx="-34" cy="-12" r="7" fill="#fff" opacity=".6"/><circle cx="34" cy="-12" r="7" fill="#fff" opacity=".6"/>
    <rect x="-4" y="-18" width="8" height="44" rx="4" fill="#4A4670"/>
    <path d="M0-18c-6-12-14-16-20-12M0-18c6-12 14-16 20-12" stroke="#4A4670" stroke-width="2.5" fill="none"/>
  </g>
  ${T(200, 30, lb[0] || 'Line of symmetry', { s: 12 })}
  ${T(86, 196, lb[1] || 'Left side', { s: 10 })}${T(316, 196, lb[2] || 'Right side', { s: 10 })}
  ${T(200, 226, lb[3] || 'Both sides match exactly', { s: 10, c: '#6B7280' })}`;
}

function perimeter(lb) {
  return `<rect x="80" y="70" width="220" height="120" rx="4" fill="#DBEAFE" stroke="#2563EB" stroke-width="3"/>
  ${T(190, 56, lb[0] || '8 cm', { s: 12 })}${T(190, 212, lb[1] || '8 cm', { s: 12 })}
  ${T(58, 136, lb[2] || '4 cm', { s: 12 })}${T(324, 136, lb[3] || '4 cm', { s: 12 })}
  ${T(200, 30, lb[4] || 'Perimeter = 8 + 4 + 8 + 4 = 24 cm', { s: 12 })}
  ${T(200, 232, lb[5] || 'Perimeter is the distance around a shape', { s: 10, c: '#1E40AF' })}`;
}

function angles(lb) {
  return `<g>
  <g transform="translate(70 160)"><line x1="0" y1="0" x2="66" y2="0" stroke="#4A4670" stroke-width="3"/><line x1="0" y1="0" x2="48" y2="-44" stroke="#4A4670" stroke-width="3"/><path d="M34 0A34 34 0 0 0 24-22" fill="none" stroke="#FF7A59" stroke-width="2.5"/><text x="38" y="-8" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="800" font-size="11" fill="#C2410C">40°</text>${T(36, 26, lb[0] || 'Acute', { s: 10 })}</g>
  <g transform="translate(166 160)"><line x1="0" y1="0" x2="66" y2="0" stroke="#4A4670" stroke-width="3"/><line x1="0" y1="0" x2="0" y2="-60" stroke="#4A4670" stroke-width="3"/><path d="M30 0A30 30 0 0 0 0-30" fill="none" stroke="#FF7A59" stroke-width="2.5"/><text x="34" y="-12" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="800" font-size="11" fill="#C2410C">90°</text>${T(34, 26, lb[1] || 'Right', { s: 10 })}</g>
  <g transform="translate(262 160)"><line x1="0" y1="0" x2="66" y2="0" stroke="#4A4670" stroke-width="3"/><line x1="0" y1="0" x2="-42" y2="-46" stroke="#4A4670" stroke-width="3"/><path d="M34 0A34 34 0 0 1-22-24" fill="none" stroke="#FF7A59" stroke-width="2.5"/><text x="-40" y="-26" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="800" font-size="11" fill="#C2410C">120°</text>${T(20, 26, lb[2] || 'Obtuse', { s: 10 })}</g>
  ${T(200, 34, lb[3] || 'Types of angles', { s: 12 })}
  ${T(200, 214, lb[4] || 'A right angle is exactly 90°', { s: 10, c: '#6B7280' })}
  ${T(200, 232, lb[5] || 'Angles are measured in degrees', { s: 10, c: '#6B7280' })}</g>`;
}

function balance(lb) {
  return `<g transform="translate(200 110)">
  <rect x="-6" y="-24" width="12" height="76" rx="6" fill="#94A3B8"/>
  <path d="M-70 0h140" stroke="#64748B" stroke-width="5" stroke-linecap="round"/>
  <path d="M-70 0v22M70 0v22" stroke="#64748B" stroke-width="3"/>
  <path d="M-104 22h68l-10 22h-48z" fill="#C4B5FD" stroke="#7C3AED" stroke-width="2"/>
  <path d="M36 22h68l-10 22h-48z" fill="#A7F3D0" stroke="#059669" stroke-width="2"/>
  <text x="-70" y="38" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="900" font-size="15" fill="#5B21B6" text-anchor="middle">x + 3</text>
  <text x="70" y="38" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="900" font-size="15" fill="#065F46" text-anchor="middle">10</text>
  ${T(0, 96, lb[0] || 'x = 7', { s: 12 })}
  ${T(0, -50, lb[1] || 'Both sides are equal', { s: 12 })}
  ${T(0, 122, lb[2] || 'Balance scales help us solve equations', { s: 10, c: '#6B7280' })}
  </g>`;
}

function spinner(lb) {
  const seg = (a, b, c, label) => {
    const a1 = (a - 90) * Math.PI / 180, a2 = (b - 90) * Math.PI / 180;
    const x1 = 150 + 70 * Math.cos(a1), y1 = 120 + 70 * Math.sin(a1);
    const x2 = 150 + 70 * Math.cos(a2), y2 = 120 + 70 * Math.sin(a2);
    return `<path d="M150 120L${x1} ${y1}A70 70 0 0 1 ${x2} ${y2}z" fill="${c}" stroke="#fff" stroke-width="2"/>${T(150 + 42 * Math.cos((a1 + a2) / 2), 120 + 42 * Math.sin((a1 + a2) / 2), label, { s: 11, c: '#fff' })}`;
  };
  return `${[0, 1, 2, 3].map(i => seg(i * 90, i * 90 + 90, ['#8B5CF6', '#22C7A9', '#FFC53D', '#FF7A59'][i], String(i + 1))).join('')}
  <circle cx="150" cy="120" r="8" fill="#1E1B4B"/>
  <path d="M150 26l-10 26h20z" fill="#1E1B4B"/>
  ${T(280, 84, lb[0] || 'Chance of 1 = 1/4', { s: 11, a: 'start' })}
  ${T(280, 112, lb[1] || 'Chance of even = 2/4', { s: 11, a: 'start' })}
  ${T(280, 140, lb[2] || 'Each colour is equally likely', { s: 10, a: 'start', c: '#6B7280' })}
  ${T(200, 34, lb[3] || 'Probability spinner', { s: 12 })}`;
}

function coordinates(lb) {
  const pts = [[2, 3, '#FF7A59'], [5, 1, '#22C7A9'], [4, 4, '#8B5CF6']];
  return `<g>
  <rect x="40" y="40" width="300" height="150" rx="8" fill="#FBFAFF" stroke="#DDD6FE" stroke-width="2"/>
  ${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${40 + i * 50}" y1="40" x2="${40 + i * 50}" y2="190" stroke="#EFECFB"/><line x1="40" y1="${190 - i * 30}" x2="340" y2="${190 - i * 30}" stroke="#EFECFB"/>`).join('')}
  <line x1="40" y1="190" x2="345" y2="190" stroke="#4A4670" stroke-width="2.5"/>
  <line x1="40" y1="190" x2="40" y2="35" stroke="#4A4670" stroke-width="2.5"/>
  ${[1, 2, 3, 4, 5, 6].map(i => `<text x="${40 + i * 50}" y="206" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="800" font-size="10" fill="#6B7280" text-anchor="middle">${i}</text><text x="26" y="${194 - i * 30}" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="800" font-size="10" fill="#6B7280" text-anchor="middle">${i}</text>`).join('')}
  ${pts.map(([x, y, c], i) => `<circle cx="${40 + x * 50}" cy="${190 - y * 30}" r="7" fill="${c}"/><text x="${52 + x * 50}" y="${182 - y * 30}" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="900" font-size="10" fill="${c}">${lb[i] || `(${x},${y})`}</text>`).join('')}
  ${T(200, 26, lb[3] || 'Coordinates on a grid', { s: 12 })}
  ${T(200, 228, lb[4] || 'We read the x-axis first, then the y-axis', { s: 10, c: '#6B7280' })}</g>`;
}

function pictograph(lb) {
  const rows = [['🍎', 6], ['🍌', 4], ['🥭', 3]];
  const names = lb.length ? lb.slice(0, 3) : ['Apples', 'Bananas', 'Mangoes'];
  return `<g>
  ${rows.map(([emoji, n], i) => `<g transform="translate(0 ${54 + i * 54})">${T(70, 12, names[i], { s: 11, a: 'end' })}${Array.from({ length: n }, (_, j) => `<text x="${92 + j * 32}" y="14" font-size="22" text-anchor="middle">${emoji}</text>`).join('')}</g>`).join('')}
  ${T(200, 28, lb[3] || 'Each picture stands for one fruit', { s: 12 })}
  ${T(200, 224, lb[4] || 'A pictograph uses pictures to show data', { s: 10, c: '#6B7280' })}</g>`;
}

/* ---------------------------------------------------------------- social studies */
function mapKenya(lb) {
  return `<rect width="400" height="240" fill="#EAF6FF"/>
  <path d="M118 34L168 28L186 40L214 36L236 48L246 72L240 92L262 108L276 134L292 150L300 176L318 192L306 208L282 202L262 214L236 206L214 216L192 206L172 210L156 194L140 196L128 178L114 158L118 138L106 120L112 98L102 76L110 56Z" fill="#BBF7D0" stroke="#15803D" stroke-width="2.5" stroke-linejoin="round"/>
  <ellipse cx="120" cy="166" rx="20" ry="15" fill="#7DD3FC" stroke="#0284C7" stroke-width="1.5"/>
  <ellipse cx="128" cy="72" rx="9" ry="22" fill="#7DD3FC" stroke="#0284C7" stroke-width="1.5"/>
  <path d="M206 100l16 26h-32z" fill="#A78BFA" stroke="#6D28D9" stroke-width="1.5"/>
  <circle cx="204" cy="150" r="5" fill="#EF4444" stroke="#fff" stroke-width="2"/>
  <circle cx="280" cy="196" r="4.5" fill="#F59E0B" stroke="#fff" stroke-width="2"/>
  <circle cx="160" cy="120" r="4" fill="#8B5CF6"/>
  <circle cx="186" cy="136" r="4" fill="#8B5CF6"/>
  ${T(196, 46, lb[0] || 'KENYA', { s: 14, c: '#14532D' })}
  ${T(216, 154, lb[1] || 'Nairobi', { s: 10, a: 'start', c: '#B91C1C' })}
  ${T(272, 216, lb[2] || 'Mombasa', { s: 10, a: 'end', c: '#B45309' })}
  ${T(74, 182, lb[3] || 'Lake Victoria', { s: 9.5, c: '#0C4A6E' })}
  ${T(228, 100, lb[4] || 'Mt Kenya', { s: 9.5, a: 'start', c: '#5B21B6' })}
  ${T(200, 232, lb[5] || 'Kenya is in East Africa', { s: 10, c: '#0C4A6E' })}`;
}

function compass(lb) {
  return `<circle cx="200" cy="118" r="86" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
  ${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="200" y1="118" x2="${200 + Math.cos((a - 90) * Math.PI / 180) * 82}" y2="${118 + Math.sin((a - 90) * Math.PI / 180) * 82}" stroke="#E2E8F0" stroke-width="1"/>`).join('')}
  <path d="M200 40l16 78h-32z" fill="#EF4444"/><path d="M200 196l16-78h-32z" fill="#3B82F6"/>
  <path d="M122 118l78-16v32z" fill="#94A3B8"/><path d="M278 118l-78-16v32z" fill="#94A3B8"/>
  ${T(200, 32, lb[0] || 'N', { s: 14, c: '#B91C1C' })}${T(200, 216, lb[1] || 'S', { s: 14, c: '#1D4ED8' })}
  ${T(300, 122, lb[2] || 'E', { s: 14 })}${T(100, 122, lb[3] || 'W', { s: 14 })}
  ${T(200, 122, lb[4] || 'Compass directions', { s: 10, c: '#475569' })}`;
}

function riverLandscape(lb) {
  return `<rect width="400" height="240" fill="#EAF6FF"/>
  ${sun(336, 44, 20)}
  <path d="M40 150l60-70 48 70z" fill="#8FA9C4"/><path d="M92 92l14-16 14 16z" fill="#F1F5F9"/>
  <path d="M0 150h400v90H0z" fill="#DCFCE7"/>
  <path d="M140 150c30 10 20 30 44 40s40 26 30 50h-30c8-22-8-30-26-40s-30-30-18-50z" fill="#7DD3FC" stroke="#38BDF8" stroke-width="2"/>
  <ellipse cx="300" cy="196" rx="62" ry="24" fill="#7DD3FC" stroke="#38BDF8" stroke-width="2"/>
  ${tree(52, 196, .8)}${tree(360, 172, .6, '#4ADE80')}${tree(232, 200, .55, '#4ADE80')}
  ${T(82, 70, lb[0] || 'Mountain', { s: 10 })}
  ${T(152, 196, lb[1] || 'River', { s: 10, c: '#0C4A6E' })}
  ${T(300, 226, lb[2] || 'Lake', { s: 10, c: '#0C4A6E' })}
  ${T(200, 34, lb[3] || 'Water flows from high land to low land', { s: 11 })}
  ${T(200, 54, lb[4] || 'Rivers give us water for farming', { s: 9.5, c: '#475569' })}`;
}

function flagKenya(lb) {
  return `<rect x="50" y="46" width="300" height="150" rx="6" fill="#fff" stroke="#CBD5E1" stroke-width="2"/>
  <rect x="50" y="46" width="300" height="50" fill="#000"/>
  <rect x="50" y="96" width="300" height="8" fill="#fff"/>
  <rect x="50" y="104" width="300" height="34" fill="#BB0000"/>
  <rect x="50" y="138" width="300" height="8" fill="#fff"/>
  <rect x="50" y="146" width="300" height="50" fill="#006600"/>
  <g transform="translate(200 121)">
    <ellipse rx="26" ry="36" fill="#B91C1C" stroke="#fff" stroke-width="2"/>
    <ellipse rx="17" ry="28" fill="#000" stroke="#fff" stroke-width="1.5"/>
    <path d="M-40-34L40 34M40-34L-40 34" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
  </g>
  ${T(200, 30, lb[0] || 'The flag of Kenya', { s: 12 })}
  ${T(200, 218, lb[1] || 'Black = the people, Red = struggle, Green = land', { s: 9.5 })}
  ${T(200, 234, lb[2] || 'White stands for peace', { s: 9.5, c: '#6B7280' })}`;
}

function family(lb) {
  return `<rect width="400" height="240" fill="#FFF7ED"/>
  <rect x="0" y="186" width="400" height="54" fill="#FDE68A"/>
  ${person(96, 170, 1.3, '#6B3E1F', '#3B82F6')}
  ${person(162, 174, 1.2, '#8D5524', '#EC4899')}
  ${person(232, 186, .9, '#8D5524', '#22C7A9')}
  ${person(288, 188, .8, '#6B3E1F', '#F59E0B')}
  ${T(96, 214, lb[0] || 'Father', { s: 10 })}${T(162, 218, lb[1] || 'Mother', { s: 10 })}
  ${T(232, 220, lb[2] || 'Daughter', { s: 10 })}${T(288, 220, lb[3] || 'Son', { s: 10 })}
  ${T(200, 34, lb[4] || 'A family cares for one another', { s: 12 })}
  ${T(200, 56, lb[5] || 'Families can be big or small', { s: 9.5, c: '#6B7280' })}`;
}

function community(lb) {
  const bld = (x, w, h, c, roof, label) => `<g transform="translate(${x} 180)"><rect y="${-h}" width="${w}" height="${h}" rx="4" fill="${c}" stroke="#fff" stroke-width="2"/><path d="M-6 ${-h}h${w + 12}l-10-16h-${w - 8}z" fill="${roof}" stroke="#fff" stroke-width="2"/>${[0, 1].map(i => `<rect x="${10 + i * (w - 30)}" y="${-h + 14}" width="14" height="14" rx="2" fill="#FFF7ED"/>`).join('')}<rect x="${w / 2 - 9}" y="-22" width="18" height="22" rx="2" fill="#78350F"/>${T(w / 2, 20, label, { s: 9.5 })}</g>`;
  return `<rect width="400" height="240" fill="#F0FDF4"/>
  <rect y="180" width="400" height="60" fill="#DCFCE7"/>
  ${bld(24, 76, 70, '#BFDBFE', '#3B82F6', lb[0] || 'School')}
  ${bld(116, 80, 84, '#FECACA', '#EF4444', lb[1] || 'Hospital')}
  ${bld(212, 76, 64, '#FDE68A', '#D97706', lb[2] || 'Market')}
  ${bld(304, 72, 74, '#DDD6FE', '#7C3AED', lb[3] || 'Church')}
  ${T(200, 34, lb[4] || 'People in a community help each other', { s: 11 })}
  ${T(200, 52, lb[5] || 'A community has many services', { s: 9.5, c: '#6B7280' })}`;
}

function transport(lb) {
  return `<rect width="400" height="240" fill="#EFF6FF"/>
  <rect y="184" width="400" height="56" fill="#CBD5E1"/>
  <path d="M0 204h400" stroke="#fff" stroke-width="3" stroke-dasharray="16 14"/>
  <g transform="translate(74 150)"><rect x="-38" y="-26" width="76" height="30" rx="8" fill="#F59E0B"/><rect x="-30" y="-18" width="26" height="14" rx="3" fill="#BFDBFE"/><rect x="2" y="-18" width="24" height="14" rx="3" fill="#BFDBFE"/><circle cx="-22" cy="8" r="8" fill="#374151"/><circle cx="24" cy="8" r="8" fill="#374151"/></g>
  <g transform="translate(180 156)"><circle cx="-20" cy="0" r="12" fill="none" stroke="#374151" stroke-width="3"/><circle cx="20" cy="0" r="12" fill="none" stroke="#374151" stroke-width="3"/><path d="M-20 0l14-18h20l6 18M-6 0h20M14-18l8-10" stroke="#374151" stroke-width="3" fill="none"/></g>
  <g transform="translate(292 142)"><path d="M-40 12h80l-12 14h-56z" fill="#38BDF8"/><rect x="-8" y="-16" width="16" height="28" rx="3" fill="#fff"/><path d="M-40 12l-8 6h12z" fill="#0EA5E9"/></g>
  <g transform="translate(340 78)"><path d="M-26 0l20-8 26 2 14 8-18 6h-34z" fill="#fff" stroke="#94A3B8" stroke-width="2"/><path d="M6 0l-16-16h8L22-2z" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.5"/></g>
  ${T(74, 196, lb[0] || 'Matatu', { s: 10 })}${T(180, 196, lb[1] || 'Bicycle', { s: 10 })}
  ${T(292, 196, lb[2] || 'Boat', { s: 10 })}${T(340, 196, lb[3] || 'Aeroplane', { s: 10 })}
  ${T(200, 34, lb[4] || 'Means of transport', { s: 12 })}
  ${T(200, 52, lb[5] || 'Transport moves people and goods', { s: 9.5, c: '#475569' })}`;
}

function communication(lb) {
  return `<rect width="400" height="240" fill="#F5F3FF"/>
  <g transform="translate(70 96)"><rect x="-20" y="-44" width="40" height="76" rx="8" fill="#1E1B4B"/><rect x="-16" y="-36" width="32" height="56" rx="3" fill="#A5B4FC"/><circle cy="26" r="3" fill="#fff"/></g>
  <g transform="translate(170 100) rotate(-8)"><rect x="-30" y="-22" width="60" height="44" rx="4" fill="#fff" stroke="#C7D2FE" stroke-width="2"/><path d="M-30-22L0 2l30-24" fill="none" stroke="#8B5CF6" stroke-width="2"/></g>
  <g transform="translate(272 96)"><rect x="-34" y="-28" width="68" height="56" rx="6" fill="#FDE68A" stroke="#D97706" stroke-width="2"/><circle cx="-14" cy="0" r="12" fill="#fff" stroke="#D97706" stroke-width="2"/><circle cx="16" cy="0" r="10" fill="#fff" stroke="#D97706" stroke-width="2"/><path d="M-46-20l12 8M46-20l-12 8" stroke="#D97706" stroke-width="2"/></g>
  <g transform="translate(350 108)"><rect x="-26" y="-32" width="52" height="38" rx="5" fill="#1E1B4B"/><rect x="-20" y="-26" width="40" height="26" rx="2" fill="#7DD3FC"/><path d="M-10 10l10 10 10-10z" fill="#1E1B4B"/></g>
  ${T(70, 168, lb[0] || 'Phone', { s: 10 })}${T(170, 168, lb[1] || 'Letter', { s: 10 })}
  ${T(272, 168, lb[2] || 'Radio', { s: 10 })}${T(350, 168, lb[3] || 'Television', { s: 10 })}
  ${T(200, 34, lb[4] || 'Ways we communicate', { s: 12 })}
  ${T(200, 216, lb[5] || 'Communication shares information', { s: 10, c: '#6B7280' })}`;
}


/* ---------------------------------------------------------------- agriculture & health */
function farmTools(lb) {
  const tool = (x, art, label) => `<g transform="translate(${x} 150)">${art}${T(0, 44, label, { s: 9.5 })}</g>`;
  return `<rect width="400" height="240" fill="#FFFBEB"/>
  <rect y="184" width="400" height="56" fill="#FDE68A"/>
  ${tool(60, `<rect x="-3" y="-70" width="6" height="76" rx="3" fill="#B07B4F"/><path d="M-16 4h32l-6 12h-20z" fill="#6B7280"/>`, lb[0] || 'Jembe (hoe)')}
  ${tool(150, `<rect x="-3" y="-70" width="6" height="76" rx="3" fill="#B07B4F"/><path d="M-4-70l22-10 8 12-24 10z" fill="#9CA3AF" stroke="#4B5563" stroke-width="1.5"/>`, lb[1] || 'Panga')}
  ${tool(244, `<rect x="-16" y="-34" width="34" height="30" rx="4" fill="#38BDF8"/><path d="M18-26h18v6h-18z" fill="#0EA5E9"/><path d="M34-24q10 0 6 12" stroke="#0EA5E9" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-16-8h34" stroke="#0284C7" stroke-width="2"/>`, lb[2] || 'Watering can')}
  ${tool(330, `<circle cx="-18" cy="0" r="12" fill="none" stroke="#6B7280" stroke-width="3"/><path d="M-6 0h34l-6-20h-22z" fill="#94A3B8" stroke="#4B5563" stroke-width="2"/><path d="M28 0l14 12" stroke="#4B5563" stroke-width="3"/>`, lb[3] || 'Wheelbarrow')}
  ${T(200, 34, lb[4] || 'Farm tools help us grow food', { s: 12 })}
  ${T(200, 216, lb[5] || 'Always handle tools carefully', { s: 10, c: '#92400E' })}`;
}

function cropCycle(lb) {
  const stage = (x, art, label) => `<g transform="translate(${x} 140)">${art}${T(0, 50, label, { s: 9.5 })}</g>`;
  return `<rect y="184" width="400" height="56" fill="#C9A27A"/>
  ${stage(58, `<ellipse cx="0" cy="18" rx="10" ry="7" fill="#B07B4F"/>`, lb[0] || 'Seed')}
  ${stage(140, `<path d="M0 22V-8" stroke="#3BB273" stroke-width="3"/><path d="M0-6c-9 0-13-6-13-10 8-1 13 3 13 10z" fill="#59C98A"/>`, lb[1] || 'Sprout')}
  ${stage(222, `<path d="M0 24V-40" stroke="#3BB273" stroke-width="4"/><path d="M0-30c-14 0-20-8-20-14 12-1 20 5 20 14zM0-18c14 0 20-8 20-14-12-1-20 5-20 14z" fill="#59C98A"/>`, lb[2] || 'Young plant')}
  ${stage(312, `<path d="M0 26V-52" stroke="#3BB273" stroke-width="4"/><path d="M0-40c-14 0-20-8-20-14 12-1 20 5 20 14zM0-24c14 0 20-8 20-14-12-1-20 5-20 14z" fill="#59C98A"/><ellipse cx="0" cy="-58" rx="7" ry="14" fill="#FDE68A" stroke="#D97706" stroke-width="1.5"/>`, lb[3] || 'Maize cob')}
  ${arr(86, 118, 118, 118, '#8B6CFF')}${arr(168, 118, 200, 118, '#8B6CFF')}${arr(250, 118, 282, 118, '#8B6CFF')}
  ${T(200, 34, lb[4] || 'A maize plant grows in stages', { s: 12 })}
  ${T(200, 216, lb[5] || 'Plants need water, soil, air and sunlight', { s: 10, c: '#92400E' })}`;
}

function diet(lb) {
  return `<circle cx="150" cy="120" r="82" fill="#fff" stroke="#E5E7EB" stroke-width="6"/>
  <path d="M150 120L150 38A82 82 0 0 1 232 120z" fill="#FCA5A5"/>
  <path d="M150 120L232 120A82 82 0 0 1 150 202z" fill="#FCD34D"/>
  <path d="M150 120L150 202A82 82 0 0 1 68 120z" fill="#86EFAC"/>
  <path d="M150 120L68 120A82 82 0 0 1 150 38z" fill="#93C5FD"/>
  ${T(186, 88, lb[0] || 'Protein', { s: 9.5 })}
  ${T(196, 160, lb[1] || 'Energy', { s: 9.5 })}
  ${T(108, 162, lb[2] || 'Vegetables', { s: 9.5 })}
  ${T(108, 84, lb[3] || 'Fruit', { s: 9.5 })}
  ${T(300, 96, lb[4] || 'Eat a balanced diet', { s: 11, a: 'start' })}
  ${T(300, 122, lb[5] || 'Drink plenty of water', { s: 10, a: 'start', c: '#6B7280' })}
  ${T(300, 148, 'Wash your hands before eating', { s: 9, a: 'start', c: '#6B7280' })}
  ${T(150, 222, 'A balanced plate keeps us healthy', { s: 9.5, c: '#6B7280' })}`;
}

function handwash(lb) {
  return `<rect width="400" height="240" fill="#E0F2FE"/>
  <g transform="translate(150 120)">
    <path d="M-34-6c0-16 12-26 28-24 4-14 22-16 30-6 10-8 24 0 24 12v10c0 18-14 30-34 30h-18c-16 0-30-10-30-22z" fill="#FCD9B8" stroke="#D9A57C" stroke-width="2"/>
    <path d="M-34-4l-16-12M-32 6l-20-2M34-8l14-12M34 4l20-4" stroke="#D9A57C" stroke-width="3" stroke-linecap="round"/>
    ${[0, 1, 2, 3, 4].map(i => `<circle cx="${-24 + (i % 3) * 22}" cy="${-26 - Math.floor(i / 3) * 16}" r="${3 + (i % 2) * 2}" fill="#fff" stroke="#7DD3FC" stroke-width="1.2"/>`).join('')}
  </g>
  <g transform="translate(280 74)"><rect x="-12" y="-30" width="24" height="44" rx="6" fill="#60A5FA"/><rect x="-8" y="-42" width="16" height="14" rx="4" fill="#93C5FD"/><path d="M-12 14v22" stroke="#60A5FA" stroke-width="6" stroke-linecap="round"/></g>
  <g transform="translate(300 150)"><rect x="-22" y="-14" width="44" height="28" rx="8" fill="#FDE68A" stroke="#D97706" stroke-width="2"/><text y="5" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="900" font-size="10" fill="#92400E" text-anchor="middle">SOAP</text></g>
  ${T(150, 190, lb[0] || 'Wet hands', { s: 10 })}${T(280, 124, lb[1] || 'Water', { s: 10 })}
  ${T(200, 34, lb[2] || 'Wash hands with soap and clean water', { s: 11 })}
  ${T(200, 54, lb[3] || 'Wash for at least 20 seconds', { s: 9.5, c: '#0C4A6E' })}
  ${T(200, 222, lb[4] || 'Clean hands stop germs from spreading', { s: 9.5, c: '#0C4A6E' })}`;
}

function germs(lb) {
  return `<circle cx="150" cy="120" r="84" fill="#fff" stroke="#94A3B8" stroke-width="8"/>
  <circle cx="150" cy="120" r="70" fill="#E0F2FE"/>
  ${[[-26, -18, '#EF4444'], [22, -26, '#22C55E'], [8, 18, '#8B5CF6'], [-24, 26, '#F59E0B']].map(([dx, dy, c], i) => `<g transform="translate(${150 + dx} ${120 + dy})">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="0" y1="0" x2="${Math.cos(a * Math.PI / 180) * 18}" y2="${Math.sin(a * Math.PI / 180) * 18}" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>`).join('')}<circle r="10" fill="${c}"/><circle r="4" fill="#fff" opacity=".6"/></g>`).join('')}
  <path d="M136 200l10-14 10 14" stroke="#94A3B8" stroke-width="4" fill="none"/>
  ${T(272, 84, lb[0] || 'Germs are tiny living things', { s: 10, a: 'start' })}
  ${T(272, 108, lb[1] || 'They can make us sick', { s: 10, a: 'start' })}
  ${T(272, 132, lb[2] || 'Wash hands to remove them', { s: 10, a: 'start' })}
  ${T(150, 32, lb[3] || 'Under the microscope', { s: 12 })}
  ${T(200, 228, lb[4] || 'Cover your mouth when you cough or sneeze', { s: 9.5, c: '#6B7280' })}`;
}

function animalHomes(lb) {
  return `<rect width="400" height="240" fill="#F0FDF4"/>
  <rect y="176" width="400" height="64" fill="#DCFCE7"/>
  <g transform="translate(66 132)"><path d="M-22-8h44l-8 14h-28z" fill="#D97706"/><path d="M-16-8c0-16 32-16 32 0" fill="#FBBF24" stroke="#B45309" stroke-width="2"/><circle cx="0" cy="-22" r="3" fill="#B45309"/>${T(0, 40, lb[0] || 'Hive (bees)', { s: 9 })}</g>
  <g transform="translate(168 124)"><path d="M-26 10c0-16 12-26 26-26s26 10 26 26" fill="#A7F3D0" stroke="#059669" stroke-width="2"/><path d="M-26 10h52" stroke="#059669" stroke-width="2"/><circle cx="0" cy="-6" r="7" fill="#fff"/><circle cx="-4" cy="-8" r="1.5" fill="#000"/><circle cx="4" cy="-8" r="1.5" fill="#000"/>${T(0, 42, lb[1] || 'Nest (birds)', { s: 9 })}</g>
  <g transform="translate(272 132)"><ellipse cx="0" cy="10" rx="30" ry="12" fill="#6B4423"/><path d="M-22 10c0-12 10-18 22-18s22 6 22 18" fill="#8B5E34"/><circle cx="0" cy="0" r="7" fill="#1E1B4B"/>${T(0, 40, lb[2] || 'Burrow (rabbit)', { s: 9 })}</g>
  <g transform="translate(348 124)"><path d="M-26 22v-30h52v30" fill="#FCA5A5" stroke="#B91C1C" stroke-width="2"/><path d="M-32-8l32-20 32 20" fill="#EF4444" stroke="#B91C1C" stroke-width="2"/><rect x="-8" y="2" width="16" height="20" fill="#fff"/>${T(0, 44, lb[3] || 'Shed (cow)', { s: 9 })}</g>
  ${T(200, 34, lb[4] || 'Animals need safe homes', { s: 12 })}
  ${T(200, 216, lb[5] || 'We build shelters for our farm animals', { s: 9.5, c: '#6B7280' })}`;
}

function instruments(lb) {
  return `<rect width="400" height="240" fill="#FFF7ED"/>
  <g transform="translate(70 128)"><ellipse rx="38" ry="12" fill="#D97706"/><path d="M-38 0v-34c0-10 18-16 38-16s38 6 38 16V0" fill="#F59E0B" stroke="#B45309" stroke-width="2"/><ellipse cy="-34" rx="38" ry="12" fill="#FDE68A" stroke="#B45309" stroke-width="2"/><path d="M-24-36l6 8M-4-40l4 10M16-40l-4 10M32-36l-6 8" stroke="#B45309" stroke-width="2"/>${T(0, 44, lb[0] || 'Drum', { s: 9.5 })}</g>
  <g transform="translate(170 120)"><ellipse rx="16" ry="26" fill="#22C7A9" stroke="#0F766E" stroke-width="2"/><path d="M-14-16l28 32M14-16l-28 32" stroke="#0F766E" stroke-width="1.5"/><rect x="-4" y="24" width="8" height="20" rx="3" fill="#B07B4F"/>${T(0, 52, lb[1] || 'Shaker', { s: 9.5 })}</g>
  <g transform="translate(252 120) rotate(-12)"><rect x="-44" y="-7" width="88" height="14" rx="7" fill="#FCD34D" stroke="#D97706" stroke-width="2"/>${[0, 1, 2].map(i => `<circle cx="${-18 + i * 18}" cy="0" r="3" fill="#B45309"/>`).join('')}${T(0, 50, lb[2] || 'Flute', { s: 9.5 })}</g>
  <g transform="translate(336 118)"><ellipse cx="0" cy="6" rx="24" ry="28" fill="#F59E0B" stroke="#B45309" stroke-width="2"/><circle cx="0" cy="6" r="8" fill="#78350F"/><rect x="-4" y="-44" width="8" height="26" rx="3" fill="#B07B4F"/>${T(0, 52, lb[3] || 'Guitar', { s: 9.5 })}</g>
  ${T(200, 34, lb[4] || 'Musical instruments make sound', { s: 12 })}
  ${T(200, 216, lb[5] || 'Music brings people together', { s: 9.5, c: '#92400E' })}`;
}

function colourWheel(lb) {
  const seg = (a, b, c) => {
    const a1 = (a - 90) * Math.PI / 180, a2 = (b - 90) * Math.PI / 180;
    const x1 = 150 + 80 * Math.cos(a1), y1 = 120 + 80 * Math.sin(a1);
    const x2 = 150 + 80 * Math.cos(a2), y2 = 120 + 80 * Math.sin(a2);
    return `<path d="M150 120L${x1} ${y1}A80 80 0 0 1 ${x2} ${y2}z" fill="${c}" stroke="#fff" stroke-width="3"/>`;
  };
  return `${['#EF4444', '#F59E0B', '#FDE047', '#22C55E', '#3B82F6', '#8B5CF6'].map((c, i) => seg(i * 60, i * 60 + 60, c)).join('')}
  <circle cx="150" cy="120" r="34" fill="#fff"/>
  ${T(150, 126, lb[0] || 'Colours', { s: 11 })}
  ${T(286, 84, lb[1] || 'Red + yellow = orange', { s: 10, a: 'start' })}
  ${T(286, 108, lb[2] || 'Yellow + blue = green', { s: 10, a: 'start' })}
  ${T(286, 132, lb[3] || 'Blue + red = purple', { s: 10, a: 'start' })}
  ${T(200, 32, lb[4] || 'Mixing colours', { s: 12 })}`;
}


/* ---------------------------------------------------------------- digital & civics */
function computer(lb) {
  return `<rect width="400" height="240" fill="#EEF2FF"/>
  <g transform="translate(150 104)"><rect x="-70" y="-52" width="140" height="92" rx="8" fill="#1E1B4B"/><rect x="-62" y="-44" width="124" height="76" rx="3" fill="#60A5FA"/><path d="M-16 40h32v10h-32z" fill="#312E81"/><rect x="-30" y="50" width="60" height="8" rx="4" fill="#312E81"/>${T(0, -8, 'ABC', { s: 15, c: '#fff' })}</g>
  <g transform="translate(150 190)"><rect x="-60" y="-8" width="120" height="26" rx="5" fill="#E5E7EB" stroke="#9CA3AF" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${-54 + i * 14}" y="-2" width="10" height="6" rx="1" fill="#fff" stroke="#D1D5DB"/>`).join('')}</g>
  <g transform="translate(300 150)"><rect x="-20" y="-30" width="40" height="58" rx="10" fill="#E5E7EB" stroke="#9CA3AF" stroke-width="2"/><path d="M0-30v-16" stroke="#9CA3AF" stroke-width="2"/><rect x="-4" y="-40" width="8" height="14" rx="3" fill="#D1D5DB"/></g>
  <g transform="translate(300 60)"><rect x="-18" y="-40" width="36" height="70" rx="6" fill="#312E81"/><circle cx="0" cy="-6" r="9" fill="#818CF8"/><circle cx="0" cy="-6" r="4" fill="#312E81"/>${[0, 1, 2].map(i => `<line x1="-10" y1="${-26 + i * 8}" x2="10" y2="${-26 + i * 8}" stroke="#818CF8" stroke-width="2"/>`).join('')}</g>
  ${T(150, 168, lb[0] || 'Monitor', { s: 9.5 })}${T(150, 232, lb[1] || 'Keyboard', { s: 9.5 })}
  ${T(320, 176, lb[2] || 'Mouse', { s: 9.5 })}${T(320, 96, lb[3] || 'System unit', { s: 9.5 })}
  ${T(200, 32, lb[4] || 'Parts of a computer', { s: 12 })}`;
}

function keyboard(lb) {
  const rows = [10, 9, 7];
  return `<rect width="400" height="240" fill="#F1F5F9"/>
  <g transform="translate(200 128)">
  <rect x="-160" y="-76" width="320" height="152" rx="14" fill="#334155" stroke="#1E293B" stroke-width="3"/>
  ${rows.map((n, r) => Array.from({ length: n }, (_, i) => { const w = 26, gap = 4, total = n * (w + gap) - gap; return `<rect x="${-total / 2 + i * (w + gap)}" y="${-54 + r * 34}" width="${w}" height="26" rx="5" fill="#E2E8F0"/>`; }).join('')).join('')}
  <rect x="-90" y="48" width="180" height="20" rx="5" fill="#E2E8F0"/>
  </g>
  ${T(200, 26, lb[0] || 'A computer keyboard', { s: 12 })}
  ${T(200, 224, lb[1] || 'We use a keyboard to type letters and numbers', { s: 9.5, c: '#475569' })}
  ${T(200, 238, lb[2] || 'Keep keys clean and dry', { s: 9, c: '#6B7280' })}`;
}

function internetSafety(lb) {
  return `<rect width="400" height="240" fill="#F0FDF4"/>
  <g transform="translate(150 116)">
    <path d="M0-84l64 24v40c0 40-28 66-64 78-36-12-64-38-64-78v-40z" fill="#22C55E" stroke="#15803D" stroke-width="3"/>
    <path d="M-20-16v-16a20 20 0 0 1 40 0v16" fill="none" stroke="#fff" stroke-width="8"/>
    <rect x="-28" y="-16" width="56" height="46" rx="8" fill="#fff"/>
    <circle cx="0" cy="4" r="6" fill="#15803D"/><path d="M0 10v10" stroke="#15803D" stroke-width="4"/>
  </g>
  ${T(150, 214, lb[0] || 'Stay safe online', { s: 11 })}
  ${T(288, 74, lb[1] || 'Never share your password', { s: 9.5, a: 'start' })}
  ${T(288, 100, lb[2] || 'Tell an adult if something feels wrong', { s: 9.5, a: 'start' })}
  ${T(288, 126, lb[3] || 'Only visit safe websites', { s: 9.5, a: 'start' })}
  ${T(288, 152, lb[4] || 'Be kind online', { s: 9.5, a: 'start' })}
  ${T(200, 32, lb[5] || 'Internet safety', { s: 12 })}`;
}

function algorithm(lb) {
  const step = (y, n, text, c) => `<g transform="translate(0 ${y})"><rect x="96" y="-18" width="208" height="38" rx="12" fill="${c}" stroke="#fff" stroke-width="2"/><circle cx="74" cy="1" r="14" fill="#6C4DF6"/><text x="74" y="5" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="900" font-size="12" fill="#fff" text-anchor="middle">${n}</text><text x="200" y="6" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="800" font-size="11" fill="#1E1B4B" text-anchor="middle">${esc(text)}</text></g>`;
  const s = lb.length ? lb : ['Start', 'Get a cup', 'Pour water', 'Drink', 'Stop'];
  return `<rect width="400" height="240" fill="#F5F3FF"/>
  ${step(38, 1, s[0] || 'Start', '#DDD6FE')}
  ${step(88, 2, s[1] || 'Get a cup', '#C7D2FE')}
  ${step(138, 3, s[2] || 'Pour water', '#A5B4FC')}
  ${step(188, 4, s[3] || 'Drink', '#93C5FD')}
  ${arr(200, 56, 200, 66, '#6C4DF6')}${arr(200, 106, 200, 116, '#6C4DF6')}${arr(200, 156, 200, 166, '#6C4DF6')}
  ${T(340, 226, s[4] || 'An algorithm is a list of steps', { s: 9, a: 'end', c: '#6B7280' })}`;
}

function weatherSymbols(lb) {
  const cell = (x, y, art, label) => `<g transform="translate(${x} ${y})"><rect x="-48" y="-34" width="96" height="68" rx="12" fill="#fff" stroke="#DBEAFE" stroke-width="2"/>${art}${T(0, 26, label, { s: 9 })}</g>`;
  return `<rect width="400" height="240" fill="#EFF6FF"/>
  ${cell(78, 66, `${sun(0, -10, 12)}`, lb[0] || 'Sunny')}
  ${cell(200, 66, `${cloud(0, -12, .55)}`, lb[1] || 'Cloudy')}
  ${cell(322, 66, `${cloud(0, -16, .5)}${[0, 1, 2].map(i => `<line x1="${-12 + i * 12}" y1="4" x2="${-14 + i * 12}" y2="16" stroke="#3DA5F4" stroke-width="2.5"/>`).join('')}`, lb[2] || 'Rainy')}
  ${cell(78, 164, `${[0, 1, 2, 3, 4].map(i => `<text x="${-24 + i * 12}" y="8" font-size="13">❄</text>`).join('')}`, lb[3] || 'Cold')}
  ${cell(200, 164, `${[0, 1, 2].map(i => `<path d="M${-20 + i * 16} 0h18" stroke="#60A5FA" stroke-width="3" stroke-linecap="round"/>`).join('')}`, lb[4] || 'Windy')}
  ${cell(322, 164, `${sun(0, -6, 10)}${cloud(4, 4, .5)}`, lb[5] || 'Partly cloudy')}
  ${T(200, 26, 'Weather symbols', { s: 11, c: '#1E40AF' })}`;
}

function voting(lb) {
  return `<rect width="400" height="240" fill="#F5F3FF"/>
  <g transform="translate(200 128)">
    <rect x="-54" y="-6" width="108" height="66" rx="8" fill="#C4B5FD" stroke="#7C3AED" stroke-width="3"/>
    <rect x="-42" y="16" width="84" height="30" rx="4" fill="#fff" opacity=".7"/>
    <path d="M-20-6h40v-16h-40z" fill="#312E81"/>
    <rect x="-34" y="-58" width="68" height="44" rx="3" fill="#fff" stroke="#A78BFA" stroke-width="2" transform="rotate(-8)"/>
    <path d="M-14-44l8 10 18-20" stroke="#22C55E" stroke-width="4" fill="none" stroke-linecap="round" transform="rotate(-8)"/>
  </g>
  ${T(200, 216, lb[0] || 'Voting is a way to choose leaders', { s: 10 })}
  ${T(200, 34, lb[1] || 'One person, one vote', { s: 12 })}
  ${T(200, 54, lb[2] || 'Voting is fair when everyone takes part', { s: 9, c: '#6B7280' })}`;
}

function rights(lb) {
  return `<rect width="400" height="240" fill="#FFF7ED"/>
  ${person(120, 168, 1.25, '#8D5524', '#22C7A9')}
  ${[[250, 66, '🍲', lb[0] || 'Food'], [316, 66, '📚', lb[1] || 'School'], [250, 138, '🏥', lb[2] || 'Health'], [316, 138, '🏠', lb[3] || 'Home']].map(([x, y, e, l]) => `<g transform="translate(${x} ${y})"><circle r="26" fill="#fff" stroke="#FDBA74" stroke-width="2"/><text y="8" font-size="22" text-anchor="middle">${e}</text>${T(0, 42, l, { s: 9 })}</g>`).join('')}
  ${T(120, 202, lb[4] || 'Every child has rights', { s: 10 })}
  ${T(200, 32, lb[5] || 'Rights protect children', { s: 12 })}`;
}

function peace(lb) {
  return `<rect width="400" height="240" fill="#ECFDF5"/>
  <g transform="translate(200 112)">
    <path d="M-50 20c30-40 70-46 100-24-20 2-34 12-44 24z" fill="#fff" stroke="#059669" stroke-width="2"/>
    <path d="M-50 20c30-40 70-46 100-24-20 2-34 12-44 24z" fill="#A7F3D0"/>
    <circle cx="46" cy="-6" r="4" fill="#059669"/>
    <path d="M46-6l16 4-14 6z" fill="#F59E0B"/>
    <path d="M-20 24c-10 10-10 22 2 30" stroke="#059669" stroke-width="3" fill="none"/>
  </g>
  ${[['🤝', 80, 180], ['🕊️', 200, 196], ['❤️', 320, 180]].map(([e, x, y]) => `<text x="${x}" y="${y}" font-size="26" text-anchor="middle">${e}</text>`).join('')}
  ${T(200, 34, lb[0] || 'Peace begins with me', { s: 12 })}
  ${T(200, 56, lb[1] || 'We solve problems by talking', { s: 9.5, c: '#047857' })}
  ${T(200, 226, lb[2] || 'Respect others and share', { s: 9.5, c: '#047857' })}`;
}

function savings(lb) {
  return `<rect width="400" height="240" fill="#FFFBEB"/>
  <g transform="translate(170 132)">
    <path d="M-52-30h104l-10 76c-2 12-16 18-42 18s-40-6-42-18z" fill="#BFDBFE" stroke="#2563EB" stroke-width="2.5" opacity=".9"/>
    <rect x="-56" y="-40" width="112" height="14" rx="7" fill="#93C5FD" stroke="#2563EB" stroke-width="2"/>
    ${[0, 1, 2].map(i => `<circle cx="${-24 + i * 24}" cy="${10 + (i % 2) * 12}" r="9" fill="#FBBF24" stroke="#B45309" stroke-width="1.5"/>`).join('')}
    <text y="46" font-family="SomaEmoji,Nunito,system-ui,sans-serif" font-weight="900" font-size="13" fill="#1E40AF" text-anchor="middle">KSh 250</text>
  </g>
  ${T(310, 96, lb[0] || 'Save a little each day', { s: 10, a: 'start' })}
  ${T(310, 120, lb[1] || 'Set a goal', { s: 10, a: 'start' })}
  ${T(310, 144, lb[2] || 'Spend wisely', { s: 10, a: 'start' })}
  ${T(200, 34, lb[3] || 'Saving money', { s: 12 })}
  ${T(200, 220, lb[4] || 'Saving helps us buy what we need later', { s: 9.5, c: '#92400E' })}`;
}

function goodsServices(lb) {
  return `<rect width="400" height="240" fill="#F0F9FF"/>
  <g transform="translate(100 118)">
    <rect x="-50" y="-40" width="100" height="70" rx="6" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
    <path d="M-58-40h116l-10-18h-96z" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
    <rect x="-16" y="-4" width="32" height="34" rx="3" fill="#fff"/>
    ${[0, 1, 2].map(i => `<rect x="${-40 + i * 22}" y="-26" width="14" height="14" rx="2" fill="#fff" opacity=".8"/>`).join('')}
    ${T(0, 52, lb[0] || 'Goods: things we buy', { s: 9 })}
  </g>
  <g transform="translate(300 116)">
    <circle cx="0" cy="-22" r="14" fill="#8D5524"/>
    <path d="M-20 20c0-22 8-32 20-32s20 10 20 32z" fill="#6C4DF6"/>
    <rect x="-28" y="20" width="56" height="8" rx="4" fill="#4A4670"/>
    ${T(0, 50, lb[1] || 'Services: help we get', { s: 9 })}
  </g>
  ${T(200, 34, lb[2] || 'Goods and services', { s: 12 })}
  ${T(200, 214, lb[3] || 'A teacher provides a service', { s: 9.5, c: '#475569' })}
  ${T(200, 232, lb[4] || 'A shop sells goods', { s: 9.5, c: '#475569' })}`;
}

function roadSafety(lb) {
  return `<rect width="400" height="240" fill="#F1F5F9"/>
  <rect y="110" width="400" height="90" fill="#475569"/>
  ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${20 + i * 64}" y="150" width="34" height="10" rx="2" fill="#fff"/>`).join('')}
  <g transform="translate(330 60)"><rect x="-16" y="-42" width="32" height="84" rx="10" fill="#1E293B"/><circle cy="-24" r="9" fill="#EF4444"/><circle cy="0" r="9" fill="#FBBF24"/><circle cy="24" r="9" fill="#22C55E"/></g>
  <g transform="translate(150 86)"><circle cy="-26" r="10" fill="#8D5524"/><path d="M-11 0c0-12 5-18 11-18s11 6 11 18z" fill="#3B82F6"/><rect x="-8" y="0" width="6" height="16" rx="2" fill="#1E293B"/><rect x="2" y="0" width="6" height="16" rx="2" fill="#1E293B"/></g>
  ${T(330, 112, lb[0] || 'Traffic light', { s: 9.5 })}
  ${T(150, 122, lb[1] || 'Use the zebra crossing', { s: 9.5 })}
  ${T(200, 34, lb[2] || 'Road safety', { s: 12 })}
  ${T(200, 220, lb[3] || 'Stop, look and listen before crossing', { s: 9.5, c: '#E2E8F0' })}
  ${T(200, 236, lb[4] || 'Never play on the road', { s: 9, c: '#CBD5E1' })}`;
}

/* ---------------------------------------------------------------- registry */

function fitSize(label, base, maxW = 100) {
  const n = Math.max(1, String(label).length);
  return Math.max(6.5, Math.min(base, maxW / (n * 0.55)));
}

function steps(lb) {
  const items = (lb.length ? lb : ['Step 1', 'Step 2', 'Step 3', 'Step 4']).slice(0, 4);
  const pos = [[104, 86], [296, 86], [296, 176], [104, 176]];
  const arrows = [
    arr(184, 86, 214, 86),
    arr(296, 116, 296, 146),
    arr(216, 176, 186, 176),
  ].join('');
  const boxes = items.map((label, i) => {
    const [x, y] = pos[i];
    return `<rect x="${x - 76}" y="${y - 24}" width="152" height="48" rx="14" fill="#F7F5FF" stroke="#A78BFA" stroke-width="2"/>
    <circle cx="${x - 58}" cy="${y - 8}" r="10" fill="#6C4DF6"/>
    ${T(x - 58, y - 4, String(i + 1), { s: 9.5, fill: '#fff', w: 800 })}
    ${T(x - 42, y + 4, label, { s: fitSize(label, 9.5, 108), a: 'start' })}`;
  }).join('');
  return arrows + boxes;
}

function bullets(lb) {
  const items = (lb.length ? lb : ['Point 1', 'Point 2', 'Point 3', 'Point 4']).slice(0, 4);
  const y0 = items.length === 3 ? 62 : 52;
  return items.map((label, i) => {
    const y = y0 + i * 46;
    return `<rect x="44" y="${y}" width="312" height="38" rx="12" fill="#F7F5FF" stroke="#DDD6FE" stroke-width="1.8"/>
    <circle cx="66" cy="${y + 19}" r="9" fill="#22C55E"/>
    <path d="M62 ${y + 19} l3 3 l6 -6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>
    ${T(86, y + 23, label, { s: fitSize(label, 10.5, 250), a: 'start' })}`;
  }).join('');
}

function reading(lb) {
  const title = lb[0] || 'A short passage';
  const cap = lb[1] || 'main idea';
  const lines = [64, 84, 104, 124, 144, 164];
  return `<rect x="60" y="40" width="280" height="170" rx="12" fill="#fff" stroke="#D8D2F5" stroke-width="2"/>
  ${T(200, 62, title, { s: 10.5, fill: '#4B2FD6' })}
  <rect x="76" y="72" width="248" height="16" rx="6" fill="#FFF3C4"/>
  ${lines.slice(1).map((y, i) => `<rect x="76" y="${y}" width="${i === 4 ? 150 : 248}" height="7" rx="3.5" fill="#E6E1F7"/>`).join('')}
  <circle cx="268" cy="80" r="16" fill="none" stroke="#6C4DF6" stroke-width="3"/>
  <path d="M279 92 l14 14" stroke="#6C4DF6" stroke-width="4" stroke-linecap="round"/>
  ${T(120, 196, cap, { s: 10, fill: '#6C4DF6' })}`;
}

function proverb(lb) {
  const words = lb[0] || 'Wisdom is like a baobab tree';
  const meaning = lb[1] || 'it takes many hands to hold it';
  return `<rect x="50" y="46" width="300" height="150" rx="16" fill="#FFFBF0" stroke="#EBD9A8" stroke-width="2"/>
  ${T(74, 74, '\u201C', { s: 34, fill: '#E0B44A' })}
  ${T(200, 104, words, { s: fitSize(words, 11, 240) })}
  ${T(200, 128, meaning, { s: fitSize(meaning, 9.5, 240), fill: '#7C7AA0' })}
  ${T(300, 176, '\u201D', { s: 34, fill: '#E0B44A' })}
  ${T(200, 182, 'proverb + meaning', { s: 8.5, fill: '#B08A2E' })}`;
}

function sentenceStrip(lb) {
  const words = (lb.length ? lb : ['The', 'goat', 'eats', 'grass']).slice(0, 5);
  const widths = words.map(w => Math.max(46, Math.min(120, String(w).length * 8 + 22)));
  const gap = 8;
  const total = widths.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
  let x = 200 - total / 2;
  const chips = words.map((word, i) => {
    const w = widths[i];
    const chip = `<rect x="${x}" y="78" width="${w}" height="42" rx="13" fill="${i % 2 ? '#EAF7FF' : '#F3F0FF'}" stroke="#C9BDFB" stroke-width="2"/>
    ${T(x + w / 2, 105, word, { s: fitSize(word, 11.5, w - 14) })}`;
    x += w + gap;
    return chip;
  }).join('');
  return `${chips}
  <path d="M${200 - total / 2} 132 h${total}" stroke="#C9BDFB" stroke-width="2" stroke-dasharray="5 4"/>
  ${T(200, 154, 'every word has a job in the sentence', { s: 9.5, fill: '#6C4DF6' })}`;
}

function ruler() {
  const x0 = 40, step = 20, y = 128, h = 62;
  const ticks = Array.from({ length: 16 }, (_, i) => {
    const x = x0 + i * step;
    const major = i % 5 === 0;
    return `<line x1="${x}" y1="${y}" x2="${x}" y2="${y + (major ? 26 : 14)}" stroke="#8A6D3B" stroke-width="${major ? 2.2 : 1.4}"/>
    ${major ? T(x, y + 42, String(i), { s: 10, fill: '#6B5324' }) : ''}`;
  }).join('');
  const px0 = x0 + 1, px1 = x0 + 8 * step;
  return `<rect x="${x0 - 6}" y="${y - 8}" width="${15 * step + 12}" height="${h}" rx="10" fill="#FDF3D0" stroke="#E2C777" stroke-width="2"/>
  ${ticks}
  <rect x="${px0}" y="64" width="${px1 - px0}" height="18" rx="6" fill="#FFC53D" stroke="#D89B10" stroke-width="2"/>
  <path d="M${px1} 64 l18 9 l-18 9 z" fill="#F3B6A2" stroke="#D89B10" stroke-width="1.6"/>
  <rect x="${px0}" y="64" width="14" height="18" rx="5" fill="#F59E0B"/>
  ${T((px0 + px1) / 2, 58, 'pencil = 8 cm', { s: 10.5, fill: '#6B5324' })}
  <path d="M${x0} ${y - 12} v-14" stroke="#EF4444" stroke-width="2.4" stroke-linecap="round"/>
  ${T(x0, y - 30, 'start at 0', { s: 9.5, fill: '#B42318' })}`;
}

const MAP = {
  plant, seed, 'water-cycle': waterCycle, 'food-chain': foodChain, digestive, skeleton, teeth,
  'lungs-heart': lungsHeart, 'butterfly-cycle': butterflyCycle, 'frog-cycle': frogCycle, fish, bird,
  'solar-system': solarSystem, 'moon-phases': moonPhases, weather, 'soil-layers': soilLayers,
  'rock-cycle': rockCycle, circuit, magnet, 'states-matter': statesMatter, 'water-sources': waterSources,
  energy, sound, 'light-shadow': lightShadow, lever, force,
  shapes2d, shapes3d, fractions, 'number-line': numberLine, 'place-value': placeValue, clock, money,
  'bar-chart': barChart, symmetry, perimeter, angles, balance, spinner, coordinates, pictograph,
  'map-kenya': mapKenya, compass, 'river-landscape': riverLandscape, 'flag-kenya': flagKenya, family,
  community, transport, communication,
  'farm-tools': farmTools, 'crop-cycle': cropCycle, diet, handwash, germs, 'animal-homes': animalHomes,
  instruments, 'colour-wheel': colourWheel,
  computer, keyboard, 'internet-safety': internetSafety, algorithm, 'weather-symbols': weatherSymbols,
  voting, rights, peace, savings, 'goods-services': goodsServices, 'road-safety': roadSafety,
};

const ALIAS = {
  steps, bullets, reading, proverb, 'sentence-strip': sentenceStrip, sentence: steps, letter: steps, paragraph: steps, 'story-map': steps, 'first-aid': steps,
  'farm-records': steps, 'business-plan': steps, growth: steps, presentation: steps, files: steps,
  drama: steps, athletics: steps, algorithm: algorithm,
  prayer: bullets, beatitudes: bullets, teachings: bullets, values: bullets, respect: bullets,
  forgiveness: bullets, craft: bullets, fitness: bullets, 'ball-game': bullets, database: bullets,
  trade: bullets, eac: bullets, bank: bullets, 'word-groups': bullets, heat: bullets, ruler,
  nativity: bullets, parable: bullets, riddle: bullets, creation: bullets,
};
Object.keys(ALIAS).forEach(k => { if (!MAP[k]) MAP[k] = ALIAS[k]; });

let uid = 0;
function generic(lb) {
  const items = lb.length ? lb : ['Main idea', 'Detail', 'Detail', 'Detail'];
  const chips = items.slice(1, 5);
  const layout = {
    1: [[200, 150]],
    2: [[116, 150], [284, 150]],
    3: [[200, 126], [104, 200], [296, 200]],
    4: [[104, 128], [296, 128], [104, 196], [296, 196]],
  };
  const pos = layout[chips.length] || layout[4];
  return `<rect x="100" y="24" width="200" height="42" rx="14" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2.2"/>
  ${T(200, 50, items[0] || 'Main idea', { s: 11 })}
  ${chips.map((label, i) => {
    const [x, y] = pos[i];
    return `<line x1="200" y1="66" x2="${x}" y2="${y - 18}" stroke="#C4B5FD" stroke-width="2"/>
    <rect x="${x - 78}" y="${y - 18}" width="156" height="38" rx="12" fill="#F7F5FF" stroke="#A78BFA" stroke-width="2"/>
    ${T(x, y + 6, label, { s: 9.5 })}`;
  }).join('')}`;
}

export function diagramSVG(spec = {}) {
  const fn = MAP[spec.type] || generic;
  const labels = Array.isArray(spec.labels) ? spec.labels : [];
  const id = 'dg' + (uid++);
  return `<svg viewBox="0 0 400 240" role="img" aria-label="${esc(spec.caption || 'diagram')}" preserveAspectRatio="xMidYMid meet">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F4F1FF"/></linearGradient></defs>
    <rect width="400" height="240" rx="16" fill="url(#${id})"/>
    ${fn(labels, spec)}
  </svg>`;
}

export function hasDiagram(type) { return !!MAP[type]; }


