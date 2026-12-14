import { useEffect, useState } from "react";

const RADIAL_MASK =
  "radial-gradient(ellipse 75% 75% at 68% 50%, #000 45%, transparent 100%)";

/**
 * Persistent full-page jellyfish video background blended into #050507.
 * Continuously loops behind every section as the user scrolls, pausing only
 * when the tab is hidden or prefers-reduced-motion: reduce is enabled.
 */
export default function BackgroundVideo({ reducedMotion }) {
  const [hasError, setHasError] = useState(false);

  const handleVideoRef = (video) => {
    if (!video) return;
    if (reducedMotion || document.hidden) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  };

  useEffect(() => {
    const onVisibilityChange = () => {
      const video = document.getElementById("hero-bg-video");
      if (!video) return;
      if (reducedMotion || document.hidden) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", onVisibilityChange);
  }, [reducedMotion]);

  if (hasError) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none"
    >
      <video
        id="hero-bg-video"
        ref={handleVideoRef}
        src="/media/hero-loop.mp4"
        autoPlay={!reducedMotion}
        loop
        muted
        playsInline
        preload="metadata"
        onError={() => setHasError(true)}
        style={{
          maskImage: RADIAL_MASK,
          WebkitMaskImage: RADIAL_MASK,
        }}
        className="w-full h-full object-cover object-[72%_center] opacity-50 mix-blend-lighten"
      />
    </div>
  );
}
