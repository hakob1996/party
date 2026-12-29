/* The drawing for each kind of thing. One style throughout: flat color inside a dark rounded line.
   `picture(kind, color)` gives a whole <svg>; the build puts it on every card and page. */

const INK = "#1c1b3a";
const L = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const line = (d) => `<path d="${d}" fill="none" ${L}/>`;
const shape = (d, fill) => `<path d="${d}" fill="${fill}" ${L}/>`;
const oval = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${L}/>`;
const box = (x, y, w, h, fill, r = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${L}/>`;
const dot = (cx, cy, r, fill) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
const PARTY = ["#ff4f8b", "#ffc531", "#12b5a6", "#b79cff"];

const DRAW = {
  chair: (c) => box(72, 22, 56, 50, c, 8) + box(64, 76, 72, 14, c, 5) + line("M70 90 62 134M130 90 138 134M84 90v34M116 90v34"),
  chiavari: (c) => `<path d="M72 20h56v56H72zM86 20v56M100 20v56M114 20v56M72 38h56" fill="none" stroke="${c}" stroke-width="7" stroke-linejoin="round"/>` + line("M72 20h56v56H72zM86 20v56M100 20v56M114 20v56M72 38h56") + box(64, 76, 72, 13, "#fff8e6", 5) + line("M70 89 64 134M130 89 136 134M72 112h56"),
  stool: (c) => box(70, 30, 60, 26, c, 8) + oval(100, 64, 34, 8, c) + line("M78 70 68 134M122 70 132 134M74 108h52"),
  sofa: (c) => box(26, 48, 148, 48, c, 12) + box(16, 66, 30, 46, c, 10) + box(154, 66, 30, 46, c, 10) + box(40, 84, 120, 28, c, 8) + line("M100 84v28M44 112v12M156 112v12"),
  round: (c) => line("M70 78 60 134M130 78 140 134M100 80v54") + oval(100, 66, 74, 18, c),
  rect: (c) => line("M40 82v52M160 82v52M70 70v50M146 70v50") + shape("M22 82 60 56h118l-18 26z", c),
  cocktail: (c) => line("M100 52v72") + oval(100, 130, 30, 7, c) + oval(100, 46, 44, 11, c),
  cloth: (c) => shape("M30 60c0 26-10 50-14 70 28 8 140 8 168 0-4-20-14-44-14-70z", c) + oval(100, 60, 70, 16, c) + line("M58 80c-2 18-6 34-10 48M142 80c2 18 6 34 10 48M100 78v54"),
  napkin: (c) => shape("M40 118 100 30l60 88z", c) + line("M100 30v88M70 74l30 44 30-44"),
  canopy: (c) => line("M40 70v64M160 70v64M64 62v60M136 62v60") + shape("M26 70 100 24l74 46z", c) + shape("M26 70h148v12H26z", c),
  tent: (c) => line("M30 84v50M170 84v50M100 84v50") + shape("M14 84 60 34h80l46 50z", c) + line("M60 34 52 84M140 34l8 50M100 34v50") + shape("M14 84h172v12H14z", c),
  heater: (c) => line("M100 46v70") + shape("M62 46c6-20 70-20 76 0z", c) + box(88, 58, 24, 22, "#ffc531", 4) + shape("M78 134c0-14 8-20 22-20s22 6 22 20z", c),
  umbrella: (c) => line("M100 30v96") + shape("M20 70c10-56 150-56 160 0-14-8-28-8-40 0-14-8-26-8-40 0-14-8-26-8-40 0-12-8-26-8-40 0z", c) + oval(100, 130, 26, 6, INK),
  floor: (c) =>
    shape("M30 110 78 50h92l-40 60z", "#ffffff") +
    [[54, 80, 77, 80, 89, 65, 66, 65], [100, 80, 123, 80, 135, 65, 112, 65], [77, 95, 100, 95, 112, 80, 89, 80], [123, 95, 146, 95, 158, 80, 135, 80], [42, 95, 65, 95, 77, 80, 54, 80], [89, 65, 112, 65, 124, 50, 101, 50], [135, 65, 158, 65, 170, 50, 147, 50]].map((p) => `<path d="M${p[0]} ${p[1]}L${p[2]} ${p[3]}L${p[4]} ${p[5]}L${p[6]} ${p[7]}z" fill="${c}"/>`).join("") +
    line("M30 110 78 50h92l-40 60z"),
  speaker: (c) => box(66, 18, 68, 116, c, 10) + oval(100, 92, 22, 22, "#ffffff") + oval(100, 92, 8, 8, INK) + oval(100, 44, 11, 11, "#ffffff"),
  lights: (c) => line("M12 40c40 40 70 40 88 6 18 34 48 34 88-6") + [[34, 62], [62, 74], [86, 62], [114, 62], [138, 74], [166, 62]].map(([x, y]) => oval(x, y + 12, 9, 12, c)).join(""),
  uplight: (c) => `<path d="M100 96 40 14h120z" fill="${c}" opacity=".35"/>` + box(74, 96, 52, 34, INK, 8) + oval(100, 98, 22, 7, c),
  arch: () => line("M36 134V78c0-74 128-74 128 0v56") + [[36, 120, 0], [36, 94, 1], [44, 66, 2], [62, 44, 3], [86, 30, 0], [114, 30, 1], [138, 44, 2], [156, 66, 3], [164, 94, 0], [164, 120, 1]].map(([x, y, i]) => oval(x, y, 15, 15, PARTY[i])).join(""),
  ring: (c) => `<circle cx="100" cy="70" r="52" fill="none" stroke="${INK}" stroke-width="11"/><circle cx="100" cy="70" r="52" fill="none" stroke="${c}" stroke-width="5"/>` + line("M70 134h60M100 122v12") + oval(62, 100, 13, 13, "#ffc8dc") + oval(48, 80, 10, 10, "#ffffff") + oval(76, 114, 9, 9, "#ffffff"),
  flowerwall: (c) => box(30, 18, 140, 112, "#eaf5e4", 6) + [...Array(20)].map((_, i) => oval(48 + (i % 5) * 26, 36 + Math.floor(i / 5) * 26, 11, 11, i % 3 ? c : "#ffffff")).join(""),
  neon: (c) => box(22, 40, 156, 70, INK, 12) + `<path d="M42 86c6-30 12-30 16 0 6-20 12-20 14 0M84 86V62c18 0 18 14 0 14M110 86c0-32 20-32 20 0M142 62v24M142 62c16 0 16 14 0 12" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  marquee: () => `<text x="100" y="124" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="128" fill="#ffffff" stroke="${INK}" stroke-width="3" stroke-linejoin="round">3</text>` + [[86, 40], [112, 40], [122, 62], [106, 78], [122, 98], [110, 118], [86, 118]].map(([x, y]) => dot(x, y, 4.5, "#ffc531")).join(""),
  carpet: (c) => shape("M70 134 90 30h20l20 104z", c) + line("M52 60v70M148 60v70") + oval(52, 56, 7, 7, "#e0b040") + oval(148, 56, 7, 7, "#e0b040") + line("M52 66c8 22 14 30 22 34M148 66c-8 22-14 30-22 34"),
  stand: (c) => oval(100, 50, 44, 9, c) + line("M100 59v20") + oval(100, 86, 58, 10, c) + line("M100 96v24") + oval(100, 126, 36, 7, c) + shape("M80 44c0-18 40-18 40 0z", "#ffc8dc"),
  bounce: (c) => shape("M30 130V58h18v20h20V58h18v20h28V58h18v20h20V58h18v72z", c) + shape("M30 58 39 30l9 28zM68 58l9-28 9 28zM114 58l9-28 9 28zM152 58l9-28 9 28z", "#ffc531") + shape("M70 130V98c0-18 60-18 60 0v32z", "#ffffff") + line("M22 132h156"),
  machine: (c) => box(56, 20, 88, 62, "#ffffff", 6) + shape("M70 82c4-30 56-30 60 0z", "#ffe9a8") + box(50, 82, 100, 30, c, 4) + line("M64 112v12M136 112v12") + oval(64, 128, 9, 9, INK) + oval(136, 128, 9, 9, INK) + box(50, 12, 100, 12, c, 4),
  fountain: (c) => shape("M84 30h32l6 20H78z", c) + shape("M70 58h60l8 22H62z", c) + shape("M52 88h96l10 24H42z", c) + box(60, 112, 80, 20, "#b8bcc4", 4) + line("M100 18v12"),
  booth: (c) => line("M100 84 74 134M100 84l26 50M100 84v50") + box(62, 34, 76, 52, c, 8) + oval(100, 60, 17, 17, "#ffffff") + oval(100, 60, 7, 7, INK) + box(112, 26, 18, 10, "#ffc531", 3),
  game: (c) => shape("M40 124 64 36h72l24 88z", c) + oval(100, 62, 15, 11, INK) + box(132, 104, 24, 20, "#ff4f8b", 5) + box(44, 108, 22, 18, "#ffc531", 5),
  plate: (c) => oval(100, 78, 70, 46, c) + oval(100, 78, 44, 28, c),
  glass: (c) => shape("M72 22h56c0 46-10 60-28 60S72 68 72 22z", c) + line("M100 82v40M76 126h48"),
  flatware: (c) => line("M60 22v30c0 10 16 10 16 0V22M68 22v108") + shape("M100 22c12 0 12 46 0 46-12 0-12-46 0-46z", c) + line("M100 68v62") + shape("M134 22c10 10 10 44 0 50z", c) + line("M134 22v108"),
  chafing: (c) => shape("M34 76c0-44 132-44 132 0z", c) + box(28, 76, 144, 20, c, 5) + line("M48 96v32M152 96v32M40 128h120M92 30h16") + oval(100, 116, 12, 7, "#ffc531"),
  dispenser: (c) => box(62, 18, 76, 14, "#b8bcc4", 4) + shape("M66 32h68v66H66z", "#ffffff") + shape("M66 54h68v44H66z", c) + box(56, 98, 88, 30, "#b8bcc4", 5) + line("M100 104v10h14"),
  balloons: (c) => line("M70 70 96 134M100 70v64M132 70l-28 64") + oval(64, 46, 26, 30, PARTY[1]) + oval(136, 46, 26, 30, PARTY[2]) + oval(100, 40, 28, 32, c),
  numballoon: (c) => `<text x="100" y="112" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="120" fill="${c}" stroke="${INK}" stroke-width="3" stroke-linejoin="round">5</text>` + line("M100 114v22"),
  garland: (c) => [[28, 52, 18, 0], [54, 74, 22, 1], [82, 88, 16, 2], [106, 96, 24, 3], [136, 84, 18, 0], [158, 66, 22, 1], [178, 46, 14, 2], [68, 100, 12, 3], [122, 110, 12, 2], [40, 76, 11, 3]].map(([x, y, rad, i]) => oval(x, y, rad, rad, i === 3 ? c : PARTY[i])).join(""),
  tank: (c) => box(70, 44, 60, 88, c, 16) + box(88, 28, 24, 18, "#b8bcc4", 4) + line("M112 34h22v14") + oval(100, 86, 14, 14, "#ffffff"),
  gift: (c) => shape("M56 54h88l-8 78H64z", c) + line("M78 54c0-30 44-30 44 0") + oval(100, 92, 10, 10, "#ffffff"),
  plates: (c) => oval(100, 104, 64, 18, c) + oval(100, 92, 64, 18, c) + oval(100, 80, 64, 18, c) + oval(100, 68, 64, 18, c) + oval(100, 68, 40, 10, c),
  cups: (c) => shape("M40 44h44l-6 84H46z", c) + shape("M116 44h44l-6 84h-32z", c) + line("M42 62h40M118 62h40") + oval(62, 44, 22, 6, "#ffffff") + oval(138, 44, 22, 6, "#ffffff"),
  napkins: (c) => box(40, 36, 100, 84, c, 4) + box(52, 46, 108, 84, c, 4) + line("M52 88h108"),
  cutlery: (c) => line("M56 22v30c0 10 18 10 18 0V22M65 22v108") + shape("M100 22c13 0 13 48 0 48-13 0-13-48 0-48z", c) + line("M100 70v60") + shape("M136 22c10 10 10 44 0 50z", c) + line("M136 22v108"),
  banner: (c) => line("M14 36c56 34 116 34 172 0") + [[34, 50], [66, 62], [100, 66], [134, 62], [166, 50]].map(([x, y], i) => shape(`M${x - 15} ${y}h30l-15 40z`, i % 2 ? PARTY[2] : c)).join(""),
  streamer: (c) => shape("M146 84c26-24-14-40 2-66l10 6c-12 22 26 40-2 66z", c) + oval(100, 96, 52, 30, c) + oval(100, 96, 18, 9, "#ffffff"),
  curtain: (c) => box(34, 18, 132, 12, INK, 4) + [...Array(11)].map((_, i) => `<path d="M${44 + i * 11} 30v${88 + (i % 3) * 8}" stroke="${i % 2 ? c : "#fff3c4"}" stroke-width="8" stroke-linecap="round"/>`).join(""),
  pompom: (c) => line("M64 10v30M130 10v20") + oval(64, 76, 40, 38, c) + line("M40 64c14 6 34 6 48 0M36 84c18 8 38 8 56 0") + oval(134, 56, 28, 26, PARTY[1]) + line("M116 50c12 4 24 4 36 0"),
  cannon: (c) => shape("M60 134 84 60l32 12-24 62z", c) + line("M70 104l30 12") + dot(120, 40, 6, PARTY[0]) + dot(146, 62, 5, PARTY[1]) + dot(98, 30, 5, PARTY[3]) + dot(150, 28, 6, PARTY[2]) + line("M128 18l6 10M160 46l10-4M108 46l-8-8"),
  props: (c) => oval(70, 54, 22, 16, "#ffffff") + oval(122, 54, 22, 16, "#ffffff") + line("M92 54h8M48 54 36 46M144 54l12-8M96 70l-14 64") + shape("M70 100c10-14 20-4 30 0 10-4 20-14 30 0-10 14-20 6-30 2-10 4-20 12-30-2z", c),
  kit: (c) => box(34, 52, 132, 80, c, 8) + shape("M24 34h152v22H24z", c) + line("M100 34v98") + shape("M100 34c-30-26-46 0 0 0zM100 34c30-26 46 0 0 0z", "#ffc531"),
  candle: (c) => box(60, 56, 16, 74, c, 4) + box(92, 44, 16, 86, PARTY[2], 4) + box(124, 62, 16, 68, PARTY[1], 4) + shape("M68 52c-8-12 0-18 0-26 6 8 8 16 0 26zM100 40c-8-12 0-18 0-26 6 8 8 16 0 26zM132 58c-8-12 0-18 0-26 6 8 8 16 0 26z", "#ffc531"),
  pinata: (c) => shape("M100 14l16 38 40-8-22 34 30 28-40 2-6 30-18-30-18 30-6-30-40-2 30-28-22-34 40 8z", c) + oval(100, 76, 20, 20, PARTY[1]) + line("M100 2v12"),
  candy: (c) => shape("M70 76 40 56v40zM130 76l30-20v40z", PARTY[0]) + oval(100, 76, 32, 24, c) + line("M88 60c8 10 8 22 0 32M112 60c8 10 8 22 0 32"),
  hat: (c) => shape("M52 126 100 26l48 100z", c) + oval(100, 22, 10, 10, PARTY[1]) + line("M74 82l44 14M62 108l66 14") + oval(100, 128, 50, 8, "#ffffff"),
  glow: (c) => `<circle cx="74" cy="80" r="40" fill="none" stroke="${INK}" stroke-width="12"/><circle cx="74" cy="80" r="40" fill="none" stroke="${c}" stroke-width="6"/><circle cx="130" cy="72" r="32" fill="none" stroke="${INK}" stroke-width="12"/><circle cx="130" cy="72" r="32" fill="none" stroke="${PARTY[0]}" stroke-width="6"/>`,
  taco: (c) => shape("M26 110c0-80 148-80 148 0z", c) + shape("M44 104c10-24 20-8 28-22 8 14 18-4 28 4 10-12 20 6 30-2 8 12 18 0 26 20z", "#6bbf59") + dot(78, 92, 6, "#d7263d") + dot(120, 90, 6, "#d7263d"),
  bbq: (c) => shape("M30 62h140c0 46-28 62-70 62S30 108 30 62z", INK) + line("M70 122 58 138M130 122l12 16M24 62h152") + box(58, 44, 84, 18, c, 8) + line("M76 30c-6-8 6-10 0-18M100 30c-6-8 6-10 0-18M124 30c-6-8 6-10 0-18"),
  bowl: (c) => shape("M26 70h148c0 40-30 60-74 60S26 110 26 70z", "#ffffff") + oval(100, 70, 74, 16, c) + dot(78, 68, 7, "#6bbf59") + dot(104, 64, 7, "#d7263d") + dot(126, 72, 7, "#ffc531"),
  brunch: () => oval(100, 84, 76, 46, "#ffffff") + oval(80, 82, 30, 24, "#ffffff") + oval(80, 82, 11, 11, "#ffc531") + shape("M114 64c14-6 32 0 36 12-12 6-30 4-36-12zM118 96c12-6 28-2 32 8-10 6-26 4-32-8z", "#c9773a"),
  kids: (c) => shape("M100 20 172 126H28z", "#ffc531") + shape("M100 34 154 116H46z", "#ffe9a8") + dot(88, 84, 9, c) + dot(116, 98, 9, c) + dot(102, 62, 8, c),
  grazing: (c) => box(22, 44, 156, 70, "#c9b38a", 10) + shape("M40 60h36l-18 30z", "#ffc531") + oval(110, 72, 16, 16, "#ffffff") + oval(146, 86, 14, 14, c) + dot(88, 96, 7, "#6bbf59") + dot(64, 100, 6, "#d7263d") + dot(126, 100, 6, "#6b3f24"),
  dessert: (c) => shape("M60 76h80l-10 52H70z", "#ffffff") + line("M66 96h68") + shape("M54 78c-6-20 10-30 20-22 2-20 36-22 40-2 14-8 34 2 26 24z", c) + dot(100, 30, 9, "#d7263d"),
};

export const picture = (kind, color, title = "") =>
  `<svg viewBox="0 0 200 150" role="img" aria-label="${title.replace(/"/g, "&quot;")}" xmlns="http://www.w3.org/2000/svg">${(DRAW[kind] || DRAW.gift)(color)}</svg>`;
