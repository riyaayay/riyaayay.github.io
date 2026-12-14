import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { projectCategories, projects } from "../data.js";
import ProjectCard from "./ProjectCard.jsx";
import ProjectDrawer from "./ProjectDrawer.jsx";

gsap.registerPlugin(ScrollTrigger, Flip);

const DEAL_ROTATIONS = [-3, 2.5, -1.5, 2];
const RAIL_RIGHT_FADE =
  "linear-gradient(to right, #000 88%, transparent 100%)";

const SHORT_CATEGORY_LABELS = {
  agents: "AI & Agents",
  voice: "Voice & Multilingual",
  ml: "ML & Data",
  backend: "Backend & Systems",
  fullstack: "Full-Stack",
  opensource: "Open Source",
};

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export default function Projects({ activeCategory, onCategoryChange }) {
  const railRef = useRef(null);
  const flipStateRef = useRef(null);
  const hasDealtRef = useRef(false);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });
  const lastTriggerRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [selectedProjectId, setSelectedProjectId] = useState(null);

  const categoryMap = useMemo(() => {
    const map = {};
    projectCategories.forEach((cat) => {
      map[cat.id] = cat;
    });
    return map;
  }, []);

  const featuredCount = useMemo(
    () => projects.filter((p) => p.featured).length,
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "featured") {
      return projects.filter((p) => p.featured);
    }
    if (activeCategory === "all") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const activeDescription = useMemo(() => {
    if (activeCategory === "featured") {
      return "Four highlighted builds across verified RAG, large-scale entity resolution, agent spend control, and automation.";
    }
    if (activeCategory === "all") {
      return "All 25 builds across six engineering tracks — drag, swipe, or use the arrow buttons to browse.";
    }
    return categoryMap[activeCategory]?.description ?? "";
  }, [activeCategory, categoryMap]);

  const updateScrollBounds = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScroll - el.scrollLeft > 4);
  }, []);

  // Initial deck-to-rail deal on first viewport entry (ScrollTrigger once)
  useLayoutEffect(() => {
    const rail = railRef.current;
    if (!rail || prefersReducedMotion() || hasDealtRef.current) return undefined;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".project-card", rail);
      if (!cards.length) return;

      const firstLeft = cards[0].offsetLeft;
      const visibleCards = cards.filter(
        (el) => el.offsetLeft - firstLeft < rail.clientWidth + 240
      );
      if (!visibleCards.length) return;

      gsap.fromTo(
        visibleCards,
        {
          x: (_, el) => firstLeft - el.offsetLeft,
          rotation: (i) => DEAL_ROTATIONS[i % DEAL_ROTATIONS.length],
          scale: 0.97,
        },
        {
          x: 0,
          rotation: 0,
          scale: 1,
          duration: 0.55,
          ease: "power3.out",
          stagger: 0.045,
          clearProps: "transform",
          scrollTrigger: {
            trigger: rail,
            start: "top 86%",
            once: true,
            onEnter: () => {
              hasDealtRef.current = true;
            },
          },
        }
      );
    }, railRef);

    return () => ctx.revert();
  }, []);

  // Physical card re-sort via gsap/Flip when category filter changes
  useLayoutEffect(() => {
    const rail = railRef.current;
    const state = flipStateRef.current;
    flipStateRef.current = null;

    if (!rail) return undefined;

    const reduced = prefersReducedMotion();
    rail.scrollTo({ left: 0, behavior: reduced ? "auto" : "smooth" });

    if (reduced || !state) {
      const timer = window.setTimeout(updateScrollBounds, 60);
      return () => window.clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      rail.classList.remove("snap-x", "snap-mandatory");

      Flip.from(state, {
        targets: ".project-card",
        duration: 0.45,
        ease: "power3.out",
        stagger: 0.03,
        absolute: true,
        onEnter: (elements) =>
          gsap.fromTo(
            elements,
            { opacity: 0, x: 36, rotation: 2.5 },
            {
              opacity: 1,
              x: 0,
              rotation: 0,
              duration: 0.4,
              ease: "power3.out",
              stagger: 0.035,
              clearProps: "transform,opacity",
            }
          ),
        onLeave: (elements) =>
          gsap.to(elements, {
            opacity: 0,
            y: -12,
            scale: 0.96,
            duration: 0.22,
            ease: "power2.in",
          }),
        onComplete: () => {
          rail.classList.add("snap-x", "snap-mandatory");
          updateScrollBounds();
        },
      });
    }, railRef);

    return () => {
      rail.classList.add("snap-x", "snap-mandatory");
      ctx.revert();
    };
  }, [activeCategory, updateScrollBounds]);

  useEffect(() => {
    updateScrollBounds();
    window.addEventListener("resize", updateScrollBounds, { passive: true });
    return () => window.removeEventListener("resize", updateScrollBounds);
  }, [filteredProjects.length, updateScrollBounds]);

  const handleCategorySelect = (nextCategory) => {
    if (nextCategory === activeCategory) return;
    if (!prefersReducedMotion() && railRef.current) {
      const currentCards = railRef.current.querySelectorAll(".project-card");
      if (currentCards.length > 0) {
        flipStateRef.current = Flip.getState(currentCards);
      }
      hasDealtRef.current = true;
    }
    onCategoryChange(nextCategory);
  };

  const scrollByStep = (direction) => {
    const el = railRef.current;
    if (!el) return;
    const step = window.innerWidth >= 640 ? 390 : 360;
    el.scrollBy({
      left: direction * step,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  const handlePointerDown = (e) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = railRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    const state = dragStateRef.current;
    if (!state.active) return;
    const el = railRef.current;
    if (!el) return;
    const dx = e.clientX - state.startX;
    if (Math.abs(dx) > 5) {
      state.moved = true;
    }
    if (state.moved) {
      el.scrollLeft = state.scrollLeft - dx;
    }
  };

  const endDrag = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    window.setTimeout(() => {
      dragStateRef.current.moved = false;
    }, 0);
  };

  const handleRailKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollByStep(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollByStep(1);
    }
  };

  const handleSelectProject = (project, triggerEl) => {
    if (dragStateRef.current.moved) return;
    lastTriggerRef.current = triggerEl ?? null;
    setSelectedProjectId(project.id);
  };

  const handleCloseDrawer = useCallback(() => {
    setSelectedProjectId(null);
    const trigger = lastTriggerRef.current;
    if (trigger && typeof trigger.focus === "function") {
      window.setTimeout(() => trigger.focus(), 10);
    }
  }, []);

  const selectedIndex = useMemo(
    () => filteredProjects.findIndex((p) => p.id === selectedProjectId),
    [filteredProjects, selectedProjectId]
  );

  const selectedProject =
    selectedIndex >= 0 ? filteredProjects[selectedIndex] : null;

  const handlePrevProject = useCallback(() => {
    if (selectedIndex > 0) {
      setSelectedProjectId(filteredProjects[selectedIndex - 1].id);
    }
  }, [filteredProjects, selectedIndex]);

  const handleNextProject = useCallback(() => {
    if (selectedIndex >= 0 && selectedIndex < filteredProjects.length - 1) {
      setSelectedProjectId(filteredProjects[selectedIndex + 1].id);
    }
  }, [filteredProjects, selectedIndex]);

  return (
    <section id="projects" className="relative z-10 py-24 px-5 sm:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.45 }}
          className="mb-8"
        >
          <h2 className="font-display font-normal text-3xl sm:text-4xl tracking-[-0.025em] text-bone">
            Projects
          </h2>
          <p className="mt-2 text-sm text-ash max-w-2xl">
            Select any card to inspect full architecture notes, benchmarks, and scope caveats in the detail drawer.
          </p>
        </motion.div>

        {/* Single-row scrollable filter tabs + right-aligned navigation arrows */}
        <div className="flex items-center justify-between gap-4 mb-4">
          <div
            className="flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar min-w-0 py-1"
            role="group"
            aria-label="Filter projects by category"
          >
            <button
              type="button"
              aria-pressed={activeCategory === "featured"}
              onClick={() => handleCategorySelect("featured")}
              className={`shrink-0 whitespace-nowrap text-xs sm:text-sm px-3.5 py-1.5 rounded-full border transition-colors ${
                activeCategory === "featured"
                  ? "border-rose/70 bg-rose-tint text-bone"
                  : "border-bone/[0.11] text-ash hover:text-bone hover:border-rose/40"
              }`}
            >
              Featured <span className="font-mono">({featuredCount})</span>
            </button>

            <button
              type="button"
              aria-pressed={activeCategory === "all"}
              onClick={() => handleCategorySelect("all")}
              className={`shrink-0 whitespace-nowrap text-xs sm:text-sm px-3.5 py-1.5 rounded-full border transition-colors ${
                activeCategory === "all"
                  ? "border-rose/70 bg-rose-tint text-bone"
                  : "border-bone/[0.11] text-ash hover:text-bone hover:border-rose/40"
              }`}
            >
              All <span className="font-mono">({projects.length})</span>
            </button>

            {projectCategories.map((cat) => {
              const count = projects.filter((p) => p.category === cat.id).length;
              const selected = activeCategory === cat.id;
              const label = SHORT_CATEGORY_LABELS[cat.id] ?? cat.label;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => handleCategorySelect(cat.id)}
                  className={`shrink-0 whitespace-nowrap text-xs sm:text-sm px-3.5 py-1.5 rounded-full border transition-colors ${
                    selected
                      ? "border-rose/70 bg-rose-tint text-bone"
                      : "border-bone/[0.11] text-ash hover:text-bone hover:border-rose/40"
                  }`}
                >
                  {label} <span className="font-mono">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Circular Prev / Next rail buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canScrollLeft}
              aria-label="Scroll projects left"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-bone/[0.15] bg-obsidian text-bone disabled:opacity-30 disabled:cursor-not-allowed hover:border-rose/50 transition-colors"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canScrollRight}
              aria-label="Scroll projects right"
              className="w-9 h-9 flex items-center justify-center rounded-full border border-bone/[0.15] bg-obsidian text-bone disabled:opacity-30 disabled:cursor-not-allowed hover:border-rose/50 transition-colors"
            >
              →
            </button>
          </div>
        </div>

        {/* Active category subtitle */}
        <p className="text-xs sm:text-sm text-ash mb-5">
          {activeDescription}
        </p>

        {/* Single horizontal card rail with subtle right-edge fade */}
        <div
          style={{
            maskImage: canScrollRight ? RAIL_RIGHT_FADE : "none",
            WebkitMaskImage: canScrollRight ? RAIL_RIGHT_FADE : "none",
          }}
        >
          <div
            ref={railRef}
            tabIndex={0}
            aria-label="Projects horizontal rail"
            onScroll={updateScrollBounds}
            onKeyDown={handleRailKeyDown}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onPointerLeave={endDrag}
            className={`relative flex gap-5 overflow-x-auto no-scrollbar pb-4 pt-3 pr-12 ${
              isDragging ? "cursor-grabbing snap-none" : "cursor-grab snap-x snap-mandatory"
            }`}
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                total={filteredProjects.length}
                categoryLabel={
                  SHORT_CATEGORY_LABELS[project.category] ??
                  categoryMap[project.category]?.label ??
                  ""
                }
                onSelect={handleSelectProject}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Slide-over detail drawer */}
      <ProjectDrawer
        project={selectedProject}
        categoryLabel={
          selectedProject ? categoryMap[selectedProject.category]?.label ?? "" : ""
        }
        index={selectedIndex}
        total={filteredProjects.length}
        onClose={handleCloseDrawer}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        hasPrev={selectedIndex > 0}
        hasNext={
          selectedIndex >= 0 && selectedIndex < filteredProjects.length - 1
        }
      />
    </section>
  );
}
