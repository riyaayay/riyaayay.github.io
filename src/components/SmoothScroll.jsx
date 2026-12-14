import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Syncs Lenis smooth scrolling with GSAP ScrollTrigger and updates a shared
 * normalized scroll progress ref (0..1) for the 3D camera rig.
 * Falls back to native scroll when prefers-reduced-motion is enabled.
 */
export default function SmoothScroll({ reducedMotion, scrollProgressRef }) {
  useEffect(() => {
    const updateNativeProgress = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      scrollProgressRef.current =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    };

    if (reducedMotion) {
      scrollProgressRef.current = 0;
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    const handleScroll = ({ progress }) => {
      if (typeof progress === "number" && !Number.isNaN(progress)) {
        scrollProgressRef.current = progress;
      } else {
        updateNativeProgress();
      }
      ScrollTrigger.update();
    };

    lenis.on("scroll", handleScroll);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Handle in-page anchor navigation cleanly through Lenis
    const handleAnchorClick = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;

      event.preventDefault();
      lenis.scrollTo(target, { offset: -72 });
      if (window.history?.pushState) {
        window.history.pushState(null, "", hash);
      }
    };

    document.addEventListener("click", handleAnchorClick);
    updateNativeProgress();

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      lenis.off("scroll", handleScroll);
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [reducedMotion, scrollProgressRef]);

  return null;
}
