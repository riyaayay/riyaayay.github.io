import * as THREE from "three";

export const CAMERA_POSITION = [0, 0, 6];
export const SCULPTURE_POSITION_DESKTOP = [2.85, -0.1, 0];
export const SCULPTURE_POSITION_MOBILE = [0, -1.6, -2];
export const SCULPTURE_ROTATION = [-0.75, 0.25, -0.35];
export const REDUCED_MOTION_TIME = 1.8;

// Ordered DOM section IDs and smooth laminar wave parameters
export const SECTION_STATES = [
  {
    id: "top",
    // Hero: calm laminar wave
    params: {
      frequency: 1.15,
      amplitude: 0.16,
      harmonicMix: 0.08,
      contourDensity: 5.0,
      timeScale: 0.35,
    },
  },
  {
    id: "about",
    // About: gentle architectural elevation contours
    params: {
      frequency: 1.35,
      amplitude: 0.2,
      harmonicMix: 0.22,
      contourDensity: 7.5,
      timeScale: 0.38,
    },
  },
  {
    id: "experience",
    // Experience: tighter steady harmonic ripples
    params: {
      frequency: 2.15,
      amplitude: 0.18,
      harmonicMix: 0.68,
      contourDensity: 8.5,
      timeScale: 0.5,
    },
  },
  {
    id: "projects",
    // Projects (AI & ML): multi-peak elevation contours
    params: {
      frequency: 2.45,
      amplitude: 0.28,
      harmonicMix: 0.95,
      contourDensity: 11.5,
      timeScale: 0.45,
    },
  },
  {
    id: "skills",
    // Skills: crisp structured contour grid
    params: {
      frequency: 1.85,
      amplitude: 0.21,
      harmonicMix: 0.48,
      contourDensity: 13.5,
      timeScale: 0.36,
    },
  },
  {
    id: "achievements",
    // Achievements: easing back toward calm
    params: {
      frequency: 1.25,
      amplitude: 0.16,
      harmonicMix: 0.18,
      contourDensity: 6.5,
      timeScale: 0.3,
    },
  },
  {
    id: "contact",
    // Contact: calm equilibrium
    params: {
      frequency: 1.05,
      amplitude: 0.14,
      harmonicMix: 0.08,
      contourDensity: 5.0,
      timeScale: 0.28,
    },
  },
];

export const CATEGORY_SUBTLE_OFFSET = {
  all: 0,
  agents: 0.06,
  voice: -0.08,
  ml: 0.16,
  backend: -0.1,
  fullstack: 0.05,
  opensource: -0.05,
};

export function createSculptureUniforms(theme) {
  const initial = SECTION_STATES[0].params;
  return {
    uTime: { value: REDUCED_MOTION_TIME },
    uFrequency: { value: initial.frequency },
    uAmplitude: { value: initial.amplitude },
    uHarmonicMix: { value: initial.harmonicMix },
    uContourDensity: { value: initial.contourDensity },
    uIsDark: { value: theme === "dark" ? 1.0 : 0.0 },
    uLightLine: { value: new THREE.Color("#38414A") },
    uDarkLine: { value: new THREE.Color("#EAE5DC") },
    uSage: { value: new THREE.Color("#6B7E6B") },
  };
}
