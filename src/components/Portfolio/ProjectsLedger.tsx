"use client";

import { useCallback, useState } from "react";
import type Lenis from "lenis";
import type { Project } from "@/content/projects";
import { ProjectDetails } from "@/components/Portfolio/ProjectDetails";
import { usePrefersReducedMotion } from "@/lib/motion/usePrefersReducedMotion";

type Props = {
  expandedProject: Project | null;
  lenisRef: React.RefObject<Lenis | null>;
  onToggleExpanded: (id: string) => void;
  projects: Project[];
};

type RowProps = {
  isOpen: boolean;
  lenisRef: React.RefObject<Lenis | null>;
  onToggleExpanded: (id: string) => void;
  project: Project;
};

function ProjectRowButton({ isOpen, lenisRef, onToggleExpanded, project }: RowProps) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [wipeOrigin, setWipeOrigin] = useState<"top" | "bottom">("top");

  const onPointerEnter = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (prefersReducedMotion) return;
      if (e.pointerType !== "mouse") return;

      const rect = e.currentTarget.getBoundingClientRect();
      const midY = rect.top + rect.height / 2;
      setWipeOrigin(e.clientY < midY ? "top" : "bottom");
    },
    [prefersReducedMotion],
  );

  return (
    <li>
      <button aria-controls={`project-details-${project.id}`} aria-expanded={isOpen} aria-label={`${isOpen ? "Collapse" : "Expand"} ${project.title} details`} className="group relative w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fg focus-visible:ring-offset-2 focus-visible:ring-offset-bg" type="button" onClick={() => onToggleExpanded(project.id)} onPointerEnter={onPointerEnter} data-ledger-row>
        <div className={`absolute inset-0 scale-y-0 bg-rowHoverBg transition-transform duration-300 ease-out group-hover:scale-y-100 group-focus-visible:scale-y-100 ${wipeOrigin === "top" ? "origin-top" : "origin-bottom"} ${prefersReducedMotion ? "transition-none" : ""}`} />
        <div className="relative h-px w-full bg-fg" />
        <div className="relative grid grid-cols-[1.55fr_1fr_1fr_0.35fr] items-center gap-3 px-1 py-3 text-[1rem] leading-[1.2] md:grid-cols-[1.65fr_1fr_1fr_0.35fr]">
          <div className="relative font-medium text-fg group-hover:text-rowHoverFg group-focus-visible:text-rowHoverFg">
            <span className={`relative inline-block transition-transform duration-200 ease-out ${prefersReducedMotion ? "" : "group-hover:translate-x-2 group-focus-visible:translate-x-2"}`}>{project.title}</span>
          </div>
          <div className="text-fg group-hover:text-rowHoverFg group-focus-visible:text-rowHoverFg">{project.category}</div>
          <div className="text-fg group-hover:text-rowHoverFg group-focus-visible:text-rowHoverFg">{project.client}</div>
          <div className="text-right text-fg group-hover:text-rowHoverFg group-focus-visible:text-rowHoverFg">
            <span className={`inline-block transition-transform duration-200 ease-out ${prefersReducedMotion ? "" : "group-hover:-translate-x-1 group-focus-visible:-translate-x-1"}`}>{project.year}</span>
          </div>
        </div>
      </button>
      <ProjectDetails lenisRef={lenisRef} open={isOpen} project={project} />
    </li>
  );
}

export function ProjectsLedger({ expandedProject, lenisRef, onToggleExpanded, projects }: Props) {
  return (
    <section className="mx-auto max-w-full" data-ledger>
      <div className="grid grid-cols-[1.55fr_1fr_1fr_0.35fr] gap-3 px-1 pb-2 text-[0.8rem] font-normal uppercase text-fg/75 md:grid-cols-[1.65fr_1fr_1fr_0.35fr]" data-ledger-head>
        <div>Project</div>
        <div>Category</div>
        <div>Client</div>
        <div className="text-right">Year</div>
      </div>
      <ul>
        {projects.map((p) => {
          const isOpen = expandedProject?.id === p.id;
          return <ProjectRowButton key={p.id} isOpen={isOpen} lenisRef={lenisRef} project={p} onToggleExpanded={onToggleExpanded} />;
        })}
      </ul>
      <div id="contact" className="pt-24" />
    </section>
  );
}
