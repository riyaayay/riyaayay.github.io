/**
 * Uniform fixed-size architectural spec card (310px tall) for the horizontal rail.
 * Clamps title and summary to 2 lines so every card aligns evenly.
 */
export default function ProjectCard({
  project,
  index,
  total,
  categoryLabel,
  onSelect,
}) {
  const indexStr = String(index + 1).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");
  const visibleStack = project.stack.slice(0, 3);
  const extraCount = project.stack.length - visibleStack.length;

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(project, e.currentTarget);
    }
  };

  return (
    <article
      tabIndex={0}
      role="button"
      data-flip-id={project.id}
      aria-label={`Inspect ${project.title}`}
      onClick={(e) => onSelect(project, e.currentTarget)}
      onKeyDown={handleKeyDown}
      className="project-card group w-[340px] sm:w-[370px] h-[310px] shrink-0 snap-start cursor-pointer select-none rounded-xl"
    >
      <div className="h-full flex flex-col justify-between p-6 rounded-xl bg-[#0C0C10] border border-[#F2EFE9]/12 transition-[transform,border-color] duration-200 ease-out group-hover:-translate-y-1.5 group-hover:rotate-[0.6deg] group-hover:border-rose/50 group-focus-visible:-translate-y-1.5 group-focus-visible:rotate-[0.6deg] group-focus-visible:border-rose/50">
        <div>
          {/* Card header: category on left, monospace index on top-right */}
          <div className="flex items-center justify-between gap-3 text-xs font-mono text-ash pb-3 border-b border-bone/[0.11]">
            <span className="truncate">
              {project.teamLabel ? "Team Project" : categoryLabel}
            </span>
            <span className="shrink-0 transition-transform duration-200 ease-out group-hover:-translate-x-1 group-focus-visible:-translate-x-1 text-bone/75">
              {indexStr} / {totalStr}
            </span>
          </div>

          {/* Title (2-line clamp) */}
          <h3 className="mt-3.5 font-medium text-base sm:text-[17px] leading-snug text-bone line-clamp-2 group-hover:underline underline-offset-4 decoration-rose/60">
            {project.title}
          </h3>

          {/* Concise 2-line summary */}
          <p className="mt-2 text-sm leading-relaxed text-ash line-clamp-2">
            {project.summary}
          </p>

          {/* Key measurable metric */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="mt-3">
              <span className="inline-block max-w-full truncate font-mono text-xs px-2.5 py-0.5 rounded bg-rose-tint text-rose border border-rose/25">
                {project.metrics[0]}
              </span>
            </div>
          )}
        </div>

        {/* Stack pills + Inspect footer */}
        <div className="pt-3 border-t border-bone/[0.11] space-y-2.5">
          <ul
            className="flex items-center gap-1.5 overflow-hidden"
            aria-label="Technology stack"
          >
            {visibleStack.map((tech) => (
              <li
                key={tech}
                className="shrink-0 text-[11px] px-2 py-0.5 rounded bg-abyss text-ash border border-bone/[0.11]"
              >
                {tech}
              </li>
            ))}
            {extraCount > 0 && (
              <li className="shrink-0 font-mono text-[11px] px-1.5 py-0.5 rounded text-ash">
                +{extraCount}
              </li>
            )}
          </ul>

          <div className="flex items-center justify-between text-xs font-mono text-ash">
            <span>{project.notes ? "Includes scope note" : "Full spec"}</span>
            <span className="text-bone transition-transform duration-200 ease-out group-hover:translate-x-1">
              Inspect →
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
