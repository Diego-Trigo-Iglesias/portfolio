/**
 * Wide capitals drawn for this site, as single strokes 20 units thick.
 * Capitals go from y = 0 to y = 100. Used by the headings and by the school of fish.
 */
const O = "M46 10H74A36 36 0 0 1 110 46V54A36 36 0 0 1 74 90H46A36 36 0 0 1 10 54V46A36 36 0 0 1 46 10Z";

export const GLYPHS = {
  A: [120, "M10 100V46A36 36 0 0 1 46 10H74A36 36 0 0 1 110 46V100M10 64H110"],
  B: [120, "M10 0V100M10 10H80A20 20 0 0 1 80 50H10M80 50H90A20 20 0 0 1 90 90H10"],
  C: [116, "M116 10H46A36 36 0 0 0 10 46V54A36 36 0 0 0 46 90H116"],
  D: [120, "M10 90V10H74A36 36 0 0 1 110 46V54A36 36 0 0 1 74 90Z"],
  E: [108, "M108 10H10V90H108M10 50H98"],
  F: [106, "M106 10H10V100M10 52H94"],
  G: [120, "M114 10H46A36 36 0 0 0 10 46V54A36 36 0 0 0 46 90H110V50H64"],
  H: [120, "M10 0V100M110 0V100M10 50H110"],
  I: [20, "M10 0V100"],
  J: [100, "M90 0V54A36 36 0 0 1 54 90H46A36 36 0 0 1 10 58"],
  K: [116, "M10 0V100M106 4L34 50L108 96"],
  L: [100, "M10 0V90H100"],
  M: [156, "M10 100V46A36 36 0 0 1 46 10H110A36 36 0 0 1 146 46V100M78 10V100"],
  N: [120, "M10 100V10H74A36 36 0 0 1 110 46V100"],
  O: [120, O],
  P: [114, "M10 100V10H78A26 26 0 0 1 78 62H10"],
  Q: [120, `${O}M74 58L112 100`],
  R: [116, "M10 100V10H80A26 26 0 0 1 80 62H10M66 62L104 100"],
  S: [116, "M110 10H30A20 20 0 0 0 30 50H86A20 20 0 0 1 86 90H6"],
  T: [116, "M0 10H116M58 10V100"],
  U: [120, "M10 0V54A36 36 0 0 0 46 90H74A36 36 0 0 0 110 54V0"],
  V: [124, "M9 0L62 88L115 0"],
  W: [156, "M10 0V54A36 36 0 0 0 46 90H110A36 36 0 0 0 146 54V0M78 0V90"],
  X: [120, "M10 2L110 98M110 2L10 98"],
  Y: [120, "M10 0V22A32 32 0 0 0 42 54H78A32 32 0 0 0 110 22V0M60 54V100"],
  Z: [116, "M8 10H102L14 90H110"],
  3: [112, "M4 10H82A20 20 0 0 1 82 50H24M82 50A20 20 0 0 1 82 90H4"],
  8: [120, "M34 10H86A20 20 0 0 1 86 50H34A20 20 0 0 1 34 10ZM30 50H90A20 20 0 0 1 90 90H30A20 20 0 0 1 30 50Z"],
  "-": [60, "M0 52H60"],
  "+": [90, "M0 52H90M45 7V97"],
  ".": [20, "M10 80V100"],
  "'": [20, "M10 0V30"],
  "&": [124, "M118 96L30 40A18 18 0 0 1 40 10H64A16 16 0 0 1 64 46L22 60A16 16 0 0 0 30 90H70A36 36 0 0 0 106 54"],
};

const GAP = 14;

/** Letters of a word with their position, and its total width. An accent keeps its own stroke. */
export const layoutWord = (word) => {
  let x = 0;
  const letters = [];
  for (const character of word.toUpperCase().normalize("NFD").replaceAll("’", "'")) {
    if (character === "\u0301") {
      const { x: start, width } = letters.at(-1);
      letters.push({ x: start + width / 2, width: 0, path: "M-8 -14L14 -36" });
      continue;
    }
    if (!GLYPHS[character]) throw new Error(`"${character}" is not drawn in src/letters.js`);
    const [width, path] = GLYPHS[character];
    letters.push({ x, width, path });
    x += width + GAP;
  }
  return { letters, width: x - GAP };
};

/** Heading text: readable by machines, drawn word by word so that it can wrap. */
export const heading = (text, escaped = text) =>
  `<span class="sr">${escaped}</span><span class="letters" aria-hidden="true">${text
    .split(" ")
    .map((word) => {
      const { letters, width } = layoutWord(word);
      const strokes = letters.map(({ x, path }) => `<path transform="translate(${x})" d="${path}"/>`).join("");
      return `<svg viewBox="0 0 ${width} 100">${strokes}</svg>`;
    })
    .join("")}</span>`;
