import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  CAMERA_POSITION,
  CATEGORY_SUBTLE_OFFSET,
  REDUCED_MOTION_TIME,
  SECTION_STATES,
} from "./sceneConfig.js";

/**
 * Keeps the camera stationary at [0, 0, 6] with subtle damped pointer tilt,
 * while smoothly morphing wave frequency, amplitude, harmonics, and contour
 * density across scroll sections.
 */
export default function CameraRig({
  uniformsRef,
  activeCategory,
  theme,
  reducedMotion,
}) {
  const { camera } = useThree();
  const pointerRef = useRef({ x: 0, y: 0 });
  const sectionOffsetsRef = useRef([]);
  const timeScaleRef = useRef(SECTION_STATES[0].params.timeScale);

  useEffect(() => {
    camera.position.set(...CAMERA_POSITION);
    camera.rotation.set(0, 0, 0);
  }, [camera]);

  useEffect(() => {
    uniformsRef.current.uIsDark.value = theme === "dark" ? 1.0 : 0.0;
  }, [theme, uniformsRef]);

  useEffect(() => {
    if (reducedMotion) {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      return undefined;
    }

    const onPointerMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerRef.current.x = Math.max(-1, Math.min(1, nx));
      pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [reducedMotion]);

  useEffect(() => {
    const measureSections = () => {
      sectionOffsetsRef.current = SECTION_STATES.map((state) => {
        const el = document.getElementById(state.id);
        if (!el) return { ...state, top: 0 };
        const rect = el.getBoundingClientRect();
        return {
          ...state,
          top: rect.top + window.scrollY,
        };
      });
    };

    measureSections();
    window.addEventListener("resize", measureSections, { passive: true });
    const timer = window.setTimeout(measureSections, 120);

    return () => {
      window.removeEventListener("resize", measureSections);
      window.clearTimeout(timer);
    };
  }, [activeCategory]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const u = uniformsRef.current;

    // 1. Stationary camera with subtle pointer tilt
    const targetRotX = reducedMotion ? 0 : -pointerRef.current.y * 0.025;
    const targetRotY = reducedMotion ? 0 : -pointerRef.current.x * 0.032;
    camera.position.set(...CAMERA_POSITION);
    camera.rotation.x = THREE.MathUtils.damp(camera.rotation.x, targetRotX, 4.5, dt);
    camera.rotation.y = THREE.MathUtils.damp(camera.rotation.y, targetRotY, 4.5, dt);

    // 2. Interpolate target parameters from active scroll section
    const sections = sectionOffsetsRef.current;
    let target = SECTION_STATES[0].params;

    if (sections.length >= 2) {
      const probeY = window.scrollY + window.innerHeight * 0.4;
      let idx = 0;
      for (let i = 0; i < sections.length - 1; i++) {
        if (probeY >= sections[i].top) {
          idx = i;
        }
      }

      const curr = sections[idx];
      const next = sections[Math.min(idx + 1, sections.length - 1)];
      const span = Math.max(1, next.top - curr.top);
      const rawT =
        curr.id === next.id
          ? 0
          : Math.min(1, Math.max(0, (probeY - curr.top) / span));
      const t = rawT * rawT * (3 - 2 * rawT);

      const lerpParam = (key) =>
        THREE.MathUtils.lerp(curr.params[key], next.params[key], t);

      const categoryBias = CATEGORY_SUBTLE_OFFSET[activeCategory] ?? 0;

      target = {
        frequency: lerpParam("frequency") + categoryBias,
        amplitude: lerpParam("amplitude"),
        harmonicMix: lerpParam("harmonicMix"),
        contourDensity: lerpParam("contourDensity"),
        timeScale: lerpParam("timeScale"),
      };
    }

    // 3. Smoothly damp wave uniforms
    const lambda = 4.0;
    u.uFrequency.value = THREE.MathUtils.damp(u.uFrequency.value, target.frequency, lambda, dt);
    u.uAmplitude.value = THREE.MathUtils.damp(u.uAmplitude.value, target.amplitude, lambda, dt);
    u.uHarmonicMix.value = THREE.MathUtils.damp(u.uHarmonicMix.value, target.harmonicMix, lambda, dt);
    u.uContourDensity.value = THREE.MathUtils.damp(u.uContourDensity.value, target.contourDensity, lambda, dt);
    timeScaleRef.current = THREE.MathUtils.damp(timeScaleRef.current, target.timeScale, lambda, dt);

    if (reducedMotion) {
      u.uTime.value = REDUCED_MOTION_TIME;
    } else {
      u.uTime.value += dt * timeScaleRef.current;
    }
  });

  return null;
}
