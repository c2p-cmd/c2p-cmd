import type { CSSProperties } from "react";
import { useCurrentFrame } from "remotion";
import DeskArt from "./DeskArt";

// The scene runs at 12 frames a second ("on twos"), the usual rate for pixel
// art: every change lands on a whole frame and a whole pixel.
export const FPS = 12;

// Boot timeline, in frames.
const POWER_ON = 2; // the screen lights up over three frames
const ICON_AT = 5;
const BAR_START = 6;
const BAR_SEGMENTS = 10; // one segment per frame
const BLANK_AT = 16; // one dark frame between boot and menu
const MENU_START = 17; // menu rows arrive one per frame
/** First frame with the whole menu on screen. */
export const bootEnd = (rows: number) => MENU_START + rows;

// Frames the highlight takes to travel to another row.
const MOVE_FRAMES = 3;
// Menu geometry in grid units: top padding and row height (see global.css).
const MENU_TOP = 2;
const ROW_H = 9;

const GLOW_HEIGHTS = [2, 22, 58];
// Slow pulses for the power light and the controller's guide button.
const LED_PULSE = ["#ffffff", "#ffffff", "#d5d8de", "#a9adb6", "#a9adb6", "#d5d8de"];
const GUIDE_PULSE = ["#8a8e99", "#b4b8c2", "#e4e6ea", "#e4e6ea", "#b4b8c2", "#8a8e99"];
const pulse = (colours: string[], frame: number) =>
  colours[Math.floor(frame / 4) % colours.length];

export type DeskSceneProps = {
  items: { label: string; id: string }[];
  /** Index of the section being read, and the one before it. */
  current: number;
  previous: number;
  /** Frame at which `current` changed; the highlight animates from there. */
  changedAt: number;
};

const u = (units: number) => `calc(${units} * var(--px))`;

export default function DeskScene({
  items,
  current,
  previous,
  changedAt,
}: DeskSceneProps) {
  const frame = useCurrentFrame();
  const on = frame >= POWER_ON;

  // Highlight position in rows, eased by whole pixels over MOVE_FRAMES.
  const progress = Math.min(1, Math.max(0, (frame - changedAt) / MOVE_FRAMES));
  const arrived = progress === 1;
  const barY = Math.round(
    MENU_TOP + (previous + (current - previous) * progress) * ROW_H,
  );
  const rowsShown = Math.min(items.length, frame - MENU_START + 1);
  // After it arrives the cursor nudges one pixel, twice a second.
  const nudge = arrived && Math.floor(frame / 6) % 2 === 1 ? 1 : 0;

  const booting = frame >= ICON_AT && frame < BLANK_AT;
  const blink = frame === ICON_AT || frame === ICON_AT + 6;
  const segments = Math.min(BAR_SEGMENTS, Math.max(0, frame - BAR_START + 1));

  return (
    // The scene is laid out at three CSS pixels per grid unit; the player
    // scales the whole thing down on narrow screens.
    <div className="desk" style={{ "--px": "3px" } as CSSProperties}>
      <DeskArt
        led={on ? pulse(LED_PULSE, frame) : undefined}
        guide={on ? pulse(GUIDE_PULSE, frame + 8) : undefined}
      />

      <div className="screen">
        {frame >= POWER_ON && frame < ICON_AT && (
          <div
            className="screen-glow"
            style={{ height: u(GLOW_HEIGHTS[frame - POWER_ON]) }}
          />
        )}

        {booting && (
          <div className="screen-boot" aria-hidden="true">
            <svg className="boot-icon" viewBox="0 0 9 9" shapeRendering="crispEdges">
              <path
                fill="currentColor"
                d={
                  (blink ? "M2 3h1v1H2zM6 3h1v1H6z" : "M2 1h1v3H2zM6 1h1v3H6z") +
                  "M1 5h1v1H1zM7 5h1v1H7zM2 6h1v1H2zM6 6h1v1H6zM3 7h3v1H3z"
                }
              />
            </svg>
            <div className="boot-bar">
              <div
                className="boot-fill"
                style={{ width: `${(segments / BAR_SEGMENTS) * 100}%` }}
              />
            </div>
          </div>
        )}

        <nav className="screen-nav" aria-label="Sections">
          {rowsShown > current && (
            <div className="screen-cursor" style={{ top: u(barY) }}>
              <span style={{ marginLeft: u(nudge) }}>&gt;</span>
            </div>
          )}
          <ol>
            {items.map((item, i) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={i === current ? "location" : undefined}
                  className={i === current && arrived ? "is-lit" : undefined}
                  style={i < rowsShown ? undefined : { visibility: "hidden" }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}
