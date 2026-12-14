import { useRef } from "react";
import SceneCanvas from "./SceneCanvas.jsx";
import CameraRig from "./CameraRig.jsx";
import CategoryScenes from "./CategoryScenes.jsx";
import { createSculptureUniforms } from "./sceneConfig.js";

export default function PortfolioScene({
  theme,
  reducedMotion,
  activeCategory,
}) {
  const uniformsRef = useRef(null);
  if (uniformsRef.current === null) {
    uniformsRef.current = createSculptureUniforms(theme);
  }

  return (
    <SceneCanvas theme={theme} reducedMotion={reducedMotion}>
      <CameraRig
        uniformsRef={uniformsRef}
        activeCategory={activeCategory}
        theme={theme}
        reducedMotion={reducedMotion}
      />
      <CategoryScenes uniformsRef={uniformsRef} />
    </SceneCanvas>
  );
}
