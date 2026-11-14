import { GRID_H, GRID_W, desk } from "./art";

interface Props {
  /** Colour of the computer's power light. */
  led?: string;
  /** Colour of the controller's guide button. */
  guide?: string;
}

/** The desk drawing. Static on its own; the scene passes colours per frame. */
export default function DeskArt({ led, guide }: Props) {
  return (
    <svg
      className="desk-art"
      viewBox={`0 0 ${GRID_W} ${GRID_H}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {desk.map(([x, y, w, h, cls], i) => {
        const fill = cls === "led" ? led : cls === "guide" ? guide : undefined;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={w}
            height={h}
            className={cls}
            style={fill ? { fill } : undefined}
          />
        );
      })}
    </svg>
  );
}
