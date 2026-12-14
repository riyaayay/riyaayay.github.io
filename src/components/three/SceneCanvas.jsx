import { Component, Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { CAMERA_POSITION } from "./sceneConfig.js";

function detectWebGL() {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") ||
          canvas.getContext("webgl") ||
          canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    if (typeof this.props.onFail === "function") {
      this.props.onFail();
    }
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

/**
 * Fixed full-viewport WebGL canvas behind page content.
 * - Stationary camera at [0, 0, 6]
 * - Caps DPR at [1, 2]
 * - Pauses rendering when tab is hidden or canvas is offscreen
 * - Freezes shader uTime on demand when prefers-reduced-motion is enabled
 * - Falls back cleanly to a calm gradient background if WebGL fails
 */
export default function SceneCanvas({
  theme,
  reducedMotion,
  children,
}) {
  const containerRef = useRef(null);
  const [webglAvailable, setWebglAvailable] = useState(() => detectWebGL());
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const onVisibility = () => {
      setIsVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);

    let observer;
    if (containerRef.current && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setIsVisible(!document.hidden && entry.isIntersecting);
        },
        { threshold: 0.01 }
      );
      observer.observe(containerRef.current);
    }

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      if (observer) observer.disconnect();
    };
  }, []);

  const frameloop = !isVisible
    ? "never"
    : reducedMotion
      ? "demand"
      : "always";

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none select-none overflow-hidden"
    >
      {/* Calm gradient fallback */}
      <div
        className="absolute inset-0 transition-colors duration-300"
        style={{
          background:
            theme === "dark"
              ? "radial-gradient(circle at 75% 40%, rgba(107,126,107,0.10), transparent 52%), radial-gradient(circle at 25% 75%, rgba(140,98,82,0.08), transparent 50%), #181A1B"
              : "radial-gradient(circle at 75% 40%, rgba(107,126,107,0.12), transparent 52%), radial-gradient(circle at 25% 75%, rgba(140,98,82,0.09), transparent 50%), #FBF7F1",
        }}
      />

      {webglAvailable && (
        <CanvasErrorBoundary onFail={() => setWebglAvailable(false)}>
          <Canvas
            frameloop={frameloop}
            dpr={[1, 2]}
            camera={{ position: CAMERA_POSITION, fov: 42, near: 0.1, far: 60 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
              toneMapping: THREE.NoToneMapping,
            }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener(
                "webglcontextlost",
                (e) => {
                  e.preventDefault();
                  setWebglAvailable(false);
                },
                false
              );
            }}
          >
            <Suspense fallback={null}>{children}</Suspense>
          </Canvas>
        </CanvasErrorBoundary>
      )}
    </div>
  );
}
