import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import DeskScene, { FPS, bootEnd, type DeskSceneProps } from "./DeskScene";
import { GRID_H, GRID_W } from "./art";

// The scene never ends: after the boot it idles, and the idle motion is
// derived from the frame number. A day of frames keeps the loop point away.
const DURATION = FPS * 60 * 60 * 24;
// The scene is laid out at three CSS pixels per grid unit.
const SCALE = 3;

const REDUCED = "(prefers-reduced-motion: reduce)";
function subscribeReduced(onChange: () => void) {
  const query = matchMedia(REDUCED);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** Index of the section whose top has passed a third of the way down. */
function currentSection(ids: string[]) {
  const line = innerHeight * 0.35;
  let current = 0;
  ids.forEach((id, i) => {
    const top = document.getElementById(id)?.getBoundingClientRect().top;
    if (top !== undefined && top <= line) current = i;
  });
  // The last section is too short to reach that line, so the bottom of the
  // page counts as being in it.
  const atBottom =
    innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  return atBottom ? ids.length - 1 : current;
}

export default function DeskPlayer({
  items,
}: {
  items: DeskSceneProps["items"];
}) {
  const player = useRef<PlayerRef>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeReduced,
    () => matchMedia(REDUCED).matches,
  );

  const [spot, setSpot] = useState(() => {
    const current = currentSection(items.map((item) => item.id));
    return { current, previous: current, changedAt: 0 };
  });

  useEffect(() => {
    const ids = items.map((item) => item.id);
    let queued = false;

    const update = () => {
      queued = false;
      const next = currentSection(ids);
      setSpot((old) =>
        old.current === next
          ? old
          : {
              current: next,
              previous: old.current,
              changedAt: player.current?.getCurrentFrame() ?? 0,
            },
      );
    };
    const onScroll = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(update);
    };

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, [items]);

  // Reduced motion: no boot, no idle, and the highlight jumps instead of
  // sliding. The player sits paused on a frame with the whole menu showing.
  const restFrame = bootEnd(items.length) + 3;
  const inputProps: DeskSceneProps = reducedMotion
    ? { items, ...spot, previous: spot.current, changedAt: -restFrame }
    : { items, ...spot };

  return (
    <Player
      key={reducedMotion ? "still" : "moving"}
      ref={player}
      component={DeskScene}
      inputProps={inputProps}
      durationInFrames={DURATION}
      fps={FPS}
      compositionWidth={GRID_W * SCALE}
      compositionHeight={GRID_H * SCALE}
      style={{ width: "100%" }}
      autoPlay={!reducedMotion}
      initialFrame={reducedMotion ? restFrame : 0}
      loop
      controls={false}
      // The scene holds real links, so clicks and keys must reach them.
      clickToPlay={false}
      doubleClickToFullscreen={false}
      spaceKeyToPlayOrPause={false}
      acknowledgeRemotionLicense
    />
  );
}
