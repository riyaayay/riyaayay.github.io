import { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  SCULPTURE_POSITION_DESKTOP,
  SCULPTURE_POSITION_MOBILE,
  SCULPTURE_ROTATION,
} from "./sceneConfig.js";

const VERTEX_SHADER = /* glsl */ `
uniform float uTime;
uniform float uFrequency;
uniform float uAmplitude;
uniform float uHarmonicMix;

varying vec2 vUv;
varying float vElevation;
varying float vPeak;

void main() {
  vUv = uv;

  // Smooth, low-frequency laminar sine/cosine waves (no noisy displacement)
  float w1 = sin(position.x * uFrequency + uTime * 0.55)
           * cos(position.y * uFrequency * 0.85 - uTime * 0.40);
  float w2 = sin((position.x * 0.72 - position.y * 0.68) * uFrequency * 1.45 + uTime * 0.35);
  float w3 = cos((position.x * 0.45 + position.y * 0.90) * uFrequency * 1.85 - uTime * 0.28);

  float multiHarmonic = w1 * 0.50 + w2 * 0.30 + w3 * 0.24;
  float wave = mix(w1, multiHarmonic, clamp(uHarmonicMix, 0.0, 1.0));

  vec3 pos = position;
  pos.z += wave * uAmplitude;

  vElevation = wave;
  vPeak = clamp(wave * 0.5 + 0.5, 0.0, 1.0);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const FRAGMENT_SHADER = /* glsl */ `
uniform float uContourDensity;
uniform float uIsDark;
uniform vec3 uLightLine;
uniform vec3 uDarkLine;
uniform vec3 uSage;

varying vec2 vUv;
varying float vElevation;
varying float vPeak;

void main() {
  // Smooth radial fade so plane edges dissolve cleanly into the background
  vec2 centered = (vUv - 0.5) * 2.0;
  float radialDist = length(centered);
  float radialFade = 1.0 - smoothstep(0.42, 0.96, radialDist);
  if (radialFade <= 0.001) discard;

  // Anti-aliased 1px architectural wireframe grid hairlines
  vec2 gridCoord = vUv * 28.0;
  vec2 gridDist = abs(fract(gridCoord - 0.5) - 0.5) / max(fwidth(gridCoord), vec2(0.0001));
  float gridStroke = 1.0 - min(min(gridDist.x, gridDist.y), 1.0);

  // Subtle topographic elevation contour hairlines
  float contourCoord = vElevation * uContourDensity;
  float contourDist = abs(fract(contourCoord - 0.5) - 0.5) / max(fwidth(contourCoord), 0.0001);
  float contourStroke = 1.0 - smoothstep(0.0, 1.3, contourDist);

  float stroke = max(gridStroke, contourStroke * 0.65);
  if (stroke <= 0.01) discard;

  // Subtle charcoal/slate in light mode (0.18), off-white in dark mode (0.16),
  // with a muted sage accent highlight at wave peaks.
  vec3 baseLine = mix(uLightLine, uDarkLine, uIsDark);
  float peakMask = smoothstep(0.62, 0.95, vPeak);
  vec3 finalColor = mix(baseLine, uSage, peakMask * 0.85);

  float baseAlpha = mix(0.18, 0.16, uIsDark);
  float alpha = stroke * mix(baseAlpha, baseAlpha + 0.10, peakMask) * radialFade;

  gl_FragColor = vec4(finalColor, alpha);
}
`;

/**
 * Single ultra-minimal architectural wireframe wave rendered on a high-res
 * PlaneGeometry with 1px anti-aliased grid and contour hairlines.
 */
export default function CategoryScenes({ uniformsRef }) {
  const { size } = useThree();
  const isMobile = size.width < 768;

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(4.2, 4.2, 64, 64);
    const mat = new THREE.ShaderMaterial({
      uniforms: uniformsRef.current,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      extensions: {
        derivatives: true,
      },
    });
    return { geometry: geo, material: mat };
  }, [uniformsRef]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  const position = isMobile
    ? SCULPTURE_POSITION_MOBILE
    : SCULPTURE_POSITION_DESKTOP;
  const scale = isMobile ? 0.72 : 0.85;

  return (
    <mesh
      geometry={geometry}
      material={material}
      position={position}
      rotation={SCULPTURE_ROTATION}
      scale={scale}
    />
  );
}
