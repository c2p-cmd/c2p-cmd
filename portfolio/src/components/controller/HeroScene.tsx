import { Canvas } from "@react-three/fiber";
import { Float, PerformanceMonitor } from "@react-three/drei";
import { Suspense, useState, useEffect } from "react";
import Controller from "./Controller";
import Robot from "./Robot";
import { hasWebGL, isWeakDevice, usePrefersReducedMotion } from "./motion";

// TEMPORARY: candidates for the model picker. Once one is chosen, delete the
// picker, the other model and this list.
const MODELS = ["robot", "controller"] as const;
type Model = (typeof MODELS)[number];
const LABELS: Record<Model, string> = {
  robot: "Robot",
  controller: "Controller",
};

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile;
}

function Scene({ model, animate }: { model: Model; animate: boolean }) {
  const isMobile = useIsMobile();

  if (model === "robot") {
    return (
      <group scale={isMobile ? 1.1 : 1}>
        <Robot animate={animate} />
      </group>
    );
  }

  const controller = (
    <group scale={isMobile ? 1.2 : 1}>
      <Controller />
    </group>
  );
  // Float is the controller's only motion, so the static version drops it.
  return animate ? (
    <Float speed={1.4} rotationIntensity={0.9} floatIntensity={0.6}>
      {controller}
    </Float>
  ) : (
    controller
  );
}

// Isolated in its own module (and loaded as an Astro island) so the heavy
// three.js / react-three-fiber / drei dependency graph ships as a
// separate, non-blocking chunk instead of bloating the main bundle.
export default function HeroScene() {
  const [cameraZ] = useState(() => (window.innerWidth <= 768 ? 4 : 5));
  const [webgl] = useState(hasWebGL);
  const [weak] = useState(isWeakDevice);
  const reducedMotion = usePrefersReducedMotion();
  // Set when the measured frame rate stays low; never cleared, so the scene
  // does not flip back and forth.
  const [slow, setSlow] = useState(false);

  const params = new URLSearchParams(window.location.search);
  const [model, setModel] = useState<Model>(() =>
    params.get("model") === "controller" ? "controller" : "robot",
  );
  const [forceStatic, setForceStatic] = useState(() => params.has("static"));

  const reason = forceStatic
    ? "static preview"
    : reducedMotion
      ? "reduce motion is on"
      : weak
        ? "low-power device"
        : slow
          ? "low frame rate"
          : null;
  const animate = reason === null;

  // Without WebGL there is nothing to draw; the link list below still works.
  // A poster image belongs here once the final model is chosen.
  if (!webgl) return null;

  return (
    <div className="stage">
      <div className="model-picker" role="group" aria-label="Model preview">
        <div className="model-picker-row">
          {MODELS.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={model === name}
              onClick={() => setModel(name)}
            >
              {LABELS[name]}
            </button>
          ))}
        </div>
        <label>
          <input
            type="checkbox"
            checked={forceStatic}
            onChange={(event) => setForceStatic(event.target.checked)}
          />
          Preview static fallback
        </label>
        <p>{animate ? "Animated" : `Static: ${reason}`}</p>
      </div>

      <Canvas
        // "demand" renders only when something changes, so a static model
        // costs nothing after its first frame.
        frameloop={animate ? "always" : "demand"}
        camera={{
          position: [0, 0, cameraZ],
          fov: 45,
        }}
      >
        {animate && (
          <PerformanceMonitor
            bounds={() => [25, 60]}
            onDecline={() => {
              // A background tab is throttled, not slow.
              if (!document.hidden) setSlow(true);
            }}
          />
        )}
        <ambientLight intensity={1.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-5, -5, -5]} intensity={0.5} />
        <Suspense fallback={null}>
          <Scene model={model} animate={animate} />
        </Suspense>
      </Canvas>
    </div>
  );
}
