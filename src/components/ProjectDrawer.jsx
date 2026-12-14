import { useEffect, useRef } from "react";

const linkLabels = [
  { key: "github", label: "GitHub" },
  { key: "live", label: "Live Demo" },
  { key: "apk", label: "APK" },
  { key: "pr", label: "Pull Request" },
];

/**
 * Right-side slide-over detail drawer on solid #0C0C10 obsidian surface.
 */
export default function ProjectDrawer({
  project,
  categoryLabel,
  index,
  total,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) {
  const closeBtnRef = useRef(null);
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
  }, [project?.id]);

  useEffect(() => {
    if (!project) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 10);

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && hasPrev) {
        onPrev();
      } else if (e.key === "ArrowRight" && hasNext) {
        onNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, hasPrev, hasNext, onClose, onPrev, onNext]);

  if (!project) return null;

  const availableLinks = linkLabels.filter(
    ({ key }) => project.links && project.links[key]
  );

  const indexStr = String(index + 1).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
    >
      {/* Solid dark backdrop (no heavy blur) */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/65 transition-opacity"
      />

      {/* Drawer panel */}
      <aside
        data-lenis-prevent
        className="relative z-10 flex flex-col w-full max-w-xl h-full bg-obsidian border-l border-bone/[0.11]"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-5 border-b border-bone/[0.11]">
          <div className="flex items-center gap-3 text-xs font-mono text-ash">
            <span className="text-bone">
              {indexStr} / {totalStr}
            </span>
            <span aria-hidden="true">·</span>
            <span>{categoryLabel}</span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="w-8 h-8 flex items-center justify-center rounded-full border border-bone/[0.15] text-bone hover:border-rose/60 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path
                d="M2 2L16 16M16 2L2 16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Scrollable body */}
        <div
          ref={bodyRef}
          className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6"
        >
          <div>
            {project.teamLabel && (
              <p className="font-mono text-xs text-rose mb-2">
                {project.teamLabel}
              </p>
            )}
            <h3
              id="drawer-project-title"
              className="font-display font-normal text-2xl sm:text-3xl leading-tight tracking-[-0.02em] text-bone"
            >
              {project.title}
            </h3>
          </div>

          {/* Measured results */}
          {project.metrics && project.metrics.length > 0 && (
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-ash mb-2.5">
                Measured results
              </h4>
              <ul className="flex flex-wrap gap-2">
                {project.metrics.map((metric) => (
                  <li
                    key={metric}
                    className="font-mono text-xs px-3 py-1.5 rounded bg-rose-tint text-rose border border-rose/25"
                  >
                    {metric}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Problem */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-ash mb-2">
              Problem
            </h4>
            <p className="text-sm sm:text-base leading-relaxed text-bone/90">
              {project.summary}
            </p>
          </div>

          {/* Architecture & verification */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-ash mb-2">
              Architecture &amp; verification
            </h4>
            <p className="text-sm sm:text-base leading-relaxed text-bone/85">
              {project.details}
            </p>
          </div>

          {/* Honesty / synthetic data callout */}
          {project.notes && (
            <div className="p-4 rounded-lg bg-abyss border border-rose/30">
              <p className="font-mono text-[11px] uppercase tracking-wider text-rose mb-1">
                Scope &amp; verification note
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-bone/90">
                {project.notes}
              </p>
            </div>
          )}

          {/* Full stack */}
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-wider text-ash mb-2.5">
              Stack
            </h4>
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="text-xs px-2.5 py-1 rounded bg-abyss text-bone/85 border border-bone/[0.11]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          {/* External links */}
          {availableLinks.length > 0 && (
            <div className="pt-2 flex flex-wrap gap-3">
              {availableLinks.map(({ key, label }, i) => (
                <a
                  key={key}
                  href={project.links[key]}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                    i === 0
                      ? "bg-[#F2EFE9] text-[#050507] hover:bg-[#F2EFE9]/90"
                      : "border border-bone/[0.18] text-bone hover:border-rose/60"
                  }`}
                >
                  {label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Drawer footer: Prev / Next */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-4 border-t border-bone/[0.11] bg-abyss">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={onPrev}
            className="text-xs sm:text-sm font-mono px-3.5 py-1.5 rounded border border-bone/[0.15] text-bone disabled:opacity-30 disabled:cursor-not-allowed hover:border-rose/50 transition-colors"
          >
            ← Prev Project
          </button>

          <button
            type="button"
            disabled={!hasNext}
            onClick={onNext}
            className="text-xs sm:text-sm font-mono px-3.5 py-1.5 rounded border border-bone/[0.15] text-bone disabled:opacity-30 disabled:cursor-not-allowed hover:border-rose/50 transition-colors"
          >
            Next Project →
          </button>
        </div>
      </aside>
    </div>
  );
}
