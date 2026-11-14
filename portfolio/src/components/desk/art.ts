// The pixel-art desk, front view, as rectangles on a 128 x 106 grid. Each
// rectangle names a CSS class that sets its colour (see global.css).

export const GRID_W = 128;
export const GRID_H = 106;

export type Rect = [x: number, y: number, w: number, h: number, cls: string];

/** A rectangle with its four corner pixels knocked off. */
const rounded = (
  x: number,
  y: number,
  w: number,
  h: number,
  cls: string,
): Rect[] => [
  [x + 1, y, w - 2, h, cls],
  [x, y + 1, w, h - 2, cls],
];

const display: Rect[] = [
  // Aluminium rim, black bezel, screen.
  ...rounded(11, 3, 106, 64, "alu"),
  [12, 66, 104, 1, "alu-dark"],
  [12, 4, 104, 62, "bezel"],
  [14, 6, 100, 58, "screen"],
  // Stand: neck and foot.
  [58, 67, 12, 16, "alu"],
  [58, 67, 2, 16, "alu-light"],
  [68, 67, 2, 16, "alu-dark"],
  ...rounded(42, 83, 44, 4, "alu"),
  [43, 83, 42, 1, "alu-light"],
  [43, 86, 42, 1, "alu-dark"],
];

const macStudio: Rect[] = [
  ...rounded(92, 73, 28, 14, "alu"),
  [93, 73, 26, 1, "alu-light"],
  [93, 86, 26, 1, "alu-dark"],
  // Two ports, a card slot and the power light.
  [96, 80, 3, 1, "port"],
  [101, 80, 3, 1, "port"],
  [106, 80, 6, 1, "port"],
  [115, 80, 1, 1, "led"],
  // Shadow under the display foot and the computer.
  [38, 87, 86, 1, "shadow"],
];

// Game controller, seen from above, left of the keyboard.
const controller: Rect[] = [
  ...rounded(4, 91, 26, 9, "pad"),
  ...rounded(3, 96, 8, 8, "pad"),
  ...rounded(23, 96, 8, 8, "pad"),
  [5, 91, 24, 1, "pad-light"],
  // Left stick, d-pad, right stick.
  [7, 93, 2, 2, "pad-detail"],
  [10, 97, 3, 1, "pad-detail"],
  [11, 96, 1, 3, "pad-detail"],
  [18, 96, 2, 2, "pad-detail"],
  // Face buttons and the guide button.
  [25, 92, 1, 1, "btn-y"],
  [24, 93, 1, 1, "btn-x"],
  [26, 93, 1, 1, "btn-b"],
  [25, 94, 1, 1, "btn-a"],
  [16, 93, 2, 1, "guide"],
  [4, 104, 6, 1, "shadow"],
  [24, 104, 6, 1, "shadow"],
];

// Compact keyboard: 14 keys across, three rows, a space bar in the last row.
const KEY = 3;
const STEP = KEY + 1;
const KEYS_X = 36;
const keyboard: Rect[] = [
  ...rounded(34, 93, 59, 10, "alu"),
  [35, 102, 57, 1, "alu-dark"],
  [36, 103, 55, 1, "shadow"],
];
[94, 97, 100].forEach((y, row) => {
  for (let i = 0; i < 14; i++) {
    if (row === 2 && i > 3 && i < 10) continue; // under the space bar
    const spaceBar = row === 2 && i === 3;
    keyboard.push([
      KEYS_X + i * STEP,
      y,
      spaceBar ? 7 * STEP - 1 : KEY,
      2,
      "key",
    ]);
  }
});

// Trackpad, dark glass, right of the keyboard.
const trackpad: Rect[] = [
  ...rounded(96, 93, 30, 10, "glass"),
  [97, 93, 28, 1, "glass-light"],
  [97, 102, 28, 1, "alu-dark"],
  [98, 103, 26, 1, "shadow"],
];

export const desk: Rect[] = [
  ...display,
  ...macStudio,
  ...controller,
  ...keyboard,
  ...trackpad,
];

// Where the screen sits on the grid; the menu is laid over this area.
export const SCREEN = { x: 14, y: 6, w: 100, h: 58 };
