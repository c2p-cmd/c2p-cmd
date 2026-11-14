import { useEffect, useRef } from "react";
import { useAnimations, useGLTF } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
// RobotExpressive by Tomás Laulhé (Quaternius), modified by Don McCurdy. CC0 1.0.
// From the three.js examples: examples/models/gltf/RobotExpressive.
import modelPath from "../../assets/robot/RobotExpressive.glb?url";

// One-shot clips played over the idle loop, in turn.
const GESTURES = ["Wave", "ThumbsUp", "Yes"];
const GESTURE_EVERY_MS = 7000;
const FADE_S = 0.3;

export default function Robot({ animate }: { animate: boolean }) {
  const group = useRef<THREE.Group>(null);
  const { scene, animations } = useGLTF(modelPath);
  const { actions, mixer } = useAnimations(animations, group);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    const idle = actions.Idle;
    if (!idle) return;

    if (!animate) {
      // Static fallback: hold the first frame of the idle pose, facing front.
      idle.reset().setEffectiveTimeScale(0).play();
      mixer.update(0);
      if (group.current) group.current.rotation.y = 0;
      invalidate();
      return () => {
        mixer.stopAllAction();
      };
    }

    idle.reset().setEffectiveTimeScale(1).play();

    let turn = 0;
    let gesture: THREE.AnimationAction | null = null;

    const backToIdle = () => {
      gesture?.fadeOut(FADE_S);
      gesture = null;
      idle.reset().fadeIn(FADE_S).play();
    };
    mixer.addEventListener("finished", backToIdle);

    const timer = setInterval(() => {
      const next = actions[GESTURES[turn++ % GESTURES.length]];
      if (!next || gesture) return;
      gesture = next;
      next.reset().setLoop(THREE.LoopOnce, 1);
      // Hold the last frame so the fade back to idle has something to blend from.
      next.clampWhenFinished = true;
      idle.fadeOut(FADE_S);
      next.fadeIn(FADE_S).play();
    }, GESTURE_EVERY_MS);

    return () => {
      clearInterval(timer);
      mixer.removeEventListener("finished", backToIdle);
      mixer.stopAllAction();
    };
  }, [actions, mixer, animate, invalidate]);

  // A slow look from side to side.
  useFrame(({ clock }) => {
    if (animate && group.current) {
      group.current.rotation.y = Math.sin(clock.elapsedTime * 0.4) * 0.35;
    }
  });

  return (
    <group ref={group} scale={0.5} position={[0, -1.2, 0]} dispose={null}>
      <primitive object={scene} />
    </group>
  );
}
